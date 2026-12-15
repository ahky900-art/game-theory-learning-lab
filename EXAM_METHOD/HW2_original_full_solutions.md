# HW2 원문 기반 상세 풀이 — Q1~Q7

원문: 사용자가 첨부한 Homework Assignment 2. HW3 기존처럼 **영문 문제 의미 → 목표 → 각 소문항 Step → 식 도출 → 검산 → 시험용 요약**을 사용한다. 풀이에서 \(D\)는 수요, \(q\)는 주문량이다.

## Q1. Sequential investment — normal form, NE, SPNE

### Full Solution
**문제 해석:** P1이 I(투자)/N(미투자), I 후 P2가 A(수락)/R(거절), R이면 P1이 C(계속)/W(철수)를 고른다. 보수는 N: (2,1), I→A: (5,4), I→R→C: (0,0), I→R→W: (1,2).

**(a) Pure strategy set.** 전략(strategy)은 실제로 도달하지 않을 노드에서 무엇을 할지도 미리 지정한다. P1은 두 노드의 행동을 결합해 \(\{(I,C),(I,W),(N,C),(N,W)\}\), P2는 \(\{A,R\}\). N을 택해도 C 또는 W를 포함시키는 이유는 **complete contingent plan**이기 때문이다.

**(b) 정상형 보수행렬**
| P1 \ P2 | A | R |
|---|---|---|
| (I,C) | (5,4) | (0,0) |
| (I,W) | (5,4) | (1,2) |
| (N,C) | (2,1) | (2,1) |
| (N,W) | (2,1) | (2,1) |

**(c) Pure NE.** P2가 A면 P1의 최대 5인 (I,C),(I,W); R이면 최대 2인 (N,C),(N,W). P1이 I를 택할 때 P2는 A의 4가 R의 0 또는 2보다 높다. P1이 N이면 P2 행동은 실제 실행되지 않아 둘 다 최적반응이다. 따라서 네 NE:
$$
\boxed{\{((I,C),A),((I,W),A),((N,C),R),((N,W),R)\}}.
$$

**(d) Backward induction / SPNE.** 마지막 P1 노드: W payoff 1 > C payoff 0 → W. P2 노드: A payoff 4 > R 후 W payoff 2 → A. 시작 P1 노드: I 후 A payoff 5 > N payoff 2 → I. 유일한 \(\boxed{SPNE=((I,W),A)}\), 경로 I→A, 보수 (5,4). Proper subgames는 I 후 P2 노드와 R 후 P1 노드에서 시작한다.

**(e) NE와 SPNE 차이.** ((I,C),A)는 마지막 P1이 C를 선택하겠다고 약속하지만 실제 해당 노드에 오면 W를 택하므로 비신뢰적 위협/계획이다. N을 택하는 다른 두 NE도 P2가 투자 후 R을 택하도록 지정하므로 I 후 하위게임의 균형이 아니다. SPNE는 모든 하위게임에서 NE여야 한다.

### Exam Solution
P1 4가지 complete plans, P2 2가지. Matrix 작성 → 열별 P1 BR, 행별 P2 BR → NE 4개. Backward: \(W(1>0)\rightarrow A(4>2)\rightarrow I(5>2)\); SPNE \(((I,W),A)\).

## Q2. Stackelberg vs Cournot (linear demand)

### Full Solution
**원문:** \(P=100-q_1-q_2\), \(C_1=10q_1\), \(C_2=20q_2\). Stackelberg에서 Firm 1 선행, Firm 2 후행이다.

**(a) 후행기업의 최적반응.**
$$
\pi_2=(P-20)q_2=(80-q_1-q_2)q_2
=(80-q_1)q_2-q_2^2.
$$
$$
\frac{\partial\pi_2}{\partial q_2}=80-q_1-2q_2=0
\Rightarrow q_2=(80-q_1)/2.
$$
\(q_2\ge0\)을 포함하여 \(\boxed{BR_2(q_1)=\max\{0,(80-q_1)/2\}}\). SOC = -2 < 0.

**(b) 선행기업은 BR을 예상한 뒤 최적화.** \(0\le q_1<80\)이면
$$
P=100-q_1-\frac{80-q_1}{2}
=60-\frac{q_1}{2}.
$$
$$
\pi_1=(P-10)q_1=(50-q_1/2)q_1
=50q_1-\frac12q_1^2.
$$
$$
\frac{d\pi_1}{dq_1}=50-q_1=0\Rightarrow \boxed{q_1=50}.
$$
\(q_2=(80-50)/2=15,\ P=100-50-15=35\). \(\pi_1=(35-10)50=1250\), \(\pi_2=(35-20)15=225\). \(q_1\ge80\) 범위는 후발기업 0, 선발기업 이윤 \((90-q_1)q_1\); 이 범위 최대는 \(q_1=80\)의 800이므로 1250보다 낮다.

**(c) Cournot 동시 수량 선택.** 
$$
BR_1(q_2)=\max\{0,(90-q_2)/2\},\quad BR_2(q_1)=\max\{0,(80-q_1)/2\}.
$$
$$
2q_1+q_2=90,\quad q_1+2q_2=80.
$$
\(q_2=90-2q_1\)을 아래에 대입:
$$
q_1+180-4q_1=80\Rightarrow3q_1=100\Rightarrow q_1=100/3.
$$
$$
q_2=90-200/3=70/3,\quad Q=170/3,\quad P=130/3.
$$
$$
\pi_1=(130/3-10)(100/3)=10000/9,\quad
\pi_2=(130/3-20)(70/3)=4900/9.
$$
**(d)** Stackelberg \(Q=65>170/3\), Firm 1 \(1250>10000/9\)이지만 Firm 2 \(225<4900/9\). 선발자의 양산 확대가 후발자의 생산을 위축시켜 선발자 이익을 늘린다.

### Exam Solution
Follower \(q_2=(80-q_1)/2\) (nonnegative). Leader \(\pi_1=50q_1-q_1^2/2\Rightarrow q_1=50,\ q_2=15,\ P=35,\pi=(1250,225)\). Cournot \(2q_1+q_2=90,\ q_1+2q_2=80\Rightarrow(q_1,q_2)=(100/3,70/3)\).

## Q3. Two periods and history-dependent SPNE

### Full Solution
**원래 stage game**
| P1 \ P2 | L | M | R |
|---|---|---|---|
| L | (1,1) | (6,0) | (0,0) |
| M | (0,6) | (4,4) | (0,0) |
| R | (0,0) | (0,0) | (5,5) |

**(a) Stage NE.** 상대 L이면 L의 payoff 1이 M,R의 0보다 높다. 상대 M이면 L의 6이 M의 4보다 높다. 상대 R이면 R의 5가 L,M의 0보다 높다. 양쪽 동일이므로 \(\boxed{(L,L),(R,R)}\). (M,M)는 각 플레이어가 L로 일방 이탈하면 4→6이어서 NE가 아니다.

**(b) 2기 전략:** 1기 (M,M)이면 2기에 (R,R), 그 외 여덟 가지 역사에서는 (L,L). 두 결과는 모두 stage NE이므로 각 2기 하위게임에서 일탈 유인이 없다.

**(c) 1기 결과에 따른 2기 보수 가산.** (M,M)만 (5,5)를 더하고 나머지는 (1,1)를 더한다.
| P1 \ P2 | L | M | R |
|---|---|---|---|
| L | (2,2) | (7,1) | (1,1) |
| M | (1,7) | (9,9) | (1,1) |
| R | (1,1) | (1,1) | (6,6) |

P1의 BR: L열 L(2>1), M열 M(9>7), R열 R(6>1). P2도 대칭. 따라서 \((L,L),(M,M),(R,R)\) 세 순수 NE.

**(d) SPNE 경로:** 1기 (M,M) → 2기 (R,R), 합산 보수 (9,9). 1기에 M에서 L로 혼자 바꾸면 1기 payoff 6+2기 payoff 1=7로 떨어진다. 1기 (M,M)가 stage NE가 아닌데도 2기 조건부 보상 때문에 전체 SPNE의 1기 행동이 될 수 있다.

### Exam Solution
Stage NEs \((L,L),(R,R)\), not \((M,M)\). Continue: after (M,M) → (R,R), otherwise (L,L). Modified matrix \(\begin{smallmatrix}(2,2)&(7,1)&(1,1)\\(1,7)&(9,9)&(1,1)\\(1,1)&(1,1)&(6,6)\end{smallmatrix}\), 1기 NE 세 개. (M,M) 경로 payoff 9 vs unilateral deviation 7.

## Q4. Infinitely repeated Cournot — grim trigger

### Full Solution
대칭 수요 \(P=a-b(q_1+q_2)\), 비용 \(cq_i\). \(A=a-c>0\), \(b>0\)로 표기해 식을 간소화한다. 할인인자 \(0\le\delta<1\).

**Step 1: 협력량.** 총 이윤 \(AQ-bQ^2\) 최대화: \(A-2bQ=0\Rightarrow Q_M=A/(2b)\). 절반씩 \(q_C=A/(4b)\), 각 기업 협력이윤
$$
\pi_C=[A-2b(A/4b)]A/(4b)=A^2/(8b).
$$

**Step 2: 한 기만 이탈.** 상대 \(q_C=A/(4b)\) 고정, 자신의 
$$
\pi_i=[A-b(q_i+q_C)]q_i,\quad
A-2bq_i-bq_C=0.
$$
$$
q_D=(A-bq_C)/(2b)=3A/(8b),\quad \pi_D=9A^2/(64b).
$$

**Step 3: 벌칙 Cournot.** 각사 \(q_N=A/(3b)\), \(\pi_N=A^2/(9b)\). 벌칙 이후 Cournot 플레이 자체가 stage NE이므로 신뢰 가능하다.

**Step 4: 유인제약.**
$$
V_C=\frac{\pi_C}{1-\delta},\qquad
V_D=\pi_D+\frac{\delta\pi_N}{1-\delta}.
$$
$$
V_C\ge V_D\iff \pi_C\ge(1-\delta)\pi_D+\delta\pi_N.
$$
$$
\delta(\pi_D-\pi_N)\ge \pi_D-\pi_C
\Rightarrow \delta\ge\frac{\pi_D-\pi_C}{\pi_D-\pi_N}.
$$
$$
\pi_D-\pi_C=\frac{A^2}{64b},\quad
\pi_D-\pi_N=\frac{17A^2}{576b},\quad
\boxed{\delta\ge9/17}.
$$
따라서 \(\boxed{\delta\in[9/17,1)}\). 마지막으로 cooperative history 및 deviation history 모두에서 일탈유인이 없는지 검증한다.

### Exam Solution
\(\pi_C=A^2/(8b),\ \pi_D=9A^2/(64b),\ \pi_N=A^2/(9b)\). \( \pi_C/(1-\delta)\ge\pi_D+\delta\pi_N/(1-\delta)\Rightarrow\delta\ge9/17\).

## Q5. Wholesale contract, quantity discount, supply-chain efficiency

### Full Solution
역수요 \(P(Q)=100-Q\), 공급자 원가 \(c=20\), 도매가 \(w\), 소매 주문량 \(Q\).

**(a) 도매계약에서 후방귀납.** 소매 이윤
$$
\pi_R=(P-w)Q=(100-w-Q)Q.
$$
$$
FOC_R=100-w-2Q=0\Rightarrow BR_R(w)=\max\{0,(100-w)/2\}.
$$
공급자는 이를 예상:
$$
\pi_S=(w-20)\frac{100-w}{2}
=\frac{-w^2+120w-2000}{2}.
$$
$$
\frac{d\pi_S}{dw}=60-w=0\Rightarrow w=60,\quad Q=20,\quad P=80.
$$
\(\pi_S=(60-20)20=800\), \(\pi_R=(80-60)20=400\); 총이윤 1200.

**(b) 통합 최적.** 중간 도매거래 \(w\)는 공급망 내부 이전이라 합계에서 상쇄:
$$
\Pi_{SC}=(P-c)Q=(80-Q)Q,\quad
FOC=80-2Q=0\Rightarrow Q^*=40.
$$
총이윤 \((80-40)40=1600\), 효율 \(1200/1600=75\%\).

**(c) 구간별 전체 수량 할인:** \(w(Q)=60\) for \(0\le Q<40\), \(45\) for \(Q\ge40\).
- 저수량 구간: \(\pi_R=(40-Q)Q\), FOC \(40-2Q=0\Rightarrow Q=20\), 이윤 400.
- 할인구간: \(\pi_R=(55-Q)Q\), 무제약 최적 \(Q=27.5\)는 \(Q\ge40\)에 속하지 않아 불가능. 따라서 경계 \(Q=40\), 이윤 \((55-40)40=600\).
- \(600>400\)이므로 \(\boxed{Q=40}\). **할인구간의 미분해를 그대로 정답으로 쓰면 안 된다.**

**(d) 조정 성과.** \(w=45,\ Q=40,\ P=60\). \(\pi_S=(45-20)40=1000>800\). \(\pi_R=(60-45)40=600>400\). 합계 1600으로 통합 최적; 양측 모두 개선된다.

### Exam Solution
Conventional \(w=60,Q=20,P=80,(\pi_S,\pi_R)=(800,400)\). Centralized \(Q^*=40,\Pi=1600\), efficiency 75%. Discount tier profits: \(Q=20\Rightarrow400\); \(Q=40\Rightarrow600\). So \(Q=40,(\pi_S,\pi_R)=(1000,600)\).

## Q6. Limited buyback newsvendor — 기대 환불재고, 가격함수, 최적성, 비교정태

### Full Solution
**원문 정확한 기호.** 판매가 \(p\), 도매가 \(w\), 소매 취급비 \(c_R\), 공급자 제조원가 \(c_s\). 전체 단위비용 \(c=c_s+c_R\). 확률수요 \(D\ge0\)의 CDF \(F(x)=P(D\le x)\), PDF \(f(x)\), 주문량 \(q\), 남은 재고 \(I=(q-D)^+\). Salvage 0. 공급자는 미판매분 중 **최대 \(\delta q\)개**에 대해서만 **개당 \(w+c_R\)** 환불한다. 따라서 실제 보상재고 \(B=\min\{I,\delta q\}\), \(0\le\delta\le1\). \(\delta\)는 **환불 비율 상한**이며, 재고의 무조건적인 \(\delta\) 비율 보상이 아니다.

**(a) Why piecewise? 수요가 얼마냐에 따라 미판매분이 달라진다.**

| 수요 D의 범위 | 남은 재고 I | 보상 수량 B |
|---|---|---|
| \(0\le D<(1-\delta)q\) | \(q-D>\delta q\) | 상한 \(\delta q\) |
| \((1-\delta)q\le D<q\) | \(q-D\le\delta q\) | 실제 재고 \(q-D\) |
| \(D\ge q\) | 0 | 0 |

확률 밀도 × 지급 수량을 구간별 적분:
$$
E[B]=\int_0^{(1-\delta)q}\delta q\, f(x)\,dx+
\int_{(1-\delta)q}^{q}(q-x)f(x)\,dx.
$$
첫 적분 \(=\delta q F((1-\delta)q)\). 두 번째는 부분적분: \(u=q-x\), \(dv=f(x)dx\), \(du=-dx\), \(v=F(x)\).
$$
\int_a^q(q-x)f(x)\,dx
=[(q-x)F(x)]_a^q+\int_a^q F(x)\,dx,\quad a=(1-\delta)q.
$$
위끝에서 \(q-q=0\), 아래끝에서 \(q-a=\delta q\):
$$
[(q-x)F(x)]_a^q=0-\delta qF(a).
$$
첫 적분과 경계항이 소거되므로
$$
\boxed{E[B]=\int_{(1-\delta)q}^{q}F(x)\,dx}.
$$
**직관:** \(\delta=0\)이면 적분구간 길이 0 → 환불재고 0. \(\delta=1\)이면 \(E[B]=\int_0^qF(x)dx=E[I]\), 모든 남은 재고 환불.

**(b) 매출/재고/이윤을 정확히 구분.** 예상 판매량은
$$
S(q)=E[\min(D,q)]
=\int_0^q xf(x)\,dx+q[1-F(q)].
$$
남은 재고 기대값은 \(L(q)=E[(q-D)^+]=q-S(q)=\int_0^qF(x)\,dx\).
미분 (Leibniz):
$$
S'(q)=qf(q)+[1-F(q)]-qf(q)=1-F(q).
$$
$$
B(q,\delta)=\int_{(1-\delta)q}^qF(x)dx,\quad
\frac{\partial B}{\partial q}=F(q)-(1-\delta)F((1-\delta)q).
$$
소매상 이윤은 **판매수익 − 모든 주문 단위의 매입·취급 비용 + 환불액**:
$$
\boxed{E[\pi_R(q)]=pS(q)-(w+c_R)q+(w+c_R)B(q,\delta)}.
$$
FOC를 중간 단계까지 전개:
$$
\frac{dE[\pi_R]}{dq}
=p[1-F(q)]-(w+c_R)
+(w+c_R)[F(q)-(1-\delta)F((1-\delta)q)]
$$
$$
=p[1-F(q)]-(w+c_R)[1-F(q)+(1-\delta)F((1-\delta)q)]=0.
$$
목표 주문량 \(q^*\)에서 \(w\)를 정리:
$$
p[1-F(q^*)]=(w+c_R)[1-F(q^*)+(1-\delta)F((1-\delta)q^*)].
$$
$$
w+c_R=\frac{p[1-F(q^*)]}{1-F(q^*)+(1-\delta)F((1-\delta)q^*)}.
$$
$$
\boxed{w(q^*,\delta)=
\frac{p[1-F(q^*)]}
{1-F(q^*)+(1-\delta)F((1-\delta)q^*)}-c_R}.
$$
**검산:** \(\delta=0\)이면 분모 \(1-F(q)+F(q)=1\), 따라서 \(w+c_R=p[1-F(q^*)]\), 일반 newsvendor의 임계분위 조건과 같다. \(\delta=1\)이면 분모와 분자가 동일해 \(w+c_R=p\).

**(c) 왜 FOC만으로 최적 주문량을 보장하지 않는가?** FOC는 정지점 후보일 뿐이다. 이차미분은
$$
\frac{d^2E[\pi_R]}{dq^2}
=-[p-(w+c_R)]f(q)
-(w+c_R)(1-\delta)^2 f((1-\delta)q).
$$
\(0\le\delta<1,\ 0<w+c_R<p\), 적절한 지지집합에서 \(f(q)>0\)라면 음수 → **strict concavity**, 단 하나의 최대점. 또한 \(q\ge0\)와 분포 지지집합의 경계도 확인해야 한다. \(\delta=1\)이고 FOC로 \(w+c_R=p\)이면
$$
E[\pi_R]=pS(q)-pq+pE[I]
=p(S(q)+I(q)-q)=0
$$
모든 \(q\)에서 0이므로 \(q^*\)를 **유일하게** 유도하지 못한다. 즉 완전 환불은 무차별 문제를 만든다.

**(d) \(\delta\) 증가 시 무엇이 변하는가? 두 가지 상황을 구분.**

① **도매가 \(w\) 고정**: \(\delta\)가 커지면 더 많은 미판매재고 보상:
$$
\frac{\partial B(q,\delta)}{\partial\delta}
=-F((1-\delta)q)\cdot(-q)
=qF((1-\delta)q)\ge0.
$$
$$
\boxed{\frac{\partial E[\pi_R]}{\partial\delta}\bigg|_{q,w}
=(w+c_R)qF((1-\delta)q)\ge0}.
$$
고정 \(q,w\)에서 기대이윤 비감소; 재최적화하더라도 선택 가능한 모든 \(q\)의 이윤이 비감소하므로 최대 기대이윤 역시 비감소한다.

② **목표 \(q^*\)를 고정한 상태에서 공급자가 \(w(q^*,\delta)\)를 조정**: \(H=1-F(q^*)\), \(A(\delta)=H+(1-\delta)F((1-\delta)q^*)\)로 두면
$$
w(\delta)=pH/A(\delta)-c_R.
$$
$$
A'(\delta)
=-F((1-\delta)q^*)-(1-\delta)q^*f((1-\delta)q^*)\le0.
$$
$$
\boxed{\frac{dw}{d\delta}
=-\frac{pH\,A'(\delta)}{A(\delta)^2}\ge0}.
$$
**중요한 비판적 구분:** \(w\)가 같이 증가할 때 소매상의 순이윤이 반드시 증가한다는 것은 위 식만으로 증명되지 않는다. 원문 (d)의 첫 결론은 **고정 도매가 조건**, 둘째 결론은 **조정 가능한 도매가격이 환불한도에 따라 상승한다는 결론**이다. 서로 동일한 결론이 아니다.

**시험 실패 방지:** (i) \(\min(I,\delta q)\neq\delta I\), (ii) \(\delta q\)는 환불액이 아닌 환불수량 상한, (iii) 환불 단가 \(w+c_R\)를 누락하지 말 것, (iv) 적분 아래끝 \((1-\delta)q\), 위끝 \(q\), (v) FOC 후 SOC와 \(\delta=1\) 예외, (vi) 고정 w vs 연동 w 차이를 반드시 구분.

### Exam Solution
정의 \(I=(q-D)^+,\ B=\min(I,\delta q),\ K=w+c_R\).
$$
E[B]=\delta qF((1-\delta)q)+\int_{(1-\delta)q}^q(q-x)f(x)dx
=\boxed{\int_{(1-\delta)q}^qF(x)dx}.
$$
$$
S'(q)=1-F(q),\quad B_q=F(q)-(1-\delta)F((1-\delta)q).
$$
$$
E[\pi_R]=pS-Kq+KB,\quad
FOC:\ p(1-F(q^*))=K[1-F(q^*)+(1-\delta)F((1-\delta)q^*)].
$$
$$
\boxed{w=\frac{p[1-F(q^*)]}{1-F(q^*)+(1-\delta)F((1-\delta)q^*)}-c_R}.
$$
$$
\pi_R''=-(p-K)f(q)-K(1-\delta)^2f((1-\delta)q)<0
$$
under \(0\le\delta<1,0<K<p,f(q)>0\). At \(\delta=1,K=p\), all q give profit 0 → nonunique.
$$
\partial_\delta\pi_R|_{w,q}=KqF((1-\delta)q)\ge0,\quad
dw/d\delta|_{q^*}\ge0.
$$

## Q7. Sajik stadium hotdogs — newsvendor and revenue sharing

### Full Solution
**수요 분포:** \(f(x)=x/5000\) for \(0\le x\le100\). 누적분포
$$
F(q)=\int_0^q x/5000\,dx=[x^2/10000]_0^q=q^2/10000.
$$
\(\,p=2450,\ w=500,\ c=200,\ v=50,\ K=100000\) KRW. 판매량 \(S(q)=q-q^3/30000\); 잔여재고 \(L(q)=q^3/30000\). (\(0\le q\le100\))

**(a) Decentralized optimum.**
$$
\pi_R=pS+vL-wq-K=(p-w)q-(p-v)q^3/30000-K.
$$
$$
\frac{d\pi_R}{dq}=p-w-(p-v)\frac{q^2}{10000}=0
\Rightarrow F(q)=\frac{p-w}{p-v}=\frac{1950}{2400}=0.8125.
$$
$$
\boxed{q_R=100\sqrt{0.8125}\approx90.14}.
$$
\(S(q_R)\approx65.73,\ L(q_R)\approx24.41\). Retailer \(\pi_R\approx17{,}180.42\) KRW, Manufacturer \(\pi_S=(500-200)q_R\approx27{,}041.63\).

**(b) Centralized optimum.** 공급망 내부의 도매가격 \(w\)는 제거하고 실제 비용 \(c\) 사용:
$$
\Pi_{SC}=pS+vL-cq-K.
$$
$$
\frac{d\Pi_{SC}}{dq}=p-c-(p-v)F(q)=0
\Rightarrow F(q)=\frac{2450-200}{2450-50}=\frac{2250}{2400}.
$$
$$
\boxed{q_{SC}=100\sqrt{2250/2400}\approx96.82},\quad
\Pi_{SC}\approx45{,}236.88\text{ KRW}.
$$

**(c) Revenue sharing 30%, wholesale at one-fifth:** 소매상 매출·잔존가치 지분 \(\phi=0.70\), 단가 \(w'=100\).
$$
\pi_R^{RS}=\phi[pS(q)+vL(q)]-w'q-K.
$$
$$
FOC:\quad \phi p-w'-\phi(p-v)F(q)=0
\Rightarrow F(q)=\frac{\phi p-w'}{\phi(p-v)}.
$$
$$
=\frac{0.7(2450)-100}{0.7(2400)}=\frac{1615}{1680}
\Rightarrow q_{RS}\approx98.05.
$$
완전 조정 조건 \(w'=\phi c\)인데 \(100\ne0.7(200)=140\)이므로 **조정 실패**.

**(d) wholesale 50원에서 수량 조정+참여 유인.**
$$
w'=\phi c\Rightarrow\phi=50/200=0.25,\qquad q_{RS}=q_{SC}\approx96.82.
$$
그러나 소매상 수익은 \(\phi[pS+vL]-K\)이며, \(pS+vL=\Pi_{SC}+cq_{SC}+K\)임에 주의한다. **원문 제출 답안의 고정이익 배분식은 \(cq_{SC}\) 항을 빠뜨린 것으로 보이므로 검산이 필요하다.** 정확한 배분은 \(\phi[pS+vL]-50q_{SC}-K\)이고 \(50=\phi c\), 따라서
$$
\pi_R^{RS}=\phi(\Pi_{SC}+K)-K,\quad
\pi_S^{RS}=(1-\phi)(\Pi_{SC}+K).
$$
원문 수치 사용: \(\pi_R^{RS}\approx0.25(45236.88+100000)-100000=-63690.78\) KRW. \(\pi_S^{RS}\approx0.75(145236.88)=108927.66\).

참여제약을 위해 공급자가 소매상에 고정금액 \(T\)를 지급한다면:
$$
\pi_R^{RS}+T\ge17180.42
\Rightarrow T\ge80871.20.
$$
$$
\pi_S^{RS}-T\ge27041.63
\Rightarrow T\le81886.03.
$$
따라서 \(\boxed{80871.20\le T\le81886.03\text{ KRW}}\). 조정으로 창출된 잉여는 \(45236.88-(17180.42+27041.63)=1014.83\) KRW이므로 총 증가분만 양측에 배분 가능. 원문의 약식 수치를 사용했으며 실제 반올림 전 값에서는 소폭 차이가 있을 수 있다.

### Exam Solution
\(f(x)=x/5000,\ F(q)=q^2/10000,\ S=q-q^3/30000,\ L=q^3/30000\).
Decentralized \(F(q_R)=(p-w)/(p-v)=1950/2400\Rightarrow q_R\approx90.14\).
Centralized \(F(q_{SC})=(p-c)/(p-v)=2250/2400\Rightarrow q_{SC}\approx96.82\).
Revenue sharing \(F(q_{RS})=(\phi p-w')/[\phi(p-v)]\).
For \(\phi=.7,w'=100\): \(q_{RS}\approx98.05\), not coordinated because \(w'\ne\phi c\).
For \(w'=50\): \(\phi=.25,\ q_{RS}=q_{SC}\); fixed transfer \(T\in[80871.20,81886.03]\) KRW to satisfy both participation constraints.
