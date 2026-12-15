# HW2 원문 기반 상세 풀이 — Q1~Q7

원문: 사용자가 첨부한 Homework Assignment 2. HW3 기존처럼 **영문 문제 의미 → 목표 → 각 소문항 Step → 식 도출 → 검산 → 시험용 요약**을 사용한다. 풀이에서 \(D\)는 수요, \(q\)는 주문량이다.

## Q1. Sequential investment — tree → normal form → NE → SPNE

### Full Solution

**지문 해석:** Player 1이 먼저 새 서비스 투자 I(Invest)와 미투자 N(No invest) 중 선택한다. I를 선택했을 때만 Player 2가 제휴 A(Accept) 또는 거절 R(Reject)을 결정한다. 거절 후에는 P1이 사업을 독립적으로 계속할 C(Continue) 또는 철수 W(Withdraw)를 결정한다. 순서가 있기 때문에 **동적·완전정보 게임**이며 마지막 의사결정부터 해석하는 backward induction을 쓴다.

#### 원문 게임트리를 문자로 재구성

\[
P1\; \xrightarrow{N}\;(2,1)
\]

\[
P1\;\xrightarrow{I}\;P2
\begin{cases}
A\to(5,4)\\
R\to P1:
\begin{cases}
C\to(0,0)\\
W\to(1,2)
\end{cases}
\end{cases}
\]

왼쪽 payoff는 P1의 효용, 오른쪽 payoff는 P2의 효용이다.

#### (a) 전략집합 — 왜 P1이 2개가 아닌 4개인가?

단순 행동(action)은 현재 노드에서 I 또는 N처럼 한 선택을 뜻한다. 반면 **순수전략(pure strategy)**은 자신의 **모든 의사결정 노드에서 할 행동을 미리 정한 완전한 계획**이다. P1은 시작 노드에서 I/N 두 가지, R 이후 노드에서 C/W 두 가지이므로

\[
\underbrace{2}_{\text{initial }I/N}\times
\underbrace{2}_{\text{after rejection }C/W}
=\underbrace{4}_{\text{complete plans}}.
\]

\[
\boxed{S_1=\{(I,C),(I,W),(N,C),(N,W)\}},\quad
\boxed{S_2=\{A,R\}}.
\]

**중요:** N을 선택하면 실제로 R 이후 노드에 도달하지 않지만, 전략은 거기서의 가상 행동도 포함해야 한다. (N,C)와 (N,W)의 실제 결과는 같지만 서로 다른 **전략**이다.

#### (b) Extensive form → normal form: 4×2 각 칸 계산

| P1 전체 전략 | P2 A | P2 R |
|---|---|---|
| (I,C) | (5,4) | (0,0) |
| (I,W) | (5,4) | (1,2) |
| (N,C) | (2,1) | (2,1) |
| (N,W) | (2,1) | (2,1) |

계산 예시:
- ((I,C),A): P1이 I→P2가 A라서 C는 실행되지 않음 → (5,4).
- ((I,C),R): I→R→C → (0,0).
- ((I,W),R): I→R→W → (1,2).
- ((N,W),A): 시작에 N으로 끝남 → (2,1). P2의 A는 실행되지 않음.

#### (c) 순수 NE 전부 찾기 — 서로 BR인 칸만

**Step 1. P2의 열을 고정해 P1의 첫 번째 보수만 세로 비교.**

A열: \((5,5,2,2)\), 최대 5. 따라서 \(BR_1(A)=\{(I,C),(I,W)\}\).

R열: \((0,1,2,2)\), 최대 2. 따라서 \(BR_1(R)=\{(N,C),(N,W)\}\).

**Step 2. P1의 행을 고정해 P2의 두 번째 보수만 가로 비교.**

\[
BR_2(I,C)=\{A\}\quad(4>0),
\]

\[
BR_2(I,W)=\{A\}\quad(4>2),
\]

\[
BR_2(N,C)=BR_2(N,W)=\{A,R\}\quad(1=1).
\]

**Step 3. BR이 겹치는 네 칸.**

\[
\boxed{NE=\{((I,C),A),((I,W),A),((N,C),R),((N,W),R)\}}.
\]

**개념 검산:** (N,C)와 (N,W)가 포함되는 것은 off-path 행동 때문에 정상형에는 여러 NE가 있다는 의미다. **NE는 실제 가지 않는 노드에서의 비합리적인 행동까지 배제하지 않는다.**

#### (d) SPNE — 마지막 노드부터 뒤로

**Step 1: R 이후 P1의 C/W 비교.**

\[
u_1(C)=0,\quad u_1(W)=1,\quad
\boxed{W\text{ chosen because }1>0}.
\]

**Step 2: P2는 R 후 W가 발생할 것을 안다.**

\[
u_2(A)=4,\quad u_2(R\to W)=2,\quad
\boxed{A\text{ chosen because }4>2}.
\]

**Step 3: 최초 P1은 I 후 A가 발생할 것을 안다.**

\[
u_1(I\to A)=5,\quad u_1(N)=2,\quad
\boxed{I\text{ chosen because }5>2}.
\]

따라서

\[
\boxed{SPNE=((I,W),A)},\quad
\boxed{\text{equilibrium path }I\to A},\quad
\boxed{(u_1,u_2)=(5,4)}.
\]

Proper subgames는 I 후 P2의 결정 노드에서 시작하는 게임과 R 후 P1 결정 노드에서 시작하는 게임이다. **모든** 하위게임에서도 NE를 만족하는 것이 SPNE의 추가 요구조건이다.

#### (e) 왜 나머지 NE는 subgame perfect가 아닌가?

| Normal-form NE | SPNE 실패 이유 |
|---|---|
| ((I,C),A) | R 후 하위게임에서 P1이 C(0)보다 W(1)를 선호함. C는 신뢰할 수 없는 후속계획 |
| ((N,C),R) | R 후 C도 비합리적이고, I 후 P2는 R보다 A를 선호 |
| ((N,W),R) | R 후 W는 맞지만 I 후 P2는 R보다 A를 선호 |

**시험용 영어:** “A Nash equilibrium need not be subgame perfect because it may prescribe non-credible actions at off-path nodes.”

**혼동 방지:** SPNE는 항상 NE이지만 NE가 항상 SPNE인 것은 아니다. **Normal form에서 NE를 구하는 것**과 **실제 플레이 경로만 쓰는 것**도 다르다.

### 추가 정밀 분석 · Q1(a)~(e)

#### (a) 액션과 전략의 차이 — 왜 P1 전략이 네 개인가?

P1은 첫 노드에서 I/N, 거절 후 마지막 노드에서 C/W를 정한다. 각 결정 노드의 행동을 하나씩 지정하므로 \(2\times2=4\)개의 complete contingent plan이 있다. \((N,C)\)와 \((N,W)\)는 **실제로 동일한 종료 결과 (2,1)를 만들지만 서로 다른 전략**이다. P2는 I 이후 A/R 두 가지 전략이 있다.

#### (b) Tree → normal form, 칸별 경로 확인

1. \(((I,C),A)\): I → A → (5,4).
2. \(((I,C),R)\): I → R → C → (0,0).
3. \(((I,W),A)\): I → A → (5,4).
4. \(((I,W),R)\): I → R → W → (1,2).
5. \(((N,C),A)\), \(((N,C),R)\), \(((N,W),A)\), \(((N,W),R)\): N에서 종료되므로 모두 (2,1).

**게임트리에서 실행되지 않는 약속도 전략 목록에는 기록하지만 실제 payoff에는 영향을 주지 않는다.**

#### (c) 열별·행별 BR 비교를 표로 검산

| 상대 행동 | P1 payoff 비교 | P1 BR |
|---|---|---|
| P2=A | \(5,5,2,2\) | \((I,C),(I,W)\) |
| P2=R | \(0,1,2,2\) | \((N,C),(N,W)\) |

| P1 전략 | P2 A vs R | P2 BR |
|---|---|---|
| (I,C) | \(4>0\) | A |
| (I,W) | \(4>2\) | A |
| (N,C) | \(1=1\) | A,R |
| (N,W) | \(1=1\) | A,R |

상호 최적반응인 교점 4개가 NE이다. **여기까지는 off-path 노드가 합리적인지 아직 확인하지 않는다.**

#### (d) Every proper subgame 확인

최종 노드의 하위게임에서 P1은 W가 C보다 우월하다 (1>0). I 이후 전체 하위게임에서 P2는 W를 예상하므로 A (자기 payoff 4) vs R (자기 payoff 2) → A. 전체 게임에서 P1은 I (5) vs N (2) → I. 이것이 SPNE의 모든 부분에서 유효한 전략을 만드는 backward induction이다.

#### (e) 왜 순수 NE 4개 중 하나만 SPNE인가?

- \(((I,C),A)\)는 오프패스 최종 P1 노드의 C가 비합리적이다 (C payoff 0, W payoff 1).
- \(((N,C),R)\)는 최종 P1 노드의 C도 비합리적이고 P2의 R도 투자 이후 하위게임의 최적반응이 아니다.
- \(((N,W),R)\)는 최종 노드는 합리적이지만 투자 후 P2가 R을 택하는 계획은 A의 payoff 4와 비교할 때 비합리적이다.
- \(((I,W),A)\)만 모든 하위게임에서 최적반응이다.

**시험용 한 문장:** NE는 전체 전략의 일방이탈을 차단한다; SPNE는 **모든 subgame에서** 일방이탈을 차단한다.


### 추가 심화 · Q1(a)–(e) 빠짐없는 전략/균형 판정

**1단계 — 액션과 전략 구분.** 최초의 I/N은 P1의 한 번의 **action**이지만 normal-form에서 P1의 strategy는 초기에 I/N와 거절 후 C/W를 모두 지정한다. 이 때문에 N이 실제 선택됐더라도 \((N,C)\)와 \((N,W)\)가 서로 다른 전략이다. 단순히 \(\{I,N\}\)라고 쓰면 (a)가 틀린다.

**2단계 — 전체 4×2 정상형의 BR을 차례로 표시.**

| P2 고정 | P1 네 전략의 payoff | 최대치와 최적반응 |
|---|---|---|
| A | \(5,5,2,2\) | 5 → (I,C),(I,W) |
| R | \(0,1,2,2\) | 2 → (N,C),(N,W) |

P1이 I인 두 행에는 P2가 A를 선호하고, P1이 N인 두 행에는 A와 R의 P2 payoff가 모두 1이다. 그러므로 **교점이 네 개**다.

**3단계 — 왜 정상형 NE 4개인데 SPNE는 1개인가?** NE 검사는 **처음부터 전체 전략을 한 명만 바꾸는 이탈**을 비교한다. 반면 SPNE는 실제 도달하지 않는 node를 포함해 **모든 proper subgame의 전략**도 NE여야 한다. 예를 들어 \(((I,C),A)\)에서 P2가 실제 A를 하면 C는 발생하지 않아 NE이지만, 마지막 P1 node에서 C(0)보다 W(1)가 좋으므로 SPNE가 아니다.

**4단계 — backward induction을 노드별 payoff로 재검산.**
\[
\underbrace{\max\{0,1\}=1}_{\text{P1 after rejection}}\Rightarrow W,
\]
\[
\underbrace{\max\{4,2\}=4}_{\text{P2 after investment}}\Rightarrow A,
\]
\[
\underbrace{\max\{5,2\}=5}_{\text{P1 initially}}\Rightarrow I.
\]

균형에서 P1은 (I,W)라는 **완전전략**을 쓰지만 실제 경로에서는 W를 실행하지 않는다. **Equilibrium strategy ≠ realized path**라는 점이 핵심이다.

**시험 영어 질문 대응:** “List the pure strategies”는 모든 노드 행동을 적으라는 뜻, “Find NE”는 normal-form BR 교점을, “Find SPNE”는 모든 proper subgame에 backward induction을 수행하라는 뜻이다.


### Exam Solution

1. Strategies: \(S_1=\{(I,C),(I,W),(N,C),(N,W)\}\), \(S_2=\{A,R\}\).
2. P1 BR: \(BR_1(A)=\{(I,C),(I,W)\}\), \(BR_1(R)=\{(N,C),(N,W)\}\).
3. P2 BR: \(A\) if I; \(A,R\) if N.
4. \(NE=\{((I,C),A),((I,W),A),((N,C),R),((N,W),R)\}\).
5. Backward induction: \(\underbrace{1>0}_{W>C}\Rightarrow W;\ \underbrace{4>2}_{A>R}\Rightarrow A;\ \underbrace{5>2}_{I>N}\Rightarrow I\).
6. \(\boxed{SPNE=((I,W),A),\ u=(5,4)}\). Non-SPNE equilibria fail sequential rationality in proper subgames.

## Q2. Stackelberg (선행·후행) versus Cournot (동시 선택)

### Full Solution

**문제 원문 수치:** 동질제품, 역수요 \(P(Q)=100-Q=100-q_1-q_2\). Firm 1의 비용 \(C_1=10q_1\), Firm 2의 비용 \(C_2=20q_2\). 모든 생산량은 0 이상, 설비 용량 제약 없음.

**구분해야 할 게임:** Stackelberg에서는 Firm 1이 \(q_1\)을 먼저 정하고 Firm 2가 그것을 본 뒤 \(q_2\)를 정한다(동적 게임). Cournot에서는 서로 관찰하지 않고 생산량을 **동시에** 결정한다(정적 게임).

#### (a) 후발 Firm 2의 BR — 왜 먼저 푸는가?

**Step 1. 가격 × 생산량 − 생산비용:**

\[
\begin{aligned}
\pi_2(q_1,q_2)
&=\underbrace{P(Q)q_2}_{\text{revenue}}-\underbrace{20q_2}_{\text{cost}}\\
&=(100-q_1-q_2)q_2-20q_2\\
&=(80-q_1-q_2)q_2\\
&=80q_2-q_1q_2-q_2^2.
\end{aligned}
\]

**Step 2. \(q_2\)로 편미분한다.** Firm 2가 움직일 때 이미 정해진 \(q_1\)은 상수로 둔다.

\[
\frac{\partial\pi_2}{\partial q_2}
=80-q_1-2q_2=0
\Rightarrow 2q_2=80-q_1
\Rightarrow q_2=\frac{80-q_1}{2}.
\]

**Step 3. SOC 및 경계.**

\[
\frac{\partial^2\pi_2}{\partial q_2^2}=-2<0.
\]

그래서 내부 FOC가 최대이며, 음수 생산 불가 조건까지 고려하면

\[
\boxed{BR_2(q_1)=
\begin{cases}
(80-q_1)/2,&0\le q_1<80,\\
0,&q_1\ge80.
\end{cases}}
\]

또는 \(\max\{0,(80-q_1)/2\}\)로 써도 된다. \(q_1=80\)의 FOC 값도 0이므로 두 식은 일치한다.

#### (b) Stackelberg: Leader가 follower의 BR을 자신의 이윤에 대입

**Step 1. 후발 대응을 예상해 시장가격 계산:**

\[
\begin{aligned}
P&=100-q_1-\frac{80-q_1}{2}\\
&=100-q_1-40+\frac{q_1}{2}\\
&=\boxed{60-\frac{q_1}{2}}.
\end{aligned}
\]

**Step 2. Firm 1의 이윤함수:**

\[
\begin{aligned}
\pi_1&=(P-10)q_1\\
&=(60-q_1/2-10)q_1\\
&=(50-q_1/2)q_1\\
&=50q_1-\frac12q_1^2.
\end{aligned}
\]

**Step 3. Leader의 FOC/SOC:**

\[
\frac{d\pi_1}{dq_1}=50-q_1=0
\Rightarrow\boxed{q_1^S=50}.
\]

\[
\frac{d^2\pi_1}{dq_1^2}=-1<0.
\]

**Step 4. 다시 follower BR에 대입:**

\[
q_2^S=\frac{80-50}{2}=\boxed{15}.
\]

\[
P^S=100-50-15=\boxed{35}.
\]

**Step 5. 수익과 이윤 계산:**

\[
\pi_1^S=(35-10)\cdot50=25\cdot50=\boxed{1250},
\]

\[
\pi_2^S=(35-20)\cdot15=15\cdot15=\boxed{225}.
\]

**Step 6. \(q_1\ge80\) 경계를 따로 검산해야 한다.** 이 구간에서는 후발자 \(q_2=0\), 그래서

\[
\pi_1=(100-q_1-10)q_1=(90-q_1)q_1.
\]

이 식의 무제약 최대점 \(q_1=45\)는 **구간 \(q_1\ge80\) 밖**이다. 따라서 이 구간에서는 \(q_1=80\)이 최선이고

\[
\pi_1(80)=(90-80)80=800<1250.
\]

따라서 \(q_1^S=50\)은 전체 영역에서도 최적이다.

#### (c) Cournot: 두 기업의 FOC를 동시에 푼다

**Firm 1:**

\[
\pi_1=(100-q_1-q_2-10)q_1=(90-q_1-q_2)q_1.
\]

\[
\frac{\partial\pi_1}{\partial q_1}=90-2q_1-q_2=0
\Rightarrow\boxed{2q_1+q_2=90}.
\]

**Firm 2:**

\[
\pi_2=(80-q_1-q_2)q_2,\quad
\frac{\partial\pi_2}{\partial q_2}=80-q_1-2q_2=0
\Rightarrow\boxed{q_1+2q_2=80}.
\]

**중간 대수 연산 생략 없이:**

첫 식에서 \(q_2=90-2q_1\).

\[
q_1+2(90-2q_1)=80
\Rightarrow q_1+180-4q_1=80
\]

\[
-3q_1=-100\Rightarrow \boxed{q_1^C=100/3}.
\]

\[
q_2^C=90-2(100/3)=270/3-200/3=\boxed{70/3}.
\]

**가격 및 각 기업 이윤:**

\[
Q^C=\frac{100+70}{3}=\frac{170}{3}\approx56.667,
\]

\[
P^C=100-\frac{170}{3}=\frac{130}{3}\approx43.333.
\]

\[
\pi_1^C=(P^C-10)q_1^C
=(130/3-30/3)(100/3)
=\boxed{10000/9\approx1111.111}.
\]

\[
\pi_2^C=(P^C-20)q_2^C
=(130/3-60/3)(70/3)
=\boxed{4900/9\approx544.444}.
\]

**검산:** 두 생산량 모두 0보다 크며 두 SOC가 \(-2<0\)이다.

#### (d) 경쟁 방식 비교 — first-mover advantage

| 지표 | Stackelberg | Cournot | 비교 |
|---|---:|---:|---|
| Firm 1 생산량 | 50 | \(100/3\approx33.33\) | S 더 큼 |
| Firm 2 생산량 | 15 | \(70/3\approx23.33\) | S 더 작음 |
| 전체 생산량 | 65 | \(170/3\approx56.67\) | S 더 큼 |
| 시장가격 | 35 | \(130/3\approx43.33\) | S 더 낮음 |
| Firm 1 이윤 | 1250 | \(10000/9\approx1111.11\) | S 더 큼 |
| Firm 2 이윤 | 225 | \(4900/9\approx544.44\) | S 더 작음 |

**왜 선발자가 유리한가?** Firm 1은 생산량 50을 먼저 확정해 후발자의 최적반응 \(q_2=(80-q_1)/2\)을 15까지 낮춘다. 이것은 상대의 BR을 계산하고 나서 자신이 먼저 선택할 수 있다는 **commitment advantage**이지 먼저 생산하면 무조건 유리하다는 보편 명제가 아니다.

**시험에서 주의:** Cournot은 \(q_2(q_1)\)를 **Firm 1 이윤에 미리 대입하면 안 된다**. 각자가 상대 수량을 고정해 편미분하고 두 BR을 연립해야 한다. 반대로 Stackelberg는 Leader가 follower의 BR을 반드시 자신의 목적함수에 대입해야 한다.

### 추가 정밀 분석 · Q2(a)~(d)

#### (a) 왜 P2부터 푸나?

Stackelberg는 P1이 생산량을 먼저 선택하고 P2가 그 수량을 보고 반응하는 순차게임이므로 backward induction을 사용한다. P2가 P1 수량 \(q_1\)을 **상수로 취급하여** 자신의 \(q_2\)에 대해 최적화한다.
$$
\pi_2=[100-(q_1+q_2)-20]q_2
=80q_2-q_1q_2-q_2^2.
$$
$$
\frac{\partial\pi_2}{\partial q_2}=80-q_1-2q_2.
$$
각 항의 미분: \(80q_2\to80\), \(-q_1q_2\to-q_1\), \(-q_2^2\to-2q_2\). \(q_1\ge80\)이면 내부해가 0 이하이므로 실제 \(BR_2=0\).

#### (b) Leader의 piecewise 문제도 검사

**Case 1: \(0\le q_1\le80\).** \(q_2=(80-q_1)/2\). P1은 **P2의 반응함수를 넣은 뒤** 미분:
$$
\pi_1=[100-q_1-(80-q_1)/2-10]q_1.
$$
분모 2로 정리하면 \(100-10-40-q_1+q_1/2=50-q_1/2\).
$$
\pi_1=50q_1-\frac12q_1^2,\quad \pi_1'=50-q_1,\quad\pi_1''=-1<0.
$$
\(q_1=50\)은 이 범위 내부의 유효한 최대점이다.

**Case 2: \(q_1\ge80\).** P2는 0 생산. P1 이윤 \(\pi_1=(90-q_1)q_1=90q_1-q_1^2\). 미분 \(90-2q_1<0\) for \(q_1\ge80\); 그러므로 이 구간의 최댓값은 \(q_1=80\)에서 \(800\). \(1250>800\), case 1이 전역 최적.

**후방귀납 검산:** P1이 50 선택 → P2가 \((80-50)/2=15\) 선택. 가격 \(35\). P1 이윤 \(25\times50=1250\), P2 이윤 \(15\times15=225\).

#### (c) Cournot는 왜 다른가?

P1과 P2가 **동시에** 생산량을 결정한다. P1은 \(q_2\)를 자신의 미분에서 상수로 보고, P2도 \(q_1\)을 상수로 본다.
$$
\pi_1=(90-q_1-q_2)q_1
=90q_1-q_1^2-q_1q_2,\quad FOC_1=90-2q_1-q_2=0.
$$
$$
\pi_2=(80-q_1-q_2)q_2,\quad FOC_2=80-q_1-2q_2=0.
$$
식 1에서 \(q_2=90-2q_1\); 식 2에 대입해 \(80-q_1-2(90-2q_1)=0\), 즉 \(3q_1=100\), \(q_1=100/3\), \(q_2=70/3\). 모두 양수라 내부해 조건 충족. SOC 둘 다 -2.
$$
P=100-(100/3+70/3)=\frac{130}{3},\quad
\pi_1=(130/3-30/3)(100/3)=10000/9.
$$
$$
\pi_2=(130/3-60/3)(70/3)=4900/9.
$$

#### (d) 비교표와 first-mover advantage

| 지표 | Stackelberg | Cournot |
|---|---:|---:|
| \(q_1\) | 50 | 33.333 |
| \(q_2\) | 15 | 23.333 |
| \(Q\) | 65 | 56.667 |
| \(P\) | 35 | 43.333 |
| \(\pi_1\) | 1250 | 1111.111 |
| \(\pi_2\) | 225 | 544.444 |

선발자의 이윤 이득 \(1250-10000/9=1250/9\approx138.889\). 상대가 뒤늦게 조정한다는 사실을 **선발자가 먼저 과감하게 생산량을 늘려** 활용한다. 가격은 떨어지고 후발자는 생산량을 줄이게 된다.

**주요 함정:** Stackelberg에서 P1은 \(q_2\)를 고정하고 미분하지 않는다. 먼저 \(q_2(q_1)\)를 대입해야 한다. Cournot에서는 서로의 수량을 고정한다. 차이가 바로 게임의 시간순서다.


### 추가 심화 · Q2(a)–(d) Stackelberg vs Cournot 모든 미분 확인

**(a) 후발자 반응을 세세히 확인.** \(q_1\)을 이미 관찰하므로 Firm 2만 \(q_2\)를 변경한다.
\[
\pi_2=(100-q_1-q_2)q_2-20q_2
=80q_2-q_1q_2-q_2^2.
\]
\[
\frac{\partial\pi_2}{\partial q_2}
=\underbrace{80}_{80q_2}
-\underbrace{q_1}_{q_1q_2}
-\underbrace{2q_2}_{q_2^2}=0.
\]
\[
q_2=\frac{80-q_1}{2};
\quad q_1\ge80 \Rightarrow q_2^*=0.
\]
따라서 정확한 BR은 \(\max\{0,(80-q_1)/2\}\)다. **매몰/고정비가 없는 모델이고 수량의 비음수 제약은 필수**다.

**(b) P1의 미분에서는 후발자 반응을 이미 대입한다.**
\[
\pi_1=(100-q_1-q_2-10)q_1=(90-q_1-q_2)q_1.
\]
\[
q_2=\frac{80-q_1}{2}=40-\frac{q_1}{2}
\quad (0\le q_1<80).
\]
\[
\pi_1=\left(90-q_1-40+\frac{q_1}{2}\right)q_1
=\left(50-\frac{q_1}{2}\right)q_1
=50q_1-\frac12q_1^2.
\]
\[
\frac{d\pi_1}{dq_1}
=\underbrace{50}_{50q_1}
-\underbrace{q_1}_{q_1^2/2}=0
\Rightarrow q_1^*=50,\quad \pi_1''=-1<0.
\]
후발자는 \(q_2=(80-50)/2=15\). \(Q=65\), \(P=35\).
\[
\pi_1=(35-10)50=25\cdot50=1250,
\]
\[
\pi_2=(35-20)15=15\cdot15=225.
\]

**경계 검산:** \(q_1\ge80\)이면 \(q_2=0\), 이때 \(\pi_1=(90-q_1)q_1\), 도함수 \(90-2q_1\le-70\)이므로 그 구간에서 감소한다. 최고점은 \(q_1=80\), 이윤 \(800\). 따라서 50의 1250이 전역최고다.

**(c) Cournot에서는 다르게 미분한다.** 두 기업이 동시에 수량을 결정하므로 자신의 도함수에서 **상대 생산량을 상수**로 둔다.
\[
\pi_1=90q_1-q_1^2-q_1q_2,\quad
\frac{\partial\pi_1}{\partial q_1}=90-2q_1-q_2=0.
\]
\[
\pi_2=80q_2-q_1q_2-q_2^2,\quad
\frac{\partial\pi_2}{\partial q_2}=80-q_1-2q_2=0.
\]
두 식을 연립:
\[
\begin{cases}
2q_1+q_2=90\\
q_1+2q_2=80
\end{cases}
\quad\Longrightarrow\quad
\begin{cases}
4q_1+2q_2=180\\
q_1+2q_2=80
\end{cases}
\]
\[
3q_1=100\Rightarrow q_1=\frac{100}{3},\quad
q_2=90-\frac{200}{3}=\frac{70}{3}.
\]
\[
Q_C=\frac{170}{3},\
P_C=100-\frac{170}{3}=\frac{130}{3}.
\]
이윤까지 확인:
\[
\pi_{1C}=\left(\frac{130}{3}-\frac{30}{3}\right)\frac{100}{3}=\frac{10000}{9},
\quad
\pi_{2C}=\left(\frac{130}{3}-\frac{60}{3}\right)\frac{70}{3}=\frac{4900}{9}.
\]

**(d) 경제적 결과를 숫자로 비교.**
| 지표 | Stackelberg | Cournot | 누가 더 유리? |
|---|---:|---:|---|
| Firm 1 \(q_1\) | 50 | \(100/3\) | 선발자가 생산 확대 |
| Firm 2 \(q_2\) | 15 | \(70/3\) | 후발자 생산 축소 |
| Total \(Q\) | 65 | \(170/3\) | Stackelberg 증가 |
| Price \(P\) | 35 | \(130/3\) | Stackelberg 하락 |
| Firm 1 profit | 1250 | \(10000/9\) | 선발자 이익 증가 |
| Firm 2 profit | 225 | \(4900/9\) | 후발자 이익 감소 |

따라서 Firm 1에게 **first-mover advantage**가 존재한다. 단순히 ‘먼저 움직인다’ 때문이 아니라 **상대의 최적반응을 예측하여 미리 선택하기 때문**이다.

**시험 오류 방지:** Stackelberg P1의 FOC에서 \(q_2\)를 상수로 두면 Cournot식을 풀게 된다. 반드시 \(q_2(q_1)\) 대입 후 \(d/dq_1\)을 취한다.


### Exam Solution

Follower:
\[
\pi_2=(80-q_1-q_2)q_2,\quad
FOC_2=80-q_1-2q_2=0
\Rightarrow\boxed{q_2=\max\{0,(80-q_1)/2\}}.
\]

Leader (\(q_1<80\)):
\[
\pi_1=(90-q_1-q_2)q_1
=\underbrace{(90-q_1-(80-q_1)/2)}_{\text{anticipated price-cost margin}}q_1
=50q_1-\frac12q_1^2.
\]

\[
50-q_1=0\Rightarrow q_1=50,\quad
q_2=(80-50)/2=15,\quad P=35,
\]

\[
\boxed{(\pi_1,\pi_2)=(1250,225)}.
\]

Cournot:
\[
2q_1+q_2=90,\quad q_1+2q_2=80
\Rightarrow
\boxed{q_1=100/3,\ q_2=70/3,\ P=130/3}.
\]

\[
\boxed{\pi_1=10000/9,\quad\pi_2=4900/9}.
\]

Comparison: \(Q_S=65>Q_C=170/3\), \(\pi_1^S>\pi_1^C\), \(\pi_2^S<\pi_2^C\).

## Q3. Two-period repeated game — stage NE, conditional strategy, SPNE

### Full Solution

**지문 해석:** 다음의 **동일한 stage game을 총 2기** 연속 실시한다. 1기 선택결과가 모두 공개된 후 2기 행동을 정한다. 총 payoff는 1기 payoff와 2기 payoff의 **단순합(할인 없음)**이다. 2기 전략은 "**1기의 결과가 (M,M)이면 모두 R, 그렇지 않으면 모두 L**"이라고 주어졌다.

#### 원래 stage payoff matrix

| P1 \ P2 | L | M | R |
|---|---|---|---|
| L | (1,1) | (6,0) | (0,0) |
| M | (0,6) | (4,4) | (0,0) |
| R | (0,0) | (0,0) | (5,5) |

#### (a) Stage-game pure NE와 (M,M)의 판정

**Step 1. P2 전략(열)을 고정하고 P1 첫 보수 세로 비교.**

- 상대 L: \(\underbrace{1}_{L}>\underbrace{0}_{M}=\underbrace{0}_{R}\Rightarrow BR_1(L)=L\).
- 상대 M: \(\underbrace{6}_{L}>\underbrace{4}_{M}>\underbrace{0}_{R}\Rightarrow BR_1(M)=L\).
- 상대 R: \(\underbrace{5}_{R}>\underbrace{0}_{L}=\underbrace{0}_{M}\Rightarrow BR_1(R)=R\).

**Step 2. P1 전략(행)을 고정하고 P2 두 번째 보수 가로 비교.** 행렬이 대칭이어서

\[
BR_2(L)=L,\quad BR_2(M)=L,\quad BR_2(R)=R.
\]

**Step 3. BR의 교점은**

\[
\boxed{NE_{\mathrm{stage}}=\{(L,L),(R,R)\}}.
\]

(M,M)에서는 양쪽이 4를 받지만 P1이나 P2가 혼자 M→L로 바꾸면 **6**을 얻는다. \(6>4\)이므로 \(\boxed{(M,M)\notin NE_{\mathrm{stage}}}\).

#### (b) 2기에서 왜 모든 하위게임이 NE인가?

1기의 가능한 history는 3×3=9가지다. 2기 계획을 함수로 쓰면

\[
s_i^2(h)=
\begin{cases}
R,&h=(M,M),\\
L,&h\ne(M,M).
\end{cases}
\]

**Case A. 1기 history가 (M,M).** 2기 추천행동은 (R,R). 상대 R에 대해 L의 payoff 0, M의 payoff 0, R의 payoff 5. R이 엄격 BR → 일탈 없음.

**Case B. 나머지 8개 history.** 2기 추천행동 (L,L). 상대 L에 대해 L의 payoff 1, M의 payoff 0, R의 payoff 0 → L이 엄격 BR → 일탈 없음.

따라서 모든 2기 하위게임에서 각 플레이어가 서로 BR이므로 continuation strategy가 sequentially rational하다. **(M,M) 자체가 stage NE일 필요는 없다.**

#### (c) Modified first-period game — 각 칸에 미래 payoff 더하기

기존 stage game의 1기 보수에 다음 2기 보수를 더한다:
- 1기 (M,M) → 2기 (R,R)라서 **(5,5) 추가**.
- 1기 다른 모든 결과 → 2기 (L,L)라서 **(1,1) 추가**.

**9칸을 실제로 계산:**

| 1기 선택 | 1기 보수 | 2기 보수 | 총보수 |
|---|---|---|---|
| (L,L) | (1,1) | (1,1) | (2,2) |
| (L,M) | (6,0) | (1,1) | (7,1) |
| (L,R) | (0,0) | (1,1) | (1,1) |
| (M,L) | (0,6) | (1,1) | (1,7) |
| (M,M) | (4,4) | (5,5) | (9,9) |
| (M,R) | (0,0) | (1,1) | (1,1) |
| (R,L) | (0,0) | (1,1) | (1,1) |
| (R,M) | (0,0) | (1,1) | (1,1) |
| (R,R) | (5,5) | (1,1) | (6,6) |

따라서

| P1 \ P2 | L | M | R |
|---|---|---|---|
| L | (2,2) | (7,1) | (1,1) |
| M | (1,7) | (9,9) | (1,1) |
| R | (1,1) | (1,1) | (6,6) |

P1의 수정게임 BR: 상대 L→L (2 vs 1,1), M→M (9 vs 7,1), R→R (6 vs 1,1).
P2도 똑같이 \(L\to L,M\to M,R\to R\).

따라서

\[
\boxed{NE_{\mathrm{modified}}=\{(L,L),(M,M),(R,R)\}}.
\]

**핵심 변화:** 원래 stage game은 (M,M)가 NE가 아니지만, 장래 보수 (R,R)를 보상으로 받도록 설계한 2기간 전체게임에서는 (M,M)가 1기 균형이 된다.

#### (d) (M,M)가 처음 선택되는 SPNE 명시 및 deviation check

전체 전략은 1기에 양쪽 M, 2기에는 history가 (M,M)이면 양쪽 R, 그 외이면 양쪽 L이다.

균형경로:
\[
\boxed{(M,M)\xrightarrow{\text{history observed}}(R,R)}.
\]

경로 총보수:
\[
(4,4)+(5,5)=\boxed{(9,9)}.
\]

**P1이 1기에 혼자 M→L 이탈하면** (L,M) 결과 → 보수 (6,0)+(1,1)=(7,1); P1은 \(9>7\), 이탈 손해. M→R이면 (R,M) → P1 보수 1이라 더 손해.

P2도 대칭적으로 M→L 이탈 시 (M,L), P2 총보수 7이고 9보다 작다. M→R 이탈 시 1이다.

**2기 일탈**은 (R,R)과 (L,L)이 각각 stage NE이므로 이익 없음. 따라서 모든 하위게임에서 최적이고 **SPNE**다.

**시험에서 흔한 혼동 세 가지:** (1) 반복게임의 SPNE를 **stage game에서만** 판정하지 말 것. (2) 1기 (M,M) 일탈은 현재 4→6만 비교하면 안 되고 미래의 5→1 상실까지 포함해 **9와 7을 비교**해야 한다. (3) 2기의 (L,L)을 임의의 비신뢰적 punishment로 착각하지 말 것. (L,L)도 원래 stage NE라서 믿을 수 있는 후속행동이다.

### 추가 정밀 분석 · Q3(a)~(d)

#### (a) 원래 stage game의 BR를 숫자로 전부 확인

| 상대 행동 | 자신의 L 선택 | 자신의 M 선택 | 자신의 R 선택 | BR |
|---|---:|---:|---:|---|
| 상대 L | 1 | 0 | 0 | L |
| 상대 M | 6 | 4 | 0 | L |
| 상대 R | 0 | 0 | 5 | R |

게임이 대칭이므로 양측에 같은 표가 성립한다. 따라서 (L,L), (R,R)는 서로 BR이 맞물린다. (M,M)에서는 상대 M을 보며 L 선택이 6으로 M 선택 4보다 높으니 NE가 **아니다**.

#### (b) 제2기 조건부 전략과 아홉 개 history

제1기 양쪽 행동은 각각 L/M/R이므로 총 \(3\times3=9\)개의 가능한 history가 있다. 제2기 전략함수는
$$
s_i^2(h)=\begin{cases}R,&h=(M,M),\\L,&h\ne(M,M).\end{cases}
$$
history가 (M,M)이면 (R,R)→각 보수 5. 그 밖의 모든 history에서는 (L,L)→각 보수 1. P2도 동일한 조건부 전략을 쓰고 어떤 history 뒤에서도 제2기 행동은 원래 stage game의 NE 중 하나이므로 sequentially rational하다.

#### (c) 수정된 1기 payoff 행렬의 9칸 계산

핵심 식은 \(u_i^{total}(a^1)=u_i^1(a^1)+u_i^2(s^2(a^1))\).
$$
\begin{aligned}
(L,L)&:(1,1)+(1,1)=(2,2),\\
(L,M)&:(6,0)+(1,1)=(7,1),\\
(L,R)&:(0,0)+(1,1)=(1,1),\\
(M,L)&:(0,6)+(1,1)=(1,7),\\
(M,M)&:(4,4)+(5,5)=(9,9),\\
(M,R)&:(0,0)+(1,1)=(1,1),\\
(R,L)&:(0,0)+(1,1)=(1,1),\\
(R,M)&:(0,0)+(1,1)=(1,1),\\
(R,R)&:(5,5)+(1,1)=(6,6).
\end{aligned}
$$

**수정 행렬의 BR 검산:** 상대 L → L 보수 2 > M/R 보수 1. 상대 M → M 보수 9 > L 보수 7 > R 보수 1. 상대 R → R 보수 6 > L/M 보수 1. 대칭이므로 \(\boxed{(L,L),(M,M),(R,R)}\) 세 1기 NE.

#### (d) (M,M)가 SPNE 시작 행동이 되는 이유

제1기 양쪽 M을 선택하면 **현재 4 + 다음 기 5 = 9**. 한 명만 L로 이탈하면 **현재 6 + 다음 기 1 = 7**. R로 이탈하면 **현재 0 + 다음 기 1 = 1**. 따라서 M을 유지하는 게 합리적이다. 제2기에는 history에 따라 R/R 또는 L/L을 택하며 어느 것도 일방이탈로 이득을 볼 수 없다.

**논리적 주의:** (M,M)는 **단계게임 stage NE가 아니다.** 하지만 \(M\) 선택에 대한 제2기 보상이 결합된 **전체 전략게임에서는** 1기의 BR이 된다. 이 문제는 반복게임에서 '미래 보수가 현재 유인을 바꾼다'는 예시다.


### 추가 심화 · Q3(a)–(d) 2기간 게임의 보수행렬을 직접 다시 만들기

**(a) 1기 payoff만 보고 BR 계산.** 열 L 고정이면 P1 보수 \(1,0,0\Rightarrow L\). 열 M이면 \(6,4,0\Rightarrow L\). 열 R이면 \(0,0,5\Rightarrow R\). 대칭이므로 P2 BR도 같다. 따라서 \((L,L),(R,R)\)만 stage NE. \((M,M)\)에서 P1 또는 P2 한 명이 L로 바꾸면 **현재 보수**는 \(4\to6\)으로 증가한다. 그러므로 단일 기간에서는 (M,M) 유지가 불가능하다.

**(b) 계속전략을 식으로 작성한다.** 1기 history \(h=(a_1^1,a_2^1)\)에 대한 각 player의 2기 행동:
\[
s_i^2(h)=
\begin{cases}
R,&h=(M,M),\\
L,&h\neq(M,M).
\end{cases}
\]
- \(h=(M,M)\): 계속 \((R,R)\)이고 상대 R에서 자기 R의 payoff 5는 L/M의 0보다 높다.
- \(h\neq(M,M)\): 계속 \((L,L)\)이고 상대 L에서 자기 L의 payoff 1은 M/R의 0보다 높다.

따라서 **9개의 모든 1기 history 뒤의 subgame**에서 continuation은 NE다. 단순히 실제 경로인 (M,M) 뒤만 검사하면 SPNE 검증으로 불충분하다.

**(c) 수정 1기 게임의 각 칸 계산은 ‘현재 payoff + history별 미래 payoff’.**
\[
\widetilde u_i(a^1)=u_i(a^1)+u_i(s^2(a^1)).
\]
\[
\widetilde u(M,M)=(4,4)+(5,5)=(9,9),
\]
\[
\widetilde u(L,M)=(6,0)+(1,1)=(7,1),
\]
\[
\widetilde u(M,L)=(0,6)+(1,1)=(1,7),
\]
\[
\widetilde u(R,R)=(5,5)+(1,1)=(6,6).
\]
나머지 (L,L)=(2,2), (L,R),(M,R),(R,L),(R,M)=(1,1).

**수정행렬 전체:**
| P1 \ P2 | L | M | R |
|---|---|---|---|
| L | (2,2) | (7,1) | (1,1) |
| M | (1,7) | (9,9) | (1,1) |
| R | (1,1) | (1,1) | (6,6) |

최적반응:
- P2가 L이면 P1은 payoff \((2,1,1)\)에서 L.
- P2가 M이면 P1은 \((7,9,1)\)에서 M.
- P2가 R이면 P1은 \((1,1,6)\)에서 R.
- P2도 대칭으로 동일 → 수정게임의 NE는 \(\boxed{(L,L),(M,M),(R,R)}\).

**(d) 전략과 결과를 동시에 써야 SPNE 정답.**
\[
s_i^1=M;\qquad
s_i^2(h)=R\text{ if }h=(M,M),\text{ otherwise }L.
\]
그 결과 1기 (M,M) → 2기 (R,R), 총 \((9,9)\). 1기에 P1만 M→L 이탈하면 (L,M)으로 1기 payoff \(6\), 2기에는 (L,L)로 payoff \(1\), 합계 \(\boxed{7<9}\). M→R이면 (R,M)으로 payoff \(0+1=1<9\). P2도 대칭이다.

**가장 중요한 개념:** 1기 M/M는 **원 stage game의 NE가 아니다.** 하지만 2기 보수의 조건부 변화까지 예상하는 **modified first-period game의 NE**다. 마지막 기에 비균형 행동 M/M를 하라는 것이 아니라, 마지막 기에는 항상 (R,R) 또는 (L,L) stage NE를 택한다. 그래서 SPNE와 모순되지 않는다.


### Exam Solution

1. Original stage BRs: \(BR(L)=L,\ BR(M)=L,\ BR(R)=R\).
2. Original pure NEs \(\{(L,L),(R,R)\}\), \((M,M)\) not NE because unilateral L gives 6 instead of 4.
3. Continuation \(s_i^2(h)=R\) if \(h=(M,M)\), else \(L\). Both \((R,R),(L,L)\) are stage NEs.
4. Modified first-period matrix:

| P1 \ P2 | L | M | R |
|---|---|---|---|
| L | (2,2) | (7,1) | (1,1) |
| M | (1,7) | (9,9) | (1,1) |
| R | (1,1) | (1,1) | (6,6) |

5. Modified NEs \(\{(L,L),(M,M),(R,R)\}\).
6. SPNE 1기 \((M,M)\) → 2기 \((R,R)\); payoff \((9,9)\).
7. Deviating 1기에 M→L gives 7, and 2기 continuation is a stage NE → no profitable deviation.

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

### 추가 Line-by-Line · 할인인자 9/17 유도

기호 \(A=a-c\)라고 두면 \(Q^M=A/(2b)\), 각 협력생산량 \(q_C=A/(4b)\). 상대가 협력 중일 때 한 기업이 이탈하면 \(q_D=3A/(8b)\). 벌칙기에는 각자 Cournot \(q_N=A/(3b)\). 세 보수:
$$
\pi_C=\frac{A^2}{8b}=\frac{72A^2}{576b},\qquad
\pi_D=\frac{9A^2}{64b}=\frac{81A^2}{576b},\qquad
\pi_N=\frac{A^2}{9b}=\frac{64A^2}{576b}.
$$
협력 지속가치 \(V_C=\pi_C+\delta\pi_C+\delta^2\pi_C+\cdots=\pi_C/(1-\delta)\). 한 번 이탈하면 \(V_D=\pi_D+\delta(\pi_N+\delta\pi_N+\cdots)=\pi_D+\delta\pi_N/(1-\delta)\).
$$
\pi_C\ge(1-\delta)\pi_D+\delta\pi_N
\iff\delta(\pi_D-\pi_N)\ge\pi_D-\pi_C.
$$
$$
\delta\ge\frac{81-72}{81-64}=\frac9{17}.
$$
\(\delta\)가 클수록 미래 처벌이 강하게 작용한다. 벌칙전략은 **벌칙 후에 다시 일탈해도 보수가 개선되지 않는지**까지 확인해야 SPNE다.


### 추가 계산 · 협력, 이탈, 벌칙의 이윤 크기

\(A=a-c>0\). 협력생산 \(q_C=A/(4b)\), 일탈생산 \(q_D=3A/(8b)\), 처벌생산 \(q_N=A/(3b)\).
\[
\pi_C=\frac{A^2}{8b}=\frac{72A^2}{576b},\quad
\pi_D=\frac{9A^2}{64b}=\frac{81A^2}{576b},\quad
\pi_N=\frac{A^2}{9b}=\frac{64A^2}{576b}.
\]
\[
\frac{\pi_C}{1-\delta}\ge\pi_D+\frac{\delta\pi_N}{1-\delta}
\Leftrightarrow
72\ge81(1-\delta)+64\delta
\]
\[
72\ge81-17\delta\Rightarrow17\delta\ge9
\Rightarrow\boxed{\delta\ge9/17}.
\]
그림 없이도 **현재 이탈 시 9만큼 이익 증가 vs 미래 처벌 17의 할인 가중**으로 이해한다. 여기서 9와 17은 실제 이윤이 아니라 공통단위 \(A^2/(576b)\)로 나눈 차이다.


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

### 추가 Line-by-Line · 할인계약의 구간별 최적화

소매상 저수량 구간 \([0,40)\): \(\pi_R=40Q-Q^2\). 미분 \(40-2Q=0\Rightarrow Q=20\), 이윤 400. 할인구간 \([40,\infty)\): \(\pi_R=55Q-Q^2\), 무제약 정지점은 27.5로 구간 **밖**이다. \(Q\ge40\)에서는 \(\pi_R'=55-2Q\le-25<0\), 따라서 가장 작은 가능한 \(Q=40\)에서 최고 이윤 600. 두 구간의 최대값을 비교해야 하므로 \(600>400\Rightarrow Q=40\).

공급자 변경 전 이윤 \(800\to1000\), 소매상 \(400\to600\), 총 \(1200\to1600\). 가격할인이 실제로 소매상을 목표수량 40으로 유도하는지 확인했기 때문에 **coordination**이라고 부를 수 있다.


### 추가 계산 · 왜 통합효율은 75%인가?

도매계약은 공급자와 소매상이 각각 자신의 이윤만 최적화하는 두 단계 의사결정이다. 소매상 \(Q(w)=(100-w)/2\), 공급자 \(w=60\)으로 \(Q=20\). 총이윤 \(800+400=1200\). 통합에서는 내부 도매가 \(w\)가 소거되어 \((100-Q-20)Q=(80-Q)Q\), 최적 \(Q=40,\Pi=1600\). 효율 \(1200/1600=0.75\). 구간별 할인에서는 **서로 다른 제약구간의 최댓값** 400 vs 600을 비교해야 한다. \(Q=40\)에서 공급자 1000, 소매상 600, 둘 다 개선되므로 coordination뿐 아니라 Pareto improvement도 있다.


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

### 추가 Line-by-Line · 뉴스벤더 6번을 이해하는 연습문제

**왜 환불기준은 \(\delta I\)가 아니라 \(\min(I,\delta q)\)인가?** \(q=100,\delta=0.2\)면 환불 가능한 물량은 20개까지다. 수요 \(D=70\)이면 재고 30개 중 20개만 환불, \(D=90\)이면 재고 10개만 환불, \(D=110\)이면 재고 0개라 환불 0개. 같은 \(\delta\)라도 수요에 따라 환불 수량이 달라진다.

**부분적분에서 마이너스가 두 번 나오는 이유:** \(u=q-x\Rightarrow du=-dx\). 적분 공식 \(\int u\,dv=uv-\int v\,du\)에 넣으면 \(-\int F(x)(-dx)=+\int F(x)dx\)가 된다. 경계항은 \(-\delta qF((1-\delta)q)\), 앞의 첫 적분은 \(+\delta qF((1-\delta)q)\)라 정확히 상쇄된다.

**수량과 가격의 구분:** 위에서 구한 FOC는 목표 주문량 \(q^*\)을 선택하게 하는 \(w\)의 조건이다. 공급자에게 그 \(w\)가 최적인지는 별도의 공급자 목적함수와 제약을 풀어야 한다. 여기서 도출한 가격식을 **공급자 이윤 극대화의 완성해**라고 해석하면 안 된다.

**SOC의 계수:** 두 번째 환불항을 q로 미분하면 chain rule 때문에 \((1-\delta)\)가 **두 번** 곱해져 \((1-\delta)^2f((1-\delta)q)\)가 된다. 한 번만 적으면 잘못된 SOC다.


### 추가 검산 · 계약 설계와 공급자 이익 최적화의 차이

(b)의 도매가 함수 \(w(q^*,\delta)\)는 **정해진 목표 주문량 \(q^*\)가 소매상 FOC를 만족하도록 만드는 유도 가격**이다. 이것만으로 공급자가 \(w\)를 최적화했다고 말할 수 없다. 공급자가 \(\delta\) 및 \(w\)까지 결정한다면 공급자 자신의 환불비용, 생산원가를 포함한 기대이윤 함수를 별도로 최대화해야 한다.

또한 \(\delta=0\)이면 \(E[B]=0\), \(\delta=1\)이면 \(E[B]=E[(q-D)^+]\). 두 극단을 대입해 일반식을 반드시 검산한다.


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

### 추가 Line-by-Line · 수요분포부터 계약 참여제약까지

반삼각분포는 \(f(x)=x/5000\). 적분 \(F(q)=\int_0^q(x/5000)dx=q^2/10000\). 잔여재고는
$$
E[(q-D)^+]=\int_0^qF(x)dx=\int_0^q\frac{x^2}{10000}dx=\frac{q^3}{30000}.
$$
따라서 판매량 \(S(q)=q-q^3/30000\).

**비조정 소매상이 \(q=90.14\)를 택하는 이유:** 미분에 의해 \((p-w)-(p-v)F(q)=0\). 통합 공급망은 도매가격이 아니라 실제 원가 c를 사용해 \((p-c)-(p-v)F(q)=0\), 그래서 96.82로 더 많이 주문한다. 소매상과 전체 공급망의 **한계비용이 달라** 과소주문이 발생한다.

**수입공유계약의 조정 필요조건:** 소매상이 매출/잔존가치의 \(\phi\)를 보유하고 도매원가를 \(w'\) 부담할 때 소매 FOC는 \(\phi p-w'-\phi(p-v)F(q)=0\). 통합 FOC와 같아지려면 \(w'/\phi=c\), 즉 \(w'=\phi c\). 따라서 30% 공유 \(\phi=0.7\), \(w'=100\)은 필요한 \(140\)과 달라 완전 조정 실패. \(w'=50\)이면 \(\phi=.25\)로 수량은 조정되지만, 고정허가비 100,000원 때문에 소매상 수익이 음수로 떨어질 수 있다. **수량 조정(coordination)과 자발적 참여(participation)는 다른 조건**이므로 고정 이전지급 \(T\) 범위를 구해야 한다.


### 추가 검산 · 고정 허가비가 주문량에 영향을 주지 않는 이유

\[
\pi_R(q)=pS(q)+vL(q)-wq-\underbrace{K}_{100000}.
\]
\[
\frac{d(-K)}{dq}=0.
\]
그래서 고정비 100,000원은 **주문량의 내부 최적조건을 바꾸지 않지만 사업 참여 여부와 순이익에는 결정적**이다. 소매상 주문량은 \(q=90.14\)로 최적이어도 순이익이 음수라면 판매하지 않는 대안이 더 나을 수 있다. 문제는 permit 고정비를 부담하고 운영한다는 가정 아래 계산한 주문량과 순이익을 비교한다.


### Exam Solution
\(f(x)=x/5000,\ F(q)=q^2/10000,\ S=q-q^3/30000,\ L=q^3/30000\).
Decentralized \(F(q_R)=(p-w)/(p-v)=1950/2400\Rightarrow q_R\approx90.14\).
Centralized \(F(q_{SC})=(p-c)/(p-v)=2250/2400\Rightarrow q_{SC}\approx96.82\).
Revenue sharing \(F(q_{RS})=(\phi p-w')/[\phi(p-v)]\).
For \(\phi=.7,w'=100\): \(q_{RS}\approx98.05\), not coordinated because \(w'\ne\phi c\).
For \(w'=50\): \(\phi=.25,\ q_{RS}=q_{SC}\); fixed transfer \(T\in[80871.20,81886.03]\) KRW to satisfy both participation constraints.
