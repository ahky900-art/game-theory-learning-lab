# Homework 4 — 4 problems · Line-by-line (2026-12-16)
기준: 대시보드 HW4의 11쪽 제출 풀이를 대조하여 독립 검산. 주문량과 실제 판매량, 공급망 조정 및 개별 참여조건의 차이를 구별한다.

## Q1. Limited buyback / newsvendor

### Full Solution

**문제 (답안 pp.1–3):** 도매가격 \(w\), 소매가격 \(p\), 제조원가 \(c_S\), 소매 취급비 \(c_R\), 주문량 \(q\), 수요확률변수 \(X\), 누적분포 \(F\), 밀도 \(f=F'\), 잔존가치 0. 공급자가 팔리지 않은 물량 중 최대 \(\delta q\)개까지 \(w+c_R\)씩 환급한다 (\(0\le\delta\le1\)). 비용 계산은 제출 답안의 **잔여 재고에 취급비를 부과하는 구조**를 먼저 따른다. 전량 취급비 구조는 아래 비교 참조.

#### (a-1) 판매량과 잔여량을 확률변수로 정의

\[
\text{actual sales}=\min(q,X),\qquad
\text{leftover}=(q-X)^+=\max(q-X,0).
\]
예: q=100, X=70이면 판매 70, 재고 30. X=140이면 판매 100, 재고 0.

\[
\begin{aligned}
S(q)&=E[\min(q,X)]\\
&=\int_0^q xf(x)\,dx+\int_q^\infty qf(x)\,dx\\
&=\int_0^q xf(x)\,dx+q[1-F(q)].
\end{aligned}
\]
수요가 q 이하면 x개만 판매, q보다 많으면 주문한 q개 전부 판매한다.
\[
I(q)=E[(q-X)^+]=\int_0^q(q-x)f(x)\,dx=q-S(q).
\]

#### (a-2) 보상 대상 수량: 범위를 세 부분으로 나눈다

실제 보상수량 \(C_X(q)=\min\{(q-X)^+,\delta q\}\). \(q-X=\delta q\)인 경계는 \(X=(1-\delta)q\). \(a=(1-\delta)q\)로 정의.

| 수요 x | 남은 수량 | 보상 수량 |
|---|---:|---:|
| \(0\le x<a\) | \(q-x>\delta q\) | \(\delta q\) |
| \(a\le x<q\) | \(0<q-x\le\delta q\) | \(q-x\) |
| \(x\ge q\) | 0 | 0 |

예를 들어 q=100, δ=.2일 때 x<80이면 환급 20개, x=90이면 10개, x≥100이면 0개.
\[
\begin{aligned}
C(q)&=E[C_X(q)]\\
&=\int_0^a\delta q f(x)\,dx+\int_a^q(q-x)f(x)\,dx\\
&=\delta qF(a)+q[F(q)-F(a)]-\int_a^q xf(x)\,dx.
\end{aligned}
\]

부분적분 \(\int_a^q(q-x)dF(x)=[(q-x)F(x)]_a^q+\int_a^q F(x)dx\).
\[
\begin{aligned}
C(q)&=\delta qF(a)-(q-a)F(a)+\int_a^qF(x)\,dx\\
&=\delta qF(a)-\delta qF(a)+\int_a^qF(x)\,dx\\
&=\boxed{\int_{(1-\delta)q}^{q}F(x)\,dx}.
\end{aligned}
\]
실제 재고를 먼저 min으로 제한한 뒤 기대값을 구한다. 기대재고 \(I(q)\)와 \(\delta q\)의 min을 취하면 일반적으로 같은 값이 아니다.

#### (b-1) Retailer의 이윤식 (제출 답안의 비용 가정)

\[
\boxed{\pi_R(q)=\underbrace{pS(q)}_{\text{판매수익}}+\underbrace{(w+c_R)C(q)}_{\text{환급}}-\underbrace{c_R I(q)}_{\text{잔여 재고 취급비}}-\underbrace{wq}_{\text{구매비용}}}.
\]
고정된 계약 \(w,\delta\) 아래 소매자가 \(q\)를 선택하므로 FOC에서는 w와 δ를 상수로 취급한다.

#### (b-2) 적분항 하나씩 미분 (Leibniz rule)

\[
\begin{aligned}
S'(q)&=qf(q)+[1-F(q)]-qf(q)\\
&=1-F(q).
\end{aligned}
\]
한 단위 주문을 더할 때 판매될 확률.
\[
I'(q)=1-S'(q)=F(q).
\]
한 단위 주문을 더할 때 재고로 남을 확률.

하한 \(a(q)=(1-\delta)q,\ a'(q)=1-\delta\).
\[
\begin{aligned}
C'(q)&=\frac{d}{dq}\left[\delta qF(a)+\int_a^q(q-x)f(x)\,dx\right]\\
&=\delta F(a)+\delta q f(a)(1-\delta)\\
&\quad+\int_a^q f(x)dx+(q-q)f(q)-(q-a)f(a)(1-\delta)\\
&=\delta F(a)+\delta qf(a)(1-\delta)\\
&\quad+F(q)-F(a)-\delta qf(a)(1-\delta)\\
&=\boxed{F(q)-(1-\delta)F(a)}.
\end{aligned}
\]
두 밀도항이 같은 크기로 소거되므로 F만 남는다.

#### (b-3) FOC에서 목표 주문량 \(q^*\)를 유도하는 도매가 풀기

\[
\begin{aligned}
0=\pi_R'(q^*)&=p[1-F(q^*)]+(w+c_R)C'(q^*)-c_RF(q^*)-w\\
&=p(1-F)+wC'+c_RC'-c_RF-w.
\end{aligned}
\]
w 항을 왼쪽으로 이동:
\[
\begin{aligned}
w(1-C')&=p(1-F)+c_R(C'-F)\\
&=p[1-F(q^*)]-c_R(1-\delta)F(a^*).
\end{aligned}
\]
\[
1-C'=1-F(q^*)+(1-\delta)F(a^*),\qquad a^*=(1-\delta)q^*.
\]
\[
\boxed{w^*=\frac{p[1-F(q^*)]-c_R(1-\delta)F((1-\delta)q^*)}{1-F(q^*)+(1-\delta)F((1-\delta)q^*)}}.
\]
동치식:
\[
w^*+c_R=\frac{(p+c_R)[1-F(q^*)]}{1-F(q^*)+(1-\delta)F(a^*)}.
\]
분모가 양수이고 계약 가격의 허용범위(예: \(w^*\ge0\))를 만족하는지 확인한다.

**비용모형 주의:** 문제의 unit handling cost를 주문량 전체에 부과하면 \(\pi_R=pS+(w+c_R)C-(w+c_R)q\). 이 경우 \(w^*+c_R=p[1-F]/(1-C')\)가 된다. 본 대시보드 HW4는 위의 잔량 비용 가정으로 제출 답안을 대조하고, HW2의 전량 비용 공식과 섞지 않는다. 교재에서 비용 범위를 명시하면 그 정의에 맞춘다.

#### (c) SOC와 전역최적성

\[
\begin{aligned}
S''&=-f(q),\quad I''=f(q),\\
C''&=f(q)-(1-\delta)^2f((1-\delta)q),\\
\pi_R''&=-pf(q)+(w+c_R)[f(q)-(1-\delta)^2f(a)]-c_Rf(q)\\
&=\boxed{(w-p)f(q)-(w+c_R)(1-\delta)^2f(a)}.
\end{aligned}
\]
\(p>w,\ w+c_R\ge0,\ f(q)>0\)이면 음수. 전체 정의역에서 오목이면 FOC의 해가 전역 최적해이며, strict concavity이면 유일하다. FOC만 0인 것은 최대를 보장하지 않는다. q≥0 및 분포 지지집합 끝의 경계해도 점검.

#### (d) \(\delta\) 증가가 소매 이익에 미치는 영향

고정 w, q에서
\[
\frac{\partial C}{\partial\delta}
=-F((1-\delta)q)\frac{\partial[(1-\delta)q]}{\partial\delta}
=qF(a)\ge0.
\]
\[
\frac{\partial\pi_R}{\partial\delta}
=(w+c_R)qF(a)\ge0
\]
(\(w+c_R\ge0\) 가정). 따라서 동일 w라면 re-optimization한 최대이익도 감소하지 않는다.

그러나 b의 계약처럼 δ와 동시에 \(w=w^*(q^*,\delta)\)도 변경하면:
\[
\frac{d\pi_R}{d\delta}=(w+c_R)q^*F(a^*)-(q^*-C)\frac{dw^*}{d\delta}.
\]
환급 확대는 플러스, 도매가 상승은 마이너스. 이때 이익 증가를 자동 단정할 수 없다. 예: 수요 Uniform(0,100), q*=50, p=10, c_R=0이면 δ=0에서 w=5, 이윤 125. δ=1에서 w=10, 이윤 0(경계의 약한 최적)이다. 원 답안의 단순 증가 주장에 필요한 추가 조건을 명시했다.

### Exam Solution

\[
S'=1-F(q),\quad I'=F(q),\quad
C=\int_{(1-\delta)q}^q F(x)dx,\quad C'=F(q)-(1-\delta)F((1-\delta)q).
\]
\[
\pi_R=pS+(w+c_R)C-c_RI-wq.
\]
\[
w^*=\frac{p(1-F)-c_R(1-\delta)F((1-\delta)q)}{1-F+(1-\delta)F((1-\delta)q)}.
\]
\[
\pi_R''=(w-p)f(q)-(w+c_R)(1-\delta)^2f((1-\delta)q)\le0.
\]
고정 w에서 δ↑ 이익 비감소, w 동시 변화 시 불확실.

## Q2. Sandwich / two-part tariff

### Full Solution

**문제 (답안 pp.3–6):** 역수요 \(P(q)=15-q/400\) 달러, 소매 판매원가 2, 공급 제조원가 1.5. 도매가 \(w\)는 체인 내부 이전가격이다. 중앙집중과 분산 의사결정을 비교하고 고정 수수료 및 revenue-sharing 계약을 평가한다. P≥0인 범위를 사용하며 아래 해는 모두 내부해다.

#### (a) Centralized supply chain (CSC): 가격·수량

체인 전체 실제 한계원가 \(2+1.5=3.5\). 내부 도매거래는 소매 지출이자 공급 수입이라 상쇄된다.
\[
\begin{aligned}
\pi_C(q)&=(P(q)-2-1.5)q\\
&=(15-q/400-3.5)q\\
&=11.5q-\frac{q^2}{400}.
\end{aligned}
\]
\[
\pi_C'=11.5-\frac{2q}{400}=11.5-\frac q{200}=0.
\]
\[
q_C=11.5(200)=2300,\quad
\pi_C''=-1/200<0.
\]
\[
\boxed{P_C=15-2300/400=15-5.75=9.25}.
\]

#### (b) CSC 이익 계산

\[
\pi_C=(9.25-3.5)\cdot2300
=5.75\cdot2300=\boxed{13,225}.
\]

#### (c-1) Decentralized (DSC): retailer best response

공급자가 w를 먼저 정하는 Stackelberg 계약. 소매업자는 w를 주어진 상수로 보고 q 선택.
\[
\begin{aligned}
\pi_R(q;w)&=(P(q)-w-2)q\\
&=(13-w)q-q^2/400,\\
\partial_q\pi_R&=13-w-q/200=0,\\
q(w)&=\max\{0,200(13-w)\}.
\end{aligned}
\]
SOC \(-1/200<0\). \(w\ge13\)이면 소매가 최적수량 0, 이 구간에서 공급자 이익도 0.

#### (c-2) Supplier 최적 도매가격 ← 소매 BR 대입

\[
\begin{aligned}
\pi_S(w)&=(w-1.5)q(w)\\
&=200(w-1.5)(13-w)\\
&=200(13w-w^2-19.5+1.5w)\\
&=200(-w^2+14.5w-19.5).
\end{aligned}
\]
\[
\pi_S'=200(-2w+14.5)=0\Rightarrow
w_D=7.25,\quad\pi_S''=-400<0.
\]
\[
q_D=200(13-7.25)=200(5.75)=1150.
\]
\[
P_D=15-1150/400=\boxed{12.125}.
\]
중앙집중 대비 가격은 높고 판매량은 절반. 각 회사가 마진을 따로 붙이는 double marginalization이다.

#### (d) 개별 이익, 총이익, 효율

\[
\begin{aligned}
\pi_R^D&=(12.125-7.25-2)1150\\
&=2.875\cdot1150=\boxed{3306.25};\\
\pi_S^D&=(7.25-1.5)1150=5.75\cdot1150=\boxed{6612.50};\\
\Pi_D&=9918.75.
\end{aligned}
\]
\[
\Delta\Pi=13225-9918.75=3306.25,\quad
\eta=9918.75/13225=\boxed{75\%}.
\]

| 모형 | 주문량 | 소매가격 | 판매 전체이익 |
|---|---:|---:|---:|
| CSC | 2300 | 9.25 | 13225 |
| DSC | 1150 | 12.125 | 9918.75 |

#### (e-1) Two-part tariff: coordination

고정 수수료 \(T\) (문제의 F)를 소매에서 공급자에게 지불.
\[
\pi_R=(P-w-2)q-T.
\]
\(T\)는 q와 무관하므로 미분하면 0.
\[
\pi_R'=13-w-q/200=0,\quad q=200(13-w).
\]
목표 \(q=q_C=2300\):
\[
200(13-w)=2300\Rightarrow13-w=11.5\Rightarrow\boxed{w=1.5=c_S}.
\]
즉 unit 조달 가격을 실제 제조비로 맞춰 소매 의사결정의 한계비용을 CSC와 동일하게 한다.

#### (e-2) 참여제약(Individual Rationality)을 각각 적용

\[
\pi_R^T=(9.25-1.5-2)2300-T=13225-T.
\]
\[
\pi_S^T=(1.5-1.5)2300+T=T.
\]

공급자 IR: \(T\ge6612.50\).

소매자 IR: \(13225-T\ge3306.25\Rightarrow T\le9918.75\).

\[
\boxed{6612.50\le T\le9918.75}.
\]
예: T=8000이면 공급 8000>6612.5, 소매 5225>3306.25, 총13225. 양측의 이익 개선과 수량 조정이 동시에 가능하다.

#### (f-1) 고정료 7000 + 총매출의 25%를 공급자에 지급

소매 몫 \(\phi=0.75\), w=1.50, T=7000.
\[
\begin{aligned}
\pi_R(q)&=.75P(q)q-(1.5+2)q-7000\\
&=.75(15q-q^2/400)-3.5q-7000\\
&=11.25q-.001875q^2-3.5q-7000\\
&=7.75q-.001875q^2-7000.
\end{aligned}
\]
\[
\pi_R'=7.75-.00375q=0\Rightarrow q=\frac{7.75}{.00375}
=\boxed{2066.6667}.
\]
\[
\pi_R''=-.00375<0,\quad P=15-2066.6667/400=9.83333.
\]
중간 값을 반올림하지 않고 이윤 계산:
\[
\begin{aligned}
\pi_R&=.75(9.833333\ldots)(2066.666667\ldots)-3.5(2066.666667\ldots)-7000\\
&=\boxed{1008.33};\\
\pi_S&=(w-1.5)q+.25Pq+7000\\
&=.25(9.833333\ldots)(2066.666667\ldots)+7000
=\boxed{12080.56}.
\end{aligned}
\]
\[
\Pi=13088.89,\quad\eta=13088.89/13225\approx98.97\%.
\]
원 답안의 9.83, 2066.67 조기 반올림 결과와 수 달러 차이가 발생한다. 여기서는 마지막에만 반올림했다.

소매 IR: 1008.33<3306.25 → 거절. 수량도 2066.67≠2300이어서 조정 실패. 총이익의 개선만으로 수락 및 최적수량을 보장하지 않는다.

### Exam Solution

\[
q_C=200(15-3.5)=2300,\quad P_C=9.25,\quad\Pi_C=13225.
\]
\[
q(w)=200(13-w),\quad \pi_S=(w-1.5)q(w)
\Rightarrow w_D=7.25,\ q_D=1150.
\]
\[
\pi_R^D=3306.25,\ \pi_S^D=6612.5,\ \eta=0.75.
\]
\[
w=c_S=1.5,\quad 6612.5\le T\le9918.75.
\]
25% share + 7000: q=2066.67; retailer 1008.33; supplier 12080.56. IR 및 coordination 실패.

## Q3. Hotdog / revenue sharing

### Full Solution

**문제 (답안 pp.6–10):** 경기장 수요 \(0\le X\le100,\ f(x)=2x/100^2\), 판매가 2450원, 도매 500원, 제조원가 200원, 잔존가치 50원, 고정 허가비 100000원. 제출 답안과 동일하게 제조/도매 비용은 모든 주문수량 q에 발생하고 수익배분은 판매+잔존가치를 대상으로 가정한다. 실제 문장 "sold"를 엄밀히 판매수량 비용으로 해석하는 다른 모델이라면 수식이 달라진다.

#### (a-1) 분포 확인과 예상 판매량 적분

\[
\int_0^{100}2x/10000\,dx=[x^2/10000]_0^{100}=1.
\]
\[
F(q)=\int_0^q\frac{2x}{10000}\,dx=\frac{q^2}{10000}\quad(0\le q\le100).
\]
\[
\begin{aligned}
S(q)&=E[\min(q,X)]\\
&=\int_0^q x\frac{2x}{10000}dx+q[1-F(q)]\\
&=\frac{2}{10000}\frac{q^3}{3}+q\left(1-\frac{q^2}{10000}\right)\\
&=\frac{2q^3}{30000}+q-\frac{3q^3}{30000}\\
&=\boxed{q-q^3/30000}.
\end{aligned}
\]
\[
I(q)=q-S(q)=\boxed{q^3/30000}.
\]
확인: q=100이면 판매 기대값 66.67, 잔량 33.33. q>100에서는 판매가 더 늘지 않으며 \(p>w>v,\ c>v\)이므로 최적해가 100을 초과하지 않는다.

공통 판매+잔존 수익:
\[
\begin{aligned}
G(q)&=2450S+50I\\
&=2450q-\frac{2450q^3}{30000}+\frac{50q^3}{30000}\\
&=2450q-\frac{2400q^3}{30000}\\
&=2450q-0.08q^3.
\end{aligned}
\]

#### (a-2) DSC 소매 최적 주문량

\[
\begin{aligned}
\pi_R^D(q)&=G(q)-500q-100000\\
&=1950q-0.08q^3-100000,\\
\frac{d\pi_R^D}{dq}&=1950-0.24q^2=0,\\
q^2&=1950/0.24=8125,\\
q_D&=\boxed{90.1387819}.
\end{aligned}
\]
SOC \(-0.48q<0\) (q>0). 고정 허가비는 미분하면 0이지만 최종 이익에는 반드시 포함한다.

Critical fractile 검산:
\[
F(q_D)=\frac{p-w}{p-v}=\frac{2450-500}{2450-50}=\frac{1950}{2400}=0.8125.
\]
\[
q_D=100\sqrt{.8125}=90.1388.
\]
대입:
\[
\begin{aligned}
S(q_D)&=65.7262,\quad I(q_D)=24.4126,\\
\pi_R^D&=1950(90.1388)-.08(90.1388)^3-100000\\
&=\boxed{17180.42\text{원}},\\
\pi_S^D&=(500-200)(90.1387819)=\boxed{27041.63\text{원}},\\
\Pi_D&=\boxed{44222.05\text{원}}.
\end{aligned}
\]

#### (b) CSC 최적 주문량

\[
\pi_C(q)=G(q)-200q-100000
=2250q-.08q^3-100000.
\]
\[
2250-.24q^2=0\Rightarrow
q^2=9375\Rightarrow\boxed{q_C=96.8245837}.
\]
\[
F(q_C)=(2450-200)/(2450-50)=.9375.
\]
\[
S(q_C)=66.5669,\quad I(q_C)=30.2577,
\quad G(q_C)=164601.79.
\]
\[
\Pi_C=164601.79-200(96.8245837)-100000
=\boxed{45236.88\text{원}}.
\]
DSC 효율 \(44222.05/45236.88\approx97.76\%\). 체인이 통합되면 실제 원가 200으로 최적수량을 정하므로 주문량이 증가한다.

#### (c-1) 30% revenue share, 도매가는 1/5로 인하

제조자 몫 30%, 소매자 몫 \(\phi=0.7\). 새로운 도매가 \(w'=500/5=100\).
\[
\begin{aligned}
\pi_R^{RS}&=\phi G(q)-w'q-100000\\
&=.7(2450q-.08q^3)-100q-100000\\
&=(1715-100)q-.056q^3-100000\\
&=1615q-.056q^3-100000.
\end{aligned}
\]
\[
\pi_R'=1615-.168q^2=0,\quad
q^2=9613.095238,\quad
\boxed{q_{RS}=98.04639}.
\]
SOC \(-.336q<0\).
\[
\begin{aligned}
\pi_R&=.7(164811.3183)-100(98.04639)-100000\\
&=\boxed{5563.28},\\
\pi_S&=(100-200)(98.04639)+.3(164811.3183)\\
&=\boxed{39638.76},\\
\Pi_{RS}&=\boxed{45202.04}.
\end{aligned}
\]

비교: q=98.05>96.82로 과도 주문(정확한 조정 실패). 총이익은 늘었으나 소매이익 5563.28<17180.42이므로 참여제약 위반. 수량이 비슷하고 효율 99.92%인 것과 efficiency=1은 구별한다.

#### (d-1) w'=50일 때 조정하는 revenue share를 정확히 유도

일반식:
\[
\pi_R=\phi(2450q-.08q^3)-w'q-F_0.
\]
\[
\pi_R'=\phi(2450-.24q^2)-w'=0
\Rightarrow q^2=\frac{2450-w'/\phi}{.24}.
\]
중앙집중 FOC
\[
2450-.24q_C^2-c=0,\quad c=200.
\]
조정은 두 식이 **같은 q**를 유도할 조건:
\[
2450-w'/\phi=2450-c\Rightarrow
\frac{w'}{\phi}=c\Rightarrow\boxed{w'=\phi c}.
\]
\[
w'=50\Rightarrow\boxed{\phi=50/200=.25}.
\]
즉 학생이 임의로 수익 배분율을 바꿔 IR 범위를 찾으면, 더 이상 동일한 수량이 나오지 않는다.

#### (d-2) 조정은 되지만 참여 가능한가?

조정 q=96.8245837, \(G=164601.7922\) 대입:
\[
\begin{aligned}
\pi_R^{RS}&=.25G-50q_C-100000\\
&=41150.4481-4841.2292-100000\\
&=\boxed{-63690.78},\\
\pi_S^{RS}&=(50-200)q_C+.75G\\
&=-14523.6875+123451.3442\\
&=\boxed{108927.66}.
\end{aligned}
\]
공급·소매 총합=45236.88로 CSC와 같지만 소매 IR을 충족하지 않는다.

**추가 계약으로 가능한 개선:** 공급자가 소매자에게 고정 보상 \(T\)를 지급하면 고정 이전금이라 주문량 FOC는 변하지 않는다.
\[
-63690.78+T\ge17180.42\Rightarrow T\ge80871.20.
\]
\[
108927.66-T\ge27041.63\Rightarrow T\le81886.02.
\]
\[
\boxed{80871.20\le T\le81886.02\text{원}}.
\]
이 fixed transfer가 허용되는 별도 계약이라면 조정과 양측 IR을 동시에 실현할 수 있다. 문제의 순수 revenue-sharing만으로는 불가. 원 제출 답안의 IR에서 도출한 \(\phi\) 범위와 조정조건 \(\phi=.25\)를 동시에 만족할 수 없다는 점을 명시했다.

| 방식 | q | 소매 이익 | 공급이익 | 총이익 |
|---|---:|---:|---:|---:|
| DSC | 90.14 | 17180.42 | 27041.63 | 44222.05 |
| CSC | 96.82 | 통합 | 통합 | 45236.88 |
| RS(.7,100) | 98.05 | 5563.28 | 39638.76 | 45202.04 |
| RS(.25,50) | 96.82 | -63690.78 | 108927.66 | 45236.88 |

연속 주문량으로 도출했으며, 개별 핫도그가 정수인 실제 주문은 인접 정수 후보(90/91, 96/97 등)의 목적함수를 비교해야 한다.

### Exam Solution

\[
F(q)=q^2/10^4,\ S=q-q^3/30000,\ I=q^3/30000.
\]
\[
G=2450q-.08q^3,\ q_D=\sqrt{1950/.24}=90.14,\quad q_C=\sqrt{2250/.24}=96.82.
\]
\[
\pi_R^D=17180.42,\ \pi_S^D=27041.63,\ \Pi_C=45236.88.
\]
\[
q_{RS}=\sqrt{1615/.168}=98.05;\quad w'=\phi c\Rightarrow\phi=.25\ (w'=50).
\]
정확한 수량 조정은 가능하지만 소매 IR 실패. 추가 고정 보상 80871.20~81886.02원이면 양자 수락 가능.

## Q4. Sales rebate contract

### Full Solution

**문제 (답안 pp.10–11):** 주문 단가는 w, 실제 판매량 중 threshold \(t\)를 넘긴 단위에 대해 공급자가 단위당 rebate \(r\ge0\) 지급. 소매가격 p, 잔존가치 v, 제조원가 c (\(p>c>v\))인 newsvendor로 가정한다. 효율 1 및 양측 자발적 참여 조건을 구한다.

#### Step 1 — 실제 판매 보너스의 기대값

핵심: 기준은 주문량 q가 아니라 **실제로 팔린 물량** \(Y=\min(q,X)\)이다.
\[
B(q)=E[(Y-t)^+]=E[(\min(q,X)-t)^+].
\]
q≤t이면 아무리 수요가 커도 Y≤t, 따라서 B=0.

q>t이면 수요 x가 t 이하인 때 0, t<x<q이면 x−t개, x≥q이면 q−t개.
\[
\begin{aligned}
B(q)&=\int_0^t0f(x)dx+\int_t^q(x-t)f(x)dx+\int_q^\infty(q-t)f(x)dx\\
&=\int_t^q(x-t)f(x)dx+(q-t)[1-F(q)]\\
&=\int_t^q[1-F(x)]dx.
\end{aligned}
\]
예: q=100, t=70이면 x=60일 때 rebate 0, x=90이면 20r, x=120이면 30r. 단순히 \(r(q-t)\)를 지급하는 주문량 기준 계약과 값이 다르다.

#### Step 2 — 소매 보수와 FOC (구간별)

\[
\pi_R=pS(q)+vI(q)-wq+rB(q).
\]
\[
S'=1-F(q),\quad I'=F(q).
\]
q>t에서:
\[
\begin{aligned}
B'(q)&=(q-t)f(q)+[1-F(q)]-(q-t)f(q)\\
&=1-F(q).
\end{aligned}
\]
\[
\begin{aligned}
\pi_R'(q)&=p(1-F)+vF-w+r(1-F)\\
&=(p-v+r)(1-F)+v-w.
\end{aligned}
\]
q<t에서는 B=0:
\[
\pi_R'=(p-v)(1-F)+v-w.
\]

따라서 내부 FOC의 해는
\[
\begin{cases}
F(q_0)=\frac{p-w}{p-v},&q_0<t,\\
F(q_1)=\frac{p+r-w}{p-v+r},&q_1>t.
\end{cases}
\]
각 구간의 SOC는 \(-(p-v)f(q)\) 및 \(-(p-v+r)f(q)\), 즉 해당 구간에서 오목. 그러나 t에서 도함수가 \(r[1-F(t)]\)만큼 위로 뛰므로 **전체 함수는 전역 오목이 아닐 수 있다**.

#### Step 3 — 중앙집중 최적점

\[
\Pi_C=pS+vI-cq.
\]
\[
\Pi_C'=p(1-F)+vF-c=(p-v)(1-F)+v-c=0.
\]
\[
1-F(q_C)=\frac{c-v}{p-v},\quad \boxed{F(q_C)=\frac{p-c}{p-v}}.
\]
전체 이윤은 내부 거래 w와 rebate가 상쇄되므로 \(\pi_S+\pi_R=\Pi_C(q)\).

#### Step 4 — 수량 조정 (efficiency=1) 조건

**Case A: 목표 q_C<t**. 보너스 미발생 구간:
\[
(p-v)(1-F(q_C))+v-w=c-w=0\Rightarrow w=c.
\]
따라서 공급자 보수 0 (다른 보전금 없음), 공급자의 기존 이익이 양수이면 공급 IR 실패. 높은 주문량 구간으로 일탈하지 않는지 역시 검사한다.

**Case B: 목표 q_C>t**. 소매 FOC에 중앙 조건 대입:
\[
\begin{aligned}
0&=(p-v+r)(1-F(q_C))+v-w\\
&=(p-v)(1-F(q_C))+v-w+r(1-F(q_C))\\
&=c-w+r(1-F(q_C)).
\end{aligned}
\]
\[
\boxed{w=c+r(1-F(q_C))=c+r\frac{c-v}{p-v}}.
\]

이는 해당 구간의 marginal incentive가 일치하는 조건이다. \(q_C=t\)에서는 kink의 좌우 미분을 검사한다. r>0이고 \(1-F(t)>0\)라면 도함수의 양의 점프 때문에 일반적으로 그 점 자체가 국소 최대가 될 수 없다.

#### Step 5 — 전역 BR 검증 (중요)

모든 후보를 비교한다.
1. q=0, q=t, 수요 지지집합의 끝(유한할 때).
2. q<t 구간에서 \(F(q_0)=(p-w)/(p-v)\)를 만족하는 후보가 구간 안에 있는지.
3. q>t 구간에서 \(F(q_1)=(p+r-w)/(p-v+r)\)를 만족하는 후보가 구간 안에 있는지.
4. \(\pi_R(q_C)\ge \pi_R(q)\)가 모든 후보에 성립해야 q_C가 전역 BR이다. 동률이면 tie-breaking까지 확인한다.

#### Step 6 — 양측 IR: 수량과 이윤분배가 별개

공급자 이익:
\[
\pi_S=(w-c)q-rB(q).
\]
조정 가격 대입 후 q_C에서:
\[
\begin{aligned}
\pi_S(q_C)&=r(1-F(q_C))q_C-rB(q_C)\\
&=\boxed{r[(1-F(q_C))q_C-B(q_C)]}.
\end{aligned}
\]
\[
\pi_R(q_C)=\Pi_C(q_C)-\pi_S(q_C).
\]
기존 도매가 계약에서 이윤이 \(\pi_R^0,\pi_S^0\)일 때:
\[
\begin{aligned}
\pi_S(q_C)&\ge\pi_S^0,\\
\Pi_C(q_C)-\pi_S(q_C)&\ge\pi_R^0.
\end{aligned}
\]
\[
\boxed{\pi_S^0\le r[(1-F(q_C))q_C-B(q_C)]\le\Pi_C(q_C)-\pi_R^0}.
\]
이 범위와 전역 BR 검사를 함께 만족하는 t,r가 존재하면 자발적 조정 가능하다. 구체적 수요분포, 기존 도매가·외부선택이 없으므로 특정 숫자나 항상 가능/항상 불가를 단정하지 않는다.

**간단 검산 예시 (설명용):** Uniform(0,100), p=10,c=4,v=0 → q_C=60, \(1-F(q_C)=.4\). t=50,r=2라면 w=4.8. \(B(60)=\int_{50}^{60}(1-x/100)dx=4.5\), 공급 이익 \((4.8-4)60-2(4.5)=39\). \(\Pi_C(60)=180\), 소매 이익 141. 저구간 최적 후보는 \(q_0=52\)로 q<t 조건을 위반하므로 q=t=50과 q=60을 비교한다. \(\pi_R(50)=10(37.5)-4.8(50)=135 <141\) → q=60 전역 BR. 예컨대 기존 이익이 각각 소매 120, 공급 35라면 두 IR도 만족한다(설명용 외부선택 가정).

#### Step 7 — 원 답안의 order rebate식과 명확히 구분

제출 답안의 \(r(q-t)\)는 주문량 q가 t를 넘은 물량에 대한 보너스로 해석할 때만 성립. 그때는 \(\pi_R'=(p-v)(1-F)+v-w+r\), 조정 \(w=c+r\), 공급이익 \(rt\). 하지만 이번 **실제 판매** 계약에서는 \(B'(q)=1-F(q)\)가 추가되므로 조정식이 다르다. 어떤 계약인지 읽고 식을 선택하는 것이 핵심이다.

### Exam Solution

\[
B(q)=0\ (q\le t),\quad B(q)=\int_t^q(1-F(x))dx\ (q>t).
\]
\[
\pi_R=pS+vI-wq+rB,\quad
\pi_S=(w-c)q-rB.
\]
\[
F(q_C)=\frac{p-c}{p-v};\quad
w=c+r(1-F(q_C))\quad(q_C>t).
\]
\[
\pi_S^0\le r[(1-F(q_C))q_C-B(q_C)]\le\Pi_C(q_C)-\pi_R^0.
\]
SOC 구간별 확인 + 전역 후보 비교 + 양측 IR. 주문 기준 rebate와 혼동 금지.
