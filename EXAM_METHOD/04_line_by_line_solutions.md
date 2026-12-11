# Homework Assignment 3 — Original Solution Line by Line

기준 원본: 제출된 수정본 **Homework3_20262760_Hyun_Kyungyong_revised.docx**. 수식·수치·균형 판정은 수정본을 기준으로 맞추고, 한국어 설명은 **Homework3_20262760_Hyun_Kyungyong_Solution_KR_TB.docx**의 용어를 참고한다. 각 문제의 영어 지문과 원문 Solution의 순서를 유지한다. 아래 설명은 원문 식을 문장별로 번역하고, 원문에서 생략한 계산을 중간 단계까지 풀어 쓴 것이다.

---

# Q1. Two firms' research investment

## 지문 해석

“Two firms are determining how much time to spend on research projects.” 두 기업이 연구 프로젝트에 투자할 양을 동시에 결정한다.

“With known costs, the basic utility (or payoff) of a firm k is …”
기업 k의 payoff는 자기 투자 \(i_k\), 상대 투자 \(i_j\), 비용계수 \(c\)에 의해 결정된다.

\[
\pi_k=i_k(10-i_j)-c i_k^2
\]

- \(i_k(10-i_j)\): 자기 투자의 총 편익. 상대 투자 \(i_j\)가 커지면 단위 편익 \(10-i_j\)가 작아진다.
- \(c i_k^2\): 투자량의 제곱에 비례하는 자기 투자비용.
- “utility is decreasing in the other firm’s investment”: 상대 투자가 커지면 내 payoff가 낮아진다는 뜻이다.
- “cost … grows nonlinearly”: 비용이 투자량에 선형이 아니라 제곱으로 증가한다는 뜻이다.

“For firm 2, c is either low (c=1/2) or high (c=1).”
Firm 2의 Low 유형은 \(c_2^L=1/2\), High 유형은 \(c_2^H=1\)이다. 비용계수가 낮은 Low 유형이 동일 투자량에서 더 낮은 비용을 부담한다.

“For firm 1, c=1, and this is known by firm 2.”
Firm 1의 비용계수는 1이며 Firm 2가 이를 알고 있다.

“Firm 1 does not know the actual cost of firm 2 but believes that the cost is low with probability p and high with probability 1-p.”
Firm 1은 Firm 2의 실제 유형을 관찰하지 못한다. Low일 확률 \(p\), High일 확률 \(1-p\)를 믿음으로 가진다.

## Q1(a) Action spaces, type spaces, beliefs, payoffs

“Identify the game’s action spaces, type spaces, beliefs, and payoffs.”
균형 계산이 아니라 베이지안 게임을 구성하는 네 요소를 정의하라는 문제다.

**Normal form**

\[
G=(A_1,A_2;T_1,T_2;p_1,p_2;\pi_1,\pi_2)
\]

- \(A_i\): Player i의 행동집합.
- \(T_i\): Player i의 유형집합.
- \(p_i\): Player i가 가진 유형에 대한 belief.
- \(\pi_i\): payoff 함수.

**Action spaces**

\[
A_1=[0,\infty)\ni i_1,\qquad A_2=[0,\infty)\ni i_2
\]

투자량은 음수가 될 수 없는 연속변수다.

**Type spaces**

\[
T_1=\{c_1\},\quad c_1=1
\]
\[
T_2=\{c_2^L,c_2^H\},\quad c_2^L=\frac12,\quad c_2^H=1
\]

Firm 1은 단일 유형이고 Firm 2는 Low/High 두 유형을 가진다.

**Beliefs**

\[
p_1(c_2^L\mid c_1)=p,\qquad p_1(c_2^H\mid c_1)=1-p
\]
\[
p_2(c_1\mid c_2^L)=p_2(c_1\mid c_2^H)=1
\]

Firm 1은 상대 유형을 확률로 추정한다. Firm 2는 Firm 1의 유형이 하나뿐이므로 이를 확률 1로 안다.

**Payoffs**

Firm 1은 상대 유형을 모르므로 기대 payoff를 쓴다.

\[
\pi_1=p\,i_1(10-i_2^L-i_1)
+(1-p)i_1(10-i_2^H-i_1)
\]

첫 항은 Firm 2가 Low일 때 payoff에 확률 \(p\)를 곱한 값이다. 두 번째 항은 Firm 2가 High일 때 payoff에 확률 \(1-p\)를 곱한 값이다.

Firm 2의 유형별 payoff:

\[
\pi_2^L=i_2^L(10-i_1)-\frac12(i_2^L)^2
\]
\[
\pi_2^H=i_2^H(10-i_1)-(i_2^H)^2
\]

비용계수만 유형에 따라 다르다.

## Q1(b) Bayesian Nash equilibrium

“Find the Bayesian Nash equilibrium … as a function of p.”
\(p\)를 고정된 숫자로 두지 않고 균형 투자량을 \(p\)의 식으로 구한다.

### Step 1 — Firm 2’s best response

Firm 2는 자기 유형을 알고 있으므로 Low와 High를 각각 최적화한다.

\[
\pi_2=i_2(10-i_1)-c_2i_2^2
\]

전개하면

\[
\pi_2=10i_2-i_1i_2-c_2i_2^2
\]

\(i_2\)로 미분한다.

\[
\frac{\partial\pi_2}{\partial i_2}=10-i_1-2c_2i_2
\]

FOC를 0으로 둔다.

\[
10-i_1-2c_2i_2=0
\Rightarrow 2c_2i_2=10-i_1
\Rightarrow i_2=\frac{10-i_1}{2c_2}
\]

SOC:

\[
\frac{\partial^2\pi_2}{\partial i_2^2}=-2c_2<0
\]

따라서 내부해는 최대점이다.

Low \(c_2^L=1/2\):

\[
i_2^L=\frac{10-i_1}{2(1/2)}=10-i_1
\]

High \(c_2^H=1\):

\[
i_2^H=\frac{10-i_1}{2}
\]

### Step 2 — Firm 1’s best response

Firm 1의 기대 payoff:

\[
E[\pi_1]=p\,i_1(10-i_2^L-i_1)
+(1-p)i_1(10-i_2^H-i_1)
\]

각 항을 \(i_1\)으로 미분한다.

\[
p(10-i_2^L-2i_1)+(1-p)(10-i_2^H-2i_1)=0
\]

전개·정리:

\[
10p-pi_2^L-2pi_1+10(1-p)-(1-p)i_2^H-2(1-p)i_1=0
\]

\[
10-[pi_2^L+(1-p)i_2^H]-2i_1=0
\]

\[
\boxed{2i_1=10-[pi_2^L+(1-p)i_2^H]}
\]

SOC:

\[
\frac{\partial^2E[\pi_1]}{\partial i_1^2}=-2<0
\]

### Step 3 — Solve together

Firm 2 BR을 기대 투자량에 대입한다.

\[
pi_2^L+(1-p)i_2^H
=p(10-i_1)+(1-p)\frac{10-i_1}{2}
\]

공통항을 묶는다.

\[
=(10-i_1)\left(p+\frac{1-p}{2}\right)
\]

통분:

\[
p+\frac{1-p}{2}=\frac{2p+1-p}{2}=\frac{1+p}{2}
\]

따라서

\[
pi_2^L+(1-p)i_2^H=(10-i_1)\frac{1+p}{2}
\]

Firm 1의 FOC에 대입한다.

\[
2i_1=10-(10-i_1)\frac{1+p}{2}
\]

양변에 2를 곱한다.

\[
4i_1=20-(10-i_1)(1+p)
\]

괄호를 전개한다.

\[
4i_1=20-10-10p+i_1+i_1p
\]

\[
4i_1=10(1-p)+i_1(1+p)
\]

\[
4i_1-i_1(1+p)=10(1-p)
\]

\[
i_1[4-(1+p)]=10(1-p)
\]

\[
i_1(3-p)=10(1-p)
\]

\[
\boxed{i_1^*=\frac{10(1-p)}{3-p}}
\]

이제 Firm 2 BR에 재대입한다.

\[
i_2^{L*}=10-\frac{10(1-p)}{3-p}
=\frac{10(3-p)-10(1-p)}{3-p}
=\frac{20}{3-p}
\]

\[
i_2^{H*}=\frac12(10-i_1^*)=\frac{10}{3-p}
\]

원문 Answer:

\[
\boxed{i_1^*=\frac{10(1-p)}{3-p},\quad
i_2^{L*}=\frac{20}{3-p},\quad i_2^{H*}=\frac{10}{3-p}}
\]

## Q1(c) Comparative statics

“From \(p=1/3\) to \(p=1/2\), does \(i_1\) increase or decrease?”
두 확률에서 Firm 1 투자량을 비교한다.

\[
i_1^*(p)=\frac{10(1-p)}{3-p}
\]

\[
i_1^*(1/3)=\frac{10(2/3)}{8/3}=2.5
\]

\[
i_1^*(1/2)=\frac{10(1/2)}{5/2}=2
\]

미분으로 방향을 확인한다.

\[
\frac{di_1^*}{dp}
=10\frac{-(3-p)+(1-p)}{(3-p)^2}
=-\frac{20}{(3-p)^2}<0
\]

따라서 2.5에서 2로 감소한다.

원문 설명의 “strategic substitutes”는 상대 투자량이 늘면 내 한계 payoff가 줄어든다는 뜻이다. \(p\)가 커지면 Firm 2가 Low-cost일 가능성이 커지고, Low-cost 유형은 더 많이 투자한다. Firm 2의 기대 투자량이 증가하므로 Firm 1은 투자를 줄인다.

---

# Q2. Two partners invest in a project

## 문제 문장별 해석

“There are two partners who simultaneously decide to invest in a project.”
두 파트너가 동시에 투자량을 결정한다.

“The level of investment can be any non-negative real number.”
투자량은 0 이상의 실수다.

\[
x_1\ge0,\quad x_2\ge0
\]

“If partner i invests \(x_i\), revenue … is either \(\alpha_Hx_i\) with probability p or \(\alpha_Lx_i\) with probability \(1-p\).”
High 상태의 단위 수익률은 \(\alpha_H\), Low 상태는 \(\alpha_L\)이며 각 상태의 확률은 \(p,1-p\)다. 총수익은 단위수익률에 투자량을 곱한다.

“The total cost … is \(x_i^2+x_ix_j\).”
비용은 자기 투자 제곱과 두 파트너 투자량의 곱이다.

“Partner 1 knows whether α is high or low but partner 2 does not.”
Partner 1만 실제 공통 상태 \(\alpha\)를 관찰한다.

“All of this is common knowledge.”
상태의 확률, 비용식, 정보구조는 공통지식이다.

“What are the action spaces … What is the Bayesian Nash equilibrium?”
행동집합과 BNE를 구한다.

## Step 1 — Normal form

원문: “Here α is the same for both partners, and only partner 1 observes it.”
두 파트너에게 적용되는 \(\alpha\)는 **하나의 공통 상태변수**다. 즉 Partner 1과 Partner 2가 서로 다른 수익률을 갖는 것이 아니다. 다만 Partner 1은 실현된 상태가 \(\alpha_H\)인지 \(\alpha_L\)인지 관찰하고, Partner 2는 관찰하지 못한다. 따라서 Partner 1은 실제 \(\alpha_t\)를 넣어 유형별로 최적화하고, Partner 2는 사전확률로 계산한 평균 \(\bar\alpha=p\alpha_H+(1-p)\alpha_L\)를 사용한다.

Payoff는 **총수익 − 총비용**이다. 문제에서 파트너 \(i\)의 투자수익은 \(\alpha x_i\), 총비용은 \(x_i^2+x_ix_j\)라고 주어졌다. 따라서

\[
\pi_i=\underbrace{\alpha x_i}_{\text{투자수익}}-\underbrace{(x_i^2+x_ix_j)}_{\text{총투자비용}}
\]

괄호를 풀면

\[
\boxed{\pi_i=\alpha x_i-x_i^2-x_ix_j}
\]

- \(\alpha x_i\): 파트너 \(i\)의 투자량 \(x_i\)에 공통 수익률 \(\alpha\)를 곱한 매출이다.
- \(x_i^2\): 자기 투자량이 커질수록 제곱으로 증가하는 자기 비용이다.
- \(x_ix_j\): 두 파트너의 투자량이 함께 커질 때 발생하는 상호작용 비용이다. 파트너 \(i\)가 \(x_i\)를 선택할 때 이 항의 한계비용은 상대 투자량 \(x_j\)다.

**중요:** \(\alpha\)는 파트너별로 독립 추첨되는 변수가 아니라 두 사람에게 공통으로 적용되는 상태다. 정보 비대칭은 상태의 실현값을 누가 관찰하는지에서 발생한다.

행동집합:

\[
A_1=A_2=[0,\infty)
\]

유형집합:

\[
T_1=\{\alpha_H,\alpha_L\},\qquad T_2=\{\alpha\}
\]

Partner 2가 사용하는 평균 상태:

\[
\alpha=p\alpha_H+(1-p)\alpha_L
\]

유형별 Partner 1 투자량을 \(x_1^H,x_1^L\)로 둔다.

Partner 2의 기대 payoff는 각 상태의 payoff에 해당 확률을 곱해 더한 것이다.

\[
\begin{aligned}
E[\pi_2]
&=p[\alpha_Hx_2-x_2^2-x_2x_1^H]\\
&\quad +(1-p)[\alpha_Lx_2-x_2^2-x_2x_1^L]\\
&=\underbrace{[p\alpha_H+(1-p)\alpha_L]}_{\bar\alpha}x_2
-\underbrace{[p+(1-p)]}_{1}x_2^2\\
&\quad -x_2[px_1^H+(1-p)x_1^L]\\
&=\boxed{\bar\alpha x_2-x_2^2-x_2E[x_1]}
\end{aligned}
\]

첫 번째 대괄호는 기대 수익률, 두 번째는 두 상태에서 공통으로 발생하는 자기 투자비용, 마지막은 상대 투자량의 기대값에 따른 상호작용 비용이다. 따라서 Partner 2의 목적함수는 \(\bar\alpha\)와 \(E[x_1]\)로 정리된다.

## Step 2 — Partner 1’s best response (type by type)

Partner 1은 자기 유형을 관찰하므로 상태별로 최적화한다.

\[
\pi_1=\alpha_t x_1-x_1^2-x_1x_2
\]

\[
\frac{\partial\pi_1}{\partial x_1}
=\alpha_t-2x_1-x_2=0
\]

\[
2x_1=\alpha_t-x_2
\]

\[
\boxed{x_1(\alpha_t)=\frac{\alpha_t-x_2}{2}}
\]

따라서

\[
x_1^H=\frac{\alpha_H-x_2}{2},\qquad
x_1^L=\frac{\alpha_L-x_2}{2}
\]

SOC:

\[
\frac{\partial^2\pi_1}{\partial x_1^2}=-2<0
\]

## Step 3 — Partner 2’s best response

Partner 2는 실제 상태를 관찰하지 못한다. 따라서 수익률에는 사전확률 평균 \(\bar\alpha=p\alpha_H+(1-p)\alpha_L\)를 사용하고, 상대 투자량에도 유형별 행동의 기대값 \(E[x_1]=px_1^H+(1-p)x_1^L\)를 사용한다. 즉 Partner 2는 '평균 수익률 × 자기 투자량'에서 '자기 투자비용'과 '상대 기대 투자량에 따른 상호작용 비용'을 뺀 기대 payoff를 최대화한다.

원문 FOC:

\[
\frac{\partial E[\pi_2]}{\partial x_2}
=\bar\alpha-2x_2-E[x_1]=0
\]

\(-2x_2\)는 \(-x_2^2\)를 미분한 값이고, \(-E[x_1]\)는 상호작용 비용 \(-x_1x_2\)를 \(x_2\)로 미분한 후 상대 투자량의 기대값을 취한 것이다.

\[
\boxed{x_2=\frac{\bar\alpha-E[x_1]}{2}}
\]

SOC:

\[
\frac{\partial^2\pi_2}{\partial x_2^2}=-2<0
\]

## Step 4 — Solve together

원문:

\[
E[x_1]=px_1^H+(1-p)x_1^L
\]

유형별 BR을 대입한다.

\[
=p\frac{\alpha_H-x_2}{2}
+(1-p)\frac{\alpha_L-x_2}{2}
\]

\[
=\frac{p\alpha_H+(1-p)\alpha_L-x_2[p+(1-p)]}{2}
\]

\(p+(1-p)=1\), \(\bar\alpha=p\alpha_H+(1-p)\alpha_L\)이므로

\[
\boxed{E[x_1]=\frac{\bar\alpha-x_2}{2}}
\]

Partner 2 BR에 대입한다. 이 식에서 \(\alpha\)는 앞에서 정의한 평균 상태 \(\bar\alpha\)를 뜻한다.

\[
x_2=\frac12\left(\bar\alpha-\frac{\bar\alpha-x_2}{2}\right)
\]

\[
x_2=\frac12\left(\frac{2\bar\alpha-\bar\alpha+x_2}{2}\right)
\]

\[
x_2=\frac{\bar\alpha+x_2}{4}
\]

\[
4x_2=\bar\alpha+x_2
\]

\[
3x_2=\bar\alpha
\]

\[
\boxed{x_2^*=\frac{\bar\alpha}{3}}
\]

Partner 1의 유형별 BR에 대입한다.

\[
x_1^{H*}=\frac{\alpha_H-\bar\alpha/3}{2}
=\boxed{\frac{\alpha_H}{2}-\frac{\bar\alpha}{6}}
\]

\[
x_1^{L*}=\frac{\alpha_L-\bar\alpha/3}{2}
=\boxed{\frac{\alpha_L}{2}-\frac{\bar\alpha}{6}}
\]

원문 Answer:

\[
\boxed{x_1^{H*}=\frac{\alpha_H}{2}-\frac{\bar\alpha}{6},\quad
x_1^{L*}=\frac{\alpha_L}{2}-\frac{\bar\alpha}{6},\quad
x_2^*=\frac{\bar\alpha}{3}}
\]

원문은 내부해가 유효하려면 \(x_1^{L*}\ge0\)이어야 한다고 명시한다.

\[
\frac{\alpha_L}{2}-\frac{\bar\alpha}{6}\ge0
\iff 3\alpha_L\ge\bar\alpha
\]

그렇지 않으면 \(x_1^{L*}=0\)인 corner solution으로 다시 계산해야 한다.

---

# Q3. Public good provision

## 지문 해석

두 Agent가 공공재 제공 비용을 낼지 동시에 결정한다. 공공재는 비용을 내지 않은 사람도 비용을 낸 사람과 같은 혜택을 얻기 때문에 public good이다. \(c_i\)는 Player i가 공공재를 제공하는 비용이다.

## Q3(a) \(c_1=c_2=1\)

원문 payoff matrix:

| Player 1 / Player 2 | Pay | Free-ride |
|---|---:|---:|
| Pay | (3,3) | (3,4) |
| Free-ride | (4,3) | (0,0) |

### Step 1 — Pure-strategy NE

**(Pay, Pay):** 각자 3을 얻는다. 한 명이 Free-ride로 바꾸면 4를 얻으므로 \(4>3\). 따라서 NE가 아니다.

**(Free-ride, Free-ride):** 각자 0을 얻는다. 한 명이 Pay로 바꾸면 3을 얻으므로 \(3>0\). NE가 아니다.

**(Pay, Free-ride):** 상대가 Free-ride일 때 Player 1은 Pay의 3이 Free-ride의 0보다 크다. 상대가 Pay일 때 Player 2는 Free-ride의 4가 Pay의 3보다 크다. 둘 다 최적반응이므로 NE다.

**(Free-ride, Pay):** 대칭적으로 NE다.

### Step 2 — Mixed-strategy NE

상대가 Pay할 확률을 \(s\)라고 둔다.

내가 Pay하면 상대 행동과 무관하게 payoff가 3이다.

\[
EU(Pay)=3
\]

내가 Free-ride하면 상대가 Pay할 때 4, 상대도 Free-ride하면 0이다.

\[
EU(Free\text{-}ride)=4s+0(1-s)=4s
\]

혼합전략에서 무차별 조건:

\[
3=4s\Rightarrow\boxed{s=\frac34}
\]

대칭 혼합균형에서 각자는 Pay를 \(3/4\) 확률로 선택한다. 기대 payoff는 3이다.

## Q3(b) Private cost types

비용은 High \(c_i=3\), Low \(c_i=1\)이다. 유형은 독립이고 High일 확률은 \(p\)다. 원문은 Low가 Pay, High가 Free-ride하는 전략이 \(1/4\le p\le3/4\)에서 BNE임을 보인다.

### Step 1 — 전략과 기대 payoff

후보전략:

\[
s_i^1=Pay,\qquad s_i^3=Free\text{-}ride
\]

상대 유형과 내 유형은 독립이다. 상대가 Pay할 확률은 상대가 Low일 확률 \(1-p\)다.

원문:

\[
\pi_i(Pay;c_i)=4-c_i
\]

Pay하면 공공재 혜택 4에서 비용을 뺀다.

\[
\pi_i(Free\text{-}ride;c_i)
=4(1-p)+0\cdot p=4(1-p)
\]

상대가 Pay할 때만 공공재가 제공되기 때문이다.

### Step 2 — Low type pays

Low는 \(c_i=1\).

\[
Pay=4-1=3
\]

\[
Free\text{-}ride=4(1-p)
\]

Pay가 최적이려면

\[
3\ge4(1-p)
\]

\[
3\ge4-4p
\]

\[
4p\ge1
\]

\[
\boxed{p\ge\frac14}
\]

### Step 3 — High type free-rides

High는 \(c_i=3\).

\[
Pay=4-3=1
\]

\[
Free\text{-}ride=4(1-p)
\]

Free-ride가 최적이려면

\[
4(1-p)\ge1
\]

\[
4-4p\ge1
\]

\[
3\ge4p
\]

\[
\boxed{p\le\frac34}
\]

두 조건을 합치면

\[
\boxed{\frac14\le p\le\frac34}
\]

대칭성에 의해 두 플레이어 모두 같은 조건을 만족하므로 후보 전략은 BNE다.

---

# Q4. Signaling game and PBE

## 개념과 기호

Sender는 자기 유형을 알고 메시지 \(L,R\) 중 하나를 선택한다. Receiver는 메시지를 관찰한 뒤 행동 \(u,d\)를 선택한다.

Pooling은 두 유형이 같은 메시지를 보내는 경우, separating은 서로 다른 메시지를 보내는 경우다.

원문 belief:

\[
p=P(t_1\mid L),\qquad q=P(t_1\mid R)
\]

## Q4(a) \(x=2\)

### Step 1 — Setup

게임 트리의 payoff 순서는 (Sender, Receiver)다. \(p\)는 L을 관찰한 Receiver가 \(t_1\)일 것이라 믿는 확률, \(q\)는 R을 관찰한 뒤의 확률이다.

### Step 2 — Receiver’s best responses

L을 관찰한 경우 원문 기대 payoff:

\[
\pi_R(u)=p,\qquad \pi_R(d)=1-p
\]

u가 최적이려면

\[
p>1-p\iff p>\frac12
\]

d가 최적이려면

\[
p<\frac12
\]

R을 관찰한 경우:

\[
\pi_R(u)=4q,\qquad \pi_R(d)=q+(1-q)=1
\]

u가 최적:

\[
4q>1\iff q>\frac14
\]

d가 최적:

\[
q<\frac14
\]

경계에서는 Receiver가 무차별하다.

### Step 3 — Type \(t_1\) always sends R

원문에서 \(t_1\)은 L을 보내면 Receiver의 행동과 무관하게 2를 얻는다. R을 보내면 u 뒤에는 5, d 뒤에도 3을 얻는다.

따라서 R의 payoff가 항상 더 크다.

\[
2<3
\]

그러므로 \(t_1\)은 모든 PBE에서 R을 선택한다. Pooling on L과 \(t_1:L,t_2:R\)인 separating 후보는 탈락한다.

### Step 4 — Pooling on R

두 유형이 모두 R을 보내는 pooling 전략을 가정한다.

**1) 사후확률 q 계산: Bayes' Rule**

Receiver가 R을 관찰한 후 유형이 \(t_1\)일 사후확률은

\[
q=P(t_1\mid R)
=\frac{P(t_1)P(R\mid t_1)}
{P(t_1)P(R\mid t_1)+P(t_2)P(R\mid t_2)}
\]

Pooling on R에서는 두 유형 모두 반드시 R을 보내므로

\[
P(R\mid t_1)=1,\qquad P(R\mid t_2)=1
\]

문제에서 두 유형의 사전확률은 각각 \(1/2\)이므로

\[
q=\frac{\frac12\times1}
{\frac12\times1+\frac12\times1}
=\frac{\frac12}{\frac12+\frac12}
=\frac{\frac12}{1}
=\boxed{\frac12}
\]

즉, Receiver가 R을 관찰한 후에도 두 유형의 가능성은 각각 1/2이다. R이라는 메시지가 두 유형 모두에게 똑같이 발생하므로 사전확률이 바뀌지 않는다.

**2) Receiver의 최적 행동 after R**

원문에서 Receiver의 기대 payoff는

\[
\pi_R(u)=4q,\qquad \pi_R(d)=q+(1-q)=1
\]

이다. 따라서 u를 선택하는 조건은

\[
4q>1
\iff q>\frac14
\]

방금 계산한 사후확률 \(q=1/2\)를 대입하면

\[
4\left(\frac12\right)=2>1
\]

이므로 Receiver는 **after R에서 u**를 선택한다. 여기서 \(1/4\)는 u가 d보다 높은 기대 payoff를 주기 시작하는 무차별 기준선이다.

**3) Pooling payoff와 이탈 유인 확인**

균형 경로에서 두 유형 모두 R을 보낸다. Receiver는 after R에서 u를 선택하므로 Sender의 payoff는

- \(t_1\): 5
- \(t_2\): \(x=2\)

이다.

이제 \(t_2\)가 L로 이탈하는 경우를 확인한다. 원문 payoff tree에 따르면 after L에서 Receiver가 u를 선택하면 \(t_2\)의 payoff는 4, d를 선택하면 2다. 따라서 이탈을 막으려면 Receiver가 after L에서 d를 선택하도록 해야 한다.

**4) Off-path belief p의 조건**

Receiver가 after L에서 얻는 기대 payoff는

\[
\pi_R(u)=p,\qquad \pi_R(d)=1-p
\]

이므로 d가 최적일 조건은

\[
1-p\ge p
\iff 1\ge2p
\iff \boxed{p\le\frac12}
\]

이 조건을 만족하는 off-path belief를 선택하면 Receiver는 after L에서 d를 선택한다. 이때 \(t_2\)가 L로 이탈해도 payoff는 2로, pooling payoff \(x=2\)보다 높지 않다. \(t_1\)도 R에서 5를 얻으므로 L로 이탈하지 않는다. 따라서 이 belief 조건 아래 pooling on R은 PBE가 된다.

### Step 5 — Separating \(t_1:R,\;t_2:L\)

Bayes rule에 따른 belief:

\[
q=1,\qquad p=0
\]

R 뒤에는 \(q=1>1/4\)이므로 Receiver는 u. L 뒤에는 \(p=0<1/2\)이므로 Receiver는 d.

균형 payoff는 \(t_1=5,t_2=2\).

- \(t_2\)가 R로 이탈하면 payoff \(x=2\). 기존 2보다 크지 않다.
- \(t_1\)이 L로 이탈하면 payoff 2. 기존 5보다 작다.

따라서 누구도 이탈하지 않는다.

원문 Answer:

- Pooling on L: no PBE.
- Separating \(t_1:L,t_2:R\): no PBE.
- Pooling PBE: \(R,R\), R 뒤 u, L 뒤 d, \(p\le1/2,q=1/2\).
- Separating PBE: \(t_1:R,t_2:L\), R 뒤 u, L 뒤 d, \(p=0,q=1\).

## Q4(b) \(x=4\): no pure separating PBE

Step 3에서 \(t_1\)은 항상 R을 보내므로 separating 후보는 \(t_1:R,t_2:L\)뿐이다.

이때 \(q=1,p=0\), Receiver는 R 뒤 u, L 뒤 d를 선택한다. \(t_2\)는 L에서 2를 얻지만 R로 이탈하면 \(x=4\)를 얻는다.

\[
4>2
\]

따라서 \(t_2\)가 이탈하므로 separating PBE는 존재하지 않는다.

## Q4(c) 어떤 x에서 pure pooling PBE가 없는가?

Pooling on L은 \(t_1\)이 항상 R을 선택하므로 불가능하다.

Pooling on R이면 \(q=1/2\)이고 Receiver는 R 뒤 u를 선택한다. \(t_2\)의 pooling payoff는 \(x\)다.

\(t_2\)가 L로 이탈하면 Receiver가 u일 때 4, d일 때 2이므로 최소 2를 얻는다. 따라서 \(x<2\)이면 항상 이탈한다.

반대로 \(x\ge2\)이면 off-path belief \(p\le1/2\)를 선택해 L 뒤에서 d를 유도할 수 있고, 이탈 payoff 2는 pooling payoff \(x\)보다 크지 않다.

\[
\boxed{\text{No pure pooling PBE iff }x<2}
\]

---

# Q5. Sequential first-price auction

## 문제 문장별 해석

두 입찰자는 각자 가치 \(v_i\)를 사적으로 관찰한다. 가치는 \(U[0,1]\) 균등분포이고 분포는 공통지식이다. Bidder 1이 먼저 \(b_1\)을 제출하고, Bidder 2는 이를 관찰한 뒤 구매 또는 포기를 선택한다. 위험중립이므로 기대 금전 payoff를 최대화한다.

## Q5(a) Find the equilibrium

### Step 1 — Bidder 2’s best response

Bidder 2는 \(b_1\)을 관찰한 뒤, 같은 가격 \(b_2=b_1\)으로 맞추거나 포기한다. **제출된 수정본의 동점 처리 규칙에 따라 같은 가격이면 Bidder 2가 승리**하므로, 더 높은 가격을 제시할 필요가 없다.

- 맞추기(match): Bidder 2가 낙찰받고 \(b_1\)을 지급하므로 payoff는 \(v_2-b_1\)이다.
- 포기(drop out): 낙찰받지 않으므로 payoff는 0이다.

따라서

\[
\pi_2(\text{match})=v_2-b_1,\qquad \pi_2(\text{drop})=0
\]

두 값을 비교하면

\[
\boxed{v_2>b_1\Rightarrow\text{match},\quad
v_2<b_1\Rightarrow\text{drop out}}
\]

\(v_2=b_1\)이면 두 행동의 payoff가 모두 0이므로 무차별이다. 이때 동점 처리 규칙은 match를 선택해도 최적반응이 되게 한다. **여기서는 \(b_1+\varepsilon\)가 아니라 정확히 \(b_1\)에 맞춘다.**

### Step 2 — Bidder 1’s bid

Bidder 2가 포기하면 Bidder 1이 이긴다. Bidder 2의 가치 \(v_2\)는 \(U[0,1]\) 균등분포를 따른다. 따라서 \(v_2\)가 0과 1 사이에서 어느 구간에 속할 확률은 그 구간의 길이와 같다.

**1) 균등분포의 확률밀도함수(PDF)**

\[
v_2\sim U[0,1]
\quad\Rightarrow\quad
f(v_2)=
\begin{cases}
1,&0\le v_2\le1,\\
0,&\text{otherwise.}
\end{cases}
\]

전체 구간의 길이는 \(1-0=1\)이고, 확률밀도는 전체 구간에서 1이다.

**2) 누적분포함수(CDF) 계산**

CDF는 가치가 특정 값 \(b_1\) 이하일 확률이다.

\[
F(b_1)=P(v_2\le b_1)
=\int_{-\infty}^{b_1}f(v_2)\,dv_2
\]

밀도가 0이 아닌 구간만 남기면, \(0\le b_1\le1\)에서

\[
F(b_1)=\int_0^{b_1}1\,dv_2
=[v_2]_0^{b_1}
=b_1-0
=\boxed{b_1}
\]

같은 결과를 구간 길이의 비율로 계산해도 된다.

\[
P(v_2<b_1)
=\frac{b_1-0}{1-0}
=\frac{b_1}{1}
=\boxed{b_1}
\]

연속분포에서는 특정 한 점에 놓일 확률이 0이므로 \(P(v_2<b_1)=P(v_2\le b_1)\)이다.

**3) Bidder 1이 이길 확률**

Bidder 2는 \(v_2>b_1\)이면 구매하고, \(v_2<b_1\)이면 포기한다. 따라서 Bidder 1이 이길 확률은

\[
P(\text{Bidder 1 wins})
=P(v_2<b_1)
=F(b_1)
=b_1
\]

즉, Bidder 1이 입찰가 \(b_1\)를 높이면 이길 확률은 커진다. 다만 이기더라도 자신의 가치에서 입찰가를 뺀 \(v_1-b_1\)만큼의 payoff를 얻으므로, 이 확률과 낙찰 payoff를 곱해 기대 payoff를 계산한다.

Bidder 1의 낙찰 시 payoff는 \(v_1-b_1\). 따라서 기대 payoff는

\[
E[\pi_1]=(v_1-b_1)b_1
\]

전개:

\[
=v_1b_1-b_1^2
\]

FOC:

\[
\frac{\partial E[\pi_1]}{\partial b_1}=v_1-2b_1=0
\]

\[
2b_1=v_1
\]

\[
\boxed{b_1^*(v_1)=\frac{v_1}{2}}
\]

SOC:

\[
\frac{\partial^2 E[\pi_1]}{\partial b_1^2}=-2<0
\]

따라서 최대점이다.

제출본 Answer를 정확히 쓰면 다음과 같다. Bidder 1은 \(b_1^*(v_1)=v_1/2\)를 입찰한다. Bidder 2는 \(v_2>b_1\)이면 \(b_2=b_1\)로 맞춰 낙찰받고, \(v_2<b_1\)이면 포기한다. \(v_2=b_1\)에서는 무차별이며, 동점 처리 규칙에 따라 맞추기를 선택할 수 있다.

## Q5(b) Is this auction efficient?

효율성은 더 높은 가치를 가진 입찰자가 물건을 받는지로 판단한다.

### Step 1 — Allocation

Bidder 1은 \(b_1=v_1/2\)를 입찰한다.

- Bidder 1 wins if \(v_2<v_1/2\).
- Bidder 2 wins if \(v_2>v_1/2\).

그런데

\[
\frac{v_1}{2}<v_2<v_1
\]

이면 \(v_2\)가 더 낮은데도 Bidder 2가 낙찰받는다. 따라서 비효율적 배분이 발생한다.

표준 sealed-bid에서는 균형 입찰 \(b_i=v_i/2\)이므로 가치가 높은 사람이 더 높은 입찰을 하고 낙찰받는다.

### Step 2 — Expected payoffs

균등분포의 평균:

\[
E[v_2]=\int_0^1v_2\,dv_2=\frac12
\]

**Sealed-bid**

원문 값:

\[
E[\pi_1]=E[\pi_2]=\frac16
\]

입찰자 payoff 합은

\[
\frac16+\frac16=\frac13
\]

판매자 수입은 \(1/3\).

**Sequential — Bidder 1**

낙찰확률은 \(v_1/2\), 낙찰 시 이익도 \(v_1/2\)이므로

\[
E[\pi_1]=E\left[\frac{v_1}{2}\frac{v_1}{2}\right]
=\frac14\int_0^1v_1^2\,dv_1
=\frac14\cdot\frac13
=\boxed{\frac1{12}}
\]

**Sequential — Bidder 2**

\[
E[\pi_2]=\int_0^1\int_{v_1/2}^1
\left(v_2-\frac{v_1}{2}\right)dv_2\,dv_1
\]

안쪽 적분:

\[
=\int_0^1
\left[\frac{v_2^2}{2}-\frac{v_1v_2}{2}\right]_{v_1/2}^{1}dv_1
\]

상한은 \(1/2-v_1/2\), 하한은

\[
\frac{v_1^2}{8}-\frac{v_1^2}{4}=-\frac{v_1^2}{8}
\]

이므로 차이는

\[
\frac12-\frac{v_1}{2}+\frac{v_1^2}{8}
\]

따라서

\[
E[\pi_2]=\int_0^1
\left(\frac12-\frac{v_1}{2}+\frac{v_1^2}{8}\right)dv_1
\]

\[
=\frac12-\frac14+\frac1{24}
=\boxed{\frac7{24}}
\]

입찰자 합:

\[
\frac1{12}+\frac7{24}=\boxed{\frac38}
\]

판매자 수입:

\[
E[b_1]=E[v_1/2]=\frac14
\]

원문 비교:

| 항목 | Sealed-bid | Sequential |
|---|---:|---:|
| Bidder 1 payoff | \(1/6\) | \(1/12\) |
| Bidder 2 payoff | \(1/6\) | \(7/24\) |
| Bidder payoff 합 | \(1/3\) | \(3/8\) |
| Seller revenue | \(1/3\) | \(1/4\) |
| Total surplus | \(2/3\) | \(5/8\) |

입찰자 합산 payoff 증가는 판매자 수입이 후발 입찰자에게 이전된 결과다. 전체 잉여는 \(2/3\)에서 \(5/8\)로 줄어든다. 낮은 가치의 입찰자가 물건을 받는 경우가 있기 때문이다. 따라서 sequential auction은 효율적이지 않다.

---

# Q6. Principal-agent and moral hazard

## 문제 문장별 해석

산출은 \(x_1=50,000\), \(x_2=25,000\) 두 가지다. Agent는 \(e_1,e_2,e_3\) 세 노력 중 하나를 고른다.

Principal payoff:

\[
\pi(x,w)=x-w
\]

Agent utility:

\[
U(w,e)=\sqrt w-v(e)
\]

\[
v(e_1)=40,\quad v(e_2)=20,\quad v(e_3)=5
\]

Reservation utility:

\[
\bar U=120
\]

노력별 산출확률:

| Effort | 25,000 | 50,000 |
|---|---:|---:|
| \(e_1\) | \(1/4\) | \(3/4\) |
| \(e_2\) | \(1/2\) | \(1/2\) |
| \(e_3\) | \(3/4\) | \(1/4\) |

## Q6(a) Symmetric information

노력을 관찰할 수 있는 대칭정보 상황이다. Principal은 계약에서 노력을 지정할 수 있다.

### Step 1 — Participation constraint binds

Agent가 계약을 수락하려면

\[
\sqrt w-v(e)\ge120
\]

Principal은 임금을 최소화하므로 참여제약이 binding한다.

\[
\sqrt w-v(e)=120
\]

\[
\sqrt w=120+v(e)
\]

\[
\boxed{w=(120+v(e))^2}
\]

### Step 2 — Expected output

\(e_1\):

\[
E[x|e_1]=\frac14(25,000)+\frac34(50,000)
=6,250+37,500=43,750
\]

\(e_2\):

\[
E[x|e_2]=\frac12(25,000)+\frac12(50,000)=37,500
\]

\(e_3\):

\[
E[x|e_3]=\frac34(25,000)+\frac14(50,000)=31,250
\]

### Step 3 — Wages and profits

\(e_1\):

\[
w_1=(120+40)^2=160^2=25,600
\]

\[
\pi_P=43,750-25,600=18,150
\]

\(e_2\):

\[
w_2=(120+20)^2=140^2=19,600
\]

\[
\pi_P=37,500-19,600=17,900
\]

\(e_3\):

\[
w_3=(120+5)^2=125^2=15,625
\]

\[
\pi_P=31,250-15,625=15,625
\]

원문 결론: \(e_1\)이 Principal에게 가장 높은 이윤 18,150을 주므로 \(e_1\)을 선호한다.

## Q6(b) Moral hazard

노력을 관찰할 수 없다. 따라서 결과별 임금을 정해 Agent가 \(e_1\)을 스스로 선택하게 해야 한다.

### Step 1 — Transform wages

낮은 결과 25,000일 때 임금을 \(w_L\), 높은 결과 50,000일 때 임금을 \(w_H\)라 둔다.

\[
u_L=\sqrt{w_L},\qquad u_H=\sqrt{w_H}
\]

효용식이 \(\sqrt w\)를 사용하므로 제약을 선형으로 쓰기 위해 제곱근 임금으로 치환한다.

### Step 2 — IR

\(e_1\)을 선택할 때 기대효용은

\[
\frac14u_L+\frac34u_H-40
\]

예약효용 120 이상이어야 한다.

\[
\boxed{\frac14u_L+\frac34u_H-40\ge120}
\]

### Step 3 — IC against e2

\(e_1\) 효용이 \(e_2\) 효용보다 커야 한다.

\[
\frac14u_L+\frac34u_H-40
\ge\frac12u_L+\frac12u_H-20
\]

\[
-\frac14u_L+\frac14u_H\ge20
\]

\[
\boxed{u_H-u_L\ge80}
\]

### Step 4 — IC against e3

\[
\frac14u_L+\frac34u_H-40
\ge\frac34u_L+\frac14u_H-5
\]

\[
-\frac12u_L+\frac12u_H\ge35
\]

\[
\boxed{u_H-u_L\ge70}
\]

### Step 5 — Binding constraints

IC2의 \(u_H-u_L\ge80\)이 IC3의 \(\ge70\)보다 강하다. 따라서 IC2가 binding하면 IC3도 만족한다. 원문은 IR과 IC2가 binding한다고 둔다.

\[
\frac14u_L+\frac34u_H-40=120
\]

\[
u_H-u_L=80\Rightarrow u_H=u_L+80
\]

대입:

\[
\frac14u_L+\frac34(u_L+80)-40=120
\]

\[
\frac14u_L+\frac34u_L+60-40=120
\]

\[
u_L+20=120
\]

\[
u_L=100,\qquad u_H=180
\]

KKT 검산을 원문 승수로 확인하면 다음과 같다. 최소화 문제는
\[
\min_{u_L,u_H}\;\frac14u_L^2+\frac34u_H^2
\]
이며 제약은
\[
g_{IR}=\frac14u_L+\frac34u_H-160\ge0,\qquad
g_{IC}=u_H-u_L-80\ge0.
\]
라그랑지안은
\[
\mathcal L=\frac14u_L^2+\frac34u_H^2-\lambda g_{IR}-\mu g_{IC}.
\]
일계조건:
\[
\frac12u_L-\frac14\lambda+\mu=0,\qquad
\frac32u_H-\frac34\lambda-\mu=0.
\]
\((u_L,u_H)=(100,180)\)을 대입하면
\[
50-\frac14(320)+30=0,\qquad
270-\frac34(320)-30=0.
\]
따라서 원문 승수 \(\lambda_{IR}=320\), \(\mu_{IC_2}=30\)은 두 일계조건을 만족하고 모두 양수다. IR과 IC2가 실제로 binding하며, IC3는 \(u_H-u_L=80\ge70\)으로 slack이다.

### Step 6 — Convert back to wages

\[
w_L=u_L^2=100^2=10,000
\]

\[
w_H=u_H^2=180^2=32,400
\]

### Step 7 — Expected wage and profit

\[
E[w]=\frac14(10,000)+\frac34(32,400)
\]

\[
=2,500+24,300=26,800
\]

\[
\pi_P=43,750-26,800=16,950
\]

### Step 8 — Information loss

대칭정보 이윤은 18,150, 비대칭정보 이윤은 16,950이다.

\[
18,150-16,950=\boxed{1,200}
\]

원문 Remark는 \(e_2\) 유도 시 이윤이 더 클 수 있다고 덧붙이지만, 이 문제의 요구는 앞서 선택한 \(e_1\)을 유도하는 계약이므로 원문 답은 1,200이다.

---

# Q7. Hidden type — English translator

## 지문 해석

Slow 번역가는 시간당 1페이지, Fast 번역가는 시간당 2페이지를 번역한다. 1시간 노력의 불효용은 \$10이다. \(n\)은 페이지 수, \(R(n)\)은 Principal의 번역 가치다.

\[
R'(n)>0,\qquad R''(n)<0
\]

번역량이 증가하면 가치가 늘지만 한계가치는 감소한다. 번역가 예약효용은 0이고, 두 유형의 품질은 같다.

## Q7(a) Type observable

### Step 1 — Cost per page

Slow는 \(n\)페이지에 \(n\)시간이 필요하다.

\[
Cost_s=10n
\]

Fast는 \(n\)페이지에 \(n/2\)시간이 필요하다.

\[
Cost_f=10\frac n2=5n
\]

따라서

\[
c_s=10,\qquad c_f=5
\]

### Step 2 — Principal’s problem

유형을 아는 경우:

\[
\max_{n_i,w_i}R(n_i)-w_i
\]

subject to participation:

\[
w_i-c_in_i\ge0
\]

### Step 3 — Binding IR

Principal은 임금을 최소화하므로

\[
w_i-c_in_i=0
\Rightarrow w_i=c_in_i
\]

목적함수에 대입한다.

\[
\max_{n_i}R(n_i)-c_in_i
\]

### Step 4 — FOC and SOC

\[
R'(n_i)-c_i=0
\Rightarrow \boxed{R'(n_i)=c_i}
\]

\[
R''(n_i)<0
\]

따라서 원문 First-best:

\[
R'(n_s^{FB})=10,\quad w_s^{FB}=10n_s^{FB}
\]

\[
R'(n_f^{FB})=5,\quad w_f^{FB}=5n_f^{FB}
\]

\(R'\)가 감소하므로

\[
\boxed{n_f^{FB}>n_s^{FB}}
\]

## Q7(b) Type hidden

Principal은 유형을 모르므로 계약 메뉴를 제시한다.

### Step 1 — Formulation

Slow일 확률은 \(\lambda\), Fast일 확률은 \(1-\lambda\).

\[
\max_{n_s,n_f,w_s,w_f}
\lambda[R(n_s)-w_s]+(1-\lambda)[R(n_f)-w_f]
\]

제약:

\[
(IR_s)\quad w_s-10n_s\ge0
\]

\[
(IR_f)\quad w_f-5n_f\ge0
\]

\[
(IC_s)\quad w_s-10n_s\ge w_f-10n_f
\]

\[
(IC_f)\quad w_f-5n_f\ge w_s-5n_s
\]

IR은 참여, IC는 자기 유형에 맞는 계약을 선택하도록 하는 자기선택 조건이다.

### Step 2 — Binding constraints

원문은 IRs와 ICf가 binding한다고 한다.

\[
w_s-10n_s=0
\Rightarrow \boxed{w_s=10n_s}
\]

ICf:

\[
w_f-5n_f=w_s-5n_s
\]

\[
w_f=5n_f+w_s-5n_s
\]

\[
w_f=5n_f+10n_s-5n_s
\]

\[
\boxed{w_f=5n_f+5n_s}
\]

Fast의 효용:

\[
w_f-5n_f=5n_s
\]

따라서 Fast 유형은 정보지대 \(5n_s\)를 얻는다.

IRf는

\[
w_f-5n_f=5n_s\ge0
\]

이므로 자동으로 만족한다.

### Step 3 — Reduced problem

binding 식을 Principal의 목적함수에 넣는다.

\[
\max\lambda[R(n_s)-10n_s]
+(1-\lambda)[R(n_f)-5n_f-5n_s]
\]

전개:

\[
=\lambda R(n_s)-10\lambda n_s
+(1-\lambda)R(n_f)-5(1-\lambda)n_f-5(1-\lambda)n_s
\]

### Step 4 — FOC for nf

\[
(1-\lambda)[R'(n_f)-5]=0
\]

내부해에서

\[
\boxed{R'(n_f)=5}
\]

Q7(a)의 Fast 조건과 동일하다.

\[
\boxed{n_f^{SB}=n_f^{FB}}
\]

### Step 5 — FOC for ns

\[
\lambda R'(n_s)-10\lambda-5(1-\lambda)=0
\]

\[
R'(n_s)=\frac{10\lambda+5(1-\lambda)}{\lambda}
\]

\[
=\frac{10\lambda+5-5\lambda}{\lambda}
\]

\[
\boxed{R'(n_s)=10+\frac{5(1-\lambda)}{\lambda}>10}
\]

First-best Slow 조건은 \(R'(n_s^{FB})=10\)이다. \(R'\)는 감소함수이므로 더 높은 한계가치에서 선택하는 페이지 수는 더 작다.

\[
\boxed{n_s^{SB}<n_s^{FB}}
\]

### Step 6 — Remaining IC

ICs:

\[
w_s-10n_s\ge w_f-10n_f
\]

binding 식 대입:

\[
0\ge5n_f+5n_s-10n_f
\]

\[
0\ge5n_s-5n_f
\]

\[
\boxed{n_s\le n_f}
\]

앞서 \(n_s^{SB}<n_s^{FB}<n_f^{FB}=n_f^{SB}\)이므로 만족한다.

원문 Answer: Fast는 First-best와 같은 페이지 수, Slow는 First-best보다 적은 페이지 수를 받는다.

---

# Q8. Promotion tournament

## 지문 해석

두 근로자 중 한 명이 승진한다. Owner는 노력은 관찰하지 못하지만 산출 \(q_i\)는 관찰한다. 노력은 shirk \(e_i=0\) 또는 work hard \(e_i=e\)다.

- Shirk: \(q_i=0\) 확률 1.
- Work hard: \(q_i=H\) 확률 \(1/2\), \(q_i=0\) 확률 \(1/2\).
- 더 높은 산출자가 승진한다.
- 산출이 같으면 공정한 동전 던지기로 승진자를 정한다.
- 승진자 임금은 \(w_M\), 비승진자 임금은 \(w\), \(w_M>w\).
- \(P\)는 Worker 1의 승진확률이다.

## Q8(a) Both work hard

\[
e_1=e_2=e
\]

각자의 산출은 H 또는 0이며 각 확률은 \(1/2\), 두 결과는 독립이다.

| \(q_1\) | \(q_2\) | 발생확률 | Worker 1 승진확률 |
|---|---|---:|---:|
| H | H | \(1/4\) | \(1/2\) |
| H | 0 | \(1/4\) | 1 |
| 0 | H | \(1/4\) | 0 |
| 0 | 0 | \(1/4\) | \(1/2\) |

각 조합 확률은 \(1/2\times1/2=1/4\).

\[
P=\frac14\frac12+\frac14(1)+\frac14(0)+\frac14\frac12
\]

\[
=\frac18+\frac14+0+\frac18
=\boxed{\frac12=0.5}
\]

## Q8(b) Both shirk

\[
e_1=e_2=0
\]

두 산출 모두 확실히 0이다. 동률이므로 동전 던지기:

\[
\boxed{P=\frac12=0.5}
\]

## Q8(c) Worker 1 works hard, Worker 2 shirks

\[
e_1=e,\qquad e_2=0
\]

Worker 2는 확실히 \(q_2=0\).

- Worker 1이 H를 만들 확률은 \(1/2\). 이때 승진확률 1.
- Worker 1이 0을 만들 확률은 \(1/2\). 동률이므로 승진확률 \(1/2\).

\[
P=\frac12(1)+\frac12\left(\frac12\right)
=\frac12+\frac14
=\boxed{\frac34=0.75}
\]

## Q8(d) Induce both workers to work hard

목표는 \(e_1=e_2=e\)가 되도록 임금을 설계하는 것이다.

Worker 1의 기대 순효용:

\[
U_1(e_1)=E[w_1]-e_1
\]

### Step 1 — Expected wage

승진확률이 \(P\)이면

\[
E[w_1]=Pw_M+(1-P)w
\]

정리하면

\[
\boxed{E[w_1]=w+P(w_M-w)}
\]

### Step 2 — Work hard

상대도 Work hard이면 Q8(a)에 의해 \(P=1/2\).

\[
U_1(Work)=w+\frac12(w_M-w)-e
\]

### Step 3 — Shirk

상대는 Work hard, Worker 1만 Shirk한다. Q8(c)의 대칭 상황이므로 Worker 1 승진확률은

\[
P=1-\frac34=\frac14
\]

Shirk의 노력비용은 0.

\[
U_1(Shirk)=w+\frac14(w_M-w)
\]

### Step 4 — Incentive compatibility

Work hard를 선택해야 하므로

\[
U_1(Work)>U_1(Shirk)
\]

\[
w+\frac12(w_M-w)-e
>
w+\frac14(w_M-w)
\]

양변에서 \(w\)를 빼고 정리한다.

\[
\frac12(w_M-w)-e>\frac14(w_M-w)
\]

\[
\frac14(w_M-w)>e
\]

\[
w_M-w>4e
\]

\[
\boxed{w_M>4e+w}
\]

**엄격한 부등호와 약한 부등호의 차이:** \(w_M-w\ge4e\)이면 Work hard가 Shirk보다 적어도 나쁘지 않아 최적반응이 된다(무차별 포함). 제출본은 Work hard가 Shirk보다 **엄격히 더 높은 효용**을 얻도록 요구하므로 \(w_M-w>4e\), 즉 \(w_M>4e+w\)로 쓴다.

대칭성에 의해 Worker 2에게도 같은 조건이 적용된다.

---

# HW3 전체 풀이 구조 요약

| 문제 | 풀이의 중심 | 생략 없이 확인할 핵심 |
|---|---|---|
| Q1 | Bayesian Nash | 유형별 BR, 기대투자량, 연립 |
| Q2 | Bayesian Nash | 수익−비용 payoff, 유형별 BR, corner solution |
| Q3 | Public good | 순수전략 일탈, 혼합전략 무차별, 유형별 유인 |
| Q4 | Signaling/PBE | belief, Receiver BR, Sender deviation |
| Q5 | Sequential auction | 후발자 BR, 선발자 기대이윤, 이중적분 |
| Q6 | Moral hazard | IR/IC, binding, 제곱근 임금 변환 |
| Q7 | Screening | 네 제약, 정보지대, reduced problem, FOC |
| Q8 | Tournament | 상태별 확률, 승진확률, 기대임금, IC |

**공통 학습 원칙:** 수식이 나오면 ① 문제의 어느 문장에서 왔는지, ② 각 항의 경제적 의미, ③ 어떤 변수로 미분하는지, ④ FOC/SOC가 뜻하는 것, ⑤ 최종 답이 어떤 질문에 답하는지를 차례대로 확인한다.
