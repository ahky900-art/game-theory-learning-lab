import os, re, logging
from pathlib import Path
from typing import List, Dict, Any
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from bs4 import BeautifulSoup
from openai import OpenAI

ROOT = Path(__file__).resolve().parent.parent
PAGES = [ROOT / "s2d2" / "line-by-line.html", ROOT / "s2d2" / "index.html"]
logger = logging.getLogger('uvicorn.error')

app = FastAPI(title="S2D2 Paper Tutor API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["https://ahky900-art.github.io", "https://game-theory-exam-lab.onrender.com"], allow_credentials=False, allow_methods=["GET", "POST", "OPTIONS"], allow_headers=["Content-Type"])

class AskRequest(BaseModel):
    question: str = Field(min_length=2, max_length=2000)
    history: List[Dict[str, str]] = Field(default_factory=list, max_length=12)
    page: str = "s2d2-line-by-line"
    source: str = "paper_and_dashboard"

def load_corpus() -> str:
    parts = []
    for path in PAGES:
        if not path.exists():
            continue
        soup = BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")
        for node in soup(["script", "style", "noscript"]):
            node.decompose()
        text = soup.get_text("\n", strip=True)
        text = re.sub(r"\n{3,}", "\n\n", text)
        parts.append(f"SOURCE: {path.name}\\n{text}")
    return "\n\n".join(parts)[:90000]

@app.get("/health")
def health():
    return {"ok": True, "api_key_configured": bool(os.getenv("OPENAI_API_KEY")), "corpus_files": sum(p.exists() for p in PAGES)}

@app.post("/api/ask")
def ask(req: AskRequest):
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise HTTPException(status_code=503, detail="OPENAI_API_KEY is not configured on the server")
    corpus = load_corpus()
    if not corpus:
        raise HTTPException(status_code=503, detail="S2D2 paper/dashboard corpus is unavailable")
    client = OpenAI(api_key=api_key)
    system = """너는 S2D2 드론 방어 Stackelberg Security Game 논문 전용 튜터다. 제공된 SOURCE 자료를 최우선 근거로 답한다. 질문에 직접 관련된 내용만 골라 설명하고, 수식은 원문 기호를 유지하며 LaTeX로 표시한다. 설명 순서는 1) 결론 2) 관련 수식과 구성요소의 관계 3) 게임에서 실제로 작동하는 방식 4) 자료 근거(섹션/수식/알고리즘)다. 사용자가 쉽게 이해하도록 한국어로 명확히 답한다. 자료에 없는 주장은 만들어내지 말고 '제공된 논문/대시보드 자료에서 확인되지 않는다'고 밝힌다. 자료에 명시된 사실, 수학적 해석, 추가적인 일반 설명을 구분한다. q와 λ, marginal coverage와 실제 배치, open-loop attacker와 closed-loop defender 등 자료의 구분을 엄격히 지킨다. 공격 또는 방어의 현실적 위해 실행지침을 제공하지 말고 논문의 추상적 게임이론 수준에서만 설명한다."""
    messages = [{"role": "system", "content": system + "\\n\\nSOURCE MATERIAL:\\n" + corpus}]
    for item in req.history[-10:]:
        role = item.get("role")
        content = item.get("content", "")
        if role in ("user", "assistant") and isinstance(content, str):
            messages.append({"role": role, "content": content[:4000]})
    messages.append({"role": "user", "content": req.question})
    try:
        response = client.chat.completions.create(model=os.getenv("OPENAI_MODEL", "gpt-4o-mini"), messages=messages, temperature=0.2, max_tokens=1400)
        answer = response.choices[0].message.content or "답변을 생성하지 못했습니다."
        return {"answer": answer, "citations": ["s2d2/line-by-line.html", "s2d2/index.html"], "model": os.getenv("OPENAI_MODEL", "gpt-4o-mini")}
    except Exception as exc:
        logger.exception("S2D2 AI provider request failed")
        raise HTTPException(status_code=502, detail=f"{type(exc).__name__}: {str(exc)[:500]}")
