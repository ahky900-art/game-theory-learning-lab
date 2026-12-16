# Homework 5 — Full Solution

## Q1. Bayesian R&D investment

### Problem line-by-line
- Two firms choose research investment simultaneously: 두 기업은 R&D 투자량을 동시에 선택한다.
- Payoff \(i_k(10-i_j)-c_ki_k^2\): 자기 투자로 얻는 수익에서 자기 투자비용을 뺀다.
- Firm 2 has low cost \(c_{2L}=1/2\) with probability \(p\), high cost \(c_{2H}=1\) with probability \(1-p\). Firm 1 does not observe its type.

### (a) Bayesian game
\[
A_1=A_2=[0,\infty),\quad T_1=\{1\},\quad T_2=\{L,H\}
\]
\[
Pr_1(L)=p,\quad Pr_1(H)=1-p,\quad Pr_2(c_1=1)=1
\]
\[
\pi_1=p\,i_1(10-i_{2L})+(1-p)i_1(10-i_{2H})-i_1^2
\]
\[
\pi_{2L}=i_{2L}(10-i_1)-\frac12i_{2L}^2,\quad
\pi_{2H}=i_{2H}(10-i_1)-i_{2H}^2
\]
Firm 1 uses expected payoff because it does not know Firm 2's type; Firm 2 optimizes separately for its observed type.

### (b) BNE — full derivation
Firm 2:
\[
\pi_2=i_2(10-i_1)-c_2i_2^2
\]
\[
FOC_2:\ (10-i_1)-2c_2i_2=0
\Rightarrow i_2^*=\frac{10-i_1}{2c_2}
\]
\[
i_{2L}=10-i_1,\quad i_{2H}=\frac{10-i_1}{2},\quad SOC=-2c_2<0
\]
Firm 1:
\[
\pi_1=i_1[10-pi_{2L}-(1-p)i_{2H}]-i_1^2
\]
\[
FOC_1:\ 10-pi_{2L}-(1-p)i_{2H}-2i_1=0
\]
Substitute:
\[
pi_{2L}+(1-p)i_{2H}
=p(10-i_1)+(1-p)\frac{10-i_1}{2}
\]
\[
=(10-i_1)\left(p+\frac{1-p}{2}\right)
=(10-i_1)\frac{1+p}{2}
\]
\[
2i_1=10-(10-i_1)\frac{1+p}{2}
\]
\[
4i_1=20-10(1+p)+(1+p)i_1
\Rightarrow(3-p)i_1=10(1-p)
\]
\[
\boxed{i_1^*=\frac{10(1-p)}{3-p},\
i_{2L}^*=\frac{20}{3-p},\
i_{2H}^*=\frac{10}{3-p}}
\]

### (c) Comparative statics
\[
i_1(1/3)=\frac{10(2/3)}{8/3}=\frac52=2.5,\quad
i_1(1/2)=\frac{10(1/2)}{5/2}=2
\]
Thus Firm 1's investment decreases. A higher \(p\) makes Firm 2 more likely low-cost and more aggressive; investments are strategic substitutes.

### Line-by-line verification

**Firm 2's best response.** Firm 2 knows its own type, so solve separately:
\[
\pi_2=i_2(10-i_1)-c_2i_2^2.
\]
Differentiate with respect to \(i_2\), holding \(i_1\) fixed:
\[
\frac{\partial\pi_2}{\partial i_2}=10-i_1-2c_2i_2=0
\Rightarrow i_2^*=\frac{10-i_1}{2c_2}.
\]
The second derivative is \(-2c_2<0\), so this is a maximum. For \(c_{2L}=1/2\), \(i_{2L}=10-i_1\); for \(c_{2H}=1\), \(i_{2H}=(10-i_1)/2\).

**Firm 1's expected payoff.** Firm 1 does not know Firm 2's type, so multiply each type-contingent payoff by its probability:
\[
E[\pi_1]=p[i_1(10-i_{2L})-i_1^2]+(1-p)[i_1(10-i_{2H})-i_1^2].
\]
Collect terms and use \(p+(1-p)=1\):
\[
E[\pi_1]=i_1[10-pi_{2L}-(1-p)i_{2H}]-i_1^2.
\]
Differentiate:
\[
10-pi_{2L}-(1-p)i_{2H}-2i_1=0
\Rightarrow 2i_1=10-E[i_2].
\]
Substitute the two responses:
\[
\begin{aligned}
E[i_2]&=p(10-i_1)+(1-p)\frac{10-i_1}{2}\\
&=(10-i_1)\left[p+\frac{1-p}{2}\right]
=(10-i_1)\frac{1+p}{2}.
\end{aligned}
\]
Therefore
\[
2i_1=10-(10-i_1)\frac{1+p}{2}.
\]
Multiply by 2, expand, and collect \(i_1\):
\[
4i_1=20-10(1+p)+(1+p)i_1
\Rightarrow(3-p)i_1=10(1-p).
\]
Hence
\[
i_1^*=\frac{10(1-p)}{3-p},\quad
i_{2L}^*=10-i_1^*=\frac{20}{3-p},\quad
i_{2H}^*=\frac{10-i_1^*}{2}=\frac{10}{3-p}.
\]
**Comparative statics:** \(i_1(1/3)=5/2=2.5\), while \(i_1(1/2)=2\), so Firm 1's investment decreases. A higher \(p\) makes low-cost, more aggressive Firm 2 more likely; investments are strategic substitutes.

**Check:** Firm 1's low-cost payoff must carry the weight \(p\). Omitting it changes the model.

### 추가 상세 풀이 · 베이지안 유형별 BR의 계산을 어떻게 시작하나?

기업 2는 실제 비용계수를 관찰하므로 유형 L과 H 각각 다른 투자량을 선택한다. 반면 기업 1은 유형을 못 보므로 \(p\)와 \(1-p\)로 예상투자량을 만든다.

\[
E[i_2]=p(10-i_1)+(1-p)(10-i_1)/2
=(10-i_1)(1+p)/2.
\]

기업1의 FOC는 \(10-2i_1-E[i_2]=0\). 대입하면

\[
10-2i_1-(10-i_1)(1+p)/2=0
\]

\[
20-4i_1-10(1+p)+i_1(1+p)=0
\]

\[
10(1-p)-(3-p)i_1=0
\Rightarrow i_1=\frac{10(1-p)}{3-p}.
\]

**원문 검산 주의:** 첫쪽의 기업1 기대이윤 식에서 첫 항의 \(p\)가 빠져 있으나, 뒤의 상세 전개에서는 \(p\)를 곱한다. 기대이윤 정의에 \(p\)를 반드시 넣어야 한다.

**경계:** \(p=0\)이면 \((i_1,i_{2L},i_{2H})=(10/3,20/3,10/3)\); L은 발생 확률 0의 off-path 유형이지만 그 유형의 조건부 BR도 정의한다. \(p=1\)이면 \(i_1=0,\ i_{2L}=10\). SOC는 각자의 비용계수가 양수이므로 음수다.


### Exam Solution
\[
\underbrace{i_2(10-i_1)}_{\text{revenue}}-
\underbrace{c_2i_2^2}_{\text{cost}},\quad FOC_2:\ 10-i_1=2c_2i_2
\]
\[
i_{2L}=10-i_1,\quad i_{2H}=(10-i_1)/2
\]
\[
FOC_1:\ 10-\underbrace{[pi_{2L}+(1-p)i_{2H}]}_{\text{expected rival investment}}-2i_1=0
\]
\[
E[i_2]=(10-i_1)\underbrace{\left(p+\frac{1-p}{2}\right)}_{(1+p)/2}
\]
\[
(3-p)i_1=10(1-p)\Rightarrow
\boxed{(i_1,i_{2L},i_{2H})=
\left(\frac{10(1-p)}{3-p},\frac{20}{3-p},\frac{10}{3-p}\right)}
\]

## Q2. Bayesian Cournot competition

### Problem line-by-line
Inverse demand \(P=154-8Q\): total quantity \(Q=q_1+q_2\) determines price. Firm 1's marginal cost is 9. Firm 2's cost is 7 with probability .65 (flexible) or 5 with probability .35 (responsive). Firm 2 knows its own type; Firm 1 does not.

### (a) Elements
\[
A_i=[0,\infty),\ c_1=9,\ c_2\in\{7,5\},\
Pr(c_2=7)=.65,\ Pr(c_2=5)=.35
\]
\[
\pi_i=(P-c_i)q_i
\]

### (b) Equilibrium derivation
Firm 2's type-specific problem:
\[
\pi_2=(154-8q_1-8q_2-c_2)q_2
=-8q_2^2+(154-8q_1-c_2)q_2
\]
\[
FOC_2=-16q_2+154-8q_1-c_2=0
\Rightarrow q_2(c_2)=\frac{154-8q_1-c_2}{16}
\]
\[
q_{2f}=\frac{147-8q_1}{16},\quad q_{2r}=\frac{149-8q_1}{16},\quad SOC=-16<0
\]
Firm 1 maximizes expected profit:
\[
E[\pi_1]=.65(154-8q_1-8q_{2f})q_1
+.35(154-8q_1-8q_{2r})q_1-9q_1
\]
\[
=-8q_1^2+(145-5.2q_{2f}-2.8q_{2r})q_1
\]
\[
FOC_1=-16q_1+145-5.2q_{2f}-2.8q_{2r}=0
\]
Solving simultaneously:
\[
\boxed{q_1^*=\frac{1423}{240},\
q_{2f}^*=\frac{2987}{480},\
q_{2r}^*=\frac{3047}{480}}
\]

### (c) Market quantity
\[
Q_f=\frac{5833}{480},\quad Q_r=\frac{5893}{480}
\]
### (d) Market price
\[
P_f=154-8Q_f\approx56.7833,\quad P_r=154-8Q_r\approx55.7833
\]
### (e) Profits
\[
\pi_1=(P-9)q_1,\quad\pi_{2f}=(P-7)q_{2f},\quad\pi_{2r}=(P-5)q_{2r}
\]
Using equilibrium prices gives \(\pi_{1f}\approx283.32,\pi_{2f}\approx309.80\), and \(\pi_{1r}\approx277.39,\pi_{2r}\approx322.37\). Firm 1's ex-ante expected profit is \(0.65(283.32)+0.35(277.39)\approx281.24\). The PDF's printed price/profit figures are OCR-damaged; these values are recalculated from its stated demand and equilibrium quantities.

### Line-by-line verification

**1. Profit construction.** \(Q=q_1+q_2\), \(P=154-8Q\), and profit is sales revenue minus variable cost:
\[
\pi_i=Pq_i-c_iq_i=(P-c_i)q_i.
\]

**2. Firm 2 knows its own cost type.**
\[
\pi_2=[154-8(q_1+q_2)-c_2]q_2
=-8q_2^2+(154-8q_1-c_2)q_2.
\]
\[
\frac{\partial\pi_2}{\partial q_2}
=-16q_2+154-8q_1-c_2=0
\Rightarrow q_2^*=\frac{154-8q_1-c_2}{16}.
\]
SOC \(=-16<0\). Insert \(c_2=7\) and \(5\):
\[
q_{2f}=\frac{147-8q_1}{16},\qquad
q_{2r}=\frac{149-8q_1}{16}.
\]

**3. Firm 1 does not know the type.** Its expected profit is
\[
\begin{aligned}
E[\pi_1]={}&.65[154-8(q_1+q_{2f})-9]q_1\\
&+.35[154-8(q_1+q_{2r})-9]q_1\\
={}&-8q_1^2+(145-5.2q_{2f}-2.8q_{2r})q_1.
\end{aligned}
\]
FOC:
\[
-16q_1+145-5.2q_{2f}-2.8q_{2r}=0.
\]
Substitute the type responses:
\[
16q_1=145-\frac{5.2(147-8q_1)+2.8(149-8q_1)}{16}.
\]
The numerator is \(764.4+417.2-64q_1=1181.6-64q_1\), so
\[
16q_1=145-73.85+4q_1
\Rightarrow12q_1=71.15
\Rightarrow q_1=\frac{1423}{240}.
\]
Back-substitution gives \(q_{2f}=2987/480\) and \(q_{2r}=3047/480\).

**4. Verify quantities and prices.**
\[
Q_f=\frac{5833}{480},\quad Q_r=\frac{5893}{480}.
\]
\[
P_f=154-8Q_f=\frac{3407}{60}\approx56.7833,\quad
P_r=154-8Q_r=\frac{3347}{60}\approx55.7833.
\]

**5. Verify profits.**
\[
\pi_{1f}=(P_f-9)q_1\approx283.315,\quad
\pi_{1r}=(P_r-9)q_1\approx277.386.
\]
\[
\pi_{2f}=(P_f-7)q_{2f}\approx309.798,\quad
\pi_{2r}=(P_r-5)q_{2r}\approx322.368.
\]
Firm 1's ex-ante expected profit is \(.65(283.315)+.35(277.386)\approx281.240\). Its realized profit is **not** identical in the two states; only its ex-ante expectation is one number. The PDF's price figures are OCR-unclear; the values above are recalculated from its stated demand and equilibrium quantities.

### 추가 상세 풀이 · 기댓값, 수요량, 실현이윤 구분

Firm 2의 비용별 반응은 \(q_{2f}=(147-8q_1)/16,\ q_{2r}=(149-8q_1)/16\)이다. Firm 1의 이윤은 자기 수량 \(q_1\)을 선택할 때 **type별로 서로 다른** 매출가격을 확률가중한다.

\[
E[\pi_1]=q_1[145-8q_1-8(0.65q_{2f}+0.35q_{2r})].
\]

\[
\frac{\partial E[\pi_1]}{\partial q_1}
=145-16q_1-8(0.65q_{2f}+0.35q_{2r})=0.
\]

여기서 동시게임이므로 상대 반응을 미분하는 것이 아니라 상대의 전략값을 상수 취급한 FOC를 만든 뒤 **연립**한다. 위의 타입별 BR을 대입하면

\[
16q_1=145-\frac{0.65(147-8q_1)+0.35(149-8q_1)}{2}
\]

\[
=145-\frac{147.7-8q_1}{2}
=71.15+4q_1
\Rightarrow 12q_1=71.15
\Rightarrow q_1=\frac{1423}{240}.
\]

\(q_{2f}=\frac{2987}{480},\ q_{2r}=\frac{3047}{480}\). 각 상태 가격은 \(154-8(q_1+q_{2t})\)로 따로 계산한다. **한 개의 ex-ante 기대이윤** \(E[\pi_1]\)과 **상태별 realized profit** \(\pi_{1f},\pi_{1r}\)을 구분한다.


### Exam Solution
\[
\underbrace{(P-c_2)q_2}_{\text{Firm 2 profit}}
=(154-8q_1-8q_2-c_2)q_2
\]
\[
FOC_2:\ -16q_2+154-8q_1-c_2=0
\]
\[
q_{2f}=(147-8q_1)/16,\quad q_{2r}=(149-8q_1)/16
\]
\[
E[\pi_1]=\underbrace{.65\pi_1(q_{2f})}_{\text{flexible type}}
+\underbrace{.35\pi_1(q_{2r})}_{\text{responsive type}}
\]
\[
FOC_1:\ -16q_1+145-5.2q_{2f}-2.8q_{2r}=0
\]
\[
(q_1^*,q_{2f}^*,q_{2r}^*)=(1423/240,2987/480,3047/480)
\]

## Q3. Public Goods Game · 공공재 게임 (Signaling Game과 비교)

### Line-by-line verification

#### (a) 문제 상황과 센서 게임의 연결

**문제에서 주어진 조건** 두 사람이 동시에 공공재 제공에 비용을 낼지(Pay, P), 무임승차할지(Free-ride, F) 결정한다. 한 명이라도 지불하면 두 사람 모두 편익 4를 얻고, 지불한 사람만 비용 1을 부담한다. 아무도 지불하지 않으면 양쪽 보수는 0이다. 비용은 공통지식이다. 모든 NE를 구하라.

**게임 분류** 정적·완전정보 게임(complete information). 상대의 행동을 모른 채 동시에 결정하지만 비용과 보수함수는 모두 알고 있다. Signaling Game은 Q4이다. Q3(b)는 비용 유형이 사적 정보인 정적 Bayesian Game이다.

| Q3(a)의 문구 | 수식으로 전환 | 센서 게임에서 응용된 조건 |
|---|---|---|
| 두 사람이 동시에 지불 여부 선택 | \(a_i\in\{P,F\}\) | 공장 3곳이 설치 또는 미설치 동시 선택 |
| 한 명이라도 지불하면 모두 편익 4 | 공공재 제공 지표 \(1_{\{n_P\ge1\}}\) | 센서 수에 따라 모든 공장의 손실이 감소 |
| 지불한 사람만 비용 부담 | 비용 \(c_i1_{\{a_i=P\}}\) | 설치비 2, 5, 9만 원 |
| 자신의 보수 최대화 | \(\max_{a_i} u_i\) | 자신의 설치비+예상손실 최소화 |
| Find all Nash equilibria | 서로의 최적반응 찾기 | 순수 NE를 찾고 총비용 최소 조합과 비교 |

[센서 게임 직접 풀기 →](./drills.html#4)

#### (a-1) 문제 지문에서 payoff 식 도출

1. 참여자는 Player 1과 Player 2. 각자 전략 P(지불), F(미지불)를 선택한다.
2. \(n_P\)는 지불자 수다. \(n_P=0\)이면 공공재 편익은 0, \(n_P\ge1\)이면 각자 4다.
3. \(1_{\{a_i=P\}}\)는 플레이어 \(i\)가 지불하면 1, 미지불하면 0인 지표다.
4. 따라서 플레이어 \(i\)의 보수는 다음과 같다.

\[
u_i(a_i,a_{-i})=4\cdot1_{\{n_P\ge1\}}-1\cdot1_{\{a_i=P\}}.
\]

5. 둘 다 P이면 각자 편익 4 − 본인 부담 1 = 3. 보수는 (3,3).
6. P1이 P, P2가 F이면 P1은 4−1=3, P2는 4−0=4. 보수는 (3,4).
7. P1이 F, P2가 P이면 P1은 4−0=4, P2는 4−1=3. 보수는 (4,3).
8. 둘 다 F이면 공공재가 만들어지지 않아 보수는 (0,0).

| P1 ↓ / P2 → | P2 Pay | P2 Free |
|---|---:|---:|
| P1 Pay | (3,3) | (3,**4**) |
| P1 Free | (**4**,3) | (0,0) |

#### (a-2) 각 플레이어의 Best Response

| 관찰할 상대의 선택을 고정 | 내가 Pay할 때의 보수 | 내가 Free할 때의 보수 | 나의 BR |
|---|---:|---:|---|
| P2가 P인 경우 · P1 입장 | 3 | 4 | P1은 F |
| P2가 F인 경우 · P1 입장 | 3 | 0 | P1은 P |
| P1이 P인 경우 · P2 입장 | 3 | 4 | P2는 F |
| P1이 F인 경우 · P2 입장 | 3 | 0 | P2는 P |

여기서 상대 행동을 고정한다는 것은 최적반응 계산을 위한 가정이다. 실제 게임에서 상대 행동을 먼저 관찰하는 것은 아니다.

- (P,P)에서 P1이 혼자 F로 바꾸면 3→4. 따라서 NE가 아니다.
- (P,F)에서 P1이 F로 바꾸면 3→0, P2가 P로 바꾸면 4→3. 누구도 일탈로 이득을 얻지 않는다. NE다.
- (F,P)에서도 대칭적으로 P1은 4→3, P2는 3→0이므로 NE다.
- (F,F)에서는 P1이나 P2가 혼자 P로 바꾸면 0→3. 따라서 NE가 아니다.

\[
\boxed{\text{Pure NE}=(P,F),(F,P)}
\]

#### (a-3) 모든 NE를 요구하므로 혼합균형도 확인

\(r_1=\Pr(P1\text{ pays})\), \(r_2=\Pr(P2\text{ pays})\). 비용이 공개된 (a)의 혼합전략 확률이며 (b)의 유형 확률과 다르다.

**P1 입장** P1이 P를 고르면 자기 보수는 P2와 무관하게 3이다. P1이 F를 고르면 P2가 P할 확률 \(r_2\)로 4, 아니면 0을 받는다.

\[
EU_1(P)=3,\qquad EU_1(F)=4r_2+0(1-r_2)=4r_2
\]
\[
3=4r_2\ \Rightarrow\ r_2=3/4.
\]

**P2 입장** 같은 논리로 P2가 P를 고르면 3, F를 고르면 P1이 P할 확률 \(r_1\)에 따라 기대보수 \(4r_1\)을 얻는다.

\[
EU_2(P)=3,\qquad EU_2(F)=4r_1
\]
\[
3=4r_1\ \Rightarrow\ r_1=3/4.
\]

각자 지불 확률 3/4, 미지불 확률 1/4인 혼합균형이 하나 더 있다. 한쪽이 순수전략이면 상대의 BR도 유일한 순수전략이므로 추가적인 부분혼합 균형은 없다. 혼합균형에서 P1과 P2의 기대보수는 각각 3이다.

\[
\boxed{(r_1,r_2)=(1,0),(0,1),(3/4,3/4)}
\]

#### 센서 게임과 공통 풀이 원리

**핵심 식** 내가 비용을 지불할 때 내 편익이 얼마나 추가로 증가하는가? 내 추가 편익이 내 비용 이상이면 지불한다. 남에게 생기는 편익은 내 개인 보수 계산에 포함되지 않는다.

| 다른 참여자의 기여 수 | HW5 Q3(a)에서 내 추가 편익 | 센서 게임에서 내 추가 손실 감소 |
|---|---:|---:|
| 0 | 4−0=4 | 12−6=6 |
| 1 | 4−4=0 | 6−2=4 |
| 2 | 해당 없음 (2인 게임) | 2−0=2 |

공장 \(i\)의 설치비는 \(c_i\), 다른 공장의 센서 수는 \(m\), 센서가 \(n\)개일 때 공장당 예상손실은 \(L(n)\)이라 한다.

\[
C_i(\text{설치})=c_i+L(m+1),\qquad C_i(\text{미설치})=L(m)
\]
\[
C_i(\text{설치})\le C_i(\text{미설치})
\iff c_i\le L(m)-L(m+1).
\]

예를 들어 B공장(설치비 5)이 다른 설치자가 없을 때 설치하면 B의 비용은 5+6=11, 미설치하면 12다. 그런데 다른 공장 한 곳이 설치했다면 B의 설치 시 비용은 5+2=7, 미설치 시 비용은 6이다. 상대의 선택에 따라 B의 BR이 뒤집힌다. 이것이 게임이론 문제인 이유다.

센서 문제의 총비용은 개별 설치비 합과 세 공장의 예상손실 합을 더해 구한다. 따라서 센서 게임에서는 NE와 전체 비용 최소화의 차이도 추가로 검토한다. [센서 게임의 상세 풀이 열기](./drills.html#4)

#### 왜 Signaling Game이 아닌가? · Q3(a), Q3(b), Q4 비교

| 구분 | Q3(a) 및 센서 | Q3(b) Bayesian | Q4 Signaling |
|---|---|---|---|
| 선택 순서 | 동시에 | 유형을 받은 뒤 동시에 | Sender 메시지 → Receiver 관찰 후 행동 |
| 비용·유형 | 공개 | 자신의 비용만 앎 | Sender의 실제 유형을 Receiver는 모름 |
| 상대 행동을 보고 대응? | 불가 | 불가 | 가능 |
| 사용하는 확률 | 혼합전략 확률 (필요시) | 상대 유형의 사전확률 | 메시지 조건부 사후확률 |
| 최적화 | 내 보수 / 내 비용의 BR | 유형별 내 기대보수의 BR | Receiver의 belief별 BR 및 Sender의 일탈 |
| 균형 | NE | BNE | PBE |

Q3(b)에서 저비용 유형은 Pay하고 고비용 유형은 Free하는 전략은 유형에 따라 다르지만 상대가 메시지를 관찰하고 대응할 기회가 없다. Q4에서는 Receiver가 L 또는 R을 관찰한 뒤 \(P(t_1\mid L)\), \(P(t_1\mid R)\)를 사용한다. 이 차이가 핵심이다.

[실제 Signaling Game · HW5 Q4 보기](./?hw=5&q=4)

### (b) Private costs
High cost \(c=3\) occurs with probability \(p\), low cost \(c=1\) with probability \(1-p\). Under the proposed strategy, only low-cost types pay, so opponent pays with probability \(1-p\).
\[
E[\pi_i(Pay)]=4-c_i,\quad E[\pi_i(Free)]=4(1-p)
\]
Low type pays if:
\[
4-1\ge4(1-p)\Rightarrow3\ge4-4p\Rightarrow p\ge1/4
\]
High type free-rides if:
\[
4(1-p)\ge4-3=1\Rightarrow p\le3/4
\]
\[
\boxed{1/4\le p\le3/4}
\]

### 추가 상세 풀이 · 비대칭 정보에서 행동별 payoff 비교

제시한 후보 BNE는 저비용 \(c_L=1\) 유형은 Pay, 고비용 \(c_H=3\) 유형은 Free이다. 상대방이 Pay할 확률은 \(1-p\)이다.

| 본인 유형 | 본인이 Pay | 본인이 Free | 후보 유지를 위한 조건 |
|---|---|---|---|
| Low, \(c=1\) | \(4-1=3\) | \(4(1-p)\) | \(3\ge4(1-p)\Rightarrow p\ge1/4\) |
| High, \(c=3\) | \(4-3=1\) | \(4(1-p)\) | \(4(1-p)\ge1\Rightarrow p\le3/4\) |

**왜 두 부등식의 교집합을 취하나?** 제시된 BNE는 **두 유형이 모두** 해당 행동을 최적반응으로 택할 때만 성립한다. 따라서 \(p\in[1/4,3/4]\)이다. \(p=1/4\)에서 Low 유형은 무차별, \(p=3/4\)에서 High 유형은 무차별이다. 약한 무차별은 BNE를 배제하지 않는다.


### Exam Solution

(a) \(u_i(P)=3\), \(u_i(F)=4\) if the opponent pays and \(0\) otherwise. Hence (Pay, Free) and (Free, Pay) are pure NE. Let \(r_i\) denote player \(i\)'s probability of paying. Indifference gives \(3=4r_2\) for P1 and \(3=4r_1\) for P2. The completely mixed NE is \(r_1=r_2=3/4\).

(b)
\[
E[\pi_i(Pay)\mid c_i]=4-c_i,\quad E[\pi_i(Free)]=4(1-p)
\]
\[
c=1:\ 3\ge4(1-p)\Rightarrow p\ge1/4
\]
\[
c=3:\ 4(1-p)\ge1\Rightarrow p\le3/4
\Rightarrow\boxed{p\in[1/4,3/4]}
\]

## Q4. Signaling game: pooling and separating PBE

### Problem interpretation
Sender type \(t_1,t_2\) sends L or R. Receiver observes the message and chooses u or d. Beliefs are \(p=P(t_1|L)\), \(q=P(t_1|R)\). Receiver's payoff differs after L and R in the original game tree (HW5 PDF, page 6):
\[
EU_R(u|L)=2p,\quad EU_R(d|L)=1-p
\]
\[
EU_R(u|R)=q,\quad EU_R(d|R)=2(1-q)
\]
Thus after L, u is optimal iff \(p\ge1/3\). After R, u is optimal iff \(q\ge2/3\).

Sender payoff table from the supplied solution:
| Message | Receiver | \(t_1\) | \(t_2\) |
|---|---|---:|---:|
| L | u | 1 | 0 |
| L | d | 2 | 3 |
| R | u | 0 | 1 |
| R | d | 3 | 2 |

- Pooling L: on-path \(p=1/2\), Receiver chooses u. Type \(t_2\) gets 0 but deviates to R and gets 1 or 2. Not PBE.
- Pooling R: on-path \(q=1/2\). Since \(q<2/3\), Receiver chooses d. The sender payoff is (3,2). To deter type t2 from deviating to L and obtaining 3, Receiver must choose u after L; this is optimal when off-path belief \(p>1/3\). Thus \([(R,R),(d,u),q=1/2]\) is a PBE for \(p>1/3\).
- Separating (L,R): beliefs \(p=1,q=0\), Receiver plays u after L and d after R. Type \(t_1\) gets 1 on path but deviates to R for 3. Not PBE.
- Separating (R,L): beliefs \(q=1,p=0\), Receiver plays u after R and d after L. Type \(t_1\) gets 0 on path but deviates to L for 2. Not PBE.

### Line-by-line verification

Let \(p=P(t_1\mid L)\), \(q=P(t_1\mid R)\). They are different posteriors after different messages.

**Receiver after L:**
\[
EU_R(u\mid L)=2p,\quad EU_R(d\mid L)=1-p.
\]
Thus \(u\) is optimal iff \(2p\ge1-p\), or \(p\ge1/3\). At equality Receiver is indifferent.

**Receiver after R:**
\[
EU_R(u\mid R)=q,\quad EU_R(d\mid R)=2(1-q).
\]
Thus \(u\) is optimal iff \(q\ge2(1-q)\), or \(q\ge2/3\). Do not reuse the L threshold for R.

**Pooling L:** Bayes gives \(p=1/2\); Receiver chooses \(u\). Sender payoffs are \(t_1=1,t_2=0\). Type \(t_2\) deviates to R and obtains either 1 or 2, whichever Receiver action is chosen. Pooling L cannot be sustained.

**Pooling R:** Bayes gives \(q=1/2\); Receiver chooses \(d\). Sender payoffs are \(t_1=3,t_2=2\). To deter \(t_2\) from deviating to L, Receiver must choose \(u\) after L, giving \(t_2=0\) rather than 3. This is optimal if \(p\ge1/3\). Hence pooling R is supportable with off-path belief \(p\ge1/3\). The PDF states \(p>1/3\); equality also works because Receiver may choose \(u\) when indifferent.

**Separating \((L,R)\):** Bayes gives \((p,q)=(1,0)\); Receiver chooses \((u,d)\). Type \(t_1\) gets 1 on path but 3 by deviating to R, so it deviates.

**Separating \((R,L)\):** Bayes gives \((q,p)=(1,0)\); Receiver chooses \((u,d)\) after \((R,L)\), respectively. Type \(t_1\) gets 0 on path but 2 by deviating to L, so it deviates. Neither separating candidate is a PBE.

### 추가 상세 풀이 · PBE는 belief, Receiver BR, Sender IC가 모두 필요

베이즈 신념은 서로 다른 메시지에 대해 \(p=P(t_1\mid L),q=P(t_1\mid R)\)이다. Receiver는 L 후 \(EU(u)=2p, EU(d)=1-p\)이므로 \(u\) iff \(p\ge1/3\). R 후 \(EU(u)=q,EU(d)=2(1-q)\)이므로 \(u\) iff \(q\ge2/3\).

**Pooling R 예시:** 둘 다 R이면 \(q=1/2\), Receiver는 R 후 d를 선택한다. 이때 Sender payoff는 \(t_1=3,t_2=2\). L로 이탈했을 때 Receiver가 u를 선택하도록 off-path belief \(p\ge1/3\)을 설정하면 이탈 payoff는 \(t_1=1,t_2=0\)으로 낮다. 따라서 pooling R은 지속가능하다. **\(p=1/3\)에서도** Receiver가 무차별 상태에서 u를 택하면 가능하다. 원문 수식의 \(p>1/3\)은 충분조건이고 \(\ge\)도 허용된다.

Separating (L,R)에서 \(t_1\)이 L의 보수 1 대신 R로 이탈하면 3을 얻는다. Separating (R,L)에서 \(t_1\)이 R의 보수 0 대신 L로 이탈하면 2를 얻는다. 따라서 **신념이 Bayes와 일치해도 Sender IC를 위반하면 PBE가 아니다.**


### Exam Solution
\[
EU_R(u|m)=\underbrace{2\mu_m}_{\text{u payoff if }t_1},\quad
EU_R(d|m)=\underbrace{1-\mu_m}_{\text{d payoff if }t_2}
\]
\[
u\iff\mu_m\ge1/3
\]
\[
(L,R):\ (p,q)=(1,0),\quad
\underbrace{U_{t_1}(L,u)}_1<\underbrace{U_{t_1}(R,d)}_3
\Rightarrow\text{deviation}
\]
\[
(R,L):\ (q,p)=(1,0),\quad
\underbrace{U_{t_1}(R,u)}_0<\underbrace{U_{t_1}(L,d)}_2
\Rightarrow\text{deviation}
\]
Pooling R: \(q=1/2<2/3\Rightarrow d\); off-path \(p>1/3\Rightarrow u\).

## Q5. Settlement signaling by a plaintiff

### Problem translation
Plaintiff is Strong (wins trial: payoff 3) or Weak (loses trial: payoff -1). Defendant's trial payoff is -4 if Strong wins and 0 if Weak loses. Defendant's prior probability of Strong is \(1/3\). Plaintiff offers Low settlement \(m=1\) or High \(m=2\). Defendant accepts or rejects. Acceptance gives \((m,-m)\); rejection leads to trial.

### (a) Game tree
Nature selects Strong with probability \(1/3\), Weak with probability \(2/3\). Plaintiff observes type and offers 1 or 2. Defendant observes offer only. Accept yields \((m,-m)\); Reject yields Strong \((3,-4)\), Weak \((-1,0)\).

### (b) Separating PBE
Let \(\mu=P(Strong|offer)\). Defendant accepts if:
\[
-m\ge-4\mu\iff\mu\ge m/4
\]
Thus Low is accepted if \(\mu\ge1/4\), High if \(\mu\ge1/2\).

Strong-Low/Weak-High: Defendant accepts Low, rejects High. Strong deviates to High and gets 3 instead of 1; Weak deviates to Low and gets 1 instead of -1. Not PBE.

Strong-High/Weak-Low: Defendant accepts High, rejects Low. Strong deviates to Low, is rejected and gets 3 instead of 2; Weak deviates to High and gets 2 instead of -1. Not PBE. No pure separating PBE.

### (c) Pooling PBE
Pooling High gives on-path posterior \(\mu_H=1/3\). Since \(1/3<1/2\), Defendant rejects High. Choose off-path belief \(\mu_L<1/4\), so Defendant rejects Low too. Neither type gains from deviation because either offer leads to trial.
\[
\boxed{[(High,High),(Reject,Reject),\mu_H=1/3,\mu_L<1/4]}
\]

### Line-by-line verification

Let \(\mu=P(Strong\mid offer)\). Accepting offer \(m\) gives Defendant \(-m\), regardless of Plaintiff's type. Rejecting leads to trial: Defendant gets \(-4\) against Strong and 0 against Weak:
\[
EU_D(Accept)=-m,\quad EU_D(Reject)=-4\mu.
\]
Accept iff
\[
-m\ge-4\mu\iff\mu\ge m/4.
\]
Therefore Low (\(m=1\)) is accepted for \(\mu\ge1/4\); High (\(m=2\)) is accepted for \(\mu\ge1/2\).

**Separating Strong-Low / Weak-High:** beliefs are \(\mu_L=1,\mu_H=0\); Defendant accepts Low and rejects High. Strong gets 1 but deviates to High, is rejected, and gets 3. Weak gets \(-1\) but deviates to Low and gets 1. Not PBE.

**Separating Strong-High / Weak-Low:** beliefs are \(\mu_H=1,\mu_L=0\); Defendant accepts High and rejects Low. Strong gets 2 but deviates to rejected Low and gets 3. Weak gets \(-1\) but deviates to accepted High and gets 2. Not PBE. Thus no pure separating PBE.

**Pooling High:** both types offer High, so Bayes gives
\[
\mu_H=\frac{1/3}{1/3+2/3}=1/3.
\]
For High, Accept gives \(-2\), Reject gives \(-4/3\), so Defendant rejects. On path, Strong gets 3 and Weak gets \(-1\).

After off-path Low, Defendant rejects if
\[
-4\mu_L\ge-1\iff\mu_L\le1/4.
\]
If Low is rejected, either type receives exactly its pooling payoff, so neither strictly benefits from deviating. Thus pooling High is supportable for \(\mu_L\le1/4\). The PDF states \(<1/4\); equality is also valid if Defendant chooses Reject when indifferent.

### 추가 상세 풀이 · 원고·피고의 합의금 신호게임

피고의 믿음 \(\mu=P(Strong\mid offer)\)에서 합의 \(m\) 수락 보수는 \(-m\), 재판 거절 보수는 \(-4\mu\)다.

\[
-m\ge-4\mu\Rightarrow\mu\ge m/4.
\]

Low 합의 \(m=1\)은 \(\mu\ge1/4\), High 합의 \(m=2\)는 \(\mu\ge1/2\)일 때 수락한다. 둘 다 High를 제안하면 on-path \(\mu_H=1/3\): 피고가 High를 수락할 때 \(-2\), 거절할 때 \(-4/3\). 따라서 거절. off-path Low를 받으면 \(\mu_L\le1/4\)와 **무차별시 Reject를 택하는 규칙**으로 역시 거절한다. 어느 원고 유형도 메시지 변경으로 결과를 바꾸지 못하므로 pooling PBE가 된다.

**시험 체크:** Posterior가 prior \(1/3\)과 같은 것은 실제 사용되는 **pooling High 경로**에서만 자동이다. 사용되지 않은 Low 메시지에서는 신념이 Bayes에 의해 고정되지 않지만 Receiver의 BR과 Sender의 일탈유인을 만족해야 한다.


### Exam Solution
\[
\underbrace{EU_D(Accept)}_{-m}\ge\underbrace{EU_D(Reject)}_{-4\mu}
\iff\underbrace{\mu}_{P(Strong|offer)}\ge m/4
\]
\[
Low:\mu\ge1/4,\quad High:\mu\ge1/2
\]
\[
\mu_H=1/3<1/2\Rightarrow Reject\ High,\quad
\mu_L<1/4\Rightarrow Reject\ Low
\]
\[
\boxed{\text{Pooling High PBE; no pure separating PBE}}
\]
