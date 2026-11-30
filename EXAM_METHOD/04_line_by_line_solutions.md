# HW3 Line-by-Line Solutions — 영문 문제부터 균형까지

> 학습 규칙: 원문에 적힌 사실, 원문 해설의 계산, 해설에 생략된 대수적 연결을 구분한다. 원본 Word에서 수식 개체가 텍스트로 추출되지 않은 항목은 임의로 숫자나 기호를 채우지 않고 **원문 수식 확인 필요**로 표시한다.

## 이 문서의 풀이 순서

모든 문제를 다음 순서로 읽는다.

1. **Original English** — 원문 문장을 그대로 읽는다.
2. **Line-by-line meaning** — 문장별 번역과 경제적 의미.
3. **Symbols and information** — 변수, 행동집합, 유형, 확률, 관찰 가능 정보.
4. **Why this payoff?** — 수익·비용 항목이 식에 들어가는 이유.
5. **Derivation** — FOC부터 최종식까지 중간 단계를 생략하지 않는다.
6. **Equilibrium check** — SOC, 비음수 제약, 이탈 유인, 확률 범위 확인.
7. **Exam compression** — 시험장에서 재현할 최소 식과 문장.

---

# Q1(b) Two firms' research investment — Bayesian Nash equilibrium

## 1. 문제에서 무엇을 요구하는가?

**Original:** “Find the Bayesian Nash equilibrium of this game as a function of p.”

- Find: 계산해서 구하라는 뜻이다.
- Bayesian Nash equilibrium: Firm 2의 사적 유형별 전략과 Firm 1의 최적 전략이 동시에 최적반응이어야 한다.
- as a function of p: 확률 p를 숫자로 고정하지 말고, 최종 투자량을 p의 식으로 나타내라는 뜻이다.

## 2. 정보구조

- Firm 1은 자기 투자량 (i_1)을 선택한다. Firm 1은 Firm 2의 실제 비용 유형을 모른다.
- Firm 2는 자기 비용 유형을 안다. Low-cost일 확률은 (p), high-cost일 확률은 (1-p)다.
- 따라서 Firm 2의 전략은 하나의 숫자가 아니라 유형별 투자량 ((i_2^L,i_2^H))이다.
- Firm 1은 유형을 구별할 수 없으므로 기대 payoff를 기준으로 선택한다.

## 3. Step 1 — Firm 2의 유형별 Best Response

원문 해설의 FOC는 다음과 같다.

[
\frac{\partial \pi_2}{\partial i_2}=10-i_1-2c_2i_2=0
]

각 항의 의미:

- (10): Firm 2 투자의 한계수익에 해당하는 상수항.
- (-i_1): Firm 1의 투자가 커질수록 Firm 2의 한계 payoff가 낮아지는 전략적 대체 관계.
- (-2c_2i_2): 자기 투자량이 커질수록 한계 투자비용이 커지는 항.
- FOC (=0): 내부 최적점에서 자기 투자량을 조금 늘렸을 때의 한계 payoff가 0이라는 뜻.

(i_2)에 대해 정리한다.

[
10-i_1-2c_2i_2=0
]

[
2c_2i_2=10-i_1
]

[
i_2=\frac{10-i_1}{2c_2}
]

SOC는

[
\frac{\partial^2\pi_2}{\partial i_2^2}=-2c_2<0
]

이므로 (c_2>0)일 때 payoff가 (i_2)에 대해 오목하다. 따라서 내부 FOC 해는 최대점이다.

유형별 비용을 대입한다.

- 원문 payoff에서 (c_2^L=1), (c_2^H=2)이다. 따라서 (i_2^L=(10-i_1)/(2\cdot1)), (i_2^H=(10-i_1)/(2\cdot2))이다.

원문 해설의 유형별 BR:

[
i_2^L=10-i_1
qquad
i_2^H=\frac{10-i_1}{2}
]

즉 low-cost 유형은 high-cost 유형보다 더 많이 투자한다. 이 두 BR은 이후 Firm 1의 기대 투자량 계산에 사용된다.

## 4. Step 2 — Firm 1의 기대 payoff와 FOC

Firm 1은 Firm 2의 유형을 관찰하지 못한다. 따라서 실제 유형별 결과를 확률로 가중한다.

[
E[i_2]=p i_2^L+(1-p)i_2^H
]

왜 확률을 곱하는가?

- (i_2^L)은 low type일 때의 Firm 2 투자량이고, 그 사건의 확률이 (p)다.
- (i_2^H)는 high type일 때의 투자량이고, 그 사건의 확률이 (1-p)다.
- 두 유형은 상호 배타적이며 전체 확률은 (p+(1-p)=1)이다.

원문 해설의 Firm 1 FOC는 다음과 같은 구조다.

[
10-2i_1-E[i_2]=0
]

이 식을 (i_1) 중심으로 정리하면

[
10-2i_1-E[i_2]=0
]

[
2i_1=10-E[i_2]
]

[
\boxed{2i_1=10-[p i_2^L+(1-p)i_2^H]}
]

여기서 (2i_1)은 Firm 1의 자기 투자량에 대한 한계비용 항이고, 대괄호 안은 상대 투자량의 기대값이다.

## 5. 이미지에서 생략된 “Then” 이전 계산 복원

유형별 BR을 기대 투자량에 대입한다.

[
p i_2^L+(1-p)i_2^H
]

[
=p(10-i_1)+(1-p)\frac{10-i_1}{2}
]

공통인 ((10-i_1))을 묶는다.

[
=(10-i_1)\left(p+\frac{1-p}{2}\right)
]

괄호 안을 통분한다.

[
p+\frac{1-p}{2}
=\frac{2p+1-p}{2}
=\frac{1+p}{2}
]

따라서

[
\boxed{p i_2^L+(1-p)i_2^H
=(10-i_1)\frac{1+p}{2}}
]

**이 부분이 이미지에서 “Substituting Step 1…” 다음에 생략되거나 한 줄로 압축된 계산이다.** (p)와 (1-p)를 유형별 BR에 각각 곱한 다음, 공통항을 묶고 분수를 통분한 것이다.

## 6. 이미지의 “Then” 이후 계산을 한 줄씩 전개

Firm 1 FOC에 방금 구한 기대 투자량을 대입한다.

[
2i_1=10-(10-i_1)\frac{1+p}{2}
]

양변에 2를 곱한다.

[
4i_1=20-(10-i_1)(1+p)
]

괄호를 전개한다.

[
4i_1=20-10(1+p)+i_1(1+p)
]

[
4i_1=20-10-10p+i_1+i_1p
]

[
4i_1=10-10p+i_1(1+p)
]

(i_1) 항을 왼쪽으로 이동한다.

[
4i_1-i_1(1+p)=10(1-p)
]

(i_1)을 묶는다.

[
i_1[4-(1+p)]=10(1-p)
]

[
i_1(3-p)=10(1-p)
]

따라서

[
\boxed{i_1^*=\frac{10(1-p)}{3-p}}
]

이제 유형별 BR에 대입한다.

[
i_2^{L*}=10-i_1^*
=10-\frac{10(1-p)}{3-p}
]

[
=\frac{10(3-p)-10(1-p)}{3-p}
=\frac{20}{3-p}
]

그리고

[
i_2^{H*}=\frac{10-i_1^*}{2}
=\frac12\cdot\frac{20}{3-p}
=\frac{10}{3-p}
]

최종 BNE:

[
\boxed{
(i_1^*,i_2^{L*},i_2^{H*})
=
\left(
\frac{10(1-p)}{3-p},
\frac{20}{3-p},
\frac{10}{3-p}
\right)}
]

## 7. 왜 이게 BNE인가?

- Firm 1의 투자량은 Firm 2 유형에 대한 기대 payoff를 최대화한다.
- Firm 2의 low/high 유형별 투자량은 각 유형에서 자기 payoff를 최대화한다.
- 세 전략이 서로의 선택을 반영해 동시에 성립한다.
- SOC 및 행동집합의 경계 조건도 확인해야 한다. 내부해 공식만으로 비음수 제약까지 자동으로 증명되는 것은 아니다.

**시험용 압축:** 유형별 BR → 기대 투자량 가중평균 → Firm 1 FOC 대입 → (i_1^*) → 유형별 BR에 재대입.



## Q1(a) Normal form — action spaces, type spaces, beliefs, payoffs

**Original command:** “Identify the game's action spaces, type spaces, beliefs, and payoffs.”

- Identify: 균형을 계산하라는 말이 아니라 게임을 구성하는 요소를 빠짐없이 정의하라는 뜻이다.
- Action space: 각 기업이 선택할 수 있는 투자량.
- Type space: 비용 유형이 어떤 값들을 가질 수 있는가.
- Belief: 상대의 유형에 대해 각 기업이 가진 확률.
- Payoff: 투자량과 비용 유형에 따라 얻는 효용.

행동집합:

\[
A_1=A_2=[0,\infty)
\]

유형집합:

\[
T_1=\{c_1\},\qquad T_2=\{c_2^L,c_2^H\}
\]

원문 수식에서 Firm 2의 비용 유형은 (c_2^L=1), (c_2^H=2)이며 Firm 1은 자기 비용 (c_1=1)을 안다.

믿음:

\[
P_1(c_2^L)=p,\qquad P_1(c_2^H)=1-p
\]

Firm 2는 Firm 1의 단일 유형을 알고 있으므로

\[
P_2(c_1\mid c_2^L)=P_2(c_1\mid c_2^H)=1
\]

원문 payoff:

\[
\pi_1(i_1,i_2^L,i_2^H;c_1)
=p i_1(10-i_2^L-i_1)
+(1-p)i_1(10-i_2^H-i_1)
\]

\[
\pi_2(i_2,i_1;c_2)
=i_2(10-i_1-c_2i_2)
\]

**Payoff 항의 의미:** Firm 1의 투자 (i_1)에 대한 단위 순수익은 (10-i_2-i_1)이다. 여기에 자기 투자량 (i_1)을 곱해 총 payoff를 만든다. Firm 2도 동일한 구조지만 자기 비용계수 (c_2)가 유형에 따라 달라진다. Firm 1은 두 유형 중 어떤 것이 실현됐는지 모르므로 두 payoff에 (p), (1-p)를 곱해 기대값을 만든다.

## Q1(c) Comparative statics — p 변화가 Firm 1 투자에 미치는 영향

**Original:** “In going from (p=1/3) to (p=1/2), does (i_1) increase or decrease? Please explain about your answer.”

- In going from: 확률을 (1/3)에서 (1/2)로 바꿨을 때 비교하라는 뜻이다.
- Increase or decrease: 수치 비교와 도함수 부호를 이용해 방향을 설명한다.
- Explain: 결과뿐 아니라 경제적 원인을 말해야 한다.

Q1(b)에서 구한 식을 가져온다.

\[
i_1^*(p)=\frac{10(1-p)}{3-p}
\]

먼저 (p=1/3):

\[
i_1^*\left(\frac13\right)
=\frac{10(1-1/3)}{3-1/3}
=\frac{10\cdot(2/3)}{8/3}
=\frac{20/3}{8/3}
=\frac{20}{8}=2.5
\]

다음 (p=1/2):

\[
i_1^*\left(\frac12\right)
=\frac{10(1-1/2)}{3-1/2}
=\frac{10\cdot(1/2)}{5/2}
=\frac{5}{2.5}=2
\]

도함수로도 확인한다. 몫의 미분법을 적용한다.

\[
\frac{di_1^*}{dp}
=10\frac{(-1)(3-p)-(1-p)(-1)}{(3-p)^2}
\]

분자를 정리한다.

\[
=10\frac{-3+p+1-p}{(3-p)^2}
=10\frac{-2}{(3-p)^2}
\]

\[
\boxed{\frac{di_1^*}{dp}=-\frac{20}{(3-p)^2}<0}
\]

따라서 p가 (1/3)에서 (1/2)로 증가하면 Firm 1 투자는 2.5에서 2로 감소한다.

**경제적 설명:** p는 Firm 2가 low-cost 유형일 확률이다. p가 커지면 더 많이 투자하는 low-cost 유형의 가능성이 커져 Firm 2의 기대 투자량이 증가한다. 두 기업의 투자는 strategic substitutes 관계이므로 Firm 1은 자기 투자를 줄인다.

---

# Q2 — Two partners invest in a project

## 1. 영어 문제를 문장별로 해석

**Sentence 1:** “There are two partners who simultaneously decide to invest in a project.”

두 파트너가 프로젝트 투자량을 동시에 결정한다.

- 동시에 결정한다는 것은 상대의 이번 투자량을 관찰한 뒤 움직이는 순차게임이 아니라는 뜻이다.
- 따라서 각자의 최적반응을 구한 뒤 동시에 만족하는 조합을 찾는다.

**Sentence 2:** “The level of investment can be any non-negative real number.”

투자량은 0 이상의 임의의 실수다.

[
x_1\ge0,\qquad x_2\ge0
]

- 정수 선택이 아니다. 1.2, 3.75 같은 연속값도 가능하다.
- 음수 투자는 불가능하다.
- FOC에서 음수 해가 나오면 그 해를 그대로 쓰지 않고 경계 (x_i=0)을 검토해야 한다.

**Sentence 3:** “If partner i invests (x_i) then the revenue from the investment to partner i is either (alpha_H x_i) with probability p or (alpha_L x_i) with probability 1-p.”

파트너 (i)가 (x_i)만큼 투자하면 그 파트너의 수익은 두 가지 경우 중 하나다.

- High 상태: 단위 투자당 수익률이 (alpha_H), 확률은 (p).
- Low 상태: 단위 투자당 수익률이 (alpha_L), 확률은 (1-p).

따라서 상태별 총수익은

[
Revenue_i^H=\alpha_H x_i
]

[
Revenue_i^L=\alpha_L x_i
]

왜 투자량을 곱하는가? (alpha)는 투자 1단위당 수익이고 (x_i)는 투자 규모이므로, 총수익은 단위당 수익 × 투자량이다.

**Sentence 4:** “The total cost of investment to partner i is given by (x_i^2+x_ix_j).”

파트너 (i)의 총 투자비용은 자기 투자량의 제곱과 상대 투자량과의 곱을 합한 것이다.

[
Cost_i=x_i^2+x_ix_j
]

각 항의 의미:

- (x_i^2): 자기 투자량이 증가할수록 비용이 비선형적으로 증가하는 자기 비용.
- (x_ix_j): 상대도 투자할 때 발생하는 상호작용 비용. 상대 투자량이 클수록 내 비용도 커진다.

**Sentence 5:** “Furthermore, information is asymmetric: partner 1 knows whether (alpha) is high ((alpha_H)) or low ((alpha_L)) but partner 2 does not.”

정보 비대칭이 존재한다.

- Partner 1은 (alpha)가 High인지 Low인지 안다.
- Partner 2는 그 상태를 모른다.
- 따라서 Partner 1은 상태별로 다른 투자량을 선택할 수 있지만, Partner 2는 상태를 구별해서 행동할 수 없다.

**Sentence 6:** “All of this is common knowledge.”

누가 무엇을 아는지, 가능한 상태가 무엇인지, 각 확률과 보수 구조가 무엇인지는 두 파트너 모두 알고 있다.

이 문장은 Partner 2도 High/Low의 정의와 확률 (p,1-p)를 안다는 뜻이지, Partner 2가 실제 실현된 상태를 안다는 뜻은 아니다.

**Sentence 7:** “What are the action spaces for the two partners? What is the Bayesian Nash equilibrium of this game?”

두 가지를 답해야 한다.

1. 각 파트너의 행동집합을 정의한다.
2. 유형별 전략을 구하고 Bayesian Nash equilibrium을 도출한다.

## 2. 기호와 정보구조 정리

| 기호 | 의미 |
|---|---|
| (x_1) | Partner 1 투자량 |
| (x_2) | Partner 2 투자량 |
| (alpha_H) | High 상태의 단위 투자수익 |
| (alpha_L) | Low 상태의 단위 투자수익 |
| (p) | High 상태일 확률 |
| (1-p) | Low 상태일 확률 |
| (x_1^H) | Partner 1이 High를 관찰했을 때 선택하는 투자량 |
| (x_1^L) | Partner 1이 Low를 관찰했을 때 선택하는 투자량 |

행동집합:

[
A_1=A_2=[0,\infty)
]

유형집합:

[
T_1=\{H,L\},\qquad T_2=\{t_2\}
]

Partner 1은 유형을 관찰하고 Partner 2는 단일 유형만 가진다. Partner 2는 (alpha)의 실현값을 모른다.

## 3. Payoff 식은 왜 이렇게 만들어지는가?

원문은 “Here α is the same for both partners”라고 명시한다. 즉 두 파트너에게 공통인 하나의 상태변수 α가 적용된다. α는 High일 확률 p, Low일 확률 1−p이며, Partner 1만 그 실현값을 관찰한다. 따라서 Partner 2가 계산하는 기대 단위수익은 \(\bar\alpha=p\alpha_H+(1-p)\alpha_L\)이다.

문제는 수익과 비용을 각각 제공했다. 경제적 이익은 수익에서 비용을 차감하므로

[
\pi_i=Revenue_i-Cost_i
]

High 상태라면

[
\pi_i^H=\alpha_Hx_i-(x_i^2+x_ix_j)
]

괄호를 풀면

[
\boxed{\pi_i^H=\alpha_Hx_i-x_i^2-x_ix_j}
]

Low 상태라면

[
\pi_i^L=\alpha_Lx_i-(x_i^2+x_ix_j)
]

[
\boxed{\pi_i^L=\alpha_Lx_i-x_i^2-x_ix_j}
]

**왜 (-x_ix_j)인가?** 문제에서 (x_i^2+x_ix_j) 전체가 비용이라고 주어졌다. 비용은 payoff에서 차감하므로 두 항 모두 음수 부호를 갖는다.

두 파트너 각각에 대해 쓰면

[
\pi_1^H=\alpha_Hx_1-x_1^2-x_1x_2
]

[
\pi_1^L=\alpha_Lx_1-x_1^2-x_1x_2
]

[
\pi_2^H=\alpha_Hx_2-x_2^2-x_1x_2
]

[
\pi_2^L=\alpha_Lx_2-x_2^2-x_1x_2
]

여기서 핵심은 (alpha)가 공통 상태라는 것이다. Partner 1만 상태를 관찰하지만, 그 상태가 양쪽 투자수익에 적용된다.

## 4. Step 1 — Normal form

베이지안 게임의 구성요소를 순서대로 쓴다.

- Players: (N=\{1,2\})
- Actions: (A_1=A_2=[0,\infty))
- Types: (T_1=\{H,L\}, T_2=\{t_2\})
- Prior: (P(H)=p,;P(L)=1-p)
- Information: Partner 1 observes (alpha); Partner 2 does not.
- Payoff: 위에서 수익−비용으로 구성한 (pi_i^H,pi_i^L).

## 5. Step 2 — Partner 1의 Best Response (유형별)

원문은 \(\pi_i=\alpha x_i-x_i^2-x_ix_j\)로 정의한다. 여기서 Partner 1의 실제 유형별 수익률을 \(\alpha_H\) 또는 \(\alpha_L\)로 넣는다. Partner 1은 자기 유형을 안다. 그러므로 High와 Low를 각각 최적화한다.

### High type

[
\max_{x_1\ge0}\;\pi_1^H
=\alpha_Hx_1-x_1^2-x_1x_2
]

FOC:

[
\frac{\partial\pi_1^H}{\partial x_1}
=\alpha_H-2x_1-x_2=0
]

항을 이동한다.

[
2x_1=\alpha_H-x_2
]

[
\boxed{x_1^H(x_2)=\frac{\alpha_H-x_2}{2}}
]

SOC:

[
\frac{\partial^2\pi_1^H}{\partial x_1^2}=-2<0
]

따라서 내부해는 최대점이다.

### Low type

[
\max_{x_1\ge0}\;\pi_1^L
=\alpha_Lx_1-x_1^2-x_1x_2
]

FOC:

[
\frac{\partial\pi_1^L}{\partial x_1}
=\alpha_L-2x_1-x_2=0
]

[
2x_1=\alpha_L-x_2
]

[
\boxed{x_1^L(x_2)=\frac{\alpha_L-x_2}{2}}
]

SOC:

[
\frac{\partial^2\pi_1^L}{\partial x_1^2}=-2<0
]

**해석:** 수익률 (alpha)가 높은 유형은 같은 (x_2)에서 더 많이 투자한다. 단, 비음수 제약을 포함한 정확한 BR은

[
x_1^t(x_2)=\max\left\{0,\frac{\alpha_t-x_2}{2}\right\}
]

이다.

## 6. Step 3 — Partner 2의 Best Response

원문에서 \(\alpha=p\alpha_H+(1-p)\alpha_L\)로 정의한다. Partner 2는 상태를 관찰하지 못하므로 평균 단위수익 α를 사용한다. 또한 Partner 2는 Partner 1이 High/Low 상태에 따라 각각 \(x_1^H,x_1^L\)을 선택할 것이라고 예상한다. 원문 payoff는 다음과 같다.

\[
\pi_2=p\alpha_Hx_2-x_2^2-x_2x_1^H+(1-p)\alpha_Lx_2-x_2^2-x_2x_1^L
\]

따라서 자신의 payoff를 상태별 확률로 가중한 기대값으로 최대화한다.

[
E[\pi_2]
=p\pi_2^H+(1-p)\pi_2^L
]

각 상태의 payoff를 대입한다.

[
=p(\alpha_Hx_2-x_2^2-x_1^Hx_2)
+(1-p)(\alpha_Lx_2-x_2^2-x_1^Lx_2)
]

항목별로 묶는다.

[
=\left[p\alpha_H+(1-p)\alpha_L\right]x_2
-x_2^2
-\left[px_1^H+(1-p)x_1^L\right]x_2
]

여기서 (x_1^H,x_1^L)은 Partner 1이 상태별로 선택할 투자량이다. Partner 2의 최적화에서는 Partner 1의 유형별 전략을 예상해 넣는다.

FOC:

[
\frac{\partial E[\pi_2]}{\partial x_2}
=p\alpha_H+(1-p)\alpha_L-2x_2
-px_1^H-(1-p)x_1^L=0
]

정리하면

[
2x_2=p\alpha_H+(1-p)\alpha_L
-px_1^H-(1-p)x_1^L
]

SOC:

[
\frac{\partial^2 E[\pi_2]}{\partial x_2^2}=-2<0
]

단, 이 SOC는 (x_1^H,x_1^L)을 Partner 2의 선택과 독립인 전략값으로 취급한 기대 payoff 표현에 대한 것이다. 균형에서는 Partner 1의 유형별 BR을 대입해 연립한다.

## 7. Step 4 — 두 최적반응을 함께 풀기

다음과 같이 평균 수익률을 정의한다.

[
\bar\alpha=p\alpha_H+(1-p)\alpha_L
]

Partner 1의 유형별 BR을 Partner 2의 FOC에 대입한다.

[
x_1^H=\frac{\alpha_H-x_2}{2},
\qquad
x_1^L=\frac{\alpha_L-x_2}{2}
]

따라서 유형별 투자량의 기대값은

[
px_1^H+(1-p)x_1^L
=p\frac{\alpha_H-x_2}{2}
+(1-p)\frac{\alpha_L-x_2}{2}
]

[
=\frac{p\alpha_H+(1-p)\alpha_L-x_2}{2}
]

[
=\frac{\bar\alpha-x_2}{2}
]

Partner 2의 FOC:

[
\bar\alpha-2x_2-\frac{\bar\alpha-x_2}{2}=0
]

양변에 2를 곱한다.

[
2\bar\alpha-4x_2-\bar\alpha+x_2=0
]

동류항을 정리한다.

[
\bar\alpha-3x_2=0
]

따라서

[
\boxed{x_2^*=\frac{\bar\alpha}{3}
=\frac{p\alpha_H+(1-p)\alpha_L}{3}}
]

Partner 1의 High type 투자량:

[
x_1^{H*}=\frac{\alpha_H-x_2^*}{2}
]

[
=\frac12\left(\alpha_H-
\frac{p\alpha_H+(1-p)\alpha_L}{3}\right)
]

[
=\boxed{\frac{3\alpha_H-[p\alpha_H+(1-p)\alpha_L]}{6}}
]

Partner 1의 Low type 투자량:

[
x_1^{L*}=\frac{\alpha_L-x_2^*}{2}
]

[
=\frac12\left(\alpha_L-
\frac{p\alpha_H+(1-p)\alpha_L}{3}\right)
]

[
=\boxed{\frac{3\alpha_L-[p\alpha_H+(1-p)\alpha_L]}{6}}
]

따라서 내부해 후보 BNE는

[
\boxed{
(x_1^{H*},x_1^{L*},x_2^*)
=
\left(
\frac{3\alpha_H-\bar\alpha}{6},
\frac{3\alpha_L-\bar\alpha}{6},
\frac{\bar\alpha}{3}
\right)}
]

### 중요한 검산 — 비음수 행동 제약

문제에서 (x_i\ge0)라고 했으므로 위 내부해는 다음을 만족할 때만 유효하다.

[
x_2^*\ge0,\quad x_1^{H*}\ge0,\quad x_1^{L*}\ge0
]

특히 Low type의 내부해 조건은

[
3\alpha_L-\bar\alpha\ge0
]

이다. 이 조건이 성립하지 않으면 (x_1^{L*}=0) 경계해를 포함해 다시 풀어야 한다. 원문 Word의 수식 개체에서 (alpha_H,alpha_L,p)의 구체적 제한이 텍스트로 추출되지 않았으므로, 숫자 범위는 원본 수식 확인 후 확정해야 한다.

## 8. Q2 시험 답안의 최소 형태

[
A_1=A_2=[0,\infty)
]

[
\pi_i^t=\alpha_t x_i-x_i^2-x_ix_j
]

[
x_1^t=\max\left\{0,\frac{\alpha_t-x_2}{2}\right\}
]

[
E[\pi_2]=p\pi_2^H+(1-p)\pi_2^L
]

내부해 조건에서

[
x_2^*=\frac{p\alpha_H+(1-p)\alpha_L}{3}
]

[
x_1^{t*}=\frac{\alpha_t-x_2^*}{2}
]

마지막에 (x_i\ge0) 조건을 확인한다.

---

# Q3 — Public good: pure/mixed NE와 private cost의 BNE

## Q3(a) 문장별 해석과 풀이

“Each of two agents simultaneously decides whether to pay for the provision of a public good.” 두 명이 공공재 제공 비용을 낼지 동시에 결정한다. 행동은 Pay와 Free-ride다. 동시에 결정하므로 상대의 선택을 관찰한 뒤 움직이는 순차게임이 아니다.

“The good is said to be public because ... an agent who free-rides by paying nothing gets just as much pleasure ... as an agent who paid for it.” 공공재가 제공되면 비용을 내지 않은 사람도 같은 혜택을 얻는다. Free-ride는 비용을 부담하지 않고 혜택을 얻는 무임승차다.

“In the payoff table, ci represents the cost to player i of ensuring that the public good is available.” \(c_i\)는 경기자 \(i\)가 공공재를 제공하기 위해 부담하는 비용이다.

“Find all Nash Equilibria in the case c1=c2=1.” 두 비용이 1일 때 순수전략과 혼합전략 NE를 모두 찾는다.

### Step 1) Payoff matrix

| Player 1 \ Player 2 | Pay | Free-ride |
|---|---:|---:|
| Pay | (3,3) | (3,4) |
| Free-ride | (4,3) | (0,0) |

첫 숫자는 Player 1, 둘째 숫자는 Player 2의 payoff다. (Pay, Free-ride)에서 (3,4)는 1번이 비용을 내고 3, 2번은 비용을 내지 않고 혜택을 얻어 4라는 뜻이다.

### Step 2) Pure-strategy NE

- (Pay, Pay): 각자 3. 한 명이 Free-ride로 바꾸면 4를 얻는다. \(4>3\)이므로 NE가 아니다.
- (Free-ride, Free-ride): 각자 0. 한 명이 Pay로 바꾸면 3을 얻는다. \(3>0\)이므로 NE가 아니다.
- (Pay, Free-ride): 2번이 Free-ride일 때 1번은 Pay의 3이 Free-ride의 0보다 크다. 1번이 Pay일 때 2번은 Free-ride의 4가 Pay의 3보다 크다. 서로 일탈하지 않으므로 NE다.
- (Free-ride, Pay): 위와 대칭이므로 NE다.

\[
NE^{pure}=\{(Pay,Free\text{-}ride),(Free\text{-}ride,Pay)\}
\]

### Step 3) Mixed-strategy NE

“Let s be the probability that the opponent pays.” 상대가 Pay할 확률을 \(s\)라고 둔다. 혼합전략에서 두 행동을 모두 사용할 때는 두 행동의 기대 payoff가 같아야 한다.

Pay는 상대 행동과 무관하게 payoff 3:

\[
EU(Pay)=3
\]

Free-ride는 상대가 Pay할 때 4, 상대도 Free-ride할 때 0:

\[
EU(Free\text{-}ride)=4s+0(1-s)=4s
\]

무차별 조건:

\[
3=4s\Rightarrow\boxed{s=\frac34}
\]

대칭게임이므로 각자 Pay를 \(3/4\), Free-ride를 \(1/4\) 확률로 선택한다. 기대 payoff는 3이다.

## Q3(b) Private cost

각자의 비용은 독립적으로 High \(c_i=3\) 또는 Low \(c_i=1\)이며 High일 확률은 \(p\), Low일 확률은 \(1-p\)다. 문제는 Low-cost가 Pay, High-cost가 Free-ride하는 전략이 \(1/4\le p\le3/4\)에서 BNE임을 보이라는 것이다.

### Step 1) 검증할 전략과 상대 행동확률

\[
s_i(1)=Pay,\qquad s_i(3)=Free\text{-}ride
\]

유형이 독립이므로 내 유형과 관계없이 상대가 Pay할 확률은 상대가 Low일 확률이다.

\[
P(\text{opponent pays})=1-p
\]

### Step 2) 기대 payoff 식

Pay하면 공공재 혜택 4에서 자기 비용을 뺀다.

\[
\pi_i(Pay;c_i)=4-c_i
\]

Free-ride는 상대가 Pay할 확률 \(1-p\)에 혜택 4, 상대도 Free-ride할 확률 \(p\)에 payoff 0이다.

\[
\pi_i(Free\text{-}ride;c_i)=4(1-p)+0p=4(1-p)
\]

### Step 3) Low-cost type은 Pay

\(c_i=1\)이므로 Pay payoff는 3이다.

\[
3\ge4(1-p)
\Rightarrow3\ge4-4p
\Rightarrow\boxed{p\ge\frac14}
\]

### Step 4) High-cost type은 Free-ride

\(c_i=3\)이므로 Pay payoff는 1이다.

\[
4(1-p)\ge1
\Rightarrow4-4p\ge1
\Rightarrow\boxed{p\le\frac34}
\]

### Step 5) 두 조건을 함께 만족

\[
\boxed{\frac14\le p\le\frac34}
\]

독립성과 대칭성 때문에 두 플레이어 모두 같은 조건을 만족한다. 따라서 이 구간에서 Low-cost는 Pay, High-cost는 Free-ride를 선택하는 전략이 BNE다.

---

# Q4 — Signaling game and Perfect Bayesian Equilibrium

## Q4(a) x=2: pooling 및 separating PBE

문제: “Find all pure-strategy pooling and separating perfect Bayesian Equilibrium.” Sender는 유형 \(t_1,t_2\)를 알고 메시지 L/R을 보내고, Receiver는 메시지를 본 뒤 u/d를 선택한다. Pooling은 두 유형이 같은 메시지를 보내는 것, Separating은 서로 다른 메시지를 보내는 것이다. PBE는 Receiver의 belief와 최적행동, Sender의 이탈 유인 부재가 모두 성립해야 한다.

### Step 1) Beliefs와 원문 payoff

\[
p=Pr(t_1|L),\qquad q=Pr(t_1|R)
\]

p는 L을 본 뒤 t1일 확률, q는 R을 본 뒤 t1일 확률이다. 원문 payoff는 (Sender, Receiver) 순서다.

| Sender type | Message | Receiver u | Receiver d |
|---|---|---:|---:|
| \(t_1\) | L | (2,1) | (2,0) |
| \(t_1\) | R | (5,4) | (3,1) |
| \(t_2\) | L | (4,0) | (2,1) |
| \(t_2\) | R | (x,0) | (3,1) |

Receiver는 각 쌍의 두 번째 숫자로 행동을 고르고, Sender는 첫 번째 숫자로 메시지를 고른다.

### Step 2) Receiver의 L 이후 best response

원문: \(\pi_u=p,\ \pi_d=1-p\).

\[
EU(u|L)=p(1)+(1-p)0=p
\]
\[
EU(d|L)=p0+(1-p)1=1-p
\]

따라서 \(p>1/2\)이면 u, \(p<1/2\)이면 d가 최적이다. \(p=1/2\)이면 무차별이다.

### Step 3) Receiver의 R 이후 best response

원문: \(\pi_u=4q,\ \pi_d=q+(1-q)=1\).

\[
EU(u|R)=4q,\qquad EU(d|R)=1
\]

따라서 \(q>1/4\)이면 u, \(q<1/4\)이면 d가 최적이다.

### Step 4) t1은 항상 R을 보낸다

t1이 L을 보내면 Receiver가 u/d 중 무엇을 선택해도 Sender payoff는 2다. R을 보내면 u일 때 5, d일 때 3이므로 최소 3이다.

\[
U_{t_1}(R)\ge3>2=U_{t_1}(L)
\]

따라서 t1은 항상 R을 보낸다. Pooling on L과 \(t_1:L,t_2:R\) separating은 불가능하다.

### Step 5) Pooling on R

두 유형 모두 R을 보내면 Bayes rule에 따라

\[
q=Pr(t_1|R)=\frac12
\]

\(q=1/2>1/4\)이므로 Receiver는 R 뒤 u를 선택한다. 경로상 t1 payoff는 5, t2 payoff는 \(x=2\)다.

t2가 L로 이탈하면 L 뒤 u에서 4, d에서 2를 얻는다. 이탈을 막으려면 Receiver가 L 뒤 d를 선택해야 한다. d가 최적이려면

\[
p\le\frac12
\]

이어야 한다. 이때 t2의 이탈 payoff는 2, pooling payoff도 2이므로 이탈하지 않는다. 따라서

\[
\boxed{(R,R),\ u\text{ after }R,\ d\text{ after }L,\ q=\frac12,\ p\le\frac12}
\]

가 pooling PBE다.

### Step 6) Separating \(t_1:R,t_2:L\)

\[
q=1,\qquad p=0
\]

따라서 Receiver는 R 뒤 u, L 뒤 d를 선택한다. 경로상 payoff는 t1이 5, t2가 2다.

- t2가 R로 이탈하면 R 뒤 u를 만나 \(x=2\). 기존 payoff와 같아 이탈하지 않는다.
- t1이 L로 이탈하면 L 뒤 d를 만나 2. 기존 payoff 5보다 낮아 이탈하지 않는다.

따라서

\[
\boxed{t_1:R,\ t_2:L,\ u\text{ after }R,\ d\text{ after }L,\ q=1,\ p=0}
\]

가 separating PBE다.

## Q4(b) x=4일 때 separating PBE가 없는 이유

t1은 항상 R이므로 가능한 separating 후보는 \(t_1:R,t_2:L\)뿐이다. 이때 \(q=1,p=0\), Receiver는 R 뒤 u, L 뒤 d를 선택한다.

t2의 경로 payoff는 L 뒤 d의 2다. R로 이탈하면 Receiver가 u를 선택하므로 payoff \(x=4\)를 얻는다.

\[
4>2
\]

t2가 이탈하므로 separating PBE는 존재하지 않는다.

## Q4(c) pooling PBE가 존재하지 않는 x

Pooling on L은 t1이 항상 R을 보내므로 불가능하다. Pooling on R이면 \(q=1/2\), Receiver는 R 뒤 u를 선택하고 t2 payoff는 x다.

t2가 L로 이탈하면 Receiver가 u를 선택할 경우 4, d를 선택할 경우 2를 얻는다. 즉 이탈 payoff는 어떤 경우에도 최소 2다.

- \(x<2\): pooling payoff가 이탈 payoff보다 작으므로 t2가 이탈한다.
- \(x\ge2\): off-path belief \(p\le1/2\)를 선택해 L 뒤 d를 유도하면 이탈 payoff는 2이고, pooling payoff x가 2 이상이므로 이탈하지 않는다.

\[
\boxed{\text{No pure-strategy pooling PBE iff }x<2}
\]

---

# Q5 — Sequential first-price auction

문제 문장: 각 입찰자는 자기 가치평가 \(v_i\)만 알고, 가치는 \(U[0,1]\)에서 나온다. 1번이 먼저 \(b_1\)을 제출하고 2번은 \(b_1\)을 관찰한 뒤 구매 또는 포기한다. 위험중립이므로 기대 payoff를 최대화한다.

## Step 1) Bidder 2의 best response

2번이 \(b_1+\epsilon\)에 입찰하면 낙찰되고 지불액은 거의 \(b_1\)이다. 낙찰 payoff:

\[
v_2-b_1
\]

양수일 때만 구매하므로

\[
\boxed{v_2>b_1\Rightarrow Buy,\quad v_2\le b_1\Rightarrow Step\ out}
\]

## Step 2) Bidder 1이 이기는 확률과 기대 payoff

\(v_2\sim U[0,1]\)이므로

\[
P(v_2<b_1)=F(b_1)=b_1
\]

2번이 포기하면 1번 payoff는 \(v_1-b_1\), 2번이 사면 1번 payoff는 0이다.

\[
E[\pi_1]=b_1(v_1-b_1)+(1-b_1)0
\]

\[
\boxed{E[\pi_1]=(v_1-b_1)b_1}
\]

## Step 3) FOC와 SOC

\[
\frac{\partial E\pi_1}{\partial b_1}=v_1-2b_1=0
\Rightarrow\boxed{b_1^*=\frac{v_1}{2}}
\]

\[
\frac{\partial^2E\pi_1}{\partial b_1^2}=-2<0
\]

따라서 최대점이다. 2번은 \(v_2>b_1\)이면 \(b_2=b_1+\epsilon\)으로 구매하고, 아니면 포기한다.

## Q5(b) 효율성 비교

1번은 \(b_1=v_1/2\)를 제출한다. 2번은 \(v_2>v_1/2\)이면 낙찰받는다. 그런데

\[
\frac{v_1}{2}<v_2<v_1
\]

이면 2번이 이기지만 1번의 가치가 더 높다. 따라서 배분이 비효율적이다.

### Sealed-bid

원문 결과:

\[
\pi_1=\pi_2=\frac16,\quad
\text{bidder payoff sum}=\frac13
\]

\[
\text{Seller revenue}=E[\max(v_1,v_2)/2]=\frac13
\]

\[
\text{Total surplus}=\frac13+\frac13=\frac23
\]

### Sequential: Bidder 1

2번이 포기할 확률은 \(b_1=v_1/2\), 1번 이익은 \(v_1-b_1=v_1/2\)다.

\[
E[\pi_1|v_1]=\frac{v_1}{2}\frac{v_1}{2}=\frac{v_1^2}{4}
\]

\[
E[\pi_1]=\int_0^1\frac{v_1^2}{4}dv_1
=\frac14\cdot\frac13=\boxed{\frac1{12}}
\]

### Sequential: Bidder 2

2번은 \(v_2>v_1/2\)에서 \(v_2-v_1/2\)를 얻는다. 결합밀도는 1이다.

\[
E[\pi_2]=\int_0^1\int_{v_1/2}^1(v_2-v_1/2)\,dv_2\,dv_1
\]

안쪽 적분:

\[
=\int_0^1\left[\frac{v_2^2}{2}-\frac{v_1v_2}{2}\right]_{v_1/2}^{1}dv_1
\]

\[
=\int_0^1\left(\frac12-\frac{v_1}{2}+\frac{v_1^2}{8}\right)dv_1
\]

\[
=\frac12-\frac14+\frac1{24}=\boxed{\frac7{24}}
\]

판매자 수익은 승자가 누구든 \(b_1\)을 지불하므로

\[
E[b_1]=E[v_1/2]=\frac14
\]

입찰자 payoff 합:

\[
\frac1{12}+\frac7{24}=\frac38
\]

총잉여:

\[
\frac38+\frac14=\frac58
\]

| 항목 | Sealed-bid | Sequential |
|---|---:|---:|
| Bidder 1 payoff | \(1/6\) | \(1/12\) |
| Bidder 2 payoff | \(1/6\) | \(7/24\) |
| Bidder payoff sum | \(1/3\) | \(3/8\) |
| Seller revenue | \(1/3\) | \(1/4\) |
| Total surplus | \(2/3\) | \(5/8\) |

입찰자 합산 payoff의 증가는 판매자 수익 감소로부터 일부 이전된 것이다. 총잉여는 감소하고 낮은 가치평가자가 낙찰받을 수 있으므로 sequential auction은 효율적이지 않다.

---

# Q6 — Principal-agent: symmetric information and moral hazard

문제의 원문 효용은 Principal \(\pi(x,w)=x-w\), Agent \(U(w,e)=\sqrt w-v(e)\)다. 노력비용은 \(v(e_1)=40,v(e_2)=20,v(e_3)=5\), 유보효용은 120이다. 결과는 25,000 또는 50,000이다.

| Effort | P(25,000) | P(50,000) |
|---|---:|---:|
| \(e_1\) | \(1/4\) | \(3/4\) |
| \(e_2\) | \(1/2\) | \(1/2\) |
| \(e_3\) | \(3/4\) | \(1/4\) |

## Q6(a) Symmetric information

문제는 각 노력 수준의 최적 계약과 Principal 이익을 구하고 선호 노력을 고르라는 뜻이다.

### Step 1) IR이 binding하는 이유

노력이 관찰되므로 Principal은 성과별 보상을 쓸 필요 없이 고정임금을 줄 수 있다. 임금은 낮출수록 Principal 이익이 증가하므로 Agent의 참여제약을 딱 만족시킨다.

\[
\sqrt w-v(e)=120
\Rightarrow\sqrt w=120+v(e)
\Rightarrow\boxed{w=(120+v(e))^2}
\]

### Step 2) 기대 산출

\[
E[x|e_1]=\frac14(25,000)+\frac34(50,000)=43,750
\]

\[
E[x|e_2]=\frac12(25,000)+\frac12(50,000)=37,500
\]

\[
E[x|e_3]=\frac34(25,000)+\frac14(50,000)=31,250
\]

### Step 3) 고정임금

\[
w_1=(120+40)^2=160^2=25,600
\]

\[
w_2=(120+20)^2=140^2=19,600
\]

\[
w_3=(120+5)^2=125^2=15,625
\]

### Step 4) Principal profit

\[
\pi(e_1)=43,750-25,600=18,150
\]

\[
\pi(e_2)=37,500-19,600=17,900
\]

\[
\pi(e_3)=31,250-15,625=15,625
\]

따라서 \(e_1\)을 선호하고 이익은 18,150이다.

## Q6(b) Moral hazard

노력을 관찰할 수 없으므로 결과별 임금 \(w_L,w_H\)로 \(e_1\)을 유도한다.

### Step 1) 임금효용 치환

\[
u_L=\sqrt{w_L},\qquad u_H=\sqrt{w_H}
\]

따라서 실제 임금은 마지막에 \(w_L=u_L^2,w_H=u_H^2\)로 계산한다.

### Step 2) Participation (IR)

\(e_1\)에서 낮은 결과 확률 \(1/4\), 높은 결과 확률 \(3/4\), 노력비용 40이다.

\[
\boxed{\frac14u_L+\frac34u_H-40\ge120}
\]

### Step 3) IC against \(e_2\)

\[
\frac14u_L+\frac34u_H-40
\ge\frac12u_L+\frac12u_H-20
\]

\[
\frac14(u_H-u_L)\ge20
\Rightarrow\boxed{u_H-u_L\ge80}
\]

### Step 4) IC against \(e_3\)

\[
\frac14u_L+\frac34u_H-40
\ge\frac34u_L+\frac14u_H-5
\]

\[
\frac12(u_H-u_L)\ge35
\Rightarrow\boxed{u_H-u_L\ge70}
\]

IC2의 80이 IC3의 70보다 강하다. 따라서 원문처럼 IR과 IC2가 binding한다.

### Step 5) Solve

\[
u_H=u_L+80
\]

이를 IR 등식에 대입한다.

\[
\frac14u_L+\frac34(u_L+80)-40=120
\]

\[
\frac14u_L+\frac34u_L+60-40=120
\]

\[
u_L+20=120\Rightarrow u_L=100
\]

\[
u_H=180
\]

### Step 6) 실제 임금

\[
w_L=100^2=10,000,\qquad w_H=180^2=32,400
\]

### Step 7) 기대임금과 Principal 이익

\[
E[w]=\frac14(10,000)+\frac34(32,400)=26,800
\]

\[
E[\pi]=43,750-26,800=16,950
\]

### Step 8) 정보비대칭 손실

\[
Loss=18,150-16,950=\boxed{1,200}
\]

원문 Remark에서 \(e_2\) 유도 시 이익 17,000이 가능하다고 덧붙이지만, 문제는 Q6(a)의 \(e_1\)을 유도하라고 하므로 답은 1,200이다.

---

# Q7 — Optimal contract and screening

Slow는 시간당 1페이지, Fast는 시간당 2페이지를 번역한다. 시간당 노력 불효용은 10이다. Principal의 가치함수는 \(R(n)\), \(R'(n)>0,R''(n)<0\), 번역가 유보효용은 0이다.

페이지당 불효용:

\[
c_s=10,\qquad c_f=10/2=5
\]

## Q7(a) 유형을 관찰할 수 있는 경우

계약은 \((n_i,w_i)\)다. Principal 이익은 \(R(n_i)-w_i\), 번역가 효용은 \(w_i-c_in_i\)다.

### Step 1) 문제 구성

\[
\max_{n_i,w_i}R(n_i)-w_i
\quad s.t.\quad w_i-c_in_i\ge0
\]

### Step 2) IR binding

Principal은 임금을 최소화하므로

\[
w_i-c_in_i=0\Rightarrow w_i=c_in_i
\]

목적함수:

\[
\max_{n_i}R(n_i)-c_in_i
\]

### Step 3) FOC/SOC

\[
R'(n_i)-c_i=0\Rightarrow\boxed{R'(n_i)=c_i}
\]

\[
R''(n_i)<0
\]

따라서

\[
R'(n_s^{FB})=10,\quad w_s^{FB}=10n_s^{FB}
\]

\[
R'(n_f^{FB})=5,\quad w_f^{FB}=5n_f^{FB}
\]

한계가치 \(R'\)가 감소하므로 비용이 더 낮은 Fast가 더 많이 번역한다.

\[
\boxed{n_f^{FB}>n_s^{FB}}
\]

## Q7(b) 유형을 관찰할 수 없는 경우: screening

Slow일 확률은 \(\lambda\), Fast일 확률은 \(1-\lambda\). Principal은 메뉴 \((n_s,w_s),(n_f,w_f)\)를 제시한다.

### Step 1) 목적함수와 네 제약조건

\[
\max\lambda[R(n_s)-w_s]+(1-\lambda)[R(n_f)-w_f]
\]

IR Slow:

\[
w_s-10n_s\ge0
\]

IR Fast:

\[
w_f-5n_f\ge0
\]

IC Slow:

\[
w_s-10n_s\ge w_f-10n_f
\]

IC Fast:

\[
w_f-5n_f\ge w_s-5n_s
\]

IR은 참여조건, IC는 자기 유형에 맞는 계약을 선택할 유인조건이다.

### Step 2) Binding constraints

원문에서는 IRs와 ICf가 binding한다.

\[
w_s-10n_s=0\Rightarrow\boxed{w_s=10n_s}
\]

\[
w_f-5n_f=w_s-5n_s
\]

\[
w_f-5n_f=10n_s-5n_s=5n_s
\]

\[
\boxed{w_f=5n_f+5n_s}
\]

Fast의 정보지대:

\[
w_f-5n_f=5n_s
\]

IRf는 \(5n_s\ge0\)이므로 자동으로 만족한다.

### Step 3) Reduced problem

\[
\boxed{
\max_{n_s,n_f}
\lambda[R(n_s)-10n_s]
+(1-\lambda)[R(n_f)-5n_f-5n_s]
}
\]

### Step 4) Fast의 FOC

\[
(1-\lambda)[R'(n_f)-5]=0
\Rightarrow R'(n_f)=5
\]

Q7(a)의 Fast first-best 조건과 같으므로

\[
\boxed{n_f^{SB}=n_f^{FB}}
\]

### Step 5) Slow의 FOC

\[
\lambda R'(n_s)-10\lambda-5(1-\lambda)=0
\]

\[
\boxed{R'(n_s)=10+\frac{5(1-\lambda)}{\lambda}>10}
\]

\(R'\)는 감소하므로 한계수익이 더 큰 지점은 더 작은 생산량이다.

\[
\boxed{n_s^{SB}<n_s^{FB}}
\]

### Step 6) 남은 ICs 검증

\[
w_s-10n_s\ge w_f-10n_f
\]

왼쪽은 IRs가 binding하므로 0이다. 오른쪽은

\[
w_f-10n_f=5n_f+5n_s-10n_f=5n_s-5n_f
\]

따라서

\[
0\ge5n_s-5n_f\Rightarrow\boxed{n_s\le n_f}
\]

앞서 \(n_s^{SB}<n_s^{FB}<n_f^{FB}=n_f^{SB}\)를 얻었으므로 성립한다.

**결론:** Fast의 번역량은 first-best와 같고, Slow의 번역량은 정보지대 때문에 first-best보다 작다.

---

# Q8 — Promotion tournament and effort incentives

두 명 중 한 명이 승진한다. 회사는 노력은 관찰하지 못하지만 산출 \(q_i\)는 관찰한다. Shirk \(e_i=0\)이면 \(q_i=0\) 확률 1. Work hard \(e_i=e\)이면 \(q_i=H\) 확률 \(1/2\), \(q_i=0\) 확률 \(1/2\). 승진자 임금은 \(w_M\), 비승진자 임금은 \(w\), \(w_M>w\). 동률이면 동전 던지기다. \(P\)는 Worker 1의 승진확률이다.

## Q8(a) 둘 다 Work hard

각 직원이 H 또는 0을 \(1/2\) 확률로 얻으므로 가능한 조합은 4개다.

| Worker 1 | Worker 2 | 확률 | Worker 1 승진확률 |
|---|---|---:|---:|
| H | H | \(1/4\) | \(1/2\) |
| H | 0 | \(1/4\) | 1 |
| 0 | H | \(1/4\) | 0 |
| 0 | 0 | \(1/4\) | \(1/2\) |

각 사건의 확률과 조건부 승진확률을 곱해 더한다.

\[
P=\frac14\frac12+\frac14(1)+\frac14(0)+\frac14\frac12
\]

\[
=\frac18+\frac14+0+\frac18
=\boxed{\frac12=0.5}
\]

## Q8(b) 둘 다 Shirk

두 사람 모두 산출이 0이므로 동률이다. 동전 던지기에서 Worker 1이 승진할 확률은

\[
\boxed{P=\frac12=0.5}
\]

## Q8(c) Worker 1 Work hard, Worker 2 Shirk

Worker 2는 확실히 \(q_2=0\)이다.

- Worker 1이 H를 얻을 확률 \(1/2\): 무조건 승진.
- Worker 1이 0일 확률 \(1/2\): 동률이므로 승진확률 \(1/2\).

\[
P=\frac12(1)+\frac12\left(\frac12\right)
=\boxed{\frac34=0.75}
\]

## Q8(d) Work hard를 유도하는 임금조건

기대 순효용은

\[
U_i(e_i)=E[w_i]-e_i
\]

Worker 1의 승진확률이 \(P\)라면

\[
E[w_1]=Pw_M+(1-P)w
=w+P(w_M-w)
\]

### Step 1) Worker 1이 Work hard

상대도 Work hard이면 Q8(a)에서 \(P=1/2\)다.

\[
U_1(e)=w+\frac12(w_M-w)-e
\]

### Step 2) Worker 1이 Shirk

상대는 Work hard다. Q8(c)에서 상대가 승진할 확률이 \(3/4\)이므로 Worker 1 승진확률은 \(1/4\)다.

\[
U_1(0)=w+\frac14(w_M-w)
\]

### Step 3) Incentive constraint

Work hard를 선택하게 하려면

\[
U_1(e)>U_1(0)
\]

\[
w+\frac12(w_M-w)-e>w+\frac14(w_M-w)
\]

\[
\frac12(w_M-w)-e>\frac14(w_M-w)
\]

\[
\frac14(w_M-w)>e
\]

\[
\boxed{w_M>4e+w}
\]

대칭적으로 Worker 2에도 같은 조건이 적용된다.

---

# HW3 풀이를 재현하는 공통 체크리스트

| 단계 | 확인 질문 | 대표 문제 |
|---|---|---|
| Information | 누가 무엇을 아는가? | Q1, Q2, Q4, Q7 |
| Strategy | 행동인가, 유형별 전략인가? | Q1~Q4 |
| Payoff | 수익·비용·확률이 왜 이 항에 들어가는가? | Q1~Q3, Q5~Q8 |
| Optimization | 어떤 변수를 최대화하는가? | Q1, Q2, Q5~Q7 |
| Constraints | IR, IC, 비음수 조건 중 무엇이 필요한가? | Q2, Q6, Q7 |
| Equilibrium | 상대의 최적반응과 내 전략이 일치하는가? | Q1~Q5 |
| Verification | 일탈, SOC, 남은 제약조건을 확인했는가? | Q3~Q8 |

시험에서는 최종식만 외우지 말고 각 식의 출처를 설명해야 한다. Q4는 Receiver belief와 Sender deviation을 분리하고, Q6~Q7은 IR/IC의 경제적 의미와 binding 이유를 설명해야 한다.
