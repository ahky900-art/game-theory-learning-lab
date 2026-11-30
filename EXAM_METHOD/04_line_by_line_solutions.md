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

# Q3–Q8 — 나머지 문제에 적용할 line-by-line 해설 기준

이하 문제는 원문 문제 문장과 텍스트로 판독 가능한 풀이를 기준으로 설명한다. Word 수식 개체가 빈칸으로 추출된 부분은 수치·기호를 추측해서 채우지 않는다. 이 항목들은 원본 수식이 확인되면 같은 깊이로 보강한다.

## Q3 — Public good: pure and mixed Bayesian Nash equilibrium

### Q3(a) English statement

“Each of two agents simultaneously decides whether to pay for the provision of a public good.”

두 사람은 동시에 공공재 비용을 지불할지 결정한다. 따라서 행동은 Pay / Free-ride 두 가지다.

“The good is said to be public because ... an agent who free-rides by paying nothing gets just as much pleasure ...”

무임승차자도 공공재의 혜택을 동일하게 누린다. 즉 Pay 여부가 혜택을 배제하지 못한다.

“Find all Nash Equilibria in the case ...”

모든 순수전략 균형과 혼합전략 균형을 구하라는 뜻이다.

### Payoff matrix 읽기

원문에 제시된 (c=1)의 보수행렬:

| Player 1 / Player 2 | Pay | Free-ride |
|---|---:|---:|
| Pay | (3,3) | (3,4) |
| Free-ride | (4,3) | (0,0) |

각 칸의 첫 번째 숫자는 Player 1, 두 번째 숫자는 Player 2의 payoff다.

### 순수전략 NE

- (Pay, Pay): 한 명이 Free-ride로 바꾸면 3에서 4로 증가한다. 따라서 NE가 아니다.
- (Free-ride, Free-ride): 한 명이 Pay로 바꾸면 0에서 4로 증가한다. 따라서 NE가 아니다.
- (Pay, Free-ride): Player 1은 상대가 Free-ride일 때 3을 얻고, Free-ride로 바꾸면 0이다. Player 2는 상대가 Pay일 때 Free-ride로 4를 얻고, Pay하면 3이다. 둘 다 일탈할 이유가 없다.
- (Free-ride, Pay): 대칭적으로 같은 논리가 성립한다.

### 혼합전략

상대가 Pay할 확률을 (s)라고 둔다.

- 내가 Pay하면 상대 행동과 무관하게 payoff가 3이다.
- 내가 Free-ride하면 상대가 Pay할 때 4, 상대도 Free-ride하면 0이다.

따라서

[
EU(Pay)=3
]

[
EU(Free	ext{-}ride)=4s+0(1-s)=4s
]

두 행동을 모두 섞으려면 무차별이어야 한다.

[
3=4s\Rightarrow s=\frac34
]

상대의 Pay 확률을 (3/4)로 만들어야 내가 두 행동 사이에서 무차별하다. 대칭 균형에서는 각자가 Pay할 확률이 (3/4)다.

## Q3(b) Private cost types

원문 조건은 각 플레이어의 비용이 High/Low이고 서로 독립적으로 결정된다는 것이다.

- 독립성: 상대가 Low인지 여부는 내 유형을 조건으로 해도 확률이 바뀌지 않는다.
- 후보 전략: Low-cost는 Pay, High-cost는 Free-ride.
- 검증: Low 유형은 Pay의 기대 payoff가 Free-ride보다 작지 않아야 한다.
- 검증: High 유형은 Free-ride의 기대 payoff가 Pay보다 작지 않아야 한다.
- 두 유형의 조건이 동시에 성립하는 확률 구간이 BNE 존재 조건이다.

원문 Word에서 이 두 기대 payoff의 수식 개체와 정확한 비용 숫자가 텍스트 추출에서 누락되었다. 따라서 임의의 (p) 경계값을 채우지 않는다.

## Q4 — Signaling game and PBE

### 문제 문장 해석

- Signaling game: Sender가 자신의 유형을 알고 메시지를 보내고 Receiver가 메시지를 본 뒤 행동한다.
- Pooling: 모든 유형이 같은 메시지를 보낸다.
- Separating: 유형마다 다른 메시지를 보낸다.
- PBE: Receiver는 belief에 비추어 최적 행동을 하고, Sender는 일탈할 유인이 없어야 한다. 경로 위 belief는 Bayes rule과 일치해야 한다.

### 반드시 확인할 순서

1. 게임 트리의 각 말단 보수를 (Sender, Receiver) 순서로 옮긴다.
2. 메시지별 Receiver의 기대 payoff를 계산한다.
3. Receiver의 최적 행동을 정한다.
4. Pooling 후보를 하나씩 검토한다.
5. Separating 후보를 하나씩 검토한다.
6. 각 Sender type의 on-path payoff와 deviation payoff를 비교한다.
7. 모든 조건을 만족한 후보만 PBE로 남긴다.

**주의:** 원문 payoff tree의 일부 숫자와 belief 조건이 Word 수식 개체로만 저장되어 추출본에서 빠져 있다. 원문 tree를 확인하지 않고 pooling/separating 균형을 새로 단정하지 않는다.

## Q5 — Sequential first-price auction

### 문장별 핵심 의미

- “Each bidder privately observes his valuation”: 각 입찰자는 자기 가치만 안다.
- “uniform distribution ... common knowledge”: 가치의 분포는 모두 알지만 상대의 실현 가치는 모른다.
- “Bidder 1 submits his bid”: 1번이 먼저 입찰한다.
- “Bidder 2 observes ... responds”: 2번은 1번 입찰을 관찰하고 Buy / Step out을 선택한다.
- “risk-neutral”: 기대 금전 payoff를 최대화한다.

### 풀이 순서

1. 후발자인 Bidder 2의 최적반응을 먼저 구한다.
2. Bidder 2가 Buy하는 임계조건을 구한다.
3. Bidder 1은 그 반응을 예상해 자신의 기대 payoff를 작성한다.
4. FOC로 최적 입찰을 구한다.
5. SOC로 최대 여부를 확인한다.
6. 효율성은 더 높은 valuation을 가진 사람이 물건을 받는지 확인한다.

### 효율성에서 꼭 구분할 것

원문 표:

| 항목 | Sealed-bid | Sequential |
|---|---:|---:|
| Bidder 1 payoff | 1/6 | 1/12 |
| Bidder 2 payoff | 1/6 | 7/24 |
| Bidder payoff 합 | 1/3 | 3/8 |
| Seller revenue | 1/3 | 1/4 |
| Total surplus | 2/3 | 5/8 |

Bidder payoff 합은 증가하지만 seller revenue가 감소한다. 이는 잉여의 이전(transfer)이다. 반면 total surplus는 감소한다. 더 높은 valuation을 가진 bidder가 항상 이기는 배분이 아니기 때문이다. 따라서 bidder payoff 합 증가만으로 auction efficiency가 개선됐다고 말할 수 없다.

## Q6 — Principal-agent and moral hazard

### Q6(a) Symmetric information

“Under symmetric information the effort is observable”의 의미는 Principal이 Agent의 노력을 관찰할 수 있다는 것이다.

- 각 노력 수준의 결과 확률을 표에서 읽는다.
- 기대 산출은 (E[Y|e]=\sum_y P(y|e)y)로 계산한다.
- Agent의 참여제약(IR)을 만족시키는 최소 임금을 구한다.
- 각 노력 수준의 Principal 이윤을 비교한다.

기대 산출 계산 예시의 구조:

[
E[Y|e]
=P(25{,}000|e)\cdot25{,}000
+P(50{,}000|e)\cdot50{,}000
]

### Q6(b) Moral hazard

노력을 관찰할 수 없으므로 결과에 따라 임금을 다르게 지급한다.

- (w_L): 낮은 결과에서 지급하는 임금.
- (w_H): 높은 결과에서 지급하는 임금.
- IR: Agent가 계약을 수락할 조건.
- IC: Agent가 목표 노력 수준을 실제로 선택할 조건.

풀이 순서:

1. 목표 effort를 고정한다.
2. (w_L,w_H)를 정의한다.
3. IR을 작성한다.
4. 다른 effort와 비교한 IC를 각각 작성한다.
5. 어떤 IC가 더 강한 조건인지 비교한다.
6. binding constraint를 이용해 임금을 푼다.
7. 기대임금과 Principal 이윤을 계산한다.
8. 대칭정보 이윤과 차이를 비교한다.

원문 Word의 효용함수, 노력별 확률표 일부 기호 및 IR/IC 수식이 수식 개체로 빠져 있으므로, 정확한 임금 숫자와 정보비대칭 손실액은 원본 수식 확인 전까지 확정하지 않는다.

## Q7 — Hidden type and screening contract

### Q7(a) Type observable

- Slow: 시간당 1페이지 → (n)페이지에 (n)시간 필요.
- Fast: 시간당 2페이지 → (n)페이지에 (n/2)시간 필요.
- 시간당 노력 불효용이 $10이므로 페이지당 비용은 Slow $10, Fast $5다.
- 예약효용은 0이다.

페이지당 비용을 (c_i)라고 하면 Agent의 효용은

[
U_i=w-c_i n
]

Principal의 목적함수는

[
\max_n R(n)-w
]

참여제약 (w-c_i n\ge0)에서 최소 지급 임금은

[
w=c_i n
]

따라서 문제는

[
\max_n R(n)-c_i n
]

FOC:

[
R'(n)-c_i=0
\Rightarrow R'(n)=c_i
]

SOC는

[
R''(n)<0
]

일 때 최대점이다.

### Q7(b) Type hidden

Principal은 Slow/Fast를 구별할 수 없으므로 계약 메뉴를 제시한다.

[
(n_s,w_s),\qquad(n_f,w_f)
]

필요한 제약은 네 개다.

- (IR_s): Slow가 자기 계약을 수락.
- (IR_f): Fast가 자기 계약을 수락.
- (IC_s): Slow가 Fast 계약으로 이탈하지 않음.
- (IC_f): Fast가 Slow 계약으로 이탈하지 않음.

원문 해설은 Fast type의 정보지대가 남고, Slow type의 배정량이 first-best보다 감소한다는 결론을 제시한다. 그러나 reduced objective와 FOC의 원래 수식은 Word 수식 개체에서 빠져 있으므로, 수식 이미지 확인 후 완전한 전개를 보강해야 한다.

## Q8 — Promotion tournament

### 문제 문장 해석

- Owner cannot observe effort: 노력은 직접 관찰할 수 없다.
- Can observe output: 산출은 관찰할 수 있다.
- Higher output is promoted: 산출이 높은 사람이 승진한다.
- Equal output → fair coin: 동률이면 각자 승진확률이 (1/2)다.
- Show probability: 가능한 산출 조합을 나누고 각 조합의 확률 × 승진확률을 더하라는 뜻이다.

### 기대 승진확률

[
P(1\text{ promoted})
=\sum_{o_1,o_2}
P(o_1,o_2)P(1\text{ promoted}|o_1,o_2)
]

동률이면 조건부 승진확률이 (1/2), 1번이 더 높으면 1, 낮으면 0이다.

### Q8(d) 노력 유인

기대임금은

[
E[w_1]
=P(1\text{ promoted})w_P
+[1-P(1\text{ promoted})]w_N
]

여기서 (w_P)는 승진자의 임금, (w_N)은 비승진자의 임금이다.

Work hard의 순효용과 Shirk의 순효용을 각각 계산하고

[
U_1(Work\ hard)\ge U_1(Shirk)
]

를 요구한다. 이 부등식이 노력 유인조건이다. 양쪽 대칭성을 이용하면 Worker 2에도 같은 조건을 적용할 수 있다.

원문에서 effort별 산출확률 기호와 최종 임금 차이 부등식이 수식 개체로 누락되어 정확한 숫자 조건은 확인 후 반영한다.

---

## 원문 수식 확인이 필요한 항목

현재 제공된 Word의 텍스트 추출본은 일부 수식 개체를 빈칸으로 반환한다. 따라서 다음은 임의로 복원하지 않았다.

- Q1(a): 원래 payoff 함수 및 비용 유형의 숫자 정의.
- Q2: (alpha_H,alpha_L,p)의 구체적 수치/범위와 원문이 제시한 최종 내부해 유효 범위.
- Q3(b): High/Low cost의 정확한 값과 최종 (p) 구간.
- Q4: 게임 트리의 모든 payoff와 belief 조건.
- Q6: Agent utility, effort별 확률과 최적 계약 숫자.
- Q7(b): 원문 reduced objective와 두 FOC의 정확한 수식.
- Q8: effort별 output 확률 및 최종 wage spread 조건.

**원칙:** 수식이 보이지 않는 부분은 일반 이론으로 임의 대체하지 않는다. 원본 페이지의 수식 이미지를 확인해 문제의 표기와 정확히 일치시킨 뒤 보강한다.
