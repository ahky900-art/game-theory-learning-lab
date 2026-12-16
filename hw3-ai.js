(() => {
  "use strict";
  const API_URL = window.S2D2_AI_API || "https://s2d2-paper-ai.onrender.com";
  const $ = (id) => document.getElementById(id);
  const sidebar = $("hw3AiSidebar");
  const openBtn = $("hw3AiOpen");
  const closeBtn = $("hw3AiClose");
  const form = $("hw3AiForm");
  const input = $("hw3AiQuestion");
  const send = $("hw3AiSend");
  const chat = $("hw3AiChat");
  const status = $("hw3AiStatus");
  const selector = $("hw3AiTarget");
  if (!sidebar || !form || !input || !send || !chat || !status || !selector) return;

  let sourceText = "";
  let selectedQuestion = "Q1";
  const sessions = new Map();

  const addMessage = (role, text, citations = []) => {
    const node = document.createElement("div");
    node.className = "hw3-ai-msg " + (role === "user" ? "user" : "bot");
    node.textContent = text;
    if (citations.length) {
      const cite = document.createElement("span");
      cite.className = "cite";
      cite.textContent = "근거: " + citations.map(c =>
        typeof c === "string" ? c : (c.section || c.title || c.ref || "HW3 학습자료")
      ).join(" · ");
      node.appendChild(cite);
    }
    chat.appendChild(node);
    chat.scrollTop = chat.scrollHeight;
    return node;
  };

  const parseQuestions = (text) => {
    const lines = text.split(/\r?\n/);
    const starts = [];
    lines.forEach((line, i) => {
      if (/^#{1,2}\s+Q[1-8](?:\.|\s)/.test(line.trim())) starts.push(i);
    });
    return starts.map((start, idx) => ({
      title: lines[start].replace(/^#+\s*/, "").trim(),
      body: lines.slice(start, starts[idx + 1] ?? lines.length).join("\n")
    }));
  };

  let questions = [];
  const fillSelector = () => {
    selector.innerHTML = "";
    questions.forEach((q, i) => {
      const opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = q.title;
      selector.appendChild(opt);
    });
    if (!questions.length) {
      const opt = document.createElement("option");
      opt.value = "all";
      opt.textContent = "HW3 전체";
      selector.appendChild(opt);
    }
  };

  const activeQuestion = () => {
    const index = Number(selector.value);
    return Number.isInteger(index) && questions[index] ? questions[index] : null;
  };

  const populateSubparts = (question) => {
    const old = selector.dataset.part || "all";
    const index = questions.indexOf(question);
    const partSelect = $("hw3AiPart");
    if (!partSelect) return;
    const headings = question.body.split(/\r?\n/).map((line, lineNo) => ({line, lineNo}))
      .filter(x => /^#{2,4}\s+/.test(x.line.trim()));
    partSelect.innerHTML = "";
    const all = document.createElement("option");
    all.value = "all";
    all.textContent = "문제 전체";
    partSelect.appendChild(all);
    headings.forEach(h => {
      const opt = document.createElement("option");
      opt.value = String(h.lineNo);
      opt.textContent = h.line.replace(/^#+\s*/, "").trim();
      partSelect.appendChild(opt);
    });
    if ([...partSelect.options].some(o => o.value === old)) partSelect.value = old;
    else partSelect.value = "all";
    partSelect.dataset.question = String(index);
  };

  const currentContext = () => {
    const q = activeQuestion();
    if (!q) return sourceText.slice(0, 14000);
    const partSelect = $("hw3AiPart");
    if (!partSelect || partSelect.value === "all") return q.body;
    const lines = q.body.split(/\r?\n/);
    const start = Number(partSelect.value);
    if (!Number.isInteger(start) || !lines[start]) return q.body;
    const level = (lines[start].match(/^#+/) || [""])[0].length;
    let end = lines.findIndex((line, i) => {
      if (i <= start) return false;
      const nextLevel = (line.match(/^#+/) || [""])[0].length;
      return nextLevel >= 2 && nextLevel <= level && /^#+\s/.test(line);
    });
    return lines.slice(start, end < 0 ? lines.length : end).join("\n");
  };

  const renderHistory = () => {
    chat.innerHTML = "";
    const key = selectedQuestion + "|" + ($("hw3AiPart")?.value || "all");
    const history = sessions.get(key) || [];
    if (!history.length) {
      addMessage("assistant", "HW3 문제별 AI 튜터입니다. 질문할 문제와 소문항을 선택한 뒤 질문하세요. 원문과 해설을 근거로 수식의 출처, 생략된 계산, 각 항의 의미를 단계별로 설명합니다.");
    } else {
      history.forEach(m => addMessage(m.role, m.content, m.citations || []));
    }
  };

  const refreshQuestion = () => {
    const q = activeQuestion();
    if (q) populateSubparts(q);
    renderHistory();
  };

  const loadSource = async () => {
    status.textContent = "HW3 학습자료 불러오는 중…";
    try {
      const response = await fetch("EXAM_METHOD/04_line_by_line_solutions.md", {cache: "no-store"});
      if (!response.ok) throw new Error("HW3 해설 파일 HTTP " + response.status);
      sourceText = await response.text();
      questions = parseQuestions(sourceText);
      fillSelector();
      if (questions.length) {
        selector.value = "0";
        selectedQuestion = "0";
        refreshQuestion();
        status.textContent = "HW3 학습자료 준비됨 · AI 서버는 질문 시 확인";
      } else {
        status.textContent = "HW3 문제 구분을 찾지 못했습니다.";
        addMessage("assistant", "해설 파일은 불러왔지만 Q1~Q8 제목 형식을 찾지 못했습니다. 문제 자료의 제목 형식을 확인해야 합니다.");
      }
    } catch (error) {
      status.textContent = "학습자료 로드 실패: " + error.message;
      addMessage("assistant", "HW3 해설 자료를 불러오지 못했습니다. 문제별 학습 화면과는 별개로 AI 질문 자료만 확인이 필요합니다.");
    }
  };

  selector.addEventListener("change", () => {
    selectedQuestion = selector.value;
    refreshQuestion();
  });
  $("hw3AiPart")?.addEventListener("change", renderHistory);

  const ask = async (raw) => {
    const question = String(raw || "").trim();
    if (!question || send.disabled) return;
    if ([...question].length > 2000) {
      addMessage("assistant", "질문은 2,000자 이내로 입력해 주세요.");
      return;
    }
    const context = currentContext().slice(0, 14000);
    const part = $("hw3AiPart")?.selectedOptions?.[0]?.textContent || "문제 전체";
    const key = selectedQuestion + "|" + ($("hw3AiPart")?.value || "all");
    const history = sessions.get(key) || [];
    addMessage("user", question);
    const previousHistory = history.slice(-10).map(({role, content}) => ({role, content}));
    history.push({role: "user", content: question});
    input.value = "";
    send.disabled = true;
    send.textContent = "답변 생성 중…";
    const loading = addMessage("assistant", "선택한 HW3 항목의 원문과 해설을 확인하고 있습니다…");
    try {
      const response = await fetch(API_URL.replace(/\/$/, "") + "/api/ask", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          question,
          context,
          location: ((activeQuestion()?.title || "HW3") + " / " + part).slice(0, 500),
          history: previousHistory,
          page: "hw3-problem-learning",
          source: "homework3_solution"
        })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const detail = Array.isArray(data.detail)
          ? data.detail.map(item => (item.loc || []).join(".") + ": " + (item.msg || "유효성 검사 실패")).join(" / ")
          : typeof data.detail === "string" ? data.detail : data.detail ? JSON.stringify(data.detail) : "";
        throw new Error("HTTP " + response.status + (detail ? " · " + detail : ""));
      }
      loading.remove();
      const answer = data.answer || data.response || "답변을 생성하지 못했습니다.";
      addMessage("assistant", answer, data.citations || data.sources || []);
      history.push({role: "assistant", content: answer, citations: data.citations || data.sources || []});
      status.textContent = "AI 서버 연결됨";
    } catch (error) {
      loading.remove();
      addMessage("assistant", "AI 답변 처리 실패: " + error.message + " · 다시 시도해 주세요.");
      status.textContent = "AI 서버 응답 실패";
    } finally {
      sessions.set(key, history);
      send.disabled = false;
      send.textContent = "질문하기 ↑";
    }
  };

  form.addEventListener("submit", event => {
    event.preventDefault();
    ask(input.value);
  });
  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  document.querySelectorAll("[data-ai-prompt]").forEach(button => {
    button.addEventListener("click", () => ask(button.dataset.aiPrompt));
  });
  openBtn?.addEventListener("click", () => sidebar.classList.add("open"));
  closeBtn?.addEventListener("click", () => sidebar.classList.remove("open"));

  loadSource();
})();