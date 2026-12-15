# Homework 3 — Dashboard original 5 problems

## Q1. Extensive form / SPNE

### Full Solution

#### (a) Pure strategy sets
P1은 최초 A/B와 후속 G/H를 각각 지정한다. 2×2=4개. P2는 A 이후 C/D와 B 이후 E/F를 지정한다. 2×2=4개.
#### (b) Normal form
| | CE | CF | DE | DF |
|---|---|---|---|---|
| AG | (3,8) | (3,8) | (8,3) | (8,3) |
| AH | (3,8) | (3,8) | (8,3) | (8,3) |
| BG | (5,5) | (2,10) | (5,5) | (2,10) |
| BH | (5,5) | (1,0) | (5,5) | (1,0) |
#### (c) NE
CE 열에서 BG,BH가 최대, CF 열에서 AG,AH가 최대, DE/DF 열에서 AG,AH가 최대다. AG/AH 행에서 CE,CF가 최대, BG 행에서 CF,DF가 최대, BH 행에서 CE,DE가 최대다. 교집합은 (AG,CF),(AH,CF),(BH,CE).
#### (d) Backward induction
Step 1: A 이후 P2는 C(8>3).
Step 2: B,F 이후 P1은 G(2>1).
Step 3: B 이후 P2는 F(10>5).
Step 4: 최초 P1은 A(3>2).
따라서 SPNE=(AG,CF). 도달하지 않는 부분게임에서도 최적이어야 한다.

### 심화 검산 · Normal-form 네 전략과 SPNE 비교
P1이 A/B 중 하나를 고른 후에도 후속 G/H를 명시해야 하므로 2×2=4개 순수전략이다. P2도 A 뒤 C/D와 B 뒤 E/F를 각 한 개씩 지정하므로 4개다. **전략은 실제로 도달하지 않는 노드의 계획을 포함한다.**

BR 계산은 반드시 **보수행렬의 숫자**로 확인한다. CE열: P1 payoff \(3,3,5,5\Rightarrow BG,BH\). CF열: \(3,3,2,1\Rightarrow AG,AH\). DE열: \(8,8,5,5\Rightarrow AG,AH\). DF열: \(8,8,2,1\Rightarrow AG,AH\). P2는 각각 P1 전략 AG/AH에서 CE·CF 중 payoff 8이 최대, BG에서 CF·DF의 10이 최대, BH에서 CE·DE의 5가 최대다. 교집합은 \((AG,CF),(AH,CF),(BH,CE)\).

Backward induction: A 뒤 P2는 C(8>3), B-F 뒤 P1은 G(2>1), B 뒤 P2는 F(10>5), 최초 P1은 A(3>2). \(\boxed{SPNE=(AG,CF)}\). 다른 NE는 off-path 최적성을 위반한다.


### Exam Solution

$C:8>3,\quad G:2>1,\quad F:10>5,\quad A:3>2$
SPNE=(AG,CF).

## Q2. Entry game

### Full Solution

#### (a) Game tree (text representation)
A → Big → B: S=(80,0), L=(-30,-40), M=(-30,20).
A → Small → B: S=(30,0), L=(-50,60), M=(-20,30).
#### (b) Information sets
A는 1개, B는 Big/Small 이후 각각 1개로 총 2개다. proper subgame은 2개다.
#### (c) Perfect information
각 정보집합은 singleton이다. B는 A의 실제 행동을 알고 선택한다.
#### (d) Normal form
| | SS | SL | SM | LS | LL | LM | MS | ML | MM |
|---|---|---|---|---|---|---|---|---|---|
| Big | 80,0 | 80,0 | 80,0 | -30,-40 | -30,-40 | -30,-40 | -30,20 | -30,20 | -30,20 |
| Small | 30,0 | -50,60 | -20,30 | 30,0 | -50,60 | -20,30 | 30,0 | -50,60 | -20,30 |
Big에 대한 B의 BR은 MS,ML,MM. 그중 A가 Big을 선호하는 것은 ML뿐이다. Small에 대한 B의 BR은 SL,LL,ML이지만 A는 모두 Big을 선호한다. 따라서 유일한 순수 NE=(Big,ML). 역진귀납에서도 Big 이후 M, Small 이후 L이므로 동일한 SPNE다.

### 심화 검산 · 상대 기업 전략 9개를 만드는 원리
P2는 Big 다음 S/L/M와 Small 다음 S/L/M를 각각 지정한다. 따라서 \(3\times3=9\)가지 완전전략이다. 예를 들어 ML은 Big이면 M, Small이면 L이다.

**P2의 최종노드별 최적반응:** Big 뒤 payoff는 S 0, L -40, M 20 → M. Small 뒤 payoff는 S 0, L 60, M 30 → L. 그래서 SPNE의 P2 전체전략은 ML.

**P1의 초기 결정:** P2가 ML을 따른다면 Big→M으로 P1 -30, Small→L로 -50. \(-30>-50\)이므로 Big이다. 따라서 \((Big,ML)\)이 SPNE. 주어진 보수표의 모든 열을 상대로 BR을 계산해 NE 여부도 분리해서 확인한다. **P1의 -30이 양수는 아니지만 두 가능한 보수 중 덜 나쁘기 때문에 최적반응**이다.


### Exam Solution

$BR_B(Big)=M,\quad BR_B(Small)=L$
$-30>-50\Rightarrow Big$
NE/SPNE=(Big,(M,L)).

## Q3. Stackelberg / repeated Cournot

### Full Solution

#### (a) Stackelberg: follower stage
$A=a-c,\quad \pi_2=(A-q_1-q_2-q_3)q_2$
$=Aq_2-q_1q_2-q_2^2-q_2q_3$
$\partial_{q_2}\pi_2=A-q_1-2q_2-q_3=0$
$\partial_{q_3}\pi_3=A-q_1-q_2-2q_3=0$
$2q_2+q_3=A-q_1,\quad q_2+2q_3=A-q_1$
$q_2-q_3=0\Rightarrow q_2=q_3=(A-q_1)/3$
#### Leader stage
$\pi_1=q_1[A-q_1-2(A-q_1)/3]$
$=q_1(A-q_1)/3$
$\pi_1'=(A-2q_1)/3=0$
$q_1=A/2,\quad q_2=q_3=A/6$
#### (b) Cournot and collusion
$A-q_j-q_k-2q_i=0$
대칭 q_i=q_j=q_k=q를 대입한다.
$A-4q=0\Rightarrow q=A/4$
$\pi_N=(A-3A/4)A/4=A^2/16$
$\max_Q(A-Q)Q,\quad A-2Q=0$
$Q=A/2,\quad q_C=A/6,\quad\pi_C=A^2/12$
#### Deviation and grim trigger
$\pi_D=(A-A/3-q_i)q_i$
$=2Aq_i/3-q_i^2$
$2A/3-2q_i=0\Rightarrow q_i=A/3$
$\pi_D=A^2/9$
$\underbrace{\frac{\pi_C}{1-\delta}}_{\text{Cooperate forever}}\ge\underbrace{\pi_D}_{\text{Deviation now}}+\underbrace{\frac{\delta\pi_N}{1-\delta}}_{\text{Punishment}}$
$A^2/12\ge(1-\delta)A^2/9+\delta A^2/16$
$12\ge16-16\delta+9\delta$
$7\delta\ge4\Rightarrow\delta\ge4/7$

### 심화 검산 · 3기업 선발자 문제와 무한반복 협력
\(A=a-c\)이고 후발 기업 2,3의 FOC는 각각 \(A-q_1-2q_2-q_3=0\), \(A-q_1-q_2-2q_3=0\). 두 식을 빼면 \(q_2-q_3=0\). 이를 재대입하면
\[
q_2=q_3=(A-q_1)/3.
\]
선발자:
\[
\pi_1=q_1[A-q_1-2(A-q_1)/3]=q_1(A-q_1)/3.
\]
\[
\pi_1'=(A-2q_1)/3=0\Rightarrow q_1=A/2,\quad q_2=q_3=A/6.
\]

반복 Cournot에서 협력 각사 \(q_C=A/6,\ \pi_C=A^2/12\). 이탈자는 상대 두 명 \(A/6\)씩 생산할 때
\[
\pi_D(q_i)=(2A/3-q_i)q_i,\quad \pi_D'=2A/3-2q_i=0
\Rightarrow q_D=A/3,\quad \pi_D=A^2/9.
\]
벌칙인 3기업 Cournot은 \(q_N=A/4,\pi_N=A^2/16\).
\[
\frac{\pi_C}{1-\delta}\ge\pi_D+\frac{\delta\pi_N}{1-\delta}
\]
\[
\frac1{12}\ge\frac{1-\delta}{9}+\frac{\delta}{16}.
\]
양변에 144를 곱하면 \(12\ge16-16\delta+9\delta=16-7\delta\Rightarrow\boxed{\delta\ge4/7}\). **한 기 이탈 유인과 영구 벌칙을 구분**한다.


### Exam Solution

$q_1=A/2,\ q_2=q_3=A/6$
$\pi_C=A^2/12,\ \pi_D=A^2/9,\ \pi_N=A^2/16$
$\delta\ge(\pi_D-\pi_C)/(\pi_D-\pi_N)=4/7$

## Q4. Hotelling price competition

### Full Solution

#### (a) Consumer choice
$C_1(y)=p+c|y-x|,\quad C_2(y)=q+c|y-(1-x)|$
$d=c(1-2x)$
왼쪽 y≤x: C1−C2=p−q−d. 중간 x<y<1−x: C1−C2=p−q+2cy−c. 오른쪽 y≥1−x: C1−C2=p−q+d.
$p-q+2cy-c=0$
$y^*=(q-p+c)/(2c)$
$D_1=\begin{cases}1&p-q<-d\\1-x/2&p-q=-d\\(q-p+c)/(2c)&-d<p-q<d\\x/2&p-q=d\\0&p-q>d\end{cases}$
$R_1=pD_1,\quad R_2=q(1-D_1)$
#### (b) Game representation
두 상점이 동시에 p,q를 선택하고 위 수익함수가 보수다.
#### (c) Interior NE candidate
$R_1=p(q-p+c)/(2c)$
$\partial_pR_1=(q-2p+c)/(2c)=0$
$2p=q+c$
$2q=p+c$
$4p=2q+2c=p+3c$
$p=q=c$
후보 수익은 각각 c/2. 전 시장을 얻는 일탈 가격의 상한은 c−d=2cx다.
$c/2\ge2cx\Rightarrow x\le1/4$
따라서 내부 후보는 이 조건에서만 순수 NE다. x>1/4에서는 전 시장 확보 일탈이 유리하다.
#### (d) Finite repetition
단계 게임의 NE가 유일하다는 조건에서 마지막 기간부터 역진귀납하여 모든 기간에 그 NE를 반복한다. 단계 게임의 유일성을 먼저 확인해야 한다.

### 심화 검산 · Hotelling 전역 일탈 여부
중간 위치 \(x<y<1-x\)인 고객은 \(p+c(y-x)=q+c(1-x-y)\)에서 무차별:
\[
p-q+2cy-c=0\Rightarrow y^*=(q-p+c)/(2c).
\]
이 고객보다 왼쪽은 1번 상점, 오른쪽은 2번 상점이 유리하다. 중간 수요 구간에서 상점1의 수익
\[
R_1(p,q)=p(q-p+c)/(2c).
\]
\[
\partial R_1/\partial p=(q-2p+c)/(2c)=0\Rightarrow p=(q+c)/2.
\]
대칭으로 \(q=(p+c)/2\Rightarrow p=q=c\), 이때 \(D_1=D_2=1/2\), \(R_i=c/2\).

그러나 **FOC는 중간수요 구간에 한한 국소후보**다. 상대가격 \(c\)에서 1번이 모든 수요를 확보하려면 \(p<c-d=2cx\). 이탈자가 얻을 수 있는 수익은 \(2cx\)에 임의로 가깝다. 따라서 \(c/2\ge 2cx\) 즉 \(x\le1/4\)가 전역 최적성 점검에 필요한 조건이다. 경계 동률의 배분규칙도 원문 설정에 따라 확인한다.


### Exam Solution

$y=(q-p+c)/(2c),\quad BR_1=(q+c)/2,\ BR_2=(p+c)/2$
$p=q=c;\quad c/2\ge2cx\Rightarrow x\le1/4$
Check global deviations, not only FOC.

## Q5. Stochastic games / RL

### Full Solution

#### Step 1. MDP
$V(s)=\max_a\left[r(s,a)+\gamma\sum_{s'}P(s'|s,a)V(s')\right]$
상태 s에서 단일 의사결정자가 행동 a를 선택한다.
#### Step 2. Matrix game
$u_i(a_1,\ldots,a_n)$
상태 전이 없이 여러 참여자의 공동 행동이 보수를 결정한다.
#### Step 3. Stochastic game
$Q_i(s,\mathbf a)=r_i(s,\mathbf a)+\gamma\sum_{s'}P(s'|s,\mathbf a)V_i(s')$
공동 행동은 현재 보수와 다음 상태에 모두 영향을 준다.
#### Step 4. Equilibrium operators
Minimax-Q는 zero-sum 게임의 maxmin 값을, Nash-Q는 단계 게임의 NE 보수를 사용한다. 복수 NE에서는 균형 선택 문제가 생긴다. Fictitious play는 상대의 경험적 행동 빈도에 대한 BR을 선택한다. 위 수식은 제출 답안의 개념을 설명하기 위한 표준 표기이며 원문 직접 인용이 아니다.

### 심화 검산 · MDP / Stochastic game / Nash-Q의 구분
MDP는 한 명이 \(a\)를 선택해 다음 상태 \(s'\)를 바꾸지만 stochastic game은 동시에 여러 참가자의 공동행동 \(\mathbf a=(a_1,\ldots,a_n)\)가 전이와 각자 보수에 영향을 준다.
\[
Q_i(s,\mathbf a)=r_i(s,\mathbf a)+\gamma\sum_{s'}P(s'\mid s,\mathbf a)V_i(s').
\]
**Zero-sum**에서는 \(\max_{\sigma_1}\min_{\sigma_2}E[Q_1]\)로 보수값을 정하는 minimax-Q를 사용할 수 있다. **General-sum**에서는 참가자들에 대해 NE가 여러 개일 수 있어 Nash-Q의 균형선택이 별도의 문제다. Fictitious play는 상대의 이전 행동빈도에 대한 BR을 반복하는 알고리즘이다. 이 세 개념의 수렴성을 같다고 주장하지 않는다. 본 구간은 기존 대시보드의 개념풀이 보강으로, 특정 원문 논문의 정리를 새로 검증한 것은 아니다.


### Exam Solution

MDP + matrix game = stochastic game. Shapley/minimax-Q: zero-sum. Nash-Q: equilibrium value. Fictitious play: empirical opponent strategy. Convergence is conditional.