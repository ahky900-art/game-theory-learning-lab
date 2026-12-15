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
2i_1=10-\underbrace{[p i_2^L+(1-p)i_2^H]}_{\text{expected investment by Firm 2}}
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
\bar\alpha=\underbrace{p\alpha_H+(1-p)\alpha_L}_{\text{prior-weighted average of }\alpha_H,\alpha_L}
\frac{\partial E[\pi_2]}{\partial x_2}=\bar\alpha-2x_2-\underbrace{E[x_1]}_{\text{expected investment of Partner 1}}=0
Step 5 — Substitute both type-contingent responses
E[x_1]=p\frac{\alpha_H-x_2}{2}+(1-p)\frac{\alpha_L-x_2}{2}
=\frac{\underbrace{p\alpha_H+(1-p)\alpha_L}_{\bar\alpha}-x_2}{2}
x_2=\frac12\left(\bar\alpha-\frac{\bar\alpha-x_2}{2}\right)
\Rightarrow 4x_2=\bar\alpha+x_2\Rightarrow 3x_2=\bar\alpha
\Rightarrow x_2^*=\frac{\bar\alpha}{3}`,check:"해설은 비음수 제약이 유효한 parameter 범위를 별도로 둔다. 범위 밖에서는 corner solution을 다시 계산해야 한다."},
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
\Rightarrow \text{Match at }b_2=b_1\text{ if }v_2>b_1;\quad \text{exit if }v_2<b_1
\text{If }v_2=b_1,\text{ both actions give }0;\text{ matching is allowed by tie-breaking.}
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
\underbrace{w+\frac12(w_M-w)-e}_{U_1(\text{Work})}>
\underbrace{w+\frac14(w_M-w)}_{U_1(\text{Shirk})}
\Rightarrow \frac14(w_M-w)>e
\Rightarrow w_M-w>4e`,check:"동률 output에서는 공정한 동전 던지기이므로 승진확률은 1/2이다."}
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
const addedHomework={"HW1":"## Q1. Dominance / BR / Pareto\n\n### Full Solution\n\n(a) Players 1,2; actions U,D and L,R. Matrix: UL=(5,5), UR=(-8,8), DL=(-7,-9), DR=(0,0).\n(b–c) R strictly dominates L: 8>5, 0>-9. Player 1 has no dominant action in original game; after deleting L, D dominates U. Thus no dominant-action equilibrium in original game; iterated elimination gives DR.\n(d–f) Let p=P(U), q=P(L).\n$u_1=\\underbrace{p[5q-8(1-q)]}_{U}+\\underbrace{(1-p)(-7q)}_{D}$\n$u_1=(20q-8)p-7q$\n$BR_1:q>2/5\\Rightarrow p=1;\\ q<2/5\\Rightarrow p=0$\nAt equality any p. \n$u_2=q[5p-9(1-p)]+(1-q)8p=(6p-9)q+8p$\nSince 6p−9<0, q=0; hence p=0. Unique NE DR.\n(g–h) UL and UR are Pareto efficient. Set p=1,q=1/2: payoff (−1.5,6.5), on efficient segment between UL and UR. Other outcomes lie below this supporting line.\n\n\n### 상세 전개 / Line-by-line\n\n### (a)–(c) 지배전략 판정 / Dominance\nPlayer 1은 상대가 L일 때 U의 5와 D의 −7을 비교한다. 상대가 R이면 −8과 0을 비교한다. 선택이 바뀌므로 지배전략이 없다. Player 2는 U일 때 8>5, D일 때 0>−9이므로 항상 R이다. L 제거 후 D가 남는다. 원래 게임의 지배전략 균형과 반복 제거 결과를 구별한다.\n### (d) 기대보수 전개\n$u_1=p(5q-8+8q)-7q+7pq$\n$=13pq-8p-7q+7pq=20pq-8p-7q$\np의 계수가 양수면 p=1, 음수면 p=0, 0이면 모든 p가 최적이다.\n$u_2=q(5p-9+9p)+8p-8pq$\n$=14pq-9q+8p-8pq=(6p-9)q+8p$\np≤1이므로 6p−9≤−3. 따라서 q=0.\n### (e)–(f) 균형 검산\nq=0을 첫 BR에 대입하면 20q−8=−8이므로 p=0. DR에서 P1 일탈은 −8, P2 일탈은 −9로 모두 손해다.\n### (g)–(h) Pareto\nUL은 DL과 DR보다 두 보수가 높다. UR은 P2 보수가 8로 최대다. p=1이면 u1=13q−8,u2=8−3q. q=1/2를 넣으면 −1.5,6.5. 이 선분은 양의 가중합 3u1+13u2=80을 최대화하므로 효율적이다.\n\n\n### 문제 판독 및 검산\n(a) Identify players and action sets: 누가 어떤 행동을 선택하는가? (b) Dominant action: 상대 행동마다 같은 전략이 우월한가? (c) Dominant-action equilibrium: 양쪽 모두 지배전략을 갖는가? (d) Best response: 상대 확률에 따른 최적 선택을 구하라. (e–f) Pure/mixed NE: 상호 최적반응을 찾으라. (g–h) Pareto: 두 사람의 보수가 동시에 개선될 수 있는가?\n순수전략 검산: UL에서 P2는 R로 바꾸면 5→8. UR에서 P1은 D로 바꾸면 −8→0. DL에서 P1은 U로 바꾸면 −7→5. DR만 일탈 유인이 없다. 혼합균형을 구할 때 P2의 L 확률이 0으로 강제되므로 내부 혼합균형은 없다. Pareto 검사는 NE 검사와 달리 두 사람의 동시 전략 변경도 허용한다.\n\n### Exam Solution\n\n$BR_2:q=0,\\quad BR_1(0):p=0$\n$NE=(D,R),\\quad u=(0,0)$\nNo original dominant-action equilibrium. Pareto: UL, UR; mixed example p=1,q=1/2.\n\n## Q2. Iterated elimination / mixed NE\n\n### Full Solution\n\n(a) Matrix rows T,M,B: (4,3),(5,1),(1,2); (2,0),(3,4),(0,0); (1,1),(0,1),(2,3). T strictly dominates M (4>2,5>3,1>0). After deleting M, R strictly dominates column M (2>1,3>1).\n(b) Remaining TL=(4,3), TR=(1,2), BL=(1,1), BR=(2,3). Mutual BR: TL, BR.\nLet p=P(T), q=P(L).\n$u_1=p(4q+1-q)+(1-p)(q+2-2q)$\n$=p(4q-1)+2-q$\n$u_2=q(3p+1-p)+(1-q)(2p+3-3p)$\n$=q(3p-2)+3-p$\nIndifference: 4q−1=0, 3p−2=0. Thus q=1/4,p=2/3. Substitute: u1=7/4,u2=7/3. Submitted answer swaps probabilities and misstates BR payoff.\n\n\n### 상세 전개 / Line-by-line\n\n### (a) 제거 순서\n행 M의 첫 번째 보수 2,3,0은 T의 4,5,1보다 모두 작다. 행 M 제거 후 열 M의 두 번째 보수 1,1은 R의 2,3보다 작다.\n### (b) 혼합전략 계산\n$u_1=p(1+3q)+(1-p)(2-q)$\n$=p+3pq+2-q-2p+pq$\n$=(4q-1)p+2-q$\n$u_2=q(1+2p)+(1-q)(3-p)$\n$=q+2pq+3-p-3q+pq$\n$=(3p-2)q+3-p$\nP1 무차별 조건은 상대 확률 q를 결정하고 P2 조건은 p를 결정한다.\n$4q=1,\\quad3p=2$\n$u_1=2-1/4=7/4,\\quad u_2=3-2/3=7/3$\n순수 NE는 TL과 BR이다. BR의 보수는 원래 행렬에서 (2,3)이다.\n\n\n### 문제 판독 및 검산\nIteratively eliminate: 한 전략을 제거한 뒤 남은 행렬에서 다시 비교하라는 의미다. 원래 행렬에서 열 M을 제거하는 것이 아니라 행 M을 먼저 제거한다. 남은 2×2에서 L일 때 P1은 T(4>1), R일 때 B(2>1). T일 때 P2는 L(3>2), B일 때 R(3>1). 따라서 두 순수균형이다. 혼합확률을 검산하려면 P1의 T 보수 1+3/4=7/4, B 보수 2−1/4=7/4를 비교한다. P2의 L 보수 1+4/3=7/3, R 보수 3−2/3=7/3. 양쪽 모두 무차별이다.\n\n### Exam Solution\n\n$T\\succ M,\\quad R\\succ M\\text{ after deletion}$\n$4q-1=0,\\quad3p-2=0$\n$NE: TL,\\ BR,\\ (p,q)=(2/3,1/4)$\nPayoffs (4,3), (2,3), (7/4,7/3).\n\n## Q3. Inequalities\n\n### Full Solution\n\nMatrix TL=(a,b), TR=(c,d), BL=(e,f), BR=(g,h).\n(a) Strict dominance: compare each player's own payoff holding opponent fixed: a>e,c>g,b>d,f>h.\n(b) NE only checks unilateral deviations from TL: a≥e,b≥d.\n(c) Pareto efficiency: no other outcome weakly improves both and strictly improves one. For each (x,y) in {(c,d),(e,f),(g,h)}, require a>x OR b>y OR (a=x and b=y). Submitted condition is overly restrictive.\n(d) Strict dominant equilibrium implies NE because every unilateral deviation lowers payoff.\n\n\n### 상세 전개 / Line-by-line\n\n### (a)–(d) 부등식 읽는 법\nStrict dominance는 상대의 모든 행동에 대해 자신의 보수를 비교한다. NE는 해당 균형점에서 한 사람만 바꾼 경우를 비교한다. Pareto는 두 사람이 함께 바꾸는 결과도 비교한다. 예를 들어 TR이 TL을 지배하려면 c≥a,d≥b이고 적어도 하나가 엄격해야 한다. 이를 부정하면 a>c 또는 b>d 또는 두 보수가 동일하다는 조건이 된다. BL, BR에도 같은 검사를 반복한다.\n\n\n### 문제 판독 및 검산\n(a) Strict dominance: 상대의 행동이 어느 열이든 T가 B보다 유리해야 한다. P2도 어느 행이든 L이 R보다 유리해야 한다. (b) NE: TL에서 한 사람만 바꾸는 두 결과 BL,TR을 검사한다. BR은 두 사람이 동시에 바꾸는 결과라 NE 조건에 포함되지 않는다. (c) Pareto: BR까지 포함해 검사한다. 예를 들어 TL=(5,5), TR=(6,4)라면 TR은 P1을 개선하지만 P2를 악화시키므로 TL을 지배하지 않는다. (d) 지배전략 조건에서 해당 균형점의 두 부등식만 취하면 NE 조건이 된다. 역은 성립하지 않는다.\n\n### Exam Solution\n\n$a>e,\\ c>g,\\ b>d,\\ f>h$\n$NE:\\ a\\ge e,\\ b\\ge d$\nPareto: exclude every dominating outcome. Dominance implies NE.\n\n## Q4. Matching pennies\n\n### Full Solution\n\nLet p=P1(H), q=P2(H). HH,TT=(-1,1); HT,TH=(1,-1).\n$u_1=p(1-2q)+(1-p)(2q-1)$\n$=(2-4q)p+2q-1$\nBR1 p=1 if q<1/2, p=0 if q>1/2, any p at equality.\n$u_2=(4p-2)q+1-2p$\nBR2 q=1 if p>1/2, q=0 if p<1/2, any q at equality. Graph intersection: (1/2,1/2). No pure NE.\n\n\n### 상세 전개 / Line-by-line\n\n### Step 1 — 무차별 조건\n$EU_1(H)=-q+(1-q)=1-2q$\n$EU_1(T)=q-(1-q)=2q-1$\n$1-2q=2q-1\\Rightarrow4q=2$\n$EU_2(H)=p-(1-p)=2p-1$\n$EU_2(T)=-p+(1-p)=1-2p$\n$2p-1=1-2p\\Rightarrow4p=2$\n그래프에서 가로축 p, 세로축 q로 놓으면 P1 BR은 q=1/2에서 수평 연결, P2 BR은 p=1/2에서 수직 연결이다. 교점은 (1/2,1/2). 각 순수 결과에서는 패자가 일탈하므로 순수 NE가 없다.\n\n\n### 문제 판독 및 검산\nFind NE graphically: 각자의 최적반응을 같은 좌표에 그려 교점을 찾으라는 뜻이다. q=0이면 P1은 H, q=1이면 T를 선택한다. p=0이면 P2는 T, p=1이면 H를 선택한다. q=1/2에서 P1은 모든 p에 무차별, p=1/2에서 P2는 모든 q에 무차별이다. 교점에서 HH,HT,TH,TT의 확률은 각각 1/4이다. P1 기대보수는 (−1+1+1−1)/4=0, P2도 0이다.\n\n### Exam Solution\n\n$2-4q=0,\\quad4p-2=0$\n$p^*=q^*=1/2,\\quad u_1=u_2=0$","HW2":"## Q1. Asymmetric Cournot\n\n### Full Solution\n\nDemand P=a−q1−q2. Costs cq1² and 100+cq2 (fixed cost sunk for quantity decision).\n$\\pi_1=(a-q_1-q_2)q_1-cq_1^2$\n$\\pi_2=(a-q_1-q_2-c)q_2-100$\nFOC: a−q2−2(1+c)q1=0; a−c−q1−2q2=0. SOC: −2(1+c),−2.\n$BR_1=\\max(0,(a-q_2)/(2(1+c)))$\n$BR_2=\\max(0,(a-c-q_1)/2)$\nSubstitute q2 into first:\n$4(1+c)q_1=2a-(a-c-q_1)$\n$(3+4c)q_1=a+c$\n$q_1=(a+c)/(3+4c),\\quad q_2=(a-c-q_1)/2$\nIf a−c≤a/[2(1+c)], corner q2=0,q1=a/[2(1+c)]. Assume a>0,c≥0; entry decision not modeled.\n\n\n### 상세 전개 / Line-by-line\n\n### Step 1 — 목적함수 전개\n$\\pi_1=\\underbrace{aq_1-q_1^2-q_1q_2}_{\\text{revenue}}-\\underbrace{cq_1^2}_{\\text{cost}}$\n$=aq_1-(1+c)q_1^2-q_1q_2$\nq2는 상대 전략이므로 고정한다.\n$\\partial_{q_1}\\pi_1=a-2(1+c)q_1-q_2$\n$\\partial^2_{q_1}\\pi_1=-2(1+c)<0$\n$\\pi_2=aq_2-q_1q_2-q_2^2-cq_2-100$\n$\\partial_{q_2}\\pi_2=a-q_1-2q_2-c,\\quad \\partial^2_{q_2}\\pi_2=-2$\n고정비 100은 미분하면 0이다.\n### Step 2 — 연립\n$2(1+c)q_1=a-(a-c-q_1)/2$\n$4q_1+4cq_1=a+c+q_1$\n$(3+4c)q_1=a+c$\n$q_2=\\frac{(a-c)(3+4c)-(a+c)}{2(3+4c)}$\n$=\\frac{2a+4ac-4c-4c^2}{2(3+4c)}$\n내부해 q2가 음수이면 q2=0으로 두고 q1의 BR을 다시 계산한다. \n\n\n### 경계해와 수치 검산\n예시(설명용): a=10,c=1이면 q1=11/7, q2=(9−11/7)/2=26/7. 첫 BR은 (10−26/7)/4=11/7, 두 번째 BR은 (9−11/7)/2=26/7로 일치한다. 내부해 조건은 a−c>a/[2(1+c)]이다. 이를 만족하지 않으면 q2=0, q1=a/[2(1+c)]에서 기업2의 한계이윤 a−c−q1≤0을 확인한다. 고정비가 회피 가능한 진입비라면 별도의 진입 결정이 필요하다.\n\n### Exam Solution\n\n$2(1+c)q_1=a-q_2,\\quad2q_2=a-c-q_1$\n$q_1^*=(a+c)/(3+4c),\\ q_2^*=(a-c-q_1^*)/2$\nCheck nonnegativity; otherwise q2=0.\n\n## Q2. Resource sharing\n\n### Full Solution\n\nLet Y=sum x_i, capacity C. Payoff x_i max(1−Y/C,0).\nFor Y<C:\n$u_i=x_i(1-(x_i+Y_{-i})/C)$\n$\\partial u_i/\\partial x_i=1-(2x_i+Y_{-i})/C=0$\n$x_i=C-Y,\\quad Y=N(C-Y)$\n$Y=NC/(N+1),\\quad x_i=C/(N+1)$\nEach payoff C/(N+1)². Cooperative symmetric choice x=C/(2N) yields C/(4N), larger for N>1.\nCorrection: overloaded profiles with every Y_{−i}≥C are also NE (all deviations give zero); SOC alone cannot exclude them.\n\n\n### 상세 전개 / Line-by-line\n\n### Step 1 — 자신의 전략만 미분\n$u_i=x_i-\\frac{x_i^2}{C}-\\frac{x_iY_{-i}}{C}$\n$u_i'=1-\\frac{2x_i+Y_{-i}}C,\\quad u_i''=-2/C$\n$2x_i+Y_{-i}=C$\nY=x_i+Y_{-i}이므로 x_i+Y=C. 모든 i에 대해 합하면 Y+NY=NC.\n### Step 2 — 사회적 최적\n$W=Y(1-Y/C),\\quad W'=1-2Y/C$\n$Y^*=C/2,\\quad W^*=C/4$\n대칭 배분이면 개인 보수 C/(4N). 비교: (N+1)^2−4N=(N−1)^2≥0. 과부하에서는 다른 사람의 합만으로 용량을 초과하는지 확인해야 한다.\n\n\n### 수치 검산\n설명용 C=100,N=4이면 각자 20, 총 80, 성공률 0.2, 개인 보수 4다. 협력 시 각자 12.5, 총 50, 성공률 0.5, 개인 보수 6.25다. 개인이 20에서 21로 늘리면 다른 사람 합 60이므로 21×0.19=3.99로 감소한다. 반대로 협력점에서 혼자 13.5로 늘리면 13.5×0.49=6.615로 증가한다. 사회적 최적과 NE가 다른 이유다.\n\n### Exam Solution\n\n$x_i=C-Y,\\quad Y=NC/(N+1)$\n$u_i^{NE}=C/(N+1)^2<C/(4N)\\quad(N>1)$\nOverload NE if all Y_{−i}≥C.\n\n## Q3. Lemke–Howson\n\n### Full Solution\n\nMatrix A rows (0,6),(2,5),(3,3); B rows (1,0),(0,2),(4,3).\nLabel 1–3 = row actions; 4–5 = column actions. Missing label starts path; alternate polytopes dropping duplicated label until completely labeled. Source pp.6–11 traces origin → (0,1,0) → column (0,1) → row (2/3,1/3,0) → column (1/3,2/3). Check row indifference: 6(2/3)=2(1/3)+5(2/3)=4; row3=3. Column payoffs 2/3 each.\nSecond equilibrium row (0,1/3,2/3), column (2/3,1/3): row2=row3=3; column payoffs 8/3 each. Third pure row3,column1: (3,4). Standard LH finds one equilibrium per path, not guaranteed enumeration of all equilibria.\n\n\n### 상세 전개 / Line-by-line\n\n### Step — 라벨의 의미\n행 전략 라벨은 x_i=0 또는 해당 행 보수 제약이 binding일 때 붙는다. 열 라벨도 같은 방식이다. 완전 라벨링은 양의 확률을 부여한 전략이 모두 최대 보수를 얻음을 뜻한다. 첫 균형에서 행 보수는 4,4,3이고 열 보수는 2/3,2/3이다. 두 번째 균형에서 행 보수는 2,3,3이고 열 보수는 8/3,8/3이다. 순수 균형에서는 행3과 열1이 상호 BR이다. 경로 하나만 찾았다고 전체 균형을 찾은 것은 아니다.\n\n\n### 두 번째 균형 도출\n행2와 행3을 혼합한다면 열1 확률 q에 대해 행2 보수 2q+5(1−q)=5−3q, 행3 보수 3이다. 같게 두면 q=2/3. 행2 확률 p에 대해 열1 보수 4(1−p), 열2 보수 2p+3(1−p)=3−p. 같게 두면 4−4p=3−p, p=1/3. 사용하지 않는 행1의 보수는 6(1−2/3)=2로 3보다 작다. 따라서 지지집합 밖의 전략도 검증된다.\n\n### Exam Solution\n\n$((2/3,1/3,0),(1/3,2/3))$\n$((0,1/3,2/3),(2/3,1/3)),\\quad((0,0,1),(1,0))$\nDrop label → pivot → duplicate label → pivot → complete labels.\n\n## Q4. LCP / simplex pivot\n\n### Full Solution\n\nUse normalized polytopes Ay≤1, B^Tx≤1, x,y≥0. Slacks r=1−Ay, s=1−B^Tx. Complementarity x_i r_i=0, y_j s_j=0.\n$r_1=1-6y_2,\\ r_2=1-2y_1-5y_2,\\ r_3=1-3y_1-3y_2$\n$s_1=1-x_1-4x_3,\\ s_2=1-2x_2-3x_3$\nStart x=y=0. Enter x2: s2 leaves at x2=1/2. Enter y2: ratios 1/6,1/5,1/3; r1 leaves at y2=1/6. Enter x1: s1 leaves at x1=1. Enter y1: r2=(1/6)−2y1 reaches zero at 1/12 before r3=(1/2)−3y1. Complete labels.\n$x=(1,1/2,0),\\ y=(1/12,1/6)$\nNormalize each vector by its sum: (2/3,1/3,0),(1/3,2/3). No artificial objective needed.\n\n\n### 상세 전개 / Line-by-line\n\n### Pivot 상세\nx2 진입: s2=1−2x2≥0이므로 x2≤1/2. y2 진입: r1=1−6y2, r2=1−5y2,r3=1−3y2. 최소 양의 비율 1/6에서 r1=0.\nx1 진입: s1=1−x1이므로 x1=1. y1 진입: y2=1/6을 고정하면 r2=1/6−2y1,r3=1/2−3y1. 각각 한계 1/12,1/6이므로 r2가 먼저 0.\n$\\sum x=3/2,\\quad\\sum y=1/4$\n$p_1=1/(3/2)=2/3,\\quad p_2=(1/2)/(3/2)=1/3$\n$q_1=(1/12)/(1/4)=1/3,\\quad q_2=(1/6)/(1/4)=2/3$\n\n\n### 상보성 검산\n최종 r=(0,0,1/4), s=(0,0)이다. x1,x2는 양수이므로 대응 r1,r2가 0이어야 한다. x3=0이므로 r3가 양수여도 된다. y1,y2가 양수이므로 s1,s2가 0이어야 한다. 모든 곱이 0이고 모든 변수가 비음수이므로 완전 라벨링 조건을 만족한다. 정규화는 확률 합을 1로 만드는 단계이지 추가 최적화가 아니다.\n\n### Exam Solution\n\n$x_2=1/2\\to y_2=1/6\\to x_1=1\\to y_1=1/12$\n$x/\\sum x=(2/3,1/3,0),\\quad y/\\sum y=(1/3,2/3)$","HW3":"## Q1. Extensive form / SPNE\n\n### Full Solution\n\n(a) P1 strategies AG,AH,BG,BH; P2 CE,CF,DE,DF.\n(b) Matrix rows: AG and AH both (3,8),(3,8),(8,3),(8,3); BG=(5,5),(2,10),(5,5),(2,10); BH=(5,5),(1,0),(5,5),(1,0).\n(c) Mutual BR: (AG,CF),(AH,CF),(BH,CE).\n(d) Backward induction: C over D (8>3); G over H (2>1); F over E given G (10>5); A over B (3>2). Unique SPNE (AG,CF). Off-path choices must also be optimal.\n\n\n### 상세 전개 / Line-by-line\n\n### Step — 전략과 행동 구분\nAG는 첫 노드 A와 나중 노드 G를 모두 지정한 완전 전략이다. 실제 도달하지 않는 노드의 행동도 전략에 포함된다. 각 열에서 P1 첫 보수의 최대값을 표시하고 각 행에서 P2 두 번째 보수의 최대값을 표시한다. 교집합이 NE다. SPNE는 모든 부분게임에서 NE여야 하므로 마지막 노드 G/H와 E/F를 먼저 비교한다. G 선택 시 F의 보수 10이 E의 5보다 높고, 최초 A의 보수 3은 B 경로의 2보다 높다.\n\n\n### 정상형 BR 검산\n열 CE의 P1 보수는 3,3,5,5이므로 BG,BH가 BR이다. CF는 3,3,2,1이므로 AG,AH. DE는 8,8,5,5이므로 AG,AH. DF는 8,8,2,1이므로 AG,AH. 행 AG/AH에서 P2는 CE,CF가 BR이고 BG에서는 CF,DF, BH에서는 CE,DE가 BR이다. 교집합은 AG-CF, AH-CF, BH-CE. AH-CF는 마지막 G/H 선택에서 H가 최적이 아니므로 SPNE가 아니다. BH-CE도 후속 부분게임 최적성이 성립하지 않는다.\n\n### Exam Solution\n\n$C:8>3,\\quad G:2>1,\\quad F:10>5,\\quad A:3>2$\nSPNE=(AG,CF).\n\n## Q2. Entry game\n\n### Full Solution\n\nSource p.3 tree: A chooses Big/Small; B observes, chooses Stay out S, Large L, Minor M. Big payoffs (80,0),(-30,-40),(-30,20); Small (30,0),(-50,60),(-20,30).\n(a–c) A one singleton information set; B two singleton sets; perfect information; two proper subgames.\n(d) B strategy specifies action after both A choices: 9 combinations. After Big, M maximizes 20; after Small, L maximizes 60. A compares −30 vs −50, chooses Big. Checking normal-form BR yields unique NE (Big,(M,L)), also SPNE.\n\n\n### 상세 전개 / Line-by-line\n\n### Step — 전략 조합\nB의 전략은 Big 이후 행동과 Small 이후 행동을 모두 지정한다. (S,S),(S,L),(S,M),(L,S),(L,L),(L,M),(M,S),(M,L),(M,M) 총 9개다. Big 이후 B 보수 0,−40,20 중 20이 최대다. Small 이후 0,60,30 중 60이 최대다. 따라서 A가 예상하는 보수는 Big −30, Small −50이다. A가 Big을 선택한다. NE 검산: Big에서 M은 최적이고 (M,L)에 대해 Big이 최적이다. Small을 선택한 후보는 L 이후 −50을 얻지만 Big으로 바꾸면 최소 −30이므로 NE가 아니다.\n\n\n### 정보구조와 정상형\nPerfect information은 각 의사결정 노드에서 과거 행동을 정확히 관측한다는 의미다. Complete information은 보수와 유형에 대한 지식을 의미하므로 다른 개념이다. B의 전략 (M,L)은 Big을 관측하면 M, Small을 관측하면 L을 실행한다. Big이 실제로 선택되어도 L은 전략의 일부다. 부분게임 두 개는 B의 각 결정 노드에서 시작하며 전체 게임까지 세면 세 개다.\n\n### Exam Solution\n\n$BR_B(Big)=M,\\quad BR_B(Small)=L$\n$-30>-50\\Rightarrow Big$\nNE/SPNE=(Big,(M,L)).\n\n## Q3. Stackelberg / repeated Cournot\n\n### Full Solution\n\nLet A=a−c>0.\n(a) Firm1 leads, firms2,3 simultaneously respond.\n$\\pi_i=(A-q_1-q_2-q_3)q_i$\n$2q_2+q_3=A-q_1,\\quad q_2+2q_3=A-q_1$\nSubtract: q2=q3; each (A−q1)/3.\n$\\pi_1=q_1(A-q_1)/3$\n$\\pi_1'=(A-2q_1)/3=0,\\quad \\pi_1''=-2/3$\nThus q1=A/2,q2=q3=A/6.\n(b) Simultaneous Cournot: 2qi+sum others=A; symmetric qi=A/4, profit A²/16. Collusion total A/2, each A/6, profit A²/12. Deviator faces two A/6:\n$\\pi_D=(2A/3-q_i)q_i,\\quad q_D=A/3,\\quad \\pi_D=A^2/9$\nGrim trigger:\n$\\frac{A^2/12}{1-\\delta}\\ge A^2/9+\\frac{\\delta A^2/16}{1-\\delta}$\nMultiply by 144(1−δ)/A²: 12≥16−16δ+9δ; 7δ≥4. Threshold 4/7.\n\n\n### 상세 전개 / Line-by-line\n\n### Step — 후행자 연립과 선행자 대입\n$2q_2+q_3=A-q_1$\n$q_2+2q_3=A-q_1$\n두 식을 빼면 q2−q3=0. 따라서 3q2=A−q1.\n$\\pi_1=q_1[A-q_1-2(A-q_1)/3]$\n$=q_1(A-q_1)/3=(Aq_1-q_1^2)/3$\n미분하면 (A−2q1)/3=0. q1=A/2, 후행자 각각 A/6.\n### Step — 반복게임\n동시게임에서 대칭 q를 대입하면 4q=A. 담합은 총량 Q를 선택하여 (A−Q)Q 최대화: A−2Q=0. Q=A/2, 각 A/6.\n일탈 시 다른 두 기업 총량 A/3 고정:\n$\\pi_D=(2A/3)q-q^2,\\quad \\pi_D'=2A/3-2q$\n$q_D=A/3,\\quad \\pi_D=A^2/9$\n$12\\ge16(1-\\delta)+9\\delta$\n$7\\delta\\ge4$\n미래 처벌의 현재가치가 당장 일탈 이익을 상쇄해야 한다.\n\n\n### 이윤 및 할인율 검산\nStackelberg 총량은 A/2+A/6+A/6=5A/6, 가격-원가는 A/6이다. 선행자 이윤 A²/12, 후행자 각각 A²/36이다. Cournot 총량 3A/4, 가격-원가 A/4, 각 이윤 A²/16이다. 담합 유지가치와 일탈가치의 차이는 A²(7δ−4)/[144(1−δ)]이다. δ=4/7에서 무차별, 그 이상이면 담합 유지가 유리하다. 이는 영구 처벌이 신뢰 가능하고 무한 반복이라는 조건에서 성립한다.\n\n### Exam Solution\n\n$q_1=A/2,\\ q_2=q_3=A/6$\n$\\pi_C=A^2/12,\\ \\pi_D=A^2/9,\\ \\pi_N=A^2/16$\n$\\delta\\ge(\\pi_D-\\pi_C)/(\\pi_D-\\pi_N)=4/7$\n\n## Q4. Hotelling price competition\n\n### Full Solution\n\nStores at x and 1−x, 0≤x<1/2; uniform consumers on [0,1], transport cost c>0. Prices p,q. Interior indifferent consumer:\n$p+c(y-x)=q+c(1-x-y)$\n$y=(q-p+c)/(2c)$\nLet d=c(1−2x). If p−q<−d store1 gets all; if p−q>d store2 gets all. At boundaries ties in outer interval split equally. Interior revenue:\n$R_1=p(q-p+c)/(2c),\\quad R_2=q(p-q+c)/(2c)$\n$q-2p+c=0,\\quad p-2q+c=0$\nCandidate p=q=c. Each earns c/2. A deviation to capture all can approach price c−d=2cx, so candidate is NE iff 2cx≤c/2, i.e. x≤1/4. At boundary price gaps with positive tied mass, undercutting yields profitable jump for the disadvantaged firm; strict exterior cannot be NE because low-price firm can raise price. For x>1/4 no pure price NE under these assumptions. At x=1/2 co-location is separate Bertrand case. (d) Finite repetition of unique stage NE gives unique SPNE when stage NE is unique (including mixed strategies); source's unconditional claim is not justified.\n\n\n### 상세 전개 / Line-by-line\n\n### Step — 무차별 소비자와 수요\n$p+cy-cx=q+c-cx-cy$\n$2cy=q-p+c$\n$D_1=y,\\quad D_2=1-y$\n$R_1=(pq-p^2+cp)/(2c)$\n$R_2=(pq-q^2+cq)/(2c)$\n$q+c-2p=0,\\quad p+c-2q=0$\n첫 식에서 q=2p−c, 두 번째 대입: p+c−4p+2c=0. p=c, q=c.\n### Step — 전역 일탈\n균형 후보 수익 c/2. 상대 가격 c일 때 전체 시장을 얻는 가격은 2cx보다 조금 낮아야 한다. 따라서 일탈 수익의 상한은 2cx. c/2≥2cx이면 x≤1/4. FOC만으로는 이 불연속 일탈을 검증할 수 없다.\n\n\n### 세 구간의 수요 검산\n왼쪽 구간 y≤x에서는 비용 차이가 p−q−d, 중간에서는 p−q+2cy−c, 오른쪽에서는 p−q+d이다. p−q=−d이면 오른쪽 길이 x의 소비자만 무차별이므로 D1=1−x/2. p−q=d이면 왼쪽 길이 x만 무차별이므로 D1=x/2. 예시 c=10,x=.3이면 균형 후보 가격 10, 이윤 5. 가격 5.9로 낮추면 상대와 차이 −4.1<−d=−4이므로 전 시장을 얻어 이윤 5.9>5. 따라서 내부 FOC 해가 NE가 아니다.\n\n### Exam Solution\n\n$y=(q-p+c)/(2c),\\quad BR_1=(q+c)/2,\\ BR_2=(p+c)/2$\n$p=q=c;\\quad c/2\\ge2cx\\Rightarrow x\\le1/4$\nCheck global deviations, not only FOC.\n\n## Q5. Stochastic games / RL\n\n### Full Solution\n\nSource p.9 is a literature summary, not numerical problem. MDP: one agent, state transition; matrix game: multiple agents, one state; stochastic game combines both. \n$Q_i(s,a)=r_i(s,a)+\\gamma\\sum_{s'}P(s'|s,a)V_i(s')$\nThis is explanatory standard notation, not quoted equation. Shapley replaces single-agent max with zero-sum game value; policy iteration extension; minimax-Q learns zero-sum value; Nash-Q uses equilibrium continuation value. Fictitious play estimates opponents' empirical action frequencies; joint action learners model joint actions. Multiple equilibria and nonstationary opponents complicate convergence. Source's broad convergence claims require conditions; do not infer universal convergence.\n\n\n### 상세 전개 / Line-by-line\n\n### Step — 학습 알고리즘 구분\nMDP는 상태 s에서 행동 a를 선택하고 보상과 다음 상태를 받는다. Stochastic game은 여러 사람의 공동 행동이 보상과 전이를 결정한다. Minimax-Q는 상대의 최악 대응을 고려한 게임값을 continuation value로 사용한다. Nash-Q는 단계 게임의 NE 보수를 사용한다. 따라서 복수 NE가 있으면 어떤 균형을 선택할지가 추가 문제다. Fictitious play는 관찰된 행동의 빈도를 추정해 그 분포에 BR을 선택한다. 이 설명은 개념 보강이며 원문 정리의 수렴 정리를 대체하지 않는다.\n\n\n### 개념 예시\n설명용: 두 기업이 매 기간 생산량을 결정하고 시장 수요 상태가 호황/불황으로 변한다고 하자. 단일 기업만 결정하면 MDP, 상태 변화 없이 두 기업이 한 번 결정하면 matrix game, 두 기업의 행동과 상태 전이가 모두 존재하면 stochastic game이다. 상대 정책이 학습 중 변하면 같은 행동의 미래 가치도 변하므로 단일 에이전트의 정상 환경 가정이 깨질 수 있다.\n\n### Exam Solution\n\nMDP + matrix game = stochastic game. Shapley/minimax-Q: zero-sum. Nash-Q: equilibrium value. Fictitious play: empirical opponent strategy. Convergence is conditional.","HW4":"## Q1. Limited buyback / newsvendor\n\n### Full Solution\n\nDemand X≥0, order q, salvage zero, refund w+c_R for up to δq unsold units (as used in submitted payoff). \n(a) Let S=E[min(q,X)], I=q−S, C=E[min((q−X)^+,δq)].\n$C(q)=\\underbrace{\\delta q F((1-\\delta)q)}_{\\text{capped refund}}+\\int_{(1-\\delta)q}^{q}(q-x)f(x)dx$\n$C'=F(q)-(1-\\delta)F((1-\\delta)q)$\n(b) Under submitted convention handling cost c_R applies to leftover inventory:\n$\\pi_R=pS+(w+c_R)C-c_R I-wq$\n$S'=1-F(q),\\quad I'=F(q)$\n$0=p(1-F(q))+(w+c_R)C'-c_RF(q)-w$\n$w=\\frac{p(1-F(q))+c_R(C'-F(q))}{1-C'}$\n(c) SOC: −(p−w)f(q)−(w+c_R)(1−δ)^2 f((1−δ)q)≤0 under w≤p and nonnegative refund; check strictness/boundaries. \n(d) Holding w fixed, greater δ increases compensation and weakly increases optimal profit. If w changes with δ, sign requires total derivative; submitted unconditional assertion not established. Cost/refund signs should be checked against original lecture notation.\n\n\n### 상세 전개 / Line-by-line\n\n### Step — 기대값과 미분\n수요가 (1−δ)q 이하이면 환급 한도 δq에 도달한다. 그 이상 q 이하이면 실제 잔량 q−x를 환급한다. q 이상이면 잔량이 없다.\n$\\frac{d}{dq}[\\delta qF((1-\\delta)q)]=\\delta F((1-\\delta)q)+\\delta q(1-\\delta)f((1-\\delta)q)$\n적분 미분의 하한항은 −δq(1−δ)f((1−δ)q)이므로 상쇄된다.\n$C'=\\delta F((1-\\delta)q)+F(q)-F((1-\\delta)q)$\n$=F(q)-(1-\\delta)F((1-\\delta)q)$\nFOC에서 w 항을 모으면\n$w(1-C')=p(1-F)+c_R(C'-F)$\n분모가 양수일 때 나누어 w를 얻는다. \n\n\n### 환급 한도 검산\nδ=0이면 C=0,C'=0이므로 환급 없는 모형의 FOC가 된다. δ=1이면 C=I,C'=F(q)이고 잔량 전부가 환급된다. 이때 분모 1−F(q)가 0이면 w를 구하는 나눗셈이 불가능하므로 별도 경계조건이 필요하다. 고정 w에서 δ를 늘리면 C가 감소하지 않으므로 모든 q에서 소매 이윤이 약하게 증가한다. 따라서 최대화한 이윤도 감소하지 않는다. w가 함께 바뀌는 경우에는 이 논증을 적용할 수 없다.\n\n### Exam Solution\n\n$C'=F(q)-(1-\\delta)F((1-\\delta)q)$\n$w=[p(1-F)+c_R(C'-F)]/(1-C')$\nFOC + concavity + boundary check. δ increases profit at fixed w.\n\n## Q2. Sandwich / two-part tariff\n\n### Full Solution\n\nP=15−Q/400; costs 2 retailer,1.5 supplier.\n(a–b) Centralized:\n$\\pi=(15-q/400-3.5)q=11.5q-q^2/400$\n$11.5-q/200=0\\Rightarrow q=2300,\\ p=9.25,\\ \\pi=13225$\n(c) Retailer:\n$\\pi_R=(13-w)q-q^2/400,\\quad q=200(13-w)$\nSupplier:\n$\\pi_S=200(w-1.5)(13-w)$\n$\\pi_S'=200(14.5-2w)=0\\Rightarrow w=7.25$\nq=1150,p=12.125.\n(d) πR=3306.25, πS=6612.5, total=9918.75; efficiency=75%, loss=3306.25.\n(e) Set w=1.5, fixed fee F. q=2300; πR=13225−F, πS=F. IR: 6612.5≤F≤9918.75.\n(f) F=7000, retailer keeps 75% revenue.\n$\\pi_R=.75(15-q/400)q-3.5q-7000$\n$7.75-.00375q=0\\Rightarrow q=2066.6667,\\ p=9.8333$\nπR≈1008.33, πS≈12080.56, total≈13088.89. Retailer rejects versus 3306.25; not coordinated. Exact arithmetic corrects submitted rounding.\n\n\n### 상세 전개 / Line-by-line\n\n### Step — 이중 마진\n$\\pi_C=11.5q-q^2/400,\\quad \\pi_C'=11.5-q/200$\nq=2300, 가격=15−2300/400=9.25, 이윤=(9.25−3.5)2300=13225.\n$\\pi_R=(13-w)q-q^2/400$\n$\\pi_R'=13-w-q/200=0$\n$\\pi_S=(w-1.5)200(13-w)$\n$=200(14.5w-w^2-19.5)$\n$\\pi_S'=200(14.5-2w)=0$\nw=7.25, q=1150. 소매 이윤 (12.125−2−7.25)1150=3306.25. 공급 이윤 (7.25−1.5)1150=6612.5.\n### Step — IR\n고정비 F는 주문량 미분에 영향을 주지 않는다. 소매업체는 13225−F≥3306.25, 공급업체는 F≥6612.5. 따라서 두 조건의 교집합이 계약 가능 영역이다.\n\n\n### 수익배분 계약 검산\n소매업체의 매출은 pq, 배분 후 매출은 .75pq이다. 비용은 3.5q와 고정비 7000이다. 목적함수 전개: 7.75q−.001875q²−7000. FOC 7.75−.00375q=0, SOC −.00375<0. 공급업체는 도매 마진이 0이므로 .25pq+7000을 얻는다. 두 이윤을 합하면 내부 이전지급이 상쇄되어 (p−3.5)q가 된다. 소매업체 이윤이 기존 3306.25보다 낮으므로 자발적 계약이 아니다.\n\n### Exam Solution\n\n$q_C=2300,\\ p_C=9.25,\\ \\pi_C=13225$\n$w_D=7.25,\\ q_D=1150,\\ \\eta=.75$\n$w=1.5,\\quad6612.5\\le F\\le9918.75$\nRevenue share case q=2066.67≠2300; retailer rejects.\n\n## Q3. Hotdog / revenue sharing\n\n### Full Solution\n\nDemand f(x)=2x/10000, 0≤x≤100; p=2450,w=500,c=200,v=50, fixed permit K=100000. Follow submitted per-order payment convention (wording says per sold unit, which is ambiguous).\n$F(q)=q^2/10000,\\quad S(q)=q-q^3/30000,\\ I=q^3/30000$\n(a) πR=1950q−.08q³−100000. FOC 1950−.24q²=0; q=90.1388. πR≈17180.42, πS=300q≈27041.63.\n(b) πC=2250q−.08q³−100000. FOC 2250−.24q²=0; qC≈96.8246.\n(c) If revenue including salvage shared, retailer keeps φ=.7,w'=100:\n$\\pi_R=(2450\\phi-w')q-.08\\phi q^3-K$\n$q^2=(2450\\phi-w')/(.24\\phi)$\nq≈98.05, not coordinated; retailer profit below baseline.\n(d) Coordination requires w'=φc; w'=50 implies φ=.25. At qC retailer profit=.25(πC+K)−K<0, below outside option. Thus quantity coordination possible, voluntary participation not possible without extra transfer. Submitted φ interval is not compatible with coordination condition.\n\n\n### 상세 전개 / Line-by-line\n\n### Step — 수요 적분\n$S(q)=\\int_0^q xf(x)dx+q(1-F(q))$\n$=\\frac{2q^3}{30000}+q-\\frac{q^3}{10000}=q-\\frac{q^3}{30000}$\n$I=q-S=q^3/30000$\n$\\pi_R=2450S+50I-500q-100000$\n$=1950q-2400q^3/30000-100000$\n$\\pi_R'=1950-.24q^2=0$\n중앙집중에서는 도매가 500 대신 실제 원가 200을 사용한다. 따라서 2250−.24q²=0.\n### Step — 조정 조건\n$\\pi_R'=\\phi(2450-.24q^2)-w'$\n$\\pi_C'=2450-.24q^2-c$\n두 FOC가 같은 주문량을 주려면 w'=φc. 그러나 수량 조정과 계약 수락은 별개다. 고정 허가비를 포함한 소매 이윤이 기존 이윤 이상인지 따로 확인한다.\n\n\n### 수량과 참여제약 검산\nq는 0~100 범위에서 계산한다. 소매업체 SOC는 −.48q이므로 양의 q에서 음수다. 중앙집중 q=√9375≈96.8246을 대입하면 총이윤은 2250q−.08q³−100000이다. q³=9375q이므로 .08q³=750q, 총이윤=1500q−100000≈45236.88. φ=.25일 때 소매 이윤=.25×145236.88−100000≈−63690.78. 조정된 수량은 사회적 최적이지만 소매업체는 계약을 거절한다. 추가 이전지급을 허용해야 참여제약을 충족할 수 있다.\n\n### Exam Solution\n\n$F(q^*)=(p-w)/(p-v),\\quad q_D=90.14,\\ q_C=96.82$\n$w'=\\phi c\\Rightarrow\\phi=.25\\ (w'=50)$\nQuantity coordination yes; retailer IR fails.\n\n## Q4. Sales rebate contract\n\n### Full Solution\n\nProblem specifies rebate on units SOLD above t, not units ORDERED. Corrected derivation (submitted answer uses q−t).\n$B(q)=E[(\\min(q,X)-t)^+]$\nFor q≤t, B=0. For q>t:\n$B(q)=\\int_t^q(1-F(z))dz,\\quad B'=1-F(q)$\n$\\pi_R=pS+vI-wq+rB,\\quad\\pi_S=(w-c)q-rB$\nCentral FOC: (p−v)(1−F(q_C))+v−c=0.\nFor q>t retailer FOC:\n$(p-v+r)(1-F(q))+v-w=0$\nCoordination at qC requires w=c+r(1−F(qC)). Need qC>t, concavity within each region, compare maximum below t with qC (kink can create competing maximum).\nVoluntary participation:\n$\\pi_S(q_C)\\ge\\pi_S^D,\\quad\\pi_R(q_C)\\ge\\pi_R^D$\nTotal profit equals centralized profit; test feasible r,t and global BR. No universal impossibility follows from submitted order-based formula.\n\n\n### 상세 전개 / Line-by-line\n\n### Step — 판매량 기준 리베이트\n실제 판매량 min(q,X)가 t보다 작으면 보너스는 0이다. q>t이면 기대 초과 판매량은 생존함수 적분이다.\n$B(q)=\\int_t^q P(X>z)dz$\n$B'(q)=1-F(q)$\n$S'=1-F(q),\\quad I'=F(q)$\n$\\pi_R'=p(1-F)+vF-w+r(1-F)$\n$=(p-v+r)(1-F)+v-w$\n중앙집중 FOC에서 (p−v)(1−F(qC))+v=c. 이를 대입하면 소매 FOC는 c+r(1−F(qC))−w=0.\nq≤t에서는 리베이트가 없으므로 기존 newsvendor FOC를 사용한다. 두 구간의 후보와 경계 t에서 이윤을 비교한 후 양측 IR을 확인한다.\n\n\n### 임계값과 전역 최적 검산\n리베이트가 판매량 기준이면 수요가 낮은 날에는 주문량이 t보다 많아도 지급되지 않는다. q≤t에서 후보 q0는 기존 FOC로 구하고 해당 구간에 속하는지 확인한다. q>t에서 후보 q1은 리베이트 포함 FOC로 구한다. q=0,t,q0,q1 및 수요 지지집합의 경계에서 목적함수를 비교한다. 임계점에서 미분값이 위로 뛰므로 두 구간 각각의 SOC가 음수여도 전체 함수가 오목하다고 결론내릴 수 없다. 최종적으로 공급자와 소매자 이윤이 각각 기존 계약 이상인지 확인한다.\n\n### Exam Solution\n\n$B'=1-F(q)\\ (q>t)$\n$w=c+r(1-F(q_C))$\nCheck global BR across threshold and both IR constraints."};
function getExtraSection(hw,q,mode){
  const source=addedHomework[hw]||(hw==="HW5"?hw5Text:hw6Text);
  const parts=source.split(/(?=^## Q\d+\.)/m);
  const part=parts.find(x=>x.trimStart().startsWith("## Q"+q+"."));
  if(!part)return "해당 문제를 찾을 수 없습니다.";
  const examAt=part.search(/^### Exam Solution\s*$/m);
  if(mode==="exam")return examAt>=0?part.slice(examAt):"이 문제의 Exam Solution이 아직 없습니다.";
  return examAt>=0?part.slice(0,examAt):part;
}
function renderLearn(){
  const p=loadProgress(),q=state.q,hw=state.homework;
  const isHW3=hw==="HW3 기존",maxQ=isHW3?8:(hw==="HW5"||hw==="HW3"?5:4);
  if(q>maxQ)state.q=1;
  const activeQ=state.q;
  const title=isHW3?exam[activeQ].type:(hw+" · Question "+activeQ);
  const lesson=isHW3?(state.mode==="full"?markdown(getQ(activeQ)):examHTML(exam[activeQ])):markdown(getExtraSection(hw,activeQ,state.mode));
  app.innerHTML='<div class="homework-switch">'+["HW1","HW2","HW3","HW4","HW5","HW6","HW3 기존"].map(x=>'<button class="btn '+(hw===x?'primary':'')+'" data-hw="'+x+'">'+x+'</button>').join("")+'</div><div class="grid"><aside><div class="muted">'+hw+' · 문제 선택</div>'+Array.from({length:maxQ},(_,i)=>'<button data-q="'+(i+1)+'" class="'+(activeQ===i+1?'active':'')+'">Q'+(i+1)+'</button>').join("")+(isHW3?'<hr><label class="check"><input id="done" type="checkbox" '+(p.done.includes(activeQ)?'checked':'')+'> 이 문제 학습 완료</label>':'')+'</aside><section class="panel"><div class="qtitle"><div><span class="tag">'+hw+' · Q'+activeQ+'</span> <span class="muted">'+esc(title)+'</span></div><div class="mode"><button class="btn '+(state.mode==="full"?"active":"")+'" data-mode="full">Full Solution</button><button class="btn '+(state.mode==="exam"?"active":"")+'" data-mode="exam">Exam Solution</button></div></div><div class="warning">Full Solution은 문제 해석과 풀이 근거를 이해하는 용도, Exam Solution은 Underbrace가 표시된 핵심 수식을 시험장에서 재현하는 용도입니다.</div><div class="doc" id="lesson">'+lesson+'</div></section></div>';
  app.querySelectorAll("[data-hw]").forEach(b=>b.onclick=()=>{state.homework=b.dataset.hw;state.q=1;state.mode="full";render()});
  app.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{state.q=+b.dataset.q;render()});
  app.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{state.mode=b.dataset.mode;render()});
  if(isHW3)$("#done").onchange=ev=>{let x=loadProgress();x.done=ev.target.checked?[...new Set([...x.done,activeQ])]:x.done.filter(v=>v!==activeQ);saveProgress(x)};
  renderMath($("#lesson"));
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
function render(){nav();renderLearn();}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{state.tab=b.dataset.tab;render()});
loadDocs().then(render).catch(e=>{app.innerHTML='<section class="panel"><h2>학습 문서 로드 실패</h2><p>'+esc(e.message)+'</p><p class="muted">GitHub 저장소의 EXAM_METHOD 폴더가 배포 경로에 포함되어 있는지 확인하세요.</p></section>'});