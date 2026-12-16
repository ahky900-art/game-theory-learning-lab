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
let fullText="",quickText="",lineText="",hw5Text="",hw6Text="",hw1OriginalText="",hw2OriginalText="",hw3DashboardText="",hw4DashboardText="";
async function loadDocs(){const [a,b,c,d,e,f,g,h,i]=await Promise.all([fetch("EXAM_METHOD/02_HW3_problem_map.md"),fetch("EXAM_METHOD/03_exam_quick_sheets.md"),fetch("EXAM_METHOD/04_line_by_line_solutions.md"),fetch("EXAM_METHOD/HW5_full_solutions.md?v=20261215-1534",{cache:"no-store"}),fetch("EXAM_METHOD/HW6_full_solutions.md?v=20261215-1534",{cache:"no-store"}),fetch("EXAM_METHOD/HW1_original_full_solutions.md?v=20261215-1547",{cache:"no-store"}),fetch("EXAM_METHOD/HW2_original_full_solutions.md?v=20261215-1547",{cache:"no-store"}),fetch("EXAM_METHOD/HW3_dashboard_full_solutions.md?v=20261216-hw34-deep",{cache:"no-store"}),fetch("EXAM_METHOD/HW4_dashboard_full_solutions.md?v=20261216-hw34-deep",{cache:"no-store"})]);if(!a.ok||!b.ok||!c.ok||!d.ok||!e.ok||!f.ok||!g.ok||!h.ok||!i.ok)throw Error("숙제 학습 문서를 불러오지 못했습니다.");fullText=await a.text();quickText=await b.text();lineText=await c.text();hw5Text=await d.text();hw6Text=await e.text();hw1OriginalText=await f.text();hw2OriginalText=await g.text();hw3DashboardText=await h.text();hw4DashboardText=await i.text();}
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
const addedHomework={"HW1":"## Q1. Dominance / BR / Pareto\n\n### Full Solution\n\n#### (a) Players and action sets — 참여자와 행동집합\n$N=\\{1,2\\},\\quad A_1=\\{U,D\\},\\quad A_2=\\{L,R\\}$\n| P1 / P2 | L | R |\n|---|---|---|\n| U | (5,5) | (-8,8) |\n| D | (-7,-9) | (0,0) |\n#### (b) Dominant actions — 지배전략\nP1의 보수는 각 칸의 첫 숫자다. L을 고정하면 5>−7, R을 고정하면 −8<0. 따라서 P1의 지배전략은 없다.\nP2는 각 칸의 두 번째 숫자를 비교한다. U 고정: 8>5. D 고정: 0>−9. R이 L을 엄격히 지배한다.\n#### (c) Dominant-action equilibrium\n원래 게임에서 두 사람 모두 지배전략을 가져야 한다. P1은 없으므로 해당 균형은 없다. 제출 답안의 DR은 반복 제거 후 결과이며 원래 게임의 지배전략 균형은 아니다.\n#### (d) Best response functions\n$p=\\Pr(U),\\quad 1-p=\\Pr(D),\\quad q=\\Pr(L),\\quad 1-q=\\Pr(R)$\n$EU_1(U)=5q-8(1-q)$\n$=5q-8+8q=13q-8$\n$EU_1(D)=-7q+0(1-q)=-7q$\n$EU_1(U)-EU_1(D)=13q-8+7q=20q-8$\n$20q-8=0\\Rightarrow q=2/5$\n$BR_1(q)=\\begin{cases}0&q<2/5\\\\[0,1]&q=2/5\\\\1&q>2/5\\end{cases}$\n$EU_2(L)=5p-9(1-p)=14p-9$\n$EU_2(R)=8p$\n$EU_2(L)-EU_2(R)=6p-9\\le-3$\n따라서 BR2(p)=0. q=0을 BR1에 넣으면 p=0.\n#### (e) Pure NE / (f) Mixed NE\n$NE=(D,R),\\quad (p,q)=(0,0)$\nP1이 U로 변경하면 −8, P2가 L로 변경하면 −9. 둘 다 기존 0보다 낮다. 내부 혼합 NE는 없다.\n#### (g) Pareto / (h) Mixed outcome\nUL은 DL, DR을 지배한다. UR은 P2 보수 8이 최대라 지배되지 않는다. p=1,q=1/2이면\n$u_1=5/2-8/2=-3/2$\n$u_2=5/2+8/2=13/2$\n이 점은 UL과 UR을 잇는 효율적 선분 위에 있다. \n\n### Exam Solution\n\n$BR_2:q=0,\\quad BR_1(0):p=0$\n$NE=(D,R),\\quad u=(0,0)$\nNo original dominant-action equilibrium. Pareto: UL, UR; mixed example p=1,q=1/2.\n\n## Q2. Iterated elimination / mixed NE\n\n### Full Solution\n\n#### (a) Iterated elimination — 반복 제거\n| P1 / P2 | L | M | R |\n|---|---|---|---|\n| T | (4,3) | (5,1) | (1,2) |\n| M | (2,0) | (3,4) | (0,0) |\n| B | (1,1) | (0,1) | (2,3) |\nStep 1: T와 M의 첫 보수 비교: 4>2,5>3,1>0. M행 삭제.\nStep 2: 남은 T,B행에서 R과 M열의 두 번째 보수 비교: 2>1,3>1. M열 삭제.\n| P1 / P2 | L | R |\n|---|---|---|\n| T | (4,3) | (1,2) |\n| B | (1,1) | (2,3) |\n#### (b) Nash equilibria\n$p=\\Pr(T),\\quad q=\\Pr(L)$\n$EU_1(T)=4q+1(1-q)=1+3q$\n$EU_1(B)=q+2(1-q)=2-q$\n$1+3q=2-q$\n$4q=1\\Rightarrow q=1/4$\n$EU_2(L)=3p+1(1-p)=1+2p$\n$EU_2(R)=2p+3(1-p)=3-p$\n$1+2p=3-p$\n$3p=2\\Rightarrow p=2/3$\n혼합 NE 보수: 1+3/4=7/4, 1+4/3=7/3. 순수 NE는 TL과 BR이다. 제거된 전략은 엄격히 지배되므로 다시 고려할 필요가 없다.\n\n### Exam Solution\n\n$T\\succ M,\\quad R\\succ M\\text{ after deletion}$\n$4q-1=0,\\quad3p-2=0$\n$NE: TL,\\ BR,\\ (p,q)=(2/3,1/4)$\nPayoffs (4,3), (2,3), (7/4,7/3).\n\n## Q3. Inequalities\n\n### Full Solution\n\n#### (a) Dominant strategy conditions\n| | L | R |\n|---|---|---|\n| T | (a,b) | (c,d) |\n| B | (e,f) | (g,h) |\n$a>e,\\quad c>g$\n첫 두 조건은 P1이 상대 선택과 관계없이 T를 선호한다는 뜻이다.\n$b>d,\\quad f>h$\n다음 두 조건은 P2가 항상 L을 선호한다는 뜻이다.\n#### (b) Nash equilibrium conditions\n$u_1(T,L)\\ge u_1(B,L)\\Rightarrow a\\ge e$\n$u_2(T,L)\\ge u_2(T,R)\\Rightarrow b\\ge d$\n#### (c) Pareto efficiency\nTR이 TL을 지배하려면 c≥a,d≥b이고 하나 이상 엄격해야 한다. 이를 부정하면\n$a>c\\ \\lor\\ b>d\\ \\lor\\ (a=c\\land b=d)$\nBL, BR에 대해서도 같은 검사를 수행한다.\n#### (d) Logical implication\n엄격한 지배전략 조건은 NE의 약한 부등식을 포함한다. 따라서 지배전략 균형이면 NE지만 NE라고 지배전략 균형인 것은 아니다.\n\n### Exam Solution\n\n$a>e,\\ c>g,\\ b>d,\\ f>h$\n$NE:\\ a\\ge e,\\ b\\ge d$\nPareto: exclude every dominating outcome. Dominance implies NE.\n\n## Q4. Matching pennies\n\n### Full Solution\n\n#### Step 1. Payoff matrix\n| | H | T |\n|---|---|---|\n| H | (-1,1) | (1,-1) |\n| T | (1,-1) | (-1,1) |\n#### Step 2. Player 1 indifference\n$EU_1(H)=-q+1-q=1-2q$\n$EU_1(T)=q-1+q=2q-1$\n$1-2q=2q-1$\n$2=4q\\Rightarrow q=1/2$\n#### Step 3. Player 2 indifference\n$EU_2(H)=p-(1-p)=2p-1$\n$EU_2(T)=-p+(1-p)=1-2p$\n$2p-1=1-2p$\n$4p=2\\Rightarrow p=1/2$\n#### Step 4. Best-response intersection\n$BR_1(q)=\\begin{cases}1&q<1/2\\\\[0,1]&q=1/2\\\\0&q>1/2\\end{cases}$\n$BR_2(p)=\\begin{cases}0&p<1/2\\\\[0,1]&p=1/2\\\\1&p>1/2\\end{cases}$\n교점은 (1/2,1/2) 하나다. 네 순수 결과에서는 항상 패자가 행동을 바꿀 수 있다.\n\n### Exam Solution\n\n$2-4q=0,\\quad4p-2=0$\n$p^*=q^*=1/2,\\quad u_1=u_2=0$","HW2":"## Q1. Asymmetric Cournot\n\n### Full Solution\n\n#### Step 1. Given / Find\n두 기업은 동시에 생산량을 선택한다. 상대 생산량은 자신의 미분에서 상수다.\n$P=a-q_1-q_2,\\quad C_1=cq_1^2,\\quad C_2=100+cq_2$\n#### Step 2. Firm 1 objective\n$\\max_{q_1\\ge0}\\ \\pi_1=\\underbrace{Pq_1}_{\\text{Revenue}}-\\underbrace{cq_1^2}_{\\text{Cost}}$\n$=(a-q_1-q_2)q_1-cq_1^2$\n$=aq_1-q_1^2-q_1q_2-cq_1^2$\n$=aq_1-(1+c)q_1^2-q_1q_2$\n$\\frac{\\partial\\pi_1}{\\partial q_1}=\\underbrace{a}_{aq_1}-\\underbrace{2(1+c)q_1}_{(1+c)q_1^2}-\\underbrace{q_2}_{q_1q_2}=0$\n$2(1+c)q_1=a-q_2$\n$BR_1=\\max\\{0,(a-q_2)/[2(1+c)]\\}$\n$\\frac{\\partial^2\\pi_1}{\\partial q_1^2}=-2(1+c)<0$\n#### Step 3. Firm 2 objective\n$\\pi_2=(a-q_1-q_2)q_2-100-cq_2$\n$=aq_2-q_1q_2-q_2^2-100-cq_2$\n$\\frac{\\partial\\pi_2}{\\partial q_2}=a-q_1-2q_2-c=0$\n$BR_2=\\max\\{0,(a-c-q_1)/2\\}$\n$\\frac{\\partial^2\\pi_2}{\\partial q_2^2}=-2<0$\n#### Step 4. Simultaneous equations\n$2(1+c)q_1+q_2=a$\n$q_1+2q_2=a-c$\n첫 식을 2배 하고 두 번째 식을 뺀다.\n$4(1+c)q_1+2q_2-q_1-2q_2=2a-(a-c)$\n$(3+4c)q_1=a+c$\n$q_1^*=\\frac{a+c}{3+4c}$\n$q_2^*=\\frac{a-c-(a+c)/(3+4c)}{2}$\n$=\\frac{a+2ac-2c-2c^2}{3+4c}$\n#### Step 5. Feasibility\nq2가 양수인 경우 위 내부해를 사용한다. 아니면 q2=0, q1=a/[2(1+c)]. 고정비 100은 이미 발생했다고 가정한다.\n\n### Exam Solution\n\n$2(1+c)q_1=a-q_2,\\quad2q_2=a-c-q_1$\n$q_1^*=(a+c)/(3+4c),\\ q_2^*=(a-c-q_1^*)/2$\nCheck nonnegativity; otherwise q2=0.\n\n## Q2. Resource sharing\n\n### Full Solution\n\n#### Step 1. Define payoff\n$Y=\\sum_{j=1}^N x_j,\\quad Y_{-i}=\\sum_{j\\ne i}x_j$\n$u_i=\\underbrace{x_i}_{\\text{Sent rate}}\\underbrace{\\max(1-Y/C,0)}_{\\text{Success rate}}$\n#### Step 2. Best response for positive throughput\n$u_i=x_i[1-(x_i+Y_{-i})/C]$\n$=x_i-x_i^2/C-x_iY_{-i}/C$\n$u_i'=1-2x_i/C-Y_{-i}/C=0$\n$2x_i=C-Y_{-i}$\n$BR_i=(C-Y_{-i})/2$\n$u_i''=-2/C<0$\n#### Step 3. Solve NE\n$2x_i+Y_{-i}=C$\n$x_i+Y=C$\n$\\sum_i(x_i+Y)=NC$\n$Y+NY=NC$\n$Y^*=\\frac{NC}{N+1},\\quad x_i^*=\\frac{C}{N+1}$\n$u_i^*=\\frac C{N+1}\\left(1-\\frac N{N+1}\\right)=\\frac C{(N+1)^2}$\n#### Step 4. Cooperative solution\n$W=Y-Y^2/C,\\quad W'=1-2Y/C=0$\n$Y=C/2,\\quad x_i=C/(2N),\\quad u_i=C/(4N)$\n#### Step 5. Overload equilibria\n다른 참여자의 합이 C 이상이면 자신의 어떤 행동으로도 양의 보수를 얻을 수 없다. 모든 i에서 이 조건이 성립하는 과부하 프로필 역시 NE다.\n\n### Exam Solution\n\n$x_i=C-Y,\\quad Y=NC/(N+1)$\n$u_i^{NE}=C/(N+1)^2<C/(4N)\\quad(N>1)$\nOverload NE if all Y_{−i}≥C.\n\n## Q3. Lemke–Howson\n\n### Full Solution\n\n#### Step 1. Construct two polytopes\n$A=\\begin{pmatrix}0&6\\\\2&5\\\\3&3\\end{pmatrix},\\quad B=\\begin{pmatrix}1&0\\\\0&2\\\\4&3\\end{pmatrix}$\n$P=\\{x\\ge0:B^Tx\\le1\\},\\quad Q=\\{y\\ge0:Ay\\le1\\}$\n라벨 1~3은 행 전략, 4~5는 열 전략이다. x_i=0 또는 (Ay)_i=1이면 해당 행 라벨을 얻는다. y_j=0 또는 (B^Tx)_j=1이면 해당 열 라벨을 얻는다.\n#### Step 2. First support: rows 1,2\n$6(1-q)=2q+5(1-q)$\n$6-6q=5-3q$\n$q=1/3$\n$p=2(1-p)$\n$3p=2\\Rightarrow p=2/3$\n행1,2의 보수는 4, 행3은 3. 열 보수는 모두 2/3.\n#### Step 3. Second support: rows 2,3\n$2q+5(1-q)=3$\n$5-3q=3\\Rightarrow q=2/3$\n$4(1-p)=2p+3(1-p)$\n$4-4p=3-p\\Rightarrow p=1/3$\n행1은 2, 행2,3은 3. 열 보수는 모두 8/3.\n#### Step 4. Pure equilibrium\n열1에서 행3 보수 3이 최대이고 행3에서 열1 보수 4가 최대다. 따라서 (row3,col1)도 NE다. 위 지지집합 검산은 LH 경로의 결과를 확인하는 방법이지 경로 자체를 대체하지 않는다.\n\n### Exam Solution\n\n$((2/3,1/3,0),(1/3,2/3))$\n$((0,1/3,2/3),(2/3,1/3)),\\quad((0,0,1),(1,0))$\nDrop label → pivot → duplicate label → pivot → complete labels.\n\n## Q4. LCP / simplex pivot\n\n### Full Solution\n\n#### Step 1. LCP constraints\n$r_1+6y_2=1$\n$r_2+2y_1+5y_2=1$\n$r_3+3y_1+3y_2=1$\n$s_1+x_1+4x_3=1$\n$s_2+2x_2+3x_3=1$\n$x_ir_i=0,\\quad y_js_j=0$\n#### Step 2. Pivot table\n| Enter | Ratio candidates | Leave |\n|---|---|---|\n| x2 | 1/2 | s2 |\n| y2 | 1/6,1/5,1/3 | r1 |\n| x1 | 1 | s1 |\n| y1 | 1/12,1/6 | r2 |\n초기 x=y=0, slack은 모두 1. 첫 pivot에서 x2=1/2. 다음 y2=1/6. 세 번째 x1=1.\n#### Step 3. Last pivot\n$r_2=1-5/6-2y_1=1/6-2y_1$\n$r_3=1-3/6-3y_1=1/2-3y_1$\n$y_1\\le1/12,\\quad y_1\\le1/6$\n작은 비율 1/12에서 r2=0. r3=1/2−3/12=1/4.\n#### Step 4. Normalize\n$x=(1,1/2,0),\\quad y=(1/12,1/6)$\n$p=\\frac{x}{3/2}=(2/3,1/3,0)$\n$q=\\frac{y}{1/4}=(1/3,2/3)$\n양의 확률을 갖는 전략의 slack은 모두 0이다.\n\n### Exam Solution\n\n$x_2=1/2\\to y_2=1/6\\to x_1=1\\to y_1=1/12$\n$x/\\sum x=(2/3,1/3,0),\\quad y/\\sum y=(1/3,2/3)$","HW3":"## Q1. Extensive form / SPNE\n\n### Full Solution\n\n#### (a) Pure strategy sets\nP1은 최초 A/B와 후속 G/H를 각각 지정한다. 2×2=4개. P2는 A 이후 C/D와 B 이후 E/F를 지정한다. 2×2=4개.\n#### (b) Normal form\n| | CE | CF | DE | DF |\n|---|---|---|---|---|\n| AG | (3,8) | (3,8) | (8,3) | (8,3) |\n| AH | (3,8) | (3,8) | (8,3) | (8,3) |\n| BG | (5,5) | (2,10) | (5,5) | (2,10) |\n| BH | (5,5) | (1,0) | (5,5) | (1,0) |\n#### (c) NE\nCE 열에서 BG,BH가 최대, CF 열에서 AG,AH가 최대, DE/DF 열에서 AG,AH가 최대다. AG/AH 행에서 CE,CF가 최대, BG 행에서 CF,DF가 최대, BH 행에서 CE,DE가 최대다. 교집합은 (AG,CF),(AH,CF),(BH,CE).\n#### (d) Backward induction\nStep 1: A 이후 P2는 C(8>3).\nStep 2: B,F 이후 P1은 G(2>1).\nStep 3: B 이후 P2는 F(10>5).\nStep 4: 최초 P1은 A(3>2).\n따라서 SPNE=(AG,CF). 도달하지 않는 부분게임에서도 최적이어야 한다.\n\n### Exam Solution\n\n$C:8>3,\\quad G:2>1,\\quad F:10>5,\\quad A:3>2$\nSPNE=(AG,CF).\n\n## Q2. Entry game\n\n### Full Solution\n\n#### (a) Game tree (text representation)\nA → Big → B: S=(80,0), L=(-30,-40), M=(-30,20).\nA → Small → B: S=(30,0), L=(-50,60), M=(-20,30).\n#### (b) Information sets\nA는 1개, B는 Big/Small 이후 각각 1개로 총 2개다. proper subgame은 2개다.\n#### (c) Perfect information\n각 정보집합은 singleton이다. B는 A의 실제 행동을 알고 선택한다.\n#### (d) Normal form\n| | SS | SL | SM | LS | LL | LM | MS | ML | MM |\n|---|---|---|---|---|---|---|---|---|---|\n| Big | 80,0 | 80,0 | 80,0 | -30,-40 | -30,-40 | -30,-40 | -30,20 | -30,20 | -30,20 |\n| Small | 30,0 | -50,60 | -20,30 | 30,0 | -50,60 | -20,30 | 30,0 | -50,60 | -20,30 |\nBig에 대한 B의 BR은 MS,ML,MM. 그중 A가 Big을 선호하는 것은 ML뿐이다. Small에 대한 B의 BR은 SL,LL,ML이지만 A는 모두 Big을 선호한다. 따라서 유일한 순수 NE=(Big,ML). 역진귀납에서도 Big 이후 M, Small 이후 L이므로 동일한 SPNE다.\n\n### Exam Solution\n\n$BR_B(Big)=M,\\quad BR_B(Small)=L$\n$-30>-50\\Rightarrow Big$\nNE/SPNE=(Big,(M,L)).\n\n## Q3. Stackelberg / repeated Cournot\n\n### Full Solution\n\n#### (a) Stackelberg: follower stage\n$A=a-c,\\quad \\pi_2=(A-q_1-q_2-q_3)q_2$\n$=Aq_2-q_1q_2-q_2^2-q_2q_3$\n$\\partial_{q_2}\\pi_2=A-q_1-2q_2-q_3=0$\n$\\partial_{q_3}\\pi_3=A-q_1-q_2-2q_3=0$\n$2q_2+q_3=A-q_1,\\quad q_2+2q_3=A-q_1$\n$q_2-q_3=0\\Rightarrow q_2=q_3=(A-q_1)/3$\n#### Leader stage\n$\\pi_1=q_1[A-q_1-2(A-q_1)/3]$\n$=q_1(A-q_1)/3$\n$\\pi_1'=(A-2q_1)/3=0$\n$q_1=A/2,\\quad q_2=q_3=A/6$\n#### (b) Cournot and collusion\n$A-q_j-q_k-2q_i=0$\n대칭 q_i=q_j=q_k=q를 대입한다.\n$A-4q=0\\Rightarrow q=A/4$\n$\\pi_N=(A-3A/4)A/4=A^2/16$\n$\\max_Q(A-Q)Q,\\quad A-2Q=0$\n$Q=A/2,\\quad q_C=A/6,\\quad\\pi_C=A^2/12$\n#### Deviation and grim trigger\n$\\pi_D=(A-A/3-q_i)q_i$\n$=2Aq_i/3-q_i^2$\n$2A/3-2q_i=0\\Rightarrow q_i=A/3$\n$\\pi_D=A^2/9$\n$\\underbrace{\\frac{\\pi_C}{1-\\delta}}_{\\text{Cooperate forever}}\\ge\\underbrace{\\pi_D}_{\\text{Deviation now}}+\\underbrace{\\frac{\\delta\\pi_N}{1-\\delta}}_{\\text{Punishment}}$\n$A^2/12\\ge(1-\\delta)A^2/9+\\delta A^2/16$\n$12\\ge16-16\\delta+9\\delta$\n$7\\delta\\ge4\\Rightarrow\\delta\\ge4/7$\n\n### Exam Solution\n\n$q_1=A/2,\\ q_2=q_3=A/6$\n$\\pi_C=A^2/12,\\ \\pi_D=A^2/9,\\ \\pi_N=A^2/16$\n$\\delta\\ge(\\pi_D-\\pi_C)/(\\pi_D-\\pi_N)=4/7$\n\n## Q4. Hotelling price competition\n\n### Full Solution\n\n#### (a) Consumer choice\n$C_1(y)=p+c|y-x|,\\quad C_2(y)=q+c|y-(1-x)|$\n$d=c(1-2x)$\n왼쪽 y≤x: C1−C2=p−q−d. 중간 x<y<1−x: C1−C2=p−q+2cy−c. 오른쪽 y≥1−x: C1−C2=p−q+d.\n$p-q+2cy-c=0$\n$y^*=(q-p+c)/(2c)$\n$D_1=\\begin{cases}1&p-q<-d\\\\1-x/2&p-q=-d\\\\(q-p+c)/(2c)&-d<p-q<d\\\\x/2&p-q=d\\\\0&p-q>d\\end{cases}$\n$R_1=pD_1,\\quad R_2=q(1-D_1)$\n#### (b) Game representation\n두 상점이 동시에 p,q를 선택하고 위 수익함수가 보수다.\n#### (c) Interior NE candidate\n$R_1=p(q-p+c)/(2c)$\n$\\partial_pR_1=(q-2p+c)/(2c)=0$\n$2p=q+c$\n$2q=p+c$\n$4p=2q+2c=p+3c$\n$p=q=c$\n후보 수익은 각각 c/2. 전 시장을 얻는 일탈 가격의 상한은 c−d=2cx다.\n$c/2\\ge2cx\\Rightarrow x\\le1/4$\n따라서 내부 후보는 이 조건에서만 순수 NE다. x>1/4에서는 전 시장 확보 일탈이 유리하다.\n#### (d) Finite repetition\n단계 게임의 NE가 유일하다는 조건에서 마지막 기간부터 역진귀납하여 모든 기간에 그 NE를 반복한다. 단계 게임의 유일성을 먼저 확인해야 한다.\n\n### Exam Solution\n\n$y=(q-p+c)/(2c),\\quad BR_1=(q+c)/2,\\ BR_2=(p+c)/2$\n$p=q=c;\\quad c/2\\ge2cx\\Rightarrow x\\le1/4$\nCheck global deviations, not only FOC.\n\n## Q5. Stochastic games / RL\n\n### Full Solution\n\n#### Step 1. MDP\n$V(s)=\\max_a\\left[r(s,a)+\\gamma\\sum_{s'}P(s'|s,a)V(s')\\right]$\n상태 s에서 단일 의사결정자가 행동 a를 선택한다.\n#### Step 2. Matrix game\n$u_i(a_1,\\ldots,a_n)$\n상태 전이 없이 여러 참여자의 공동 행동이 보수를 결정한다.\n#### Step 3. Stochastic game\n$Q_i(s,\\mathbf a)=r_i(s,\\mathbf a)+\\gamma\\sum_{s'}P(s'|s,\\mathbf a)V_i(s')$\n공동 행동은 현재 보수와 다음 상태에 모두 영향을 준다.\n#### Step 4. Equilibrium operators\nMinimax-Q는 zero-sum 게임의 maxmin 값을, Nash-Q는 단계 게임의 NE 보수를 사용한다. 복수 NE에서는 균형 선택 문제가 생긴다. Fictitious play는 상대의 경험적 행동 빈도에 대한 BR을 선택한다. 위 수식은 제출 답안의 개념을 설명하기 위한 표준 표기이며 원문 직접 인용이 아니다.\n\n### Exam Solution\n\nMDP + matrix game = stochastic game. Shapley/minimax-Q: zero-sum. Nash-Q: equilibrium value. Fictitious play: empirical opponent strategy. Convergence is conditional.","HW4":"## Q1. Limited buyback / newsvendor\n\n### Full Solution\n\n#### (a) Expected compensated units\n$S(q)=E[\\min(q,X)]$\n$=\\int_0^q xf(x)dx+\\int_q^\\infty qf(x)dx$\n$=\\int_0^q xf(x)dx+q[1-F(q)]$\n$I(q)=q-S(q)$\n환급 수량은 수요가 낮으면 δq, 중간이면 q−X, 높으면 0이다. 경계는 q−X=δq에서 X=(1−δ)q.\n$C(q)=\\delta qF((1-\\delta)q)+\\int_{(1-\\delta)q}^q(q-x)f(x)dx$\n#### (b) Retailer optimization\n$\\pi_R=\\underbrace{pS}_{\\text{Sales}}+\\underbrace{(w+c_R)C}_{\\text{Refund}}-\\underbrace{c_R I}_{\\text{Handling}}-\\underbrace{wq}_{\\text{Purchase}}$\n제출 답안처럼 잔량에 handling cost를 부과한다고 가정한다.\n$S'=qf(q)+1-F(q)-qf(q)=1-F(q)$\n$I'=1-S'=F(q)$\n$C'=F(q)-(1-\\delta)F((1-\\delta)q)$\n$pS'+(w+c_R)C'-c_RI'-w=0$\n$w(1-C')=pS'+c_R(C'-I')$\n$w=\\frac{p[1-F(q)]-c_R(1-\\delta)F((1-\\delta)q)}{1-F(q)+(1-\\delta)F((1-\\delta)q)}$\n#### (c) SOC\n$\\pi_R''=(w-p)f(q)-(w+c_R)(1-\\delta)^2f((1-\\delta)q)$\nw<p, w+c_R≥0이면 비양수다. 엄격한 오목성 또는 경계 검사가 필요하다.\n#### (d) Refund generosity\n고정 w에서는 δ 증가가 환급 수량을 늘려 최적 이윤을 감소시키지 않는다. w도 조정한다면 이 결론은 자동으로 성립하지 않는다.\n\n### Exam Solution\n\n$C'=F(q)-(1-\\delta)F((1-\\delta)q)$\n$w=[p(1-F)+c_R(C'-F)]/(1-C')$\nFOC + concavity + boundary check. δ increases profit at fixed w.\n\n## Q2. Sandwich / two-part tariff\n\n### Full Solution\n\n#### (a) Centralized quantity\n$\\max_{q\\ge0}\\pi_C=(15-q/400-2-1.5)q$\n$=11.5q-q^2/400$\n$\\pi_C'=11.5-2q/400=0$\n$q=11.5(200)=2300$\n$p=15-2300/400=9.25$\n#### (b) Centralized profit\n$\\pi_C=(9.25-3.5)2300=13225$\n#### (c) Decentralized equilibrium\n$\\pi_R=(15-q/400-w-2)q$\n$=(13-w)q-q^2/400$\n$13-w-q/200=0\\Rightarrow q(w)=200(13-w)$\n$\\pi_S=(w-1.5)200(13-w)$\n$=200(-w^2+14.5w-19.5)$\n$200(-2w+14.5)=0\\Rightarrow w=7.25$\n$q=200(5.75)=1150,\\quad p=12.125$\n#### (d) Profit comparison\n$\\pi_R=(12.125-7.25-2)1150=3306.25$\n$\\pi_S=(7.25-1.5)1150=6612.5$\n$\\pi_R+\\pi_S=9918.75$\n#### (e) Two-part tariff\nw=1.5 restores q=2300. Fixed fee T does not affect FOC.\n$13225-T\\ge3306.25,\\quad T\\ge6612.5$\n$6612.5\\le T\\le9918.75$\n#### (f) Revenue sharing\n$\\pi_R=.75(15-q/400)q-3.5q-7000$\n$=7.75q-.001875q^2-7000$\n$7.75-.00375q=0\\Rightarrow q=2066.6667$\n$p=9.833333,\\quad \\pi_R\\approx1008.33$\n$\\pi_S=.25pq+7000\\approx12080.56$\n소매업체의 기존 이윤보다 작으므로 IR 위반이다.\n\n### Exam Solution\n\n$q_C=2300,\\ p_C=9.25,\\ \\pi_C=13225$\n$w_D=7.25,\\ q_D=1150,\\ \\eta=.75$\n$w=1.5,\\quad6612.5\\le F\\le9918.75$\nRevenue share case q=2066.67≠2300; retailer rejects.\n\n## Q3. Hotdog / revenue sharing\n\n### Full Solution\n\n#### (a) Retailer expected profit\n$f(x)=2x/10000,\\quad F(x)=x^2/10000$\n$S(q)=\\int_0^q2x^2/10000\\,dx+q(1-q^2/10000)$\n$=2q^3/30000+q-q^3/10000$\n$=q-q^3/30000$\n$I=q-S=q^3/30000$\n$\\pi_R=2450S+50I-500q-100000$\n$=1950q-.08q^3-100000$\n$\\pi_R'=1950-.24q^2=0$\n$q^2=8125\\Rightarrow q=90.1388$\n#### (b) Integrated optimum\n$\\pi_C=2450S+50I-200q-100000$\n$=2250q-.08q^3-100000$\n$2250-.24q^2=0$\n$q^2=9375\\Rightarrow q=96.8246$\n#### (c) Revenue sharing\n소매업체 몫 φ=.7, 도매가 100, 잔존가치도 배분한다고 가정한다.\n$\\pi_R=.7(2450q-.08q^3)-100q-100000$\n$=1615q-.056q^3-100000$\n$1615-.168q^2=0$\n$q=\\sqrt{1615/.168}$\n#### (d) Coordination and IR\n$\\pi_R'=\\phi(2450-.24q^2)-w'$\n중앙집중 최적점에서는 2450−.24q²=200이다.\n$200\\phi-w'=0$\n$w'=50\\Rightarrow\\phi=.25$\n수량은 조정되지만 소매업체 이윤은 약 −63690.78로 기존 계약보다 낮다. 수량 조정과 참여제약을 구분한다.\n\n### Exam Solution\n\n$F(q^*)=(p-w)/(p-v),\\quad q_D=90.14,\\ q_C=96.82$\n$w'=\\phi c\\Rightarrow\\phi=.25\\ (w'=50)$\nQuantity coordination yes; retailer IR fails.\n\n## Q4. Sales rebate contract\n\n### Full Solution\n\n#### Step 1. Define sales rebate\n$B(q)=E[(\\min(q,X)-t)^+]$\nq≤t이면 B=0. q>t이면\n$B(q)=\\int_t^q(x-t)f(x)dx+(q-t)[1-F(q)]$\n$B'(q)=(q-t)f(q)+1-F(q)-(q-t)f(q)$\n$=1-F(q)$\n#### Step 2. Retailer payoff\n$\\pi_R=pS+vI-wq+rB$\n$\\pi_R'=p(1-F)+vF-w+r(1-F)$\n$=(p-v+r)(1-F)+v-w$\n#### Step 3. Centralized optimum\n$\\pi_C=pS+vI-cq$\n$\\pi_C'=(p-v)(1-F)+v-c=0$\n$1-F(q_C)=\\frac{c-v}{p-v}$\n#### Step 4. Coordination\n$0=(p-v)(1-F(q_C))+v-w+r(1-F(q_C))$\n$=c-w+r(1-F(q_C))$\n$w=c+r(1-F(q_C))$\n#### Step 5. Global optimality and IR\nq≤t와 q>t의 후보 및 t를 비교한다. 공급자 이윤은 (w−c)q−rB(q). 두 참여자의 기존 이윤 이상인지 검사한다. 제출 답안의 주문량 기준 q−t와 실제 판매량 기준 B(q)는 다르므로 구분했다.\n\n### Exam Solution\n\n$B'=1-F(q)\\ (q>t)$\n$w=c+r(1-F(q_C))$\nCheck global BR across threshold and both IR constraints."};
function getExtraSection(hw,q,mode){
  const source=hw==="HW1"?hw1OriginalText:hw==="HW2"?hw2OriginalText:hw==="HW3"?hw3DashboardText:hw==="HW4"?hw4DashboardText:hw==="HW5"?hw5Text:hw==="HW6"?hw6Text:addedHomework[hw];
  const parts=source.split(/(?=^## Q\d+\.)/m);
  const part=parts.find(x=>x.trimStart().startsWith("## Q"+q+"."));
  if(!part)return "해당 문제를 찾을 수 없습니다.";
  const examAt=part.search(/^### Exam Solution\s*$/m);
  if(mode==="exam")return examAt>=0?part.slice(examAt):"이 문제의 Exam Solution이 아직 없습니다.";
  const full=examAt>=0?part.slice(0,examAt):part;
  if(hw==="HW5"||hw==="HW6"){
    const v=full.indexOf("### Line-by-line verification");
    if(v>=0){
      const first=full.indexOf("\n");
      return full.slice(0,first)+"\n\n"+full.slice(v).replace("### Line-by-line verification","### 상세 풀이 · Line-by-line verification (2026-12-15)")+"\n\n### 기존 요약 및 문제 조건\n"+full.slice(first,v);
    }
  }
  return full;
}
function renderLearn(){
  const p=loadProgress(),q=state.q,hw=state.homework;
  const isHW3=hw==="HW3 기존",maxQ=(isHW3||hw==="HW1")?8:hw==="HW2"?7:(hw==="HW5"||hw==="HW3"?5:4);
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