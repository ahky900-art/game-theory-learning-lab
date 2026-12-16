# Homework 3 — 5 problems · Line-by-line (2026-12-16)
기준: 대시보드 HW3에 대응하는 9쪽 제출 풀이를 대조해 독립 검산. 별도 Bayesian 8문제 자료인 HW3 기존은 변경하지 않음.

## Q1. Extensive form / SPNE

### Full Solution

**문제의 목표:** (a) 순수전략집합 (b) normal form (c) 순수 Nash equilibrium (d) subgame-perfect Nash equilibrium. 행동(action) 하나와 전체 계획(strategy)을 구분한다.

#### (a) 순수전략집합을 만드는 과정 (답안 pp.1–2)

1. Player 1은 시작 노드에서 A 또는 B 중 하나를 고른다.
2. B 다음 F가 선택된 경우 다시 G 또는 H를 고른다. 이 노드에 실제로 도달할지 모르더라도 전략에 명시한다.
3. 따라서 P1 전략은 순서쌍 (초기 행동, 후속 행동)이다.

\[
S_1=\{A,B\}\times\{G,H\}=\{AG,AH,BG,BH\}.
\]

P2는 A가 관측되면 C 또는 D, B가 관측되면 E 또는 F를 고른다. 즉 두 정보집합에서의 행동을 모두 지정한다.

\[
S_2=\{C,D\}\times\{E,F\}=\{CE,CF,DE,DF\}.
\]

각자 \(2\times2=4\)개의 순수전략이다. 실제 게임의 terminal outcome 개수와 전략 개수는 다르다.

#### (b) Normal form: 트리에서 표로 읽는 법

| 실제 경로 | P1 보수 | P2 보수 |
|---|---:|---:|
| A → C | 3 | 8 |
| A → D | 8 | 3 |
| B → E | 5 | 5 |
| B → F → G | 2 | 10 |
| B → F → H | 1 | 0 |

예: (AG, CF)에서는 A가 선택되므로 P2 전략의 첫 글자 C만 사용한다. G 및 F는 도달하지 않는 행동이다. 따라서 보수는 (3,8). (BH, CF)에서는 B→F→H이므로 (1,0).

| P1 / P2 | CE | CF | DE | DF |
|---|---|---|---|---|
| AG | (3,8) | (3,8) | (8,3) | (8,3) |
| AH | (3,8) | (3,8) | (8,3) | (8,3) |
| BG | (5,5) | (2,10) | (5,5) | (2,10) |
| BH | (5,5) | (1,0) | (5,5) | (1,0) |

#### (c) 순수 NE — BR을 행·열별로 전부 표시

P1은 **열을 고정**하고 보수쌍의 첫 번째 값만 비교한다. P2는 **행을 고정**하고 두 번째 값만 비교한다.

| 고정된 P2 전략 | P1 보수 AG,AH,BG,BH | P1의 BR |
|---|---|---|
| CE | 3,3,5,5 | BG,BH |
| CF | 3,3,2,1 | AG,AH |
| DE | 8,8,5,5 | AG,AH |
| DF | 8,8,2,1 | AG,AH |

| 고정된 P1 전략 | P2 보수 CE,CF,DE,DF | P2의 BR |
|---|---|---|
| AG | 8,8,3,3 | CE,CF |
| AH | 8,8,3,3 | CE,CF |
| BG | 5,10,5,10 | CF,DF |
| BH | 5,0,5,0 | CE,DE |

두 BR이 겹치는 칸만 순수 NE다. (AG,CE)는 P1이 BG로 이동해 5>3을 얻으므로 제외하고, (BG,CF)는 P1이 AG로 이동해 3>2를 얻으므로 제외한다.

\[
\boxed{NE_{\rm pure}=\{(AG,CF),(AH,CF),(BH,CE)\}}
\]

혼합전략 NE 전체를 열거한 결과라는 뜻은 아니다.

#### (d) Backward induction — 3개의 proper subgame

**Step 1.** B,F 뒤 P1: G 보수 2, H 보수 1. 따라서 G.

**Step 2.** B 뒤 P2: E 보수 5, F 뒤에는 G가 선택되어 P2 보수 10. 따라서 F.

**Step 3.** A 뒤 P2: C 보수 8, D 보수 3. 따라서 C.

**Step 4.** 첫 노드 P1: A→C이면 3, B→F→G이면 2. 따라서 A.

\[
\boxed{SPNE=(AG,CF)}
\]

| 순수 NE | SPNE? | 이유 |
|---|---|---|
| (AG,CF) | 예 | 모든 부분게임에서 최적 |
| (AH,CF) | 아니오 | B,F 뒤 H는 1, G는 2 |
| (BH,CE) | 아니오 | B,F 뒤 H는 비최적이며 B 뒤 올바른 continuation은 F,G |

**시험 함정:** SPNE는 도달한 경로만 맞으면 되는 것이 아니다. 불신할 만한 위협(non-credible threat)을 배제한다. 전체 게임까지 세면 4개 subgame, proper subgame만 세면 3개.

### Exam Solution

\[
S_1=\{AG,AH,BG,BH\},\quad S_2=\{CE,CF,DE,DF\}
\]
순수 NE: (AG,CF), (AH,CF), (BH,CE).
\[
G:2>1,\quad F:10>5,\quad C:8>3,\quad A:3>2.
\]
\[
\boxed{SPNE=(AG,CF)}
\]

## Q2. Entry game

### Full Solution

**문제 구조 (답안 p.3):** 기업 A가 Big/Small을 최종 선택하고 이를 본 B가 Stay out(S), Large(L), Minor(M)로 대응한다. A,B 보수를 순서대로 적는다.

#### (a) 트리와 말단 보수

| A 행동 | B:S | B:L | B:M |
|---|---|---|---|
| Big | (80,0) | (-30,-40) | (-30,20) |
| Small | (30,0) | (-50,60) | (-20,30) |

예를 들어 Big, M이면 A가 -30, B가 20을 받는다. A는 B가 실제로 어떤 반응을 고를지 예상해야 한다.

#### (b) 정보집합과 subgame

A는 최초 1개의 정보집합. B는 Big 뒤와 Small 뒤를 구별할 수 있으므로 2개의 singleton 정보집합. B의 두 의사결정 노드에서 시작하는 proper subgame이 2개(전체 게임 포함 3개).

#### (c) Perfect information과 complete information

각 정보집합이 한 노드만 포함한다 → 현재 노드를 알 수 있는 perfect information. 보수까지 공통지식인 complete information과는 구분한다.

#### (d) Normal form의 9개 전략

B의 첫 글자는 Big 이후, 둘째는 Small 이후 행동이다.

\[
S_B=\{S,L,M\}\times\{S,L,M\}.
\]

| A / B | SS | SL | SM | LS | LL | LM | MS | ML | MM |
|---|---|---|---|---|---|---|---|---|---|
| Big | 80,0 | 80,0 | 80,0 | -30,-40 | -30,-40 | -30,-40 | -30,20 | -30,20 | -30,20 |
| Small | 30,0 | -50,60 | -20,30 | 30,0 | -50,60 | -20,30 | 30,0 | -50,60 | -20,30 |

**A의 best response (각 열의 첫 보수 비교):**

| B 전략 | Big 보수 | Small 보수 | BR_A |
|---|---:|---:|---|
| SS | 80 | 30 | Big |
| SL | 80 | -50 | Big |
| SM | 80 | -20 | Big |
| LS | -30 | 30 | Small |
| LL | -30 | -50 | Big |
| LM | -30 | -20 | Small |
| MS | -30 | 30 | Small |
| ML | -30 | -50 | Big |
| MM | -30 | -20 | Small |

B의 BR은 Big에서 M(20>0>-40)이므로 MS,ML,MM. Small에서 L(60>30>0)이므로 SL,LL,ML. Big에 대한 BR 중 A의 BR과 일치하는 것은 ML뿐이고, Small에 대한 BR 세 개에서는 A가 모두 Big을 택한다.

\[
\boxed{NE_{\rm pure}=(Big,ML)}
\]

**역진귀납:** Big 이후 M, Small 이후 L. A는 -30과 -50을 비교해 Big을 고른다. 손해가 나더라도 다른 선택보다 덜 손해이므로 합리적이다. 외부 선택지가 없는 주어진 게임이다.

\[
\boxed{SPNE=(Big,(M,L))}
\]

### Exam Solution

\[
BR_B(Big)=M,\quad BR_B(Small)=L.
\]
\[
u_A(Big,M)=-30>-50=u_A(Small,L).
\]
\[
\boxed{NE_{\rm pure}=SPNE=(Big,ML)}
\]

## Q3. Stackelberg / repeated Cournot

### Full Solution

**문제 (답안 pp.4–5):** 3기업 시장, 역수요 \(P=a-Q,\ Q=q_1+q_2+q_3\), 한계비용 \(c\). \(A=a-c>0\), 생산량은 비음수. (a) 기업 1의 선발자 Stackelberg, (b) 무한반복 Cournot의 담합 가능 조건.

#### (a-1) Stage 2: follower별 목적함수

기업 1이 \(q_1\)을 먼저 약정했다. 2,3은 이를 관찰한 다음 동시에 생산량을 선택한다.

\[
\begin{aligned}
\pi_2&=(P-c)q_2\\
&=(a-q_1-q_2-q_3-c)q_2\\
&=Aq_2-q_1q_2-q_2^2-q_2q_3.
\end{aligned}
\]
\[
\frac{\partial\pi_2}{\partial q_2}=A-q_1-2q_2-q_3=0,\qquad
\frac{\partial^2\pi_2}{\partial q_2^2}=-2<0.
\]

한계편익 \(A-q_1-q_3\)과 한계생산량 효과 \(2q_2\)를 같게 둔다. \(q_2\ge0\)을 반영하면:
\[
BR_2=\max\{0,(A-q_1-q_3)/2\}.
\]

기업 3도 같은 방식:
\[
\pi_3=Aq_3-q_1q_3-q_2q_3-q_3^2
\]
\[
A-q_1-q_2-2q_3=0,\quad BR_3=\max\{0,(A-q_1-q_2)/2\}.
\]

#### (a-2) 두 follower의 BR 연립

내부해 \(q_1<A\)에서:
\[
\begin{aligned}
2q_2+q_3&=A-q_1 &(I)\\
q_2+2q_3&=A-q_1 &(II)\\
(I)-(II):\quad q_2-q_3&=0\\
3q_2&=A-q_1\\
q_2=q_3&=\frac{A-q_1}{3}.
\end{aligned}
\]

\(q_1\ge A\)이면 둘 다 0을 생산한다. 다음 단계에서는 내부해를 대입한 뒤 경계와 비교한다.

#### (a-3) Stage 1: leader는 최적반응을 대입한 뒤 미분

\[
\begin{aligned}
\pi_1(q_1)&=(A-q_1-q_2-q_3)q_1\\
&=\left[A-q_1-\frac{2(A-q_1)}{3}\right]q_1\\
&=\frac{3(A-q_1)-2(A-q_1)}{3}q_1\\
&=\frac{Aq_1-q_1^2}{3}.
\end{aligned}
\]
\[
\pi_1'(q_1)=\frac{A-2q_1}{3}=0
\Rightarrow q_1^*=\frac A2,\qquad \pi_1''=-\frac23<0.
\]
\[
q_2^*=q_3^*=\frac{A-A/2}{3}=\frac A6.
\]

검산: \(q_1\ge A\)의 보수 \((A-q_1)q_1\le0\), 내부해 보수 \(A^2/12>0\)이므로 경계보다 우수.
\[
Q^*=\frac{5A}{6},\quad P-c=A-Q^*=\frac A6.
\]
\[
\boxed{\pi_1^*=\frac{A^2}{12},\quad\pi_2^*=\pi_3^*=\frac{A^2}{36}}
\]
즉 선발자의 수량 약정이 후발자의 생산량을 줄인다. FOC만 쓰지 말고 반드시 follower BR을 먼저 대입한다.

#### (b-1) 동시에 경쟁하는 3기업의 Cournot 보수 (벌칙)

각 기업에 대해 \(\pi_i=(A-q_i-q_j-q_k)q_i\).
\[
\frac{\partial\pi_i}{\partial q_i}=A-2q_i-q_j-q_k=0.
\]
대칭 내부 NE에서 \(q_i=q_j=q_k=q_N\):
\[
A-4q_N=0\Rightarrow q_N=A/4.
\]
\[
Q_N=3A/4,\quad P_N-c=A/4,\quad
\boxed{\pi_N=(A/4)(A/4)=A^2/16}.
\]

#### (b-2) 담합 시 monopoly quantity를 세 기업이 나눔

공동이윤을 극대화:
\[
\begin{aligned}
\Pi_C(Q)&=(A-Q)Q=AQ-Q^2\\
\Pi_C'(Q)&=A-2Q=0\\
Q_C&=A/2,\qquad q_C=Q_C/3=A/6.
\end{aligned}
\]
\[
P_C-c=A/2,\quad\boxed{\pi_C=(A/2)(A/6)=A^2/12}.
\]

#### (b-3) 다른 두 기업이 담합을 지키는 때 혼자 이탈

상대 생산량 합 \(2(A/6)=A/3\).
\[
\begin{aligned}
\pi_D(q_i)&=(A-A/3-q_i)q_i\\
&=\frac{2A}{3}q_i-q_i^2,\\
\pi_D'(q_i)&=\frac{2A}{3}-2q_i=0\\
q_D&=A/3,\quad\pi_D''=-2.
\end{aligned}
\]
\[
\boxed{\pi_D=\left(\frac{2A}{3}-\frac A3\right)\frac A3=\frac{A^2}{9}}
\]
이탈 즉시 이득 \(\pi_D>\pi_C\). 하지만 이후 벌칙이 있다.

#### (b-4) Grim trigger와 할인인자 \(\delta\)

협력하면 모든 미래 기간 \(\pi_C\). 한 번 이탈하면 이번 기간 \(\pi_D\), 다음 기간부터 영구히 \(\pi_N\).
\[
V_C=\pi_C+\delta\pi_C+\delta^2\pi_C+\cdots=\frac{\pi_C}{1-\delta}.
\]
\[
V_D=\pi_D+\delta\pi_N+\delta^2\pi_N+\cdots=\pi_D+\frac{\delta\pi_N}{1-\delta}.
\]
\[
\begin{aligned}
V_C\ge V_D\quad
&\Longleftrightarrow\frac{A^2}{12(1-\delta)}
\ge\frac{A^2}{9}+\frac{\delta A^2}{16(1-\delta)}\\
&\Longleftrightarrow\frac1{12}\ge\frac{1-\delta}{9}+\frac{\delta}{16}\\
&\Longleftrightarrow12\ge16(1-\delta)+9\delta\\
&\Longleftrightarrow7\delta\ge4\\
&\Longleftrightarrow\boxed{\delta\ge4/7}.
\end{aligned}
\]

숫자 \(A=12\)로 검산: 협력 보수 12, 이탈 16, Cournot 9. \(\delta=4/7\)에서 두 현재가치는 모두 28이다. 벌칙 단계에서는 Cournot NE를 반복하므로 위협도 신뢰 가능하다(완전 관측, 무한 반복, 공통 할인인자 가정).

### Exam Solution

\[
2q_2+q_3=A-q_1,\quad q_2+2q_3=A-q_1
\Rightarrow q_2=q_3=(A-q_1)/3.
\]
\[
\pi_1=q_1(A-q_1)/3\Rightarrow(q_1,q_2,q_3)=(A/2,A/6,A/6).
\]
\[
\pi_C=A^2/12,\quad\pi_D=A^2/9,\quad\pi_N=A^2/16.
\]
\[
\delta\ge\frac{\pi_D-\pi_C}{\pi_D-\pi_N}=\boxed{4/7}.
\]

## Q4. Hotelling price competition

### Full Solution

**문제 (답안 pp.6–8):** 단위 구간 \([0,1]\), 균일하게 분포한 고객, 상점 위치 \(x,1-x\), \(0\le x<1/2\), 이동 단가 \(c>0\), 가격 \(p,q\ge0\). 고객은 구매가격+이동비가 작은 상점 선택, 동률은 절반 배분. 시장 전체 구매, 한계비용 0의 매출 모형이다. 위치 대칭이므로 가격 게임에서 대칭 내부 후보를 찾되 전역 일탈을 검사해야 한다.

#### (a-1) 고객의 총비용과 세 위치구간

\[
C_1(y)=p+c|y-x|,\quad C_2(y)=q+c|y-(1-x)|.
\]
\[
d=c(1-2x)>0,\quad \Delta=p-q.
\]

**왼쪽** \(y\le x\): 절댓값 안이 음수이므로
\[
C_1-C_2=p+c(x-y)-q-c(1-x-y)=\Delta-d.
\]

**중간** \(x<y<1-x\):
\[
C_1-C_2=p+c(y-x)-q-c(1-x-y)=\Delta+2cy-c.
\]
무차별 고객:
\[
\Delta+2cy^*-c=0
\Rightarrow y^*=\frac{q-p+c}{2c}.
\]
중간에 있을 조건 \(x<y^*<1-x\):
\[
2cx<c-\Delta<2c(1-x)\Longleftrightarrow-d<\Delta<d.
\]

**오른쪽** \(y\ge1-x\):
\[
C_1-C_2=p+c(y-x)-q-c(y-1+x)=\Delta+d.
\]

부호가 \(<0\)이면 상점 1, \(>0\)이면 상점 2. 원 제출 풀이에는 오른쪽 구간 부등호 혼동이 있어 위처럼 바로잡았다.

#### (a-2) 총수요와 동률 배분

| 가격차 | 상점1 선택 고객 | \(D_1\) |
|---|---|---:|
| \(\Delta<-d\) | 전부 | 1 |
| \(\Delta=-d\) | 왼쪽+중간 전부, 오른쪽 길이 x의 절반 | \(1-x/2\) |
| \(-d<\Delta<d\) | \(0\le y<y^*\) | \((q-p+c)/(2c)\) |
| \(\Delta=d\) | 왼쪽 길이 x의 절반 | \(x/2\) |
| \(\Delta>d\) | 없음 | 0 |

상점 2 수요는 항상 \(D_2=1-D_1\).
\[
R_1(p,q)=pD_1,\quad R_2(p,q)=q(1-D_1).
\]

#### (b) Normal form 게임

플레이어: 상점 1,2. 행동공간: \(p,q\in[0,\infty)\). Payoff: 위 구간별 수요를 대입한 수익. 가격 선택은 동시에 이루어지는 연속전략 Nash game.

#### (c-1) 중간 수요구간 내부해

\[
R_1=p\frac{q-p+c}{2c}=\frac{pq-p^2+pc}{2c}.
\]
\[
\partial_p R_1=\frac{q-2p+c}{2c}=0,\quad
\partial_{pp}R_1=-1/c<0.
\]
\[
p=(q+c)/2.
\]
\[
R_2=q\frac{p-q+c}{2c};\qquad
\partial_qR_2=\frac{p-2q+c}{2c}=0
\Rightarrow q=(p+c)/2.
\]
\[
2p=q+c,\quad2q=p+c
\Rightarrow4p=p+3c\Rightarrow p=q=c.
\]
이때 \(D_1=D_2=1/2\), 각각 \(R_i=c/2\).

#### (c-2) 전역 일탈 확인 — 가장 중요한 누락 부분

상대가격 \(q=c\)일 때 상점1이 시장 전체를 차지하려면
\[
p-c<-d\iff p<c-d=2cx.
\]
즉 \(p=2cx-\epsilon\)으로 조금 낮추면 매출 \(2cx-\epsilon\). 가능 이윤의 상한 \(2cx\)과 내부 후보 \(c/2\)를 비교한다.
\[
\frac c2\ge2cx\iff\boxed{x\le1/4}.
\]

경계 \(p=2cx\)에서는 수요 \(1-x/2\)이므로 매출 \(2cx(1-x/2)\le2cx\). 높은 경계 가격 \(p=c+d=2c(1-x)\)에서 수요 \(x/2\), 매출 \(cx(1-x)\le c/4<c/2\). 상대 가격 c가 주어졌을 때 내부 구간의 매출은 오목이므로 최대 c/2, 수요 0 구간의 매출은 0. 따라서 \(x\le1/4\)이면 후보는 전역 BR이다.

엄격한 외부 가격차에서는 시장을 독점하는 저가 상점이 조금 가격을 높여도 시장을 유지해 매출 개선. \(\Delta=\pm d\)에서는 고가 상점이 작은 가격 인하로 동률 고객을 더 많이 가져올 수 있어 NE가 아니다(0≤x<1/2, c>0). 그러므로 다른 순수 가격균형도 없다.

**수치 예시:** c=100이면 내부 후보 가격 100, 수익 50. x=0.2이면 전 시장 가격 상한 40 → 이탈 불리. x=0.3이면 상한 60 → 가격 59.99에서 수익 59.99>50, 이탈 유리.

\[
\boxed{(p^*,q^*)=(c,c)\quad\text{if }0\le x\le1/4.}
\]

\(1/4<x<1/2\): 순수 NE 없음. \(x=1/2\)는 두 상점의 위치가 같으므로 별도 Bertrand 가격 경쟁(동일 무한계비용 0 가정에서 p=q=0). 원 답안의 FOC만으로 모든 x에서 (c,c)가 NE라는 결론은 성립하지 않는다.

#### (d) 유한반복 게임

위 단계 게임이 유일한 NE를 가지는 경우, 마지막 T기에는 그 NE를 플레이한다. T−1기에도 마지막 기간의 continuation payoff가 동일하여 현재 단계 NE 선택. 이 논리를 T−2,...,1기로 반복한다. 단일 순수 NE를 가정한 순수전략 SPNE에는 위 논리를 적용하되, 혼합균형 및 다른 단계 균형 가능성은 별도 검사한다. \(x>1/4\)이면 (c,c)를 반복하는 순수 SPNE를 주장할 수 없다.

### Exam Solution

\[
d=c(1-2x),\quad y^*=(q-p+c)/(2c).
\]
\[
R_1=pD_1,\quad R_2=q(1-D_1),\quad
BR_1=(q+c)/2,\quad BR_2=(p+c)/2.
\]
\[
p=q=c,\quad R_i=c/2;\quad c/2\ge2cx\iff x\le1/4.
\]
전 시장 확보 일탈 및 경계 동률 검사. 유한반복의 유일 NE 반복은 단계 NE 유일성 조건 아래 성립.

## Q5. Stochastic games / multi-agent RL

### Full Solution

**문제 (답안 p.9):** multi-agent 환경에서 단일 MDP만으로 행동 학습을 설명하기 어려운 이유, stochastic game framework 및 Section 3–5의 알고리즘을 설명한다. 아래는 답안의 논리 흐름을 보강한 표준 수학표기이며 원 논문 식 번호를 새로 주장하지 않는다.

#### Section 2 — MDP에서 stochastic game으로

**MDP:** 단일 agent가 상태 s에서 행동 a를 고르면 즉시 보상 r, 이후 상태는 \(P(s'|s,a)\)에 따라 이동한다.
\[
V^*(s)=\max_a\left[r(s,a)+\gamma\sum_{s'}P(s'|s,a)V^*(s')\right].
\]
각 항: 현재보상 + 미래 상태별 가치의 확률가중 평균 × 할인인자. 오직 내 행동이 전이확률에 들어간다.

**Matrix game:** 여러 agent의 공동 행동 \(\mathbf a=(a_1,\ldots,a_n)\)이 각자의 보수 \(u_i(\mathbf a)\)를 결정하지만 상태 전이는 없다.

**Stochastic game:** 두 모형의 결합. 공동 행동이 보수와 상태 전이를 동시에 바꾼다.
\[
Q_i(s,\mathbf a)=r_i(s,\mathbf a)+\gamma\sum_{s'}P(s'|s,\mathbf a)V_i(s').
\]
\[
V_i(s)=\sum_{\mathbf a}\left[\prod_j\sigma_j(a_j|s)\right]Q_i(s,\mathbf a)
\]
(상태별 독립 혼합전략일 때). 상대도 학습하면 \(\sigma_{-i}\)가 변경되므로 개인 기준 환경이 non-stationary해진다.

#### Section 3 — Game-theoretic 방법과 RL 방법

| 방법 | 무엇을 계산 | 주요 조건·주의 |
|---|---|---|
| Shapley value iteration | 상태별 zero-sum 행렬게임의 값으로 Bellman 갱신 | 알려진 모형, 할인 zero-sum |
| Pollatschek–Avi-Itzhak | 확정 정책의 가치 계산 후 정책 개선 | zero-sum 정책 반복, 단순 Q-learning 아님 |
| Minimax-Q | 경험 표본으로 zero-sum 공동행동 Q 갱신 | 단계의 minimax 보수 |
| Nash-Q | 경험으로 각 agent Q를 배우고 상태별 NE 보수로 갱신 | general-sum에서도 가능, NE 선택·수렴 조건 필요 |

Shapley에서 MDP의 max를 행렬게임 값 연산자로 변경:
\[
V(s)=\max_{\sigma_1}\min_{\sigma_2}
\sum_{a,b}\sigma_1(a)\sigma_2(b)Q_1(s,a,b).
\]
Minimax-Q 또는 Nash-Q의 표준 TD 갱신:
\[
Q_i^{new}=(1-\eta)Q_i^{old}+\eta\underbrace{[r_i+\gamma V_i(s')]}_{\text{TD target}},
\]
\(\eta\)는 학습률, \(\gamma\)는 미래 할인. 차이는 \(V_i(s')\)를 계산하는 equilibrium operator에 있다.

Nash-Q는 \(\sigma^*\)가 \(Q_1,\ldots,Q_n\)의 상태별 NE라고 할 때
\[
V_i(s')=E_{\mathbf a\sim\sigma^*}[Q_i(s',\mathbf a)].
\]
복수 NE마다 이 값이 다를 수 있으므로 선택규칙이 없다면 갱신 목표가 달라질 수 있다. 모든 general-sum 게임에서 Nash-Q가 유일한 NE로 수렴한다고 주장하면 안 된다.

#### Section 4 — 상대를 관찰하는 방법: Fictitious play / JAL

**Fictitious play:** 상대가 과거 선택한 행동의 경험적 분포를 계산하고 그 분포에 최적으로 대응.
\[
\widehat\sigma_{-i}^{t}(a)=\frac{N_{-i}^{t}(a)}{t},\qquad
a_i^{t+1}\in\arg\max_{a_i}E_{\widehat\sigma_{-i}^{t}}[u_i(a_i,a_{-i})].
\]
예: 상대가 10회 중 행동 A를 7회, B를 3회 선택. A/B 보수가 내 행동 X에서 2/0, Y에서 0/3이라면
\[
EU(X)=.7(2)+.3(0)=1.4,\quad EU(Y)=.7(0)+.3(3)=.9
\]
따라서 X가 BR. 다음 관측에서 빈도와 BR을 갱신한다. 한 시점의 BR은 순수 행동일 수 있지만 시간평균 행동 빈도는 혼합 균형에 접근할 수 있다. 수렴은 게임 유형과 알고리즘 조건에 따라 다르다.

**Joint Action Learner:** 공동 행동별 경험보수 또는 Q를 추정하고 상대 행동의 분포를 학습하여
\[
\overline Q_i(s,a_i)=\sum_{a_{-i}}\widehat P(a_{-i}|s)Q_i(s,a_i,a_{-i})
\]
를 비교한다. 상대 모델과 공동 행동 관찰이 유용하지만 학습 상대의 정책이 지속적으로 변하면 추정이 지연될 수 있다.

#### Section 5 — 결론과 제한

1. 일반합에서 여러 균형 중 어떤 결과를 선택할지 해결해야 한다.
2. 매트릭스 게임 단계 해법과 장기 상태 전이의 연결이 핵심이다.
3. 모든 상대의 보상·행동 관측을 요구하면 현실에 적용하기 어렵다.
4. 협력 팀원이나 비합리적 상대에 대한 학습정책은 이상적인 NE만 가정한 경우와 다르다.

**시험 서술:** MDP는 단일agent·다중 상태, matrix game은 복수agent·단일 상태, stochastic game은 복수agent·다중 상태. Shapley와 minimax-Q의 zero-sum 가정, Nash-Q의 equilibrium selection, fictitious play의 경험 분포를 반드시 구별한다.

### Exam Solution

\[
Q_i(s,\mathbf a)=r_i+\gamma\sum_{s'}P(s'|s,\mathbf a)V_i(s').
\]
\[
V_{\rm zero\ sum}=\max_{\sigma_1}\min_{\sigma_2}E[Q_1],\qquad
V_i^{NE}=E_{\sigma^*}[Q_i].
\]
Fictitious play: empirical distribution → best response. JAL: joint action values + 상대 행동 추정. General-sum multiple NE와 학습 수렴을 혼동하지 않는다.
