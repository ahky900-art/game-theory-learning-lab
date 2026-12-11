const $=s=>document.querySelector(s), app=$("#app");
const state={tab:"learn",homework:"HW3",q:1,mode:"full",phrase:0,blindReveal:false,answer:"",timer:180,interval:null,quizDone:0,correct:0};
const exam={
1:{type:"Static Bayesian game · continuous action",steps:["Firm 2는 자신의 비용 유형을 아니까 L/H 유형별 payoff를 각각 극대화한다.","각 유형의 FOC로 i₂ᴸ(i₁), i₂ᴴ(i₁)를 구하고 SOC로 최대임을 확인한다.","Firm 1은 유형을 모르므로 p·π₁(L)+(1−p)·π₁(H)를 극대화한다.","Firm 1의 FOC와 유형별 BR을 대입해 연립한다.","균형값을 BR에 대입해 검산한다."],equations:String.raw`Step 1 — Firm 2's type-specific payoff and best response
\pi_2=\underbrace{i_2(10-i_1)}_{\text{revenue}}-\underbrace{c_2i_2^2}_{\text{investment cost}}
\frac{\partial\pi_2}{\partial i_2}=\underbrace{(10-i_1)}_{\text{marginal revenue}}-\underbrace{2c_2i_2}_{\text{marginal cost}}=0
\Rightarrow i_2^L=10-i_1,\quad i_2^H=\frac{10-i_1}{2}
Step 2 — Firm 1's expected payoff
E[\pi_1]=\underbrace{p\pi_1^L}_{\text{Low type, probability }p}+\underbrace{(1-p)\pi_1^H}_{\text{High type, probability }1-p}
Step 3 — FOC and expected investment
2i_1=10-\underbrace{[pi_2^L+(1-p)i_2^H]}_{\text{expected investment by Firm 2}}
Step 4 — Substitute type-specific best responses
E[i_2]=p(10-i_1)+(1-p)\frac{10-i_1}{2}
=(10-i_1)\underbrace{\left(p+\frac{1-p}{2}\right)}_{\text{probability-weighted response }=(1+p)/2}
2i_1=10-(10-i_1)\frac{1+p}{2}
\Rightarrow 4i_1=20-(10-i_1)(1+p)
\Rightarrow \underbrace{(3-p)i_1}_{\text{collect terms containing }i_1}=\underbrace{10(1-p)}_{\text{constant term}}
\Rightarrow i_1^*=\frac{10(1-p)}{3-p}`,check:"유형별 FOC와 Firm 1의 기대 payoff FOC를 혼동하지 않는다. 각 SOC < 0, 투자량 ≥ 0 확인."},
2:{type:"Bayesian Nash equilibrium · two partners",steps:["행동공간은 두 파트너 모두 비음수 실수 투자량이다.","Partner 1은 고/저 revenue type을 관찰하므로 유형별 BR을 구한다.","Partner 2는 type을 모르므로 prior로 가중한 기대 payoff를 최대화한다.","두 유형별 BR과 Partner 2의 기대 payoff FOC를 함께 푼다.","투자량이 음수가 되는 영역에서는 내부해가 아니라 corner solution을 계산한다."],equations:String.raw`Step 1 — Each partner's payoff
\pi_i=\underbrace{\alpha x_i}_{\text{revenue}}-\underbrace{x_i^2}_{\text{own investment cost}}-\underbrace{x_ix_j}_{\text{interaction cost}}
Step 2 — Partner 1 observes the state and chooses by type
\frac{\partial\pi_1}{\partial x_1}
=\underbrace{\alpha_t}_{\text{marginal revenue}}
-\underbrace{2x_1}_{\text{own marginal cost}}
-\underbrace{x_2}_{\text{marginal interaction cost}}=0
\Rightarrow x_1^H=\frac{\alpha_H-x_2}{2},\quad x_1^L=\frac{\alpha_L-x_2}{2}
Step 3 — Partner 2 maximizes expected payoff
E[\pi_2]=\underbrace{[p\alpha_H+(1-p)\alpha_L]x_2}_{\text{expected revenue}}
-\underbrace{x_2^2}_{\text{own cost}}
-\underbrace{x_2[px_1^H+(1-p)x_1^L]}_{\text{interaction with expected }x_1}
Step 4 — Define the belief-weighted average
\alpha=\underbrace{p\alpha_H+(1-p)\alpha_L}_{\text{prior-weighted average of }\alpha_H,\alpha_L}
\frac{\partial E[\pi_2]}{\partial x_2}=\alpha-2x_2-\underbrace{E[x_1]}_{\text{expected investment of Partner 1}}=0
Step 5 — Substitute both type-contingent responses
E[x_1]=p\frac{\alpha_H-x_2}{2}+(1-p)\frac{\alpha_L-x_2}{2}
=\frac{\underbrace{p\alpha_H+(1-p)\alpha_L}_{\alpha}-x_2}{2}
x_2=\frac12\left(\alpha-\frac{\alpha-x_2}{2}\right)
\Rightarrow 4x_2=\alpha+x_2\Rightarrow 3x_2=\alpha
\Rightarrow x_2^*=\frac{\alpha}{3}`,check:"해설은 비음수 제약이 유효한 parameter 범위를 별도로 둔다. 범위 밖에서는 corner solution을 다시 계산해야 한다."},
3:{type:"Public good · pure and mixed NE",steps:["공통지식 비용 c=1을 payoff matrix에 대입한다.","각 상대 행동에 대한 두 Player의 최적반응을 표시한다.","상호 최적반응 칸을 pure NE로 판별한다.","혼합전략에서는 상대가 Pay할 확률 s를 두고 Pay와 Free-ride의 기대보수를 같게 둔다.","불완전정보 소문항은 low/high type별 payoff 부등식을 각각 세워 parameter 범위의 교집합을 구한다."],equations:String.raw`Step 1 — Pure-strategy best responses
\underbrace{(Pay,Free\text{-}ride)}_{\text{mutual best responses}} ,\quad
\underbrace{(Free\text{-}ride,Pay)}_{\text{mutual best responses}}
Step 2 — Make the opponent indifferent in a mixed equilibrium
EU(Pay)=\underbrace{3}_{\text{payoff regardless of opponent's action}}
EU(Free\text{-}ride)=\underbrace{4s}_{\text{benefit if opponent pays}}+\underbrace{0(1-s)}_{\text{no public-good benefit}}
3=4s\Rightarrow s=\frac34
Step 3 — Low-cost type's incentive condition
\underbrace{4-1}_{\text{Pay payoff, cost }c=1}\ge\underbrace{4(1-p)}_{\text{Free-ride payoff}}
\Rightarrow 3\ge4-4p\Rightarrow p\ge\frac14
Step 4 — High-cost type's incentive condition
\underbrace{4(1-p)}_{\text{Free-ride payoff}}\ge\underbrace{4-3}_{\text{Pay payoff, cost }c=3}
\Rightarrow 4-4p\ge1\Rightarrow p\le\frac34
\Rightarrow \boxed{\frac14\le p\le\frac34}`,check:"혼합확률은 상대의 혼합확률을 무차별하게 만드는 값이다. 자기 행동의 확률을 바로 구하는 것이 아니다."},
4:{type:"Signaling game · PBE",steps:["Sender의 type, message, Receiver의 action과 terminal payoff를 게임 트리에서 분리한다.","각 message 이후 Receiver의 sequential best response를 구한다.","Pooling 또는 separating 후보 전략을 세운다.","경로 위 belief는 Bayes rule과 일치시킨다.","각 Sender type의 균형 메시지와 deviation payoff를 비교한다.","Receiver sequential rationality와 Sender no-profitable-deviation을 모두 만족해야 PBE다."],equations:String.raw`Step 1 — Receiver's expected payoff after L
\pi_R(u\mid L)=\underbrace{p}_{P(t_1\mid L)},\quad
\pi_R(d\mid L)=\underbrace{1-p}_{P(t_2\mid L)}
Step 2 — Receiver's expected payoff after R
\pi_R(u\mid R)=\underbrace{4q}_{\text{payoff 4 if type }t_1},\quad
\pi_R(d\mid R)=\underbrace{q+(1-q)}_{\text{payoff 1 for either type}}=1
Step 3 — Bayes' rule if both types choose R
q=P(t_1\mid R)=\frac{\underbrace{P(t_1)}_{1/2}\underbrace{P(R\mid t_1)}_{1}}{\underbrace{P(t_1)P(R\mid t_1)}_{1/2}+\underbrace{P(t_2)P(R\mid t_2)}_{1/2}}=\frac12
Step 4 — Receiver's action after R
\underbrace{4q}_{EU(u)}>\underbrace{1}_{EU(d)}
\Rightarrow q>\frac14;\quad q=\frac12\Rightarrow u\text{ after R}
Step 5 — Off-path belief after L
\underbrace{1-p}_{EU(d)}\ge\underbrace{p}_{EU(u)}
\Rightarrow p\le\frac12
Step 6 — Sender's deviation check
\underbrace{U_{t_2}(R)}_{\text{pooling payoff }x=2}\ge\underbrace{U_{t_2}(L\mid d)}_{\text{deviation payoff }2}
\quad
\underbrace{U_{t_1}(R)}_{\text{pooling payoff }5}>\underbrace{U_{t_1}(L)}_{\text{deviation payoff }2}`,check:"Receiver의 최적반응만 확인하고 PBE라고 결론 내리면 안 된다. Sender의 일탈 검증이 필수."},
5:{type:"Sequential first-price auction",steps:["Bidder 2는 Bidder 1의 bid를 관찰하므로 후발자부터 푼다.","관찰한 bid에 대해 Bidder 2가 buy할지 step out할지 임계조건을 구한다.","Bidder 1은 Bidder 2의 반응을 예상해 expected payoff를 작성한다.","Bidder 1의 FOC와 SOC로 최적 bid를 구한다.","효율성은 높은 valuation bidder가 항상 배분받는지로 판정하고 seller revenue와 total surplus를 구분한다."],equations:String.raw`Step 1 — Bidder 2's buy-or-exit threshold
\underbrace{v_2-b_1}_{\text{surplus from buying}}\ge0
\Rightarrow \text{Buy if }v_2\ge b_1;\quad \text{exit if }v_2<b_1
Step 2 — Uniform distribution
v_2\sim U[0,1],\quad f(v_2)=\underbrace{1}_{\text{constant density}},\quad 0\le v_2\le1
Step 3 — CDF and probability of exiting
F(b_1)=P(v_2\le b_1)=\int_0^{b_1}\underbrace{1}_{\text{density}}\,dv_2
=\underbrace{[v_2]_0^{b_1}}_{\text{integrate density}}=\underbrace{b_1-0}_{\text{interval length}}=b_1
P(\text{Bidder 1 wins})=\underbrace{P(v_2<b_1)}_{\text{Bidder 2 exits}}=b_1
Step 4 — Bidder 1's expected payoff
E[\pi_1]=\underbrace{P(\text{win})}_{b_1}\times\underbrace{(v_1-b_1)}_{\text{surplus conditional on winning}}
=b_1(v_1-b_1)
Step 5 — First-order and second-order conditions
\frac{dE[\pi_1]}{db_1}=\underbrace{v_1}_{\text{marginal benefit}}-\underbrace{2b_1}_{\text{marginal cost}}=0
\Rightarrow b_1^*=\frac{v_1}{2},\quad \frac{d^2E[\pi_1]}{db_1^2}=-2<0`,check:"Bidder payoff 합의 증가가 사회적 효율성 증가를 뜻하지 않는다. Seller revenue와 total surplus를 따로 비교한다."},
6:{type:"Principal-agent · moral hazard",steps:["대칭정보에서는 effort가 관찰되므로 각 effort의 기대 산출을 계산한다.","참여제약(IR)이 binding하는 최소 고정임금을 구한다.","Principal의 effort별 기대이윤을 비교해 목표 effort를 고른다.","도덕적 해이에서는 outcome-contingent wage를 설정한다.","IR(계약 수락)과 IC(목표 노력 선택)를 작성하고 binding constraint를 이용해 임금을 푼다.","대칭정보 이윤과 비대칭정보 이윤의 차이를 계산한다."],equations:String.raw`Step 1 — Participation constraint (IR)
\underbrace{\sqrt{w}-v(e)}_{\text{Agent's utility}} \ge \underbrace{120}_{\text{reservation utility}}
\Rightarrow \sqrt{w}=120+v(e)\Rightarrow w=(120+v(e))^2
Step 2 — Principal's expected profit
\underbrace{E[x\mid e]}_{\text{expected output}}-\underbrace{w}_{\text{wage}}=\text{Principal's expected profit}
Step 3 — Transform wages into utility units
u_L=\underbrace{\sqrt{w_L}}_{\text{utility from low-output wage}},\quad
u_H=\underbrace{\sqrt{w_H}}_{\text{utility from high-output wage}}
Step 4 — IR and IC for inducing effort e_1
\underbrace{\frac14u_L+\frac34u_H-40}_{\text{expected utility from }e_1}\ge\underbrace{120}_{IR}
\underbrace{\frac14u_L+\frac34u_H-40}_{U(e_1)}\ge\underbrace{\frac12u_L+\frac12u_H-20}_{U(e_2)}
\Rightarrow u_H-u_L\ge80
Step 5 — Binding constraints and wages
\underbrace{\frac14u_L+\frac34u_H-40}_{IR\text{ binding}}=120,\quad
\underbrace{u_H-u_L}_{IC\text{ binding}}=80
\Rightarrow u_L=100,\quad u_H=180
\Rightarrow w_L=\underbrace{u_L^2}_{\text{low-output wage}}=10{,}000,\quad
w_H=\underbrace{u_H^2}_{\text{high-output wage}}=32{,}400`,check:"IR과 IC는 서로 다른 조건이다. 계약 수락만으로 목표 effort가 유도되는 것은 아니다."},
7:{type:"Screening · hidden type contract",steps:["완전정보에서는 유형별 effort cost를 적용하고 IR을 binding시킨다.","R'(n)=cᵢ 형태의 FOC로 유형별 first-best output을 구한다.","숨은 유형에서는 두 유형에 대한 계약 메뉴를 제시한다.","두 IR과 두 IC를 작성하고 어떤 제약이 binding하는지 확인한다.","Binding constraints를 목적함수에 대입한 뒤 n_f, n_s의 FOC를 구한다.","fast type의 배정량이 first-best와 같은지, slow type의 배정량이 감소하는지 비교하고 나머지 제약을 검산한다."],equations:String.raw`Step 1 — Individual rationality for each type
\underbrace{w_s-10n_s}_{\text{Slow type utility}} \ge 0,\quad
\underbrace{w_f-5n_f}_{\text{Fast type utility}} \ge 0
Step 2 — First-best output under observable type
\max_{n_i}\underbrace{[R(n_i)-c_in_i]}_{\text{Principal's profit}}
\Rightarrow \underbrace{R'(n_i)}_{\text{marginal revenue}}=\underbrace{c_i}_{\text{marginal effort cost}}
Step 3 — Incentive compatibility under hidden type
\underbrace{w_s-10n_s}_{\text{Slow type utility from slow contract}}\ge
\underbrace{w_f-10n_f}_{\text{Slow type utility from fast contract}}
\underbrace{w_f-5n_f}_{\text{Fast type utility from fast contract}}\ge
\underbrace{w_s-5n_s}_{\text{Fast type utility from slow contract}}
Step 4 — Binding constraints and information rent
\underbrace{w_s-10n_s}_{IR_s\text{ binding}}=0\Rightarrow w_s=10n_s
\underbrace{w_f-5n_f}_{\text{Fast type's information rent}}=
\underbrace{w_s-5n_s}_{IC_f\text{ binding}}=5n_s
\Rightarrow w_f=5n_f+5n_s
Step 5 — Reduced objective and first-order conditions
\max\ \underbrace{\lambda[R(n_s)-10n_s]}_{\text{Slow type contribution}}+
\underbrace{(1-\lambda)[R(n_f)-5n_f-5n_s]}_{\text{Fast type contribution net of rent}}
\Rightarrow R'(n_f)=5,\quad R'(n_s)=10+\frac{5(1-\lambda)}{\lambda}`,check:"유형별 계약의 IR/IC를 임의로 삭제하지 않는다. Binding 논리는 유형 순서와 문제의 모형 가정으로 정당화한다."},
8:{type:"Promotion tournament · effort incentives",steps:["가능한 output 조합을 나열하고 각 조합에서 Worker 1의 승진확률을 정한다.","각 조합의 확률을 곱해 기대 승진확률을 계산한다.","Hard와 Shirk 각각의 기대임금에서 effort cost를 차감한다.","Hard의 기대 순효용이 Shirk 이상이어야 하므로 임금차이 조건을 도출한다.","대칭적으로 Worker 2에도 같은 조건이 성립하는지 확인한다."],equations:String.raw`Step 1 — Expected promotion probability
P=\sum_{(q_1,q_2)}\underbrace{P(q_1,q_2)}_{\text{probability of output pair}}\times
\underbrace{P(\text{Worker 1 promoted}\mid q_1,q_2)}_{\text{promotion rule}}
Step 2 — Expected wage
E[w_1]=\underbrace{Pw_M}_{\text{promoted with probability }P}+
\underbrace{(1-P)w}_{\text{not promoted}}
=w+P(w_M-w)
Step 3 — Work hard versus shirk
U_1(\text{Work})=\underbrace{w+\frac12(w_M-w)}_{\text{expected wage if hard}}-\underbrace{e}_{\text{effort cost}}
U_1(\text{Shirk})=\underbrace{w+\frac14(w_M-w)}_{\text{expected wage if shirk}}-\underbrace{0}_{\text{no effort cost}}
Step 4 — Incentive compatibility
\underbrace{w+\frac12(w_M-w)-e}_{U_1(\text{Work})}\ge
\underbrace{w+\frac14(w_M-w)}_{U_1(\text{Shirk})}
\Rightarrow \frac14(w_M-w)\ge e
\Rightarrow w_M-w\ge4e`,check:"동률 output에서는 공정한 동전 던지기이므로 승진확률은 1/2이다."}
};
const phraseItems=[
["Find the best response of Player 1","Fix Player 2's action; maximize u₁ with respect to a₁.","∂u₁/∂a₁ = 0 (interior solution)","상대 행동을 고정하고 자기 행동으로 미분한다."],
["Find a Bayesian Nash equilibrium","Type-contingent strategies; informed players optimize by type, uninformed players maximize expected payoff.","BRᵢ(tᵢ) for each type; ∂E[uⱼ]/∂aⱼ = 0","정보를 가진 쪽과 못 가진 쪽의 최적화 문제를 분리한다."],
["Find a mixed-strategy equilibrium","Make the opponent indifferent between pure actions used with positive probability.","EU(A) = EU(B)","상대의 혼합확률을 구하기 위해 내 순수행동 기대보수를 같게 둔다."],
["Show that no separating PBE exists","Test candidate separating strategies and compare each sender type's deviation payoff.","u_S(type, on-path) ≥ u_S(type, deviation)","가능한 분리 후보를 모두 제거해야 비존재를 증명할 수 있다."],
["Find the subgame-perfect equilibrium","Use backward induction and check every proper subgame.","arg max at last node → move backward","마지막 의사결정부터 거꾸로 최적 행동을 선택한다."],
["Induce the agent to exert effort","Write participation and incentive-compatibility constraints.","IR: U(e*) ≥ Ū; IC: U(e*) ≥ U(e')","계약 수락과 목표 노력 선택을 각각 보장해야 한다."],
["For what values of p does the equilibrium exist?","Derive inequalities and intersect the feasible parameter ranges.","p ≥ lower bound; p ≤ upper bound","각 유형의 유인조건을 부등식으로 만들고 교집합을 취한다."],
["Is the allocation efficient?","Check whether the good goes to the highest-valuation bidder; distinguish total surplus from transfers.","Maximize total surplus; compare allocation rule","개별 보수나 판매자 수입의 변화만으로 효율성을 판단하지 않는다."]
];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function renderMath(root=document.body){
  if(!root || !window.renderMathInElement) return;
  renderMathInElement(root,{
    delimiters:[
      {left:"$$",right:"$$",display:true},
      {left:"\\[",right:"\\]",display:true},
      {left:"\\(",right:"\\)",display:false},
      {left:"$",right:"$",display:false}
    ],
    throwOnError:false,
    strict:"warn",
    ignoredTags:["script","noscript","style","textarea","pre","code"]
  });
}
function loadProgress(){try{return JSON.parse(localStorage.getItem("gtlab-progress")||'{"done":[],"phraseCorrect":0,"phraseTotal":0,"blind":{}}')}catch{return {done:[],phraseCorrect:0,phraseTotal:0,blind:{}}}}
function saveProgress(p){localStorage.setItem("gtlab-progress",JSON.stringify(p))}
let fullText="",quickText="",lineText="",hw5Text="",hw6Text="";
async function loadDocs(){const [a,b,c,d,e]=await Promise.all([fetch("EXAM_METHOD/02_HW3_problem_map.md"),fetch("EXAM_METHOD/03_exam_quick_sheets.md"),fetch("EXAM_METHOD/04_line_by_line_solutions.md"),fetch("EXAM_METHOD/HW5_full_solutions.md"),fetch("EXAM_METHOD/HW6_full_solutions.md")]);if(!a.ok||!b.ok||!c.ok||!d.ok||!e.ok)throw Error("HW3/HW5/HW6 학습 문서를 불러오지 못했습니다.");fullText=await a.text();quickText=await b.text();lineText=await c.text();hw5Text=await d.text();hw6Text=await e.text();}
function getQ(n){
  const detailed=lineText.split("\n");
  const detailedStart=detailed.findIndex(x=>new RegExp("^#{1,2} Q"+n+"(?:\\b|\s)").test(x));
  if(detailedStart>=0){
    let detailedEnd=detailed.findIndex((x,i)=>i>detailedStart&&/^#{1,2} Q[1-8](?:\\b|\s)/.test(x));
    return detailed.slice(detailedStart,detailedEnd<0?detailed.length:detailedEnd).join("\n");
  }
  const lines=fullText.split("\n"),start=lines.findIndex(x=>new RegExp("^## Q"+n+"\\b").test(x));
  if(start<0)return "해당 문제의 원문을 찾지 못했습니다.";
  let end=lines.findIndex((x,i)=>i>start&&/^## Q[1-8]\\b/.test(x));
  return lines.slice(start,end<0?lines.length:end).join("\n");
}
function markdown(source){
  // Render math BEFORE Markdown parsing. This prevents marked from treating
  // LaTeX underscores, braces, backslashes, and multiline equations as prose.
  let text=String(source||"");
  const rendered=[];
  const put=(latex,display)=>{
    const index=rendered.length;
    let html;
    try{
      html=window.katex
        ? window.katex.renderToString(latex.trim(),{
            displayMode:display,
            throwOnError:false,
            strict:"ignore",
            trust:false
          })
        : esc(latex);
    }catch(error){
      html='<span class="math-error">'+esc(latex)+'</span>';
    }
    rendered.push(display
      ? '<div class="math-rendered math-display">'+html+'</div>'
      : '<span class="math-rendered math-inline">'+html+'</span>');
    return 'MATHRENDERPLACEHOLDER'+index+'ENDTOKEN';
  };

  // Keep fenced code untouched; math-looking text inside code is not math.
  const code=[];
  text=text.replace(/(\`\`\`[\s\S]*?\`\`\`|`[^`]*`)/g,block=>{
    const token='CODEBLOCKPLACEHOLDER'+code.length+'ENDTOKEN';
    code.push(block);
    return token;
  });

  // Legacy display blocks used throughout the study notes: [ on its own line,
  // LaTeX body, then ] on its own line.
  text=text.replace(/^\[\s*\r?\n([\s\S]*?)\r?\n\]\s*$/gm,(_,latex)=>put(latex,true));

  // Standard explicit display delimiters.
  text=text.replace(/\$\$([\s\S]+?)\$\$/g,(_,latex)=>put(latex,true));
  text=text.replace(/\\\[([\s\S]+?)\\\]/g,(_,latex)=>put(latex,true));

  // Standard explicit inline delimiters.
  text=text.replace(/\\\(([\s\S]+?)\\\)/g,(_,latex)=>put(latex,false));
  text=text.replace(/(^|[^\\])\$([^\$\n]+?)\$(?!\$)/g,(_,prefix,latex)=>prefix+put(latex,false));

  // Existing notes sometimes put mathematical expressions in parentheses
  // without delimiters, e.g. (A_1=A_2=[0,\infty)). Convert only clear math.
  text=text.replace(/\(([^()\n]{1,180})\)/g,(whole,inside)=>{
    const t=inside.trim();
    const mathematical=/(?:\\[a-zA-Z]+|[_^=<>≤≥∑παβγ]|(?:[A-Za-z]\s*=\s*[-\d]))/.test(t);
    return mathematical ? put(t,false) : whole;
  });

  // Repair the source typo "qquad" where the leading slash was omitted.
  text=text.replace(/(?<!\\)\bqquad\b/g,'\\qquad');

  let html=marked.parse(text);
  html=html.replace(/MATHRENDERPLACEHOLDER(\d+)ENDTOKEN/g,(_,i)=>rendered[Number(i)]||"");
  html=html.replace(/CODEBLOCKPLACEHOLDER(\d+)ENDTOKEN/g,(_,i)=>code[Number(i)]||"");
  return html;
}
function nav(){document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab===state.tab));}
function getExtraSection(hw,q,mode){
  const source=hw==="HW5"?hw5Text:hw6Text;
  const parts=source.split(/(?=^## Q\d+\.)/m);
  const part=parts.find(x=>x.trimStart().startsWith("## Q"+q+"."));
  if(!part)return "해당 문제를 찾을 수 없습니다.";
  const examAt=part.search(/^### Exam Solution\s*$/m);
  if(mode==="exam")return examAt>=0?part.slice(examAt):"이 문제의 Exam Solution이 아직 없습니다.";
  return examAt>=0?part.slice(0,examAt):part;
}
function renderLearn(){
  const p=loadProgress(),q=state.q,hw=state.homework;
  const isHW3=hw==="HW3",maxQ=isHW3?8:(hw==="HW5"?5:4);
  if(q>maxQ)state.q=1;
  const activeQ=state.q;
  const title=isHW3?exam[activeQ].type:(hw+" · Question "+activeQ);
  const lesson=isHW3?(state.mode==="full"?markdown(getQ(activeQ)):examHTML(exam[activeQ])):markdown(getExtraSection(hw,activeQ,state.mode));
  app.innerHTML='<div class="homework-switch">'+["HW3","HW5","HW6"].map(x=>'<button class="btn '+(hw===x?'primary':'')+'" data-hw="'+x+'">'+x+'</button>').join("")+'</div><div class="grid"><aside><div class="muted">'+hw+' · 문제 선택</div>'+Array.from({length:maxQ},(_,i)=>'<button data-q="'+(i+1)+'" class="'+(activeQ===i+1?'active':'')+'">Q'+(i+1)+'</button>').join("")+(isHW3?'<hr><label class="check"><input id="done" type="checkbox" '+(p.done.includes(activeQ)?'checked':'')+'> 이 문제 학습 완료</label>':'')+'</aside><section class="panel"><div class="qtitle"><div><span class="tag">'+hw+' · Q'+activeQ+'</span> <span class="muted">'+esc(title)+'</span></div><div class="mode"><button class="btn '+(state.mode==="full"?"active":"")+'" data-mode="full">Full Solution</button><button class="btn '+(state.mode==="exam"?"active":"")+'" data-mode="exam">Exam Solution</button></div></div><div class="warning">Full Solution은 문제 해석과 풀이 근거를 이해하는 용도, Exam Solution은 Underbrace가 표시된 핵심 수식을 시험장에서 재현하는 용도입니다.</div><div class="doc" id="lesson">'+lesson+'</div></section></div>';
  app.querySelectorAll("[data-hw]").forEach(b=>b.onclick=()=>{state.homework=b.dataset.hw;state.q=1;state.mode="full";render()});
  app.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{state.q=+b.dataset.q;render()});
  app.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{state.mode=b.dataset.mode;render()});
  if(isHW3)$("#done").onchange=ev=>{let x=loadProgress();x.done=ev.target.checked?[...new Set([...x.done,activeQ])]:x.done.filter(v=>v!==activeQ);saveProgress(x)};
  renderMath($("#lesson"));
  hw3AiSyncTarget();
}
function examHTML(e){
  const slash=String.fromCharCode(92);
  const equationText=e.equations.split(slash+"n").join("\n").split(slash+slash).join(slash);
  const formulaLines=equationText.split("\n").map(line=>{
    const raw=line.trim();
    const looksMath=/[=<>∂πΣ≥≤→]|FOC|BNE|IR:|IC:|EU|P\(|R'|i[₁₂]|\\[a-zA-Z]/.test(raw);
    if(!looksMath) return '<div class="equation-caption">'+esc(raw)+'</div>';
    const latex=esc(raw)
      .replace(/FOC₁/g,"\\mathrm{FOC}_1").replace(/FOC₂/g,"\\mathrm{FOC}_2")
      .replace(/BNE/g,"\\mathrm{BNE}").replace(/IR/g,"\\mathrm{IR}").replace(/IC/g,"\\mathrm{IC}")
      .replace(/∂/g,"\\partial ").replace(/π/g,"\\pi ").replace(/Σ/g,"\sum ")
      .replace(/≥/g,"\\ge ").replace(/≤/g,"\\le ").replace(/→/g,"\\Rightarrow ")
      .replace(/×/g,"\\times ").replace(/−/g,"-")
      .replace(/₁/g,"_1").replace(/₂/g,"_2").replace(/ᴸ/g,"^L").replace(/ᴴ/g,"^H")
      .replace(/[⁎*]/g,"^*");
    return '<div class="formula-line">\\['+latex+'\\]</div>';
  }).join("");
  return '<h2>시험장에서 재현할 순서</h2><ol>'+e.steps.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ol><h2>핵심 수식 / 조건</h2><div class="formula-panel">'+formulaLines+'</div><h2>검산 포인트</h2><blockquote>'+esc(e.check)+'</blockquote><p class="muted">목표: 문제 판독과 식 도출 1분, 핵심 전개 3분, 답·조건 검산 1분. 실제 배점과 난도에 따라 조정하세요.</p>';
}
function renderPhrase(){const item=phraseItems[state.phrase%phraseItems.length];app.innerHTML='<section class="panel"><div class="qtitle"><div><span class="tag">영문 → 수학 작업</span> <span class="muted">카드 '+(state.phrase+1)+' / '+phraseItems.length+'</span></div><button class="btn" id="next">다음 문장 →</button></div><h2>'+esc(item[0])+'</h2><p>이 문장을 읽으면 가장 먼저 어떤 수학 작업을 해야 할까요?</p><div id="opts">'+[item[2], "Set all players' payoffs equal to each other.","Differentiate every payoff with respect to every variable.","Choose the action with the largest numerical label."].sort(()=>Math.random()-.5).map(x=>'<button class="opt" data-answer="'+esc(x)+'">'+esc(x)+'</button>').join("")+'</div><div id="fb"></div><p class="muted">해설: '+esc(item[1])+'</p></section>';app.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{if($("#fb").dataset.done)return;let ok=b.dataset.answer===item[2];$("#fb").dataset.done="1";b.classList.add(ok?"correct":"wrong");$("#fb").innerHTML='<div class="feedback"><b>'+(ok?"정답입니다.":"다시 확인하세요.")+'</b><br>'+esc(item[3])+'<br><b>정답:</b> '+esc(item[2])+'</div>';renderMath($("#fb"));let p=loadProgress();p.phraseTotal++;if(ok)p.phraseCorrect++;renderMath($("#fb"));saveProgress(p)});$("#next").onclick=()=>{state.phrase=(state.phrase+1)%phraseItems.length;render()};}
function renderBlind(){const p=loadProgress(),saved=p.blind[state.q]||"";app.innerHTML='<section class="panel"><div class="qtitle"><div><span class="tag">3-minute blind solve</span> <b>Q'+state.q+'</b></div><div class="row"><span class="timer" id="timer">03:00</span><button class="btn" id="start">3분 시작</button><button class="btn" id="reset">초기화</button></div></div><div class="row">'+Array.from({length:8},(_,i)=>'<button class="btn '+(state.q===i+1?'primary':'')+'" data-bq="'+(i+1)+'">Q'+(i+1)+'</button>').join("")+'</div><h3>1. 문제 유형과 정보구조를 먼저 적으세요.</h3><p>'+esc(exam[state.q].type)+'</p><textarea id="blindAnswer" placeholder="예: type을 아는 Player와 모르는 Player를 분리하고...">'+esc(saved)+'</textarea><div class="row"><button class="btn" id="save">풀이 저장</button><button class="btn primary" id="reveal">'+(state.blindReveal?"해설 숨기기":"해설 보기")+'</button></div><div id="solution" class="'+(state.blindReveal?"":"hide")+' doc">'+markdown(getQ(state.q))+'</div></section>';app.querySelectorAll("[data-bq]").forEach(b=>b.onclick=()=>{state.q=+b.dataset.bq;state.blindReveal=false;render()});$("#save").onclick=()=>{let x=loadProgress();x.blind[state.q]=$("#blindAnswer").value;saveProgress(x);$("#save").textContent="저장됨"};$("#reveal").onclick=()=>{state.blindReveal=!state.blindReveal;render()};$("#reset").onclick=()=>{clearInterval(state.interval);state.timer=180;$("#timer").textContent="03:00"};$("#start").onclick=()=>{clearInterval(state.interval);state.timer=180;state.interval=setInterval(()=>{state.timer--;$("#timer").textContent=String(Math.floor(state.timer/60)).padStart(2,"0")+":"+String(state.timer%60).padStart(2,"0");if(state.timer<=0)clearInterval(state.interval)},1000)};renderMath($("#solution"));}
function renderDashboard(){const p=loadProgress(),done=p.done.length,accuracy=p.phraseTotal?Math.round(100*p.phraseCorrect/p.phraseTotal):0;app.innerHTML='<section class="panel"><h2>시험 대비 현황</h2><div class="cards"><div class="stat"><span class="muted">문제별 학습 완료</span><b>'+done+'/8</b><div class="progress"><i style="width:'+(done/8*100)+'%"></i></div></div><div class="stat"><span class="muted">영문 판독 정답률</span><b>'+accuracy+'%</b><span class="muted">'+p.phraseCorrect+' / '+p.phraseTotal+'문항</span></div><div class="stat"><span class="muted">블라인드 풀이 기록</span><b>'+Object.keys(p.blind).length+'/8</b></div><div class="stat"><span class="muted">시험 조건</span><b>90분</b><span class="muted">5문제 · 소문항 약 15개</span></div></div><h3>학습 우선순위</h3><ol><li>Full Solution으로 풀이 논리 이해</li><li>Exam Solution으로 3분 내 식과 순서 재현</li><li>영문 판독 훈련에서 문장 → 수학 작업을 즉시 연결</li><li>블라인드 풀이에서 해설 없이 작성하고 마지막에 검산</li></ol><p class="muted">학습 기록은 현재 브라우저의 localStorage에만 저장됩니다. 다른 기기나 브라우저와 자동 동기화되지 않습니다.</p><button class="btn" id="export">학습 기록 내보내기</button> <button class="btn" id="clear">기록 초기화</button></section>';$("#export").onclick=()=>{const blob=new Blob([JSON.stringify(p,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="game-theory-progress.json";a.click();URL.revokeObjectURL(a.href)};$("#clear").onclick=()=>{if(confirm("현재 브라우저의 학습 기록을 모두 초기화할까요?")){localStorage.removeItem("gtlab-progress");render()}}}


const hw3AiSessions = new Map();
let hw3AiTarget = "";
let hw3AiBound = false;
const HW3_AI_API = window.S2D2_AI_API || "https://s2d2-paper-ai.onrender.com";
function hw3QuestionText(q){
 const lines=(lineText||"").split("\n");
 const start=lines.findIndex(x=>x.startsWith("# Q"+q+"."));
 if(start<0)return "";
 let end=lines.findIndex((x,i)=>i>start&&x.startsWith("# Q")&&x.length>3&&"12345678".includes(x[3]));
 return lines.slice(start,end<0?lines.length:end).join("\n");
}
function hw3AiEntries(q){
 const lines=hw3QuestionText(q).split("\n");
 const entries=[{value:"Q"+q+"|all",label:"Q"+q+" 전체"}];
 for(let i=1;i<lines.length;i++){
  const line=lines[i],hashes=(line.match(/^#+/)||[""])[0];
  if(hashes.length<2||line[hashes.length]!==" ")continue;
  const label=line.slice(hashes.length).trim().replace(/[`*_]/g,"");
  if(!label)continue;
  entries.push({value:"Q"+q+"|"+i,label});
 }
 return entries;
}
function hw3AiContext(target){
 const all=hw3QuestionText(state.q);
 if(!target||target.endsWith("|all"))return all;
 const lineNo=Number(target.split("|")[1]),lines=all.split("\n");
 if(!Number.isInteger(lineNo)||!lines[lineNo])return all;
 const hashes=(lines[lineNo].match(/^#+/)||[""])[0],level=hashes.length;
 if(level<2)return all;
 let end=lines.findIndex((x,i)=>{
  if(i<=lineNo)return false;
  const next=(x.match(/^#+/)||[""])[0];
  return next.length>=2&&next.length<=level&&x[next.length]===" ";
 });
 return lines.slice(lineNo,end<0?lines.length:end).join("\n");
}
function hw3AiAdd(role,content,citations){
 const chat=$("#hw3AiChat");if(!chat)return null;
 const el=document.createElement("div");el.className="hw3-ai-msg "+(role==="user"?"user":"bot");el.textContent=content;
 if(citations&&citations.length){const cite=document.createElement("span");cite.className="cite";cite.textContent="근거: "+citations.map(c=>typeof c==="string"?c:(c.section||c.title||c.ref||"학습자료")).join(" · ");el.appendChild(cite)}
 chat.appendChild(el);chat.scrollTop=chat.scrollHeight;return el;
}
function hw3AiRenderHistory(){
 const chat=$("#hw3AiChat");if(!chat)return;chat.innerHTML="";
 const history=hw3AiSessions.get(hw3AiTarget)||[];
 if(!history.length){hw3AiAdd("bot","안녕하세요. HW3 문제별 AI 튜터입니다.\n\n선택한 소문항의 영문 지문과 해설을 기준으로 질문할 수 있습니다. 수식의 출처, 각 항의 의미, 생략된 대수 계산, FOC/SOC, 경제적 직관을 단계별로 설명하겠습니다.\n\n원문에서 확인되지 않는 내용은 추측하지 않고 구분하겠습니다.");return}
 history.forEach(m=>hw3AiAdd(m.role==="assistant"?"bot":"user",m.content,m.citations||[]));
}
function hw3AiSyncTarget(){
 const sidebar=$("#hw3AiSidebar"),select=$("#hw3AiTarget");if(!sidebar||!select)return;
 const enabled=state.homework==="HW3";sidebar.style.display=enabled?"flex":"none";document.body.classList.toggle("hw3-ai-visible",enabled);
 const toggle=$("#hw3AiOpen");if(toggle)toggle.style.display=enabled?"block":"none";if(!enabled)return;
 const entries=hw3AiEntries(state.q);
 select.innerHTML=entries.map(e=>'<option value="'+esc(e.value)+'">'+esc(e.label)+'</option>').join("");
 const preferred=hw3AiTarget.startsWith("Q"+state.q+"|")&&entries.some(e=>e.value===hw3AiTarget)?hw3AiTarget:entries[0].value;
 hw3AiTarget=preferred;select.value=preferred;hw3AiRenderHistory();
 if(hw3AiBound)return;hw3AiBound=true;
 select.addEventListener("change",()=>{hw3AiTarget=select.value;hw3AiRenderHistory()});
 const form=$("#hw3AiForm"),input=$("#hw3AiQuestion"),send=$("#hw3AiSend");
 const ask=async(raw)=>{
  const q=String(raw||"").trim();if(!q||send.disabled)return;
  const key=hw3AiTarget,history=hw3AiSessions.get(key)||[];
  hw3AiAdd("user",q);history.push({role:"user",content:q});input.value="";send.disabled=true;send.textContent="답변 생성 중…";
  const context=hw3AiContext(key).slice(0,14000);
  const examContext=state.mode==="exam"&&exam[state.q]?"\n\n현재 Exam Solution 핵심식:\n"+exam[state.q].equations+"\n검산 포인트: "+exam[state.q].check:"";
  const contextualQuestion="당신은 IMEN582 Homework 3 전용 게임이론 튜터다. 아래 제공된 원문과 해설을 최우선 근거로 한국어로 답하라. 원문 기호와 용어를 유지하라. 수식 유도 질문에는 중간 대수 단계를 생략하지 말고 한 줄씩 보이라. 각 항의 출처와 의미, FOC/SOC, 확률 가중의 의미를 구분하라. 문맥에 없는 사실은 만들지 말고 확인 불가라고 밝혀라.\n\n[학습 위치] Homework 3 Q"+state.q+", "+(select.selectedOptions[0]?select.selectedOptions[0].textContent:"전체")+", "+state.mode+" mode\n\n[원문 및 해설]\n"+context+examContext+"\n\n[학생 질문]\n"+q;
  const loading=hw3AiAdd("bot","HW3 원문과 해설을 확인하고 있습니다…");
  try{
   const res=await fetch(HW3_AI_API.replace(/\/$/,"")+"/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:contextualQuestion,history:history.slice(-10),page:"hw3-problem-learning",source:"homework3_solution"})});
   const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error("HTTP "+res.status+(data.detail?" · "+data.detail:""));
   loading.remove();const answer=data.answer||data.response||"답변을 생성하지 못했습니다.";hw3AiAdd("bot",answer,data.citations||data.sources||[]);
   history.push({role:"assistant",content:answer,citations:data.citations||data.sources||[]});
   if(window.renderMathInElement)renderMath($("#hw3AiChat"));
   $("#hw3AiStatus").textContent="AI 서버 연결됨";
  }catch(e){loading.remove();hw3AiAdd("bot","AI 답변 서버 연결 실패: "+e.message+" · S2D2 AI 백엔드 상태를 확인해야 합니다.")}
  finally{hw3AiSessions.set(key,history);send.disabled=false;send.textContent="질문하기 ↑"}
 };
 form.addEventListener("submit",e=>{e.preventDefault();ask(input.value)});
 input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});
 document.querySelectorAll("[data-ai-prompt]").forEach(b=>b.addEventListener("click",()=>{input.value=b.dataset.aiPrompt;ask(input.value)}));
 $("#hw3AiClose").addEventListener("click",()=>$("#hw3AiSidebar").classList.remove("open"));
 $("#hw3AiOpen").addEventListener("click",()=>$("#hw3AiSidebar").classList.add("open"));
 $("#hw3AiStatus").textContent="S2D2 AI 백엔드 설정됨";
}

function render(){nav();renderLearn();}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{state.tab=b.dataset.tab;render()});
loadDocs().then(render).catch(e=>{app.innerHTML='<section class="panel"><h2>학습 문서 로드 실패</h2><p>'+esc(e.message)+'</p><p class="muted">GitHub 저장소의 EXAM_METHOD 폴더가 배포 경로에 포함되어 있는지 확인하세요.</p></section>'});