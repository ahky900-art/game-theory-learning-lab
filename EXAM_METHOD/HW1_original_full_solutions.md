# HW1 원문 기반 상세 풀이 — 8문제

자료: 첨부 Homework 1 원본. 원문의 수치와 문항 번호를 우선하며, 수식이 Word 추출 과정에서 누락된 경우 별도 경고한다. **Full Solution: 조건 → 수식 → 중간 계산 → 답 → 검산**, **Exam Solution: 시간 제한 재현용**.

## Q1. 2×2 simultaneous game — dominance, pure/mixed NE, Pareto

### Full Solution
**원문 보수행렬** (왼쪽 값 P1, 오른쪽 값 P2)

| P1 \ P2 | L | R |
|---|---|---|
| U | (5,3) | (0,0) |
| D | (1,1) | (3,5) |

**(a) 행동집합.** $A_1=\{U,D\},\ A_2=\{L,R\}$. 동시에 선택하므로 상대의 현재 행동을 관찰할 수 없다.

**(b–c) 지배전략 / 지배전략 균형.** P1: L 고정이면 $5>1$로 U, R 고정이면 $3>0$으로 D. P2: U 고정이면 $3>0$으로 L, D 고정이면 $5>1$로 R. 따라서 누구도 dominant strategy가 없고 dominant-strategy equilibrium도 없다. **조건마다 비교 대상은 자신의 payoff**다.

**(d–e) 최적반응의 교점.**
- $BR_1(L)=U,\ BR_1(R)=D$.
- $BR_2(U)=L,\ BR_2(D)=R$.
- 순수 NE: $\boxed{(U,L),(D,R)}$. 각 칸에서 상대 행동을 고정했을 때 일방 이탈로 이득을 얻지 못한다.

**(f) 혼합 NE.** $p=\Pr_1(U)$, $q=\Pr_2(L)$.
$$
EU_1(U)=5q+0(1-q)=5q,\quad EU_1(D)=q+3(1-q)=3-2q.
$$
$$
5q=3-2q\ \Rightarrow 7q=3\ \Rightarrow \boxed{q=3/7}.
$$
P2의 무차별 조건은
$$
EU_2(L)=3p+1(1-p)=1+2p,\quad EU_2(R)=0p+5(1-p)=5-5p.
$$
$$
1+2p=5-5p\Rightarrow7p=4\Rightarrow\boxed{p=4/7}.
$$
따라서 $P1:(U,D)=(4/7,3/7)$, $P2:(L,R)=(3/7,4/7)$. 기대 payoff는 $EU_1=15/7,\ EU_2=15/7$. **혼합확률 q는 P1의 효용을 같게 해 구하고 p는 P2의 효용을 같게 해 구한다.**

**(g) Pareto.** $(U,L)=(5,3)$, $(D,R)=(3,5)$는 서로 우월하지 않으며 둘 다 효율적이다. $(U,R)=(0,0)$, $(D,L)=(1,1)$은 Pareto dominated. 혼합 NE payoff $(15/7,15/7)$은 $(5,3)$에도 열등하므로 Pareto efficient가 아니다.

### Exam Solution
1. BR 겹침: $(U,L),(D,R)$.
2. $5q=3-2q\Rightarrow q=3/7$.
3. $1+2p=5-5p\Rightarrow p=4/7$.
4. Mixed NE: $(p,q)=(4/7,3/7)$, payoff $(15/7,15/7)$.
5. Pareto-efficient pure outcomes: $(U,L),(D,R)$.

## Q2. 3×3 엄격 지배전략 반복 제거

### Full Solution
| P1 \ P2 | L | M | R |
|---|---|---|---|
| T | (4,2) | (3,3) | (2,1) |
| M | (3,1) | (2,2) | (4,0) |
| B | (1,4) | (1,3) | (0,2) |

**(a) Iterated elimination — 제거 시 매 단계 남은 행렬에서만 비교.**

Step 1. P1의 B는 T에 엄격 지배: $4>1,\ 3>1,\ 2>0$ → B 제거.

Step 2. B를 제거한 후 P2의 R은 M에 지배: T행에서 $3>1$, M행에서 $2>0$ → R 제거.

Step 3. L/M열만 남았으므로 P1의 M은 T에 지배: L열 $4>3$, M열 $3>2$ → M 제거.

Step 4. T행만 남았으므로 P2의 L은 M에 지배: $3>2$ → L 제거.

**(b) 잔존 결과:** $\boxed{(T,M):(3,3)}$.

**(c) 원게임의 순수 NE 확인:** P1의 BR은 $BR_1(L)=T,\ BR_1(M)=T,\ BR_1(R)=M$. P2의 BR은 $BR_2(T)=M,\ BR_2(M)=M,\ BR_2(B)=L$. 교점은 $(T,M)$뿐.

**(d) 지배전략 균형인가? 아니오.** 원래 게임에서 P2가 R을 택하면 P1은 $4>2$이므로 M을 선호한다. 원래 게임에서 P1이 B를 택하면 P2는 L의 payoff 4가 M의 3보다 높다. **반복 제거로 유일한 결과가 남는 것과 원게임에 dominant strategy가 있다는 것은 다른 주장**이다.

### Exam Solution
$B$행 삭제 → $R$열 삭제 → P1 $M$행 삭제 → P2 $L$열 삭제 → $(T,M)$, payoff $(3,3)$. 원래 행렬의 BR 교점도 $(T,M)$. 원게임 dominant-strategy equilibrium은 아니다.

## Q3. Matching Pennies — 그래프의 BR 교점

### Full Solution
| P1 \ P2 | Head | Tail |
|---|---|---|
| Head | (-1,1) | (1,-1) |
| Tail | (1,-1) | (-1,1) |

P1은 서로 다른 면, P2는 같은 면을 선호한다. 따라서 어느 순수 칸에서도 둘 다 BR이 아니므로 pure NE 없음.

$p=\Pr_1(H)$, $q=\Pr_2(H)$:
$$
EU_1(H)=(-1)q+1(1-q)=1-2q,\qquad EU_1(T)=q-(1-q)=2q-1.
$$
$$
1-2q=2q-1\Rightarrow\boxed{q=1/2}.
$$
$$
EU_2(H)=p-(1-p)=2p-1,\quad EU_2(T)=(-1)p+(1-p)=1-2p.
$$
$$
2p-1=1-2p\Rightarrow\boxed{p=1/2}.
$$
BR 그래프에서는 P1의 switch가 $q=1/2$, P2의 switch가 $p=1/2$. 두 대응의 교점 $(1/2,1/2)$만 균형이다. 기대 payoff $(0,0)$.

### Exam Solution
$1-2q=2q-1 \Rightarrow q=1/2$; $2p-1=1-2p\Rightarrow p=1/2$. Pure NE 없음, unique mixed NE $(1/2,1/2)$.

## Q4. Asymmetric Cournot — 설비투자 고정비와 생산량

### Full Solution
원문 수식 일부가 Word 텍스트 추출에서 비어 있지만 제출 풀이의 모형은 $P=a-q_1-q_2,\ C_1=cq_1^2,\ C_2=100+cq_2$이다. 100은 이미 투자했다면 생산량 FOC에 영향을 주지 않는 매몰비용이다.

$$
\pi_1=(a-q_1-q_2)q_1-cq_1^2
=aq_1-(1+c)q_1^2-q_1q_2.
$$
$$
\frac{\partial\pi_1}{\partial q_1}=a-2(1+c)q_1-q_2=0
\Rightarrow BR_1(q_2)=\max\{0,(a-q_2)/[2(1+c)]\}.
$$
$$
\pi_2=(a-q_1-q_2)q_2-(100+cq_2)
=(a-c-q_1)q_2-q_2^2-100.
$$
$$
\frac{\partial\pi_2}{\partial q_2}=a-c-q_1-2q_2=0
\Rightarrow BR_2(q_1)=\max\{0,(a-c-q_1)/2\}.
$$
내부해는 $2(1+c)q_1+q_2=a$, $q_1+2q_2=a-c$. 첫 식 ×2 후 둘째 식 빼기:
$$
4(1+c)q_1+2q_2-(q_1+2q_2)=2a-(a-c)
$$
$$
(3+4c)q_1=a+c\Rightarrow \boxed{q_1^*=(a+c)/(3+4c)}.
$$
$$
q_2^*=\frac{a-c-q_1^*}{2}
=\boxed{\frac{a+2ac-2c-2c^2}{3+4c}}.
$$
이때 $q_2^*\ge0$ 조건을 점검한다. 음수가 된다면 $q_2=0$, $q_1=\max\{0,a/[2(1+c)]\}$인 경계 후보와 P2의 BR 조건을 확인한다. SOC: $-2(1+c)<0$, $-2<0$.

### Exam Solution
$\pi_1=(a-q_1-q_2)q_1-cq_1^2,\ \pi_2=(a-q_1-q_2-c)q_2-100$. FOCs: $2(1+c)q_1+q_2=a$, $q_1+2q_2=a-c$. Solve and check nonnegativity.

## Q5. Bertrand, Cournot, Monopoly

### Full Solution
공통 조건: 역수요 $P=80-Q$, 한계비용 $c=20$.

**(a) Bertrand:** 동질제품의 동시 가격 경쟁, 동일 한계비용 → $P^*=c=20$, $Q=80-20=60$, 양사 이윤 0.

**(b) Cournot:** $Q=q_1+q_2$.
$$
\pi_i=[80-q_i-q_j-20]q_i=(60-q_i-q_j)q_i.
$$
$$
FOC_i=60-2q_i-q_j=0\Rightarrow q_i=30-q_j/2.
$$
대칭해 $q_1=q_2=q$: $60-3q=0 \Rightarrow q=20$. 따라서 $Q=40$, $P=40$, 각 이윤 $(40-20)\cdot20=400$, 총이윤 800.

**(c) Monopoly:** $\pi=(80-Q-20)Q=60Q-Q^2$. FOC $60-2Q=0\Rightarrow Q=30$, $P=50$, $\pi=900$.

**(d) 순위:** 가격 $20<40<50$, 총생산 $60>40>30$, 총이윤 $0<800<900$. 가격경쟁은 가격을 한계비용까지 내리지만 수량경쟁에서는 각 사가 총산출의 가격하락 효과를 일부만 내재화한다.

### Exam Solution
Bertrand $(P,Q,\Pi)=(20,60,0)$; Cournot $(40,40,800)$; Monopoly $(50,30,900)$. FOC Cournot $60-2q_i-q_j=0$, Monopoly $60-2Q=0$.

## Q6. Zero-sum game — primal / dual LP, maxmin / minmax 검산

### Full Solution

**원문 해석.** 두 명의 Player가 동시에 행과 열을 선택하는 zero-sum game이다. 각 칸의 보수는 \((a_{ij},-a_{ij})\)이므로 P1이 얻는 만큼 P2가 잃는다. 문제의 (a)~(d)는 **최대보장전략 → 상대의 최소상한전략 → 원문 LP의 관계 → Nash equilibrium** 순으로 연결된다.

#### Step 0. Payoff matrix / 누가 무엇을 극대화하는가

\[
A=\begin{pmatrix}
2&-1&1\\
-2&3&0\\
1&0&-1
\end{pmatrix}.
\]

| P1 \ P2 | Column 1 | Column 2 | Column 3 |
|---|---:|---:|---:|
| Row 1 | 2 | -1 | 1 |
| Row 2 | -2 | 3 | 0 |
| Row 3 | 1 | 0 | -1 |

P1 확률 \(\mathbf x=(x_1,x_2,x_3)\), P2 확률 \(\mathbf y=(y_1,y_2,y_3)\), 각각의 합은 1이고 모든 확률이 0 이상이다. 기대보수는

\[
E[u_1]=\mathbf x^\top A\mathbf y.
\]

여기서 \(x_i\)는 **P1의 행 선택 확률**, \(y_j\)는 **P2의 열 선택 확률**이다. P1은 보수의 **하한** \(v\)를 최대화하고 P2는 보수의 **상한** \(z\)를 최소화한다.

#### (a) Player 1 maxmin LP — 모든 열에 대한 보험

P2가 **1열을 확정** 선택할 때 P1의 기대보수는 첫 열에 각 행 확률을 곱하여

\[
\underbrace{2x_1}_{\text{Row 1}}+
\underbrace{(-2)x_2}_{\text{Row 2}}+
\underbrace{x_3}_{\text{Row 3}}
=2x_1-2x_2+x_3.
\]

같은 원리로 2열은 \(-x_1+3x_2+0x_3\), 3열은 \(x_1+0x_2-x_3\). **보장값 \(v\)는 어느 열을 당해도 지켜야 하므로 모든 열 기대보수가 \(v\) 이상**이어야 한다.

\[
\begin{aligned}
\max_{x_1,x_2,x_3,v}\quad &v\\
\text{s.t.}\quad
&2x_1-2x_2+x_3\ge v &&\text{(Col 1)}\\
&-x_1+3x_2\ge v &&\text{(Col 2)}\\
&x_1-x_3\ge v &&\text{(Col 3)}\\
&x_1+x_2+x_3=1,\quad x_i\ge0.
\end{aligned}
\]

**왜 \(\ge\) 인가?** \(v\)가 P1이 *최소한* 받아야 하는 보수이기 때문이다. \(\le\)로 놓으면 P1의 목적과 반대가 된다.

**Step A1. 게임값의 상한을 먼저 증명한다.** 1열 보수를 \(C_1\), 2열 보수를 \(C_2\)라고 놓으면

\[
\begin{aligned}
C_1+C_2
&=(2x_1-2x_2+x_3)+(-x_1+3x_2)\\
&=x_1+x_2+x_3=1.
\end{aligned}
\]

두 제약에서 \(C_1\ge v,\ C_2\ge v\)이므로

\[
C_1+C_2\ge2v\Rightarrow
\boxed{v\le\tfrac12}.
\]

이것은 모든 전략에 적용되는 **upper bound**다. 단지 \(v=1/2\)라고 추측한 것이 아니다.

**Step A2. 이 상한에 실제로 도달하는 확률을 계산한다.** 3개 열의 기대보수를 모두 \(1/2\)로 만드는 후보를 찾는다.

\[
\begin{cases}
2x_1-2x_2+x_3=1/2,\\
-x_1+3x_2=1/2,\\
x_1-x_3=1/2,\\
x_1+x_2+x_3=1.
\end{cases}
\]

세 번째 식에서 \(x_3=x_1-\tfrac12\). 첫 식에 대입하면

\[
2x_1-2x_2+x_1-\tfrac12=\tfrac12
\Rightarrow 3x_1-2x_2=1
\Rightarrow x_2=\frac{3x_1-1}{2}.
\]

확률합에 다시 대입한다.

\[
x_1+\frac{3x_1-1}{2}+(x_1-\tfrac12)=1,
\]

\[
2x_1+3x_1-1+2x_1-1=2
\Rightarrow7x_1=4
\Rightarrow\boxed{x_1=\frac47}.
\]

따라서

\[
x_2=\frac{3(4/7)-1}{2}=\frac5{14},
\qquad
x_3=\frac47-\frac12=\frac1{14}.
\]

\[
\boxed{\mathbf x^*=(4/7,5/14,1/14)}.
\]

**Step A3. 세 열 payoff를 직접 검산한다.**

\[
C_1=2(4/7)-2(5/14)+1/14
=16/14-10/14+1/14=7/14=1/2.
\]

\[
C_2=-4/7+3(5/14)
=-8/14+15/14=7/14=1/2.
\]

\[
C_3=4/7-1/14=8/14-1/14=7/14=1/2.
\]

**결론:** 모든 열을 상대로 \(1/2\)를 확보하고 위에서 \(v\le1/2\)를 증명했으므로 \(\boxed{v^*=1/2}\)이다.

#### (b) Player 2 minmax LP — P1의 모든 행을 1/2 이하로 제한

이제 P2는 열을 확률 \(\mathbf y\)로 섞는다. P1이 **1행을 확정** 택했을 때 예상 보수는 행 보수에 열 확률을 곱한

\[
R_1=2y_1-y_2+y_3.
\]

2행은 \(R_2=-2y_1+3y_2\), 3행은 \(R_3=y_1-y_3\). P2는 **P1의 이익을 어느 행에서도 \(z\)보다 커지지 않게** 제한한다.

\[
\begin{aligned}
\min_{y_1,y_2,y_3,z}\quad &z\\
\text{s.t.}\quad
&2y_1-y_2+y_3\le z &&\text{(Row 1)}\\
&-2y_1+3y_2\le z &&\text{(Row 2)}\\
&y_1-y_3\le z &&\text{(Row 3)}\\
&y_1+y_2+y_3=1,\quad y_j\ge0.
\end{aligned}
\]

**왜 \(\le\) 인가?** P2에게 \(z\)는 상대 P1이 *최대로* 얻을 수 있는 payoff의 상한이기 때문이다.

**Step B1. 세 행의 payoff를 \(z=1/2\)로 만든다.** 이 문제에서는

\[
\begin{cases}
2y_1-y_2+y_3=1/2,\\
-2y_1+3y_2=1/2,\\
y_1-y_3=1/2,\\
y_1+y_2+y_3=1.
\end{cases}
\]

세 번째 식에서 \(y_3=y_1-1/2\). 첫 식을 정리:

\[
2y_1-y_2+(y_1-1/2)=1/2
\Rightarrow 3y_1-y_2=1
\Rightarrow y_2=3y_1-1.
\]

확률합에 대입:

\[
y_1+(3y_1-1)+(y_1-1/2)=1
\Rightarrow5y_1=5/2
\Rightarrow\boxed{y_1=1/2}.
\]

그러므로 \(y_2=1/2,\ y_3=0\). **2열은 절반 사용하고 3열은 아예 사용하지 않아도 균형을 만들 수 있다.**

\[
\boxed{\mathbf y^*=(1/2,1/2,0)}.
\]

**Step B2. 세 행의 기대보수를 직접 검산한다.**

\[
R_1=2(1/2)-(1/2)+0=1/2.
\]

\[
R_2=-2(1/2)+3(1/2)=-1+3/2=1/2.
\]

\[
R_3=(1/2)-0=1/2.
\]

따라서 P1이 어느 행으로 바꾸더라도 \(1/2\)를 초과하지 못한다. 이것은 \(z^*\le1/2\)를 보이고 (a)의 \(v^*\ge1/2\)와 합쳐 최적성을 확정한다.

#### (c) 두 LP 사이의 관계 — Primal / dual / minimax

\[
\underbrace{\max_{\mathbf x}\min_{\mathbf y}\mathbf x^\top A\mathbf y}_{\text{P1 maxmin}}
=
\underbrace{\min_{\mathbf y}\max_{\mathbf x}\mathbf x^\top A\mathbf y}_{\text{P2 minmax}}
=\boxed{\frac12}.
\]

**Maxmin**은 P1이 손해를 최소화하도록 보장보수를 최대화한다는 의미이며, **minmax**는 P2가 P1에게 줄 수밖에 없는 최고 보수를 최소화한다는 의미다. 두 LP는 적절히 변환된 primal–dual 관계이고 zero-sum minimax theorem 및 LP 강쌍대성에 의해 최적 목적함수가 같다.

#### (d) NE와 게임값의 관계

\(\mathbf x^*\)는 모든 P2 순수열을 상대로 \(1/2\) 보장. \(\mathbf y^*\)는 모든 P1 순수행을 상대로 \(1/2\) 제한. 그래서 어느 플레이어도 혼자 전략을 바꾸어 이득을 얻지 못한다.

\[
\boxed{\mathrm{NE}=(\mathbf x^*,\mathbf y^*)},\quad
\boxed{E[u_1]=+1/2,\ E[u_2]=-1/2}.
\]

**시험에서 흔한 실수:** (1) Player 1은 열이 아닌 **행 확률**을 고른다. (2) \(\ge\) / \(\le\) 방향을 뒤집지 않는다. (3) \(\sum x_i=\sum y_j=1\)을 각각 기록한다. (4) P2의 objective \(z\)도 P1의 payoff 기준이므로 \(z=+1/2\), P2 자신의 payoff는 \(-1/2\)다. (5) minmax theorem의 증명과 임의의 숫자 대입을 구분한다.

### Exam Solution

**Step 1 — Maxmin**
\[
\max v:\; 2x_1-2x_2+x_3\ge v,\; -x_1+3x_2\ge v,\; x_1-x_3\ge v,\quad \sum_i x_i=1,\ x_i\ge0.
\]

**Step 2 — Upper bound**
\[
(2x_1-2x_2+x_3)+(-x_1+3x_2)=\sum_i x_i=1
\Rightarrow 2v\le1.
\]

**Step 3 — Feasible optimal mix**
\[
x_3=x_1-\frac12,\quad x_2=\frac{3x_1-1}{2},\quad
x_1+x_2+x_3=1
\Rightarrow\boxed{\mathbf x=(4/7,5/14,1/14)}.
\]

**Step 4 — Minmax**
\[
\min z:\;2y_1-y_2+y_3\le z,\;-2y_1+3y_2\le z,\;y_1-y_3\le z,\quad \sum_j y_j=1,\ y_j\ge0.
\]

**Step 5 — Solve / verify**
\[
\mathbf y=(1/2,1/2,0),\quad
A^\top \mathbf x=(1/2,1/2,1/2),\quad
A\mathbf y=(1/2,1/2,1/2).
\]

\[
\boxed{v=z=1/2,\quad E[u_1]=1/2,\quad E[u_2]=-1/2}.
\]

## Q7. 3×2 게임 — LCP / Lemke–Howson / 혼합 NE

### Full Solution
| P1 \ P2 | L | R |
|---|---|---|
| A | (4,1) | (0,4) |
| B | (2,3) | (3,2) |
| C | (0,2) | (5,1) |

**(a) Pure NE가 없음.** P1은 L 고정이면 A($4>2>0$), R 고정이면 C($5>3>0$). P2는 A에 R, B에 L, C에 L을 BR로 택한다. 교점 없음.

**(b) LCP 의미:** $x_A,x_B,x_C$와 $y_L,y_R$는 혼합확률. 전략별 slack $s_i=U_1^* - EU_1(i)$, $t_j=U_2^* -EU_2(j)$. 제약 $x_i,s_i\ge0$, $x_is_i=0$; $y_j,t_j\ge0$, $y_jt_j=0$. 즉 **양의 확률로 사용한 행동은 최고 기대효용과 같아 slack 0**이다.
$$
s_A=u-4y_L,\quad s_B=u-[2y_L+3y_R],\quad s_C=u-5y_R.
$$
$$
t_L=v-[x_A+3x_B+2x_C],\quad t_R=v-[4x_A+2x_B+x_C].
$$
정규화 $\sum_i x_i=1,\ \sum_jy_j=1$.

**(c) 혼합균형:** $p=y_L,\ 1-p=y_R$. P1의 기대보수
$$
EU_1(A)=4p,\quad EU_1(B)=2p+3(1-p)=3-p,\quad EU_1(C)=5(1-p)=5-5p.
$$
A와 B를 무차별하게 하는 $4p=3-p$ → $\boxed{p=3/5}$. 이때 A=B=$12/5$, C=2로 C가 더 낮다.
P1이 A를 $r$, B를 $1-r$로 혼합하면 P2 기대보수:
$$
EU_2(L)=1r+3(1-r)=3-2r,\quad EU_2(R)=4r+2(1-r)=2+2r.
$$
$$
3-2r=2+2r\Rightarrow r=1/4.
$$
그래서 $x=(1/4,3/4,0)$, $y=(3/5,2/5)$. 다른 support 조합과 세 행 모두 양의 확률인 full support는 불가능함을 나머지 전략 payoff 및 무차별식으로 확인한다.

**(d) 검증:** P1 보수 $(12/5,12/5,2)$; P2 보수 $(5/2,5/2)$. 쓰는 전략은 모두 BR, 쓰지 않는 C는 BR이 아니다.

**(e) Completely labeled:** 5개 행동라벨 $\{A,B,C,L,R\}$. P1의 C는 확률 0 라벨, 사용한 A/B 및 L/R은 각 최적반응 slack 0 라벨로 합쳐져 전체 5개 라벨을 덮는다. LCP의 확률 0 ↔ 그 행동의 payoff slack>0 관계를 함께 설명한다.

### Exam Solution
P1 payoffs $4p,3-p,5-5p$ → A=B gives $p=3/5$, C=$2<12/5$. P2 $3-2r=2+2r$ → $r=1/4$. $\boxed{x=(1/4,3/4,0),\ y=(3/5,2/5)}$. LCP: $x_is_i=y_jt_j=0$, full labeling.

## Q8. Lemke–Howson pivot / minimum-ratio test

### Full Solution
**(a) 문제 식별:** 원문 Q8은 강의 LN3 슬라이드 32–47의 특정 LCP 두 식과 시작 basis를 제시하고 pivot을 반복하게 한다. 원문 Word 문서에서는 이 식들이 이미지/수식 개체여서 텍스트 추출만으로 정확한 수치행렬을 복원할 수 없다. 따라서 **수치 피벗을 임의로 만든 표**를 정답처럼 제공하지 않는다.

**(b) 정확한 절차:**
1. 문제에 주어진 basic slack 변수를 기저로 놓고 nonbasic 전략변수를 0으로 설정한다.
2. 한 전략변수를 entering variable로 택한다. 그 변수를 늘릴 때 양의 기저변수 중 처음 0이 되는 대상을 minimum ratio test로 찾는다.
3. leaving variable의 dual/complement label을 다음 entering variable로 선택한다.
4. 각 pivot마다 nonnegative feasibility를 유지하며 label 집합을 갱신한다.
5. 모든 전략 label이 한 번씩 포함되는 **completely labeled, nonzero** basis에서 중단한다.
6. $x_i^{\mathrm{prob}}=\tilde x_i/\sum_k\tilde x_k$, $y_j^{\mathrm{prob}}=\tilde y_j/\sum_l\tilde y_l$로 각 플레이어의 가중치를 독립적으로 정규화한다.

**(c) 시험 함정:** 첫 번째 원점의 trivial solution은 확률합 1을 만족하지 않아 실제 NE가 아니다. 피벗 도중의 변수는 보통 unnormalized weights이다. 또한 complementarity $x_is_i=0$만으로 확률합 제약이 자동 성립하지 않는다.

### Exam Solution
Initialize slack basis → choose entering label → minimum ratio test → leave basis → enter complementary variable → iterate until nonzero completely labeled basis → normalize each player's weights separately. 정확한 수치 pivot은 원문에 제시된 행렬을 사용한다.
