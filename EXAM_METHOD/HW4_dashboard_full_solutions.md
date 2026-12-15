# Homework 4 — Dashboard original 4 problems

## Q1. Limited buyback / newsvendor

### Full Solution

#### (a) Expected compensated units
$S(q)=E[\min(q,X)]$
$=\int_0^q xf(x)dx+\int_q^\infty qf(x)dx$
$=\int_0^q xf(x)dx+q[1-F(q)]$
$I(q)=q-S(q)$
환급 수량은 수요가 낮으면 δq, 중간이면 q−X, 높으면 0이다. 경계는 q−X=δq에서 X=(1−δ)q.
$C(q)=\delta qF((1-\delta)q)+\int_{(1-\delta)q}^q(q-x)f(x)dx$
#### (b) Retailer optimization
$\pi_R=\underbrace{pS}_{\text{Sales}}+\underbrace{(w+c_R)C}_{\text{Refund}}-\underbrace{c_R I}_{\text{Handling}}-\underbrace{wq}_{\text{Purchase}}$
제출 답안처럼 잔량에 handling cost를 부과한다고 가정한다.
$S'=qf(q)+1-F(q)-qf(q)=1-F(q)$
$I'=1-S'=F(q)$
$C'=F(q)-(1-\delta)F((1-\delta)q)$
$pS'+(w+c_R)C'-c_RI'-w=0$
$w(1-C')=pS'+c_R(C'-I')$
$w=\frac{p[1-F(q)]-c_R(1-\delta)F((1-\delta)q)}{1-F(q)+(1-\delta)F((1-\delta)q)}$
#### (c) SOC
$\pi_R''=(w-p)f(q)-(w+c_R)(1-\delta)^2f((1-\delta)q)$
w<p, w+c_R≥0이면 비양수다. 엄격한 오목성 또는 경계 검사가 필요하다.
#### (d) Refund generosity
고정 w에서는 δ 증가가 환급 수량을 늘려 최적 이윤을 감소시키지 않는다. w도 조정한다면 이 결론은 자동으로 성립하지 않는다.

### 심화 검산 · Limited buyback 적분과 취급비 가정
보상 수량은 \(\min((q-X)^+,\delta q)\). \(X<(1-\delta)q\)이면 \(\delta q\), \((1-\delta)q\le X<q\)이면 \(q-X\), \(X\ge q\)이면 0이다.
\[
E[C]=\delta q F((1-\delta)q)+\int_{(1-\delta)q}^q(q-x)f(x)dx
=\int_{(1-\delta)q}^qF(x)dx.
\]
따라서 Leibniz rule로
\[
C_q=F(q)-(1-\delta)F((1-\delta)q).
\]
**중요:** 기존 HW4는 취급비를 *남은 재고*에 부과하는 \(-c_R I(q)\) 구조를 채택했다. HW2 Q6의 *주문량 전부*에 부과하는 \(-(w+c_R)q\)와 비용구조가 다르므로 두 최적 도매가식을 혼용하면 안 된다. HW4 식에서
\[
\pi_R=pS+(w+c_R)C-c_RI-wq
\]
를 미분하면 \(p(1-F)+(w+c_R)C_q-c_RF-w=0\). 위 식을 풀어 \(w\)를 구한다. **정확한 비용부담 범위가 다른 것**이지 단순 표기 차이가 아니다.


### Exam Solution

$C'=F(q)-(1-\delta)F((1-\delta)q)$
$w=[p(1-F)+c_R(C'-F)]/(1-C')$
FOC + concavity + boundary check. δ increases profit at fixed w.

## Q2. Sandwich / two-part tariff

### Full Solution

#### (a) Centralized quantity
$\max_{q\ge0}\pi_C=(15-q/400-2-1.5)q$
$=11.5q-q^2/400$
$\pi_C'=11.5-2q/400=0$
$q=11.5(200)=2300$
$p=15-2300/400=9.25$
#### (b) Centralized profit
$\pi_C=(9.25-3.5)2300=13225$
#### (c) Decentralized equilibrium
$\pi_R=(15-q/400-w-2)q$
$=(13-w)q-q^2/400$
$13-w-q/200=0\Rightarrow q(w)=200(13-w)$
$\pi_S=(w-1.5)200(13-w)$
$=200(-w^2+14.5w-19.5)$
$200(-2w+14.5)=0\Rightarrow w=7.25$
$q=200(5.75)=1150,\quad p=12.125$
#### (d) Profit comparison
$\pi_R=(12.125-7.25-2)1150=3306.25$
$\pi_S=(7.25-1.5)1150=6612.5$
$\pi_R+\pi_S=9918.75$
#### (e) Two-part tariff
w=1.5 restores q=2300. Fixed fee T does not affect FOC.
$13225-T\ge3306.25,\quad T\ge6612.5$
$6612.5\le T\le9918.75$
#### (f) Revenue sharing
$\pi_R=.75(15-q/400)q-3.5q-7000$
$=7.75q-.001875q^2-7000$
$7.75-.00375q=0\Rightarrow q=2066.6667$
$p=9.833333,\quad \pi_R\approx1008.33$
$\pi_S=.25pq+7000\approx12080.56$
소매업체의 기존 이윤보다 작으므로 IR 위반이다.

### 심화 검산 · Two-part tariff는 총이익과 이전지급을 분리
\[
\pi_{SC}=(15-q/400-2-1.5)q=11.5q-q^2/400.
\]
\[
11.5-q/200=0\Rightarrow q_C=2300,\ P_C=9.25,\ \Pi_C=13225.
\]
일반 도매가 계약에서는 소매 BR \(q(w)=200(13-w)\). 공급자
\[
\pi_S=(w-1.5)200(13-w),\quad
\pi_S'=200(14.5-2w)=0\Rightarrow w=7.25.
\]
\(q=1150,P=12.125\), 이익은 소매 3306.25, 공급 6612.5. 합계 9918.75로 중앙집중 13225보다 낮다.

Two-part tariff \(w=1.5\)는 소매의 **한계 조달원가**를 실제 생산원가와 같게 하므로 \(q=2300\)을 유도한다. 정액수수료 \(T\)는 FOC에 들어가지 않고 이윤분배만 바꾼다.
\[
\pi_R=13225-T\ge3306.25,\qquad \pi_S=T\ge6612.5.
\]
\[
\boxed{6612.5\le T\le9918.75}.
\]
**조정(coordination)**과 양쪽 **참여(IR)**를 각각 확인한다.


### Exam Solution

$q_C=2300,\ p_C=9.25,\ \pi_C=13225$
$w_D=7.25,\ q_D=1150,\ \eta=.75$
$w=1.5,\quad6612.5\le F\le9918.75$
Revenue share case q=2066.67≠2300; retailer rejects.

## Q3. Hotdog / revenue sharing

### Full Solution

#### (a) Retailer expected profit
$f(x)=2x/10000,\quad F(x)=x^2/10000$
$S(q)=\int_0^q2x^2/10000\,dx+q(1-q^2/10000)$
$=2q^3/30000+q-q^3/10000$
$=q-q^3/30000$
$I=q-S=q^3/30000$
$\pi_R=2450S+50I-500q-100000$
$=1950q-.08q^3-100000$
$\pi_R'=1950-.24q^2=0$
$q^2=8125\Rightarrow q=90.1388$
#### (b) Integrated optimum
$\pi_C=2450S+50I-200q-100000$
$=2250q-.08q^3-100000$
$2250-.24q^2=0$
$q^2=9375\Rightarrow q=96.8246$
#### (c) Revenue sharing
소매업체 몫 φ=.7, 도매가 100, 잔존가치도 배분한다고 가정한다.
$\pi_R=.7(2450q-.08q^3)-100q-100000$
$=1615q-.056q^3-100000$
$1615-.168q^2=0$
$q=\sqrt{1615/.168}$
#### (d) Coordination and IR
$\pi_R'=\phi(2450-.24q^2)-w'$
중앙집중 최적점에서는 2450−.24q²=200이다.
$200\phi-w'=0$
$w'=50\Rightarrow\phi=.25$
수량은 조정되지만 소매업체 이윤은 약 −63690.78로 기존 계약보다 낮다. 수량 조정과 참여제약을 구분한다.

### 심화 검산 · 경기장 핫도그의 삼각분포
\(f(x)=x/5000\)에서 적분하면 \(F(q)=q^2/10000\). 예상 판매량과 잔재는
\[
S(q)=\int_0^q x\frac{x}{5000}\,dx+q[1-F(q)]
=\frac{q^3}{15000}+q-\frac{q^3}{10000}
=q-\frac{q^3}{30000}.
\]
\[
I(q)=q-S(q)=q^3/30000.
\]
분산 수급 최적: \(\pi_R=2450S+50I-500q-100000=1950q-0.08q^3-100000\), 따라서 \(1950-0.24q^2=0\Rightarrow q\approx90.14\).

통합 최적: 제조원가 200으로 바꾸면 \(2250-0.24q^2=0\Rightarrow q\approx96.82\). Revenue sharing에서는 소매 몫 \(\phi\)와 도매가 \(w'\)가 \(\boxed{w'=\phi c}\)를 만족해야 **동일한 최적 주문량**을 유도한다. 한편 운영허가비 100000은 FOC에서는 소거되지만 참여 이익에는 포함된다.


### Exam Solution

$F(q^*)=(p-w)/(p-v),\quad q_D=90.14,\ q_C=96.82$
$w'=\phi c\Rightarrow\phi=.25\ (w'=50)$
Quantity coordination yes; retailer IR fails.

## Q4. Sales rebate contract

### Full Solution

#### Step 1. Define sales rebate
$B(q)=E[(\min(q,X)-t)^+]$
q≤t이면 B=0. q>t이면
$B(q)=\int_t^q(x-t)f(x)dx+(q-t)[1-F(q)]$
$B'(q)=(q-t)f(q)+1-F(q)-(q-t)f(q)$
$=1-F(q)$
#### Step 2. Retailer payoff
$\pi_R=pS+vI-wq+rB$
$\pi_R'=p(1-F)+vF-w+r(1-F)$
$=(p-v+r)(1-F)+v-w$
#### Step 3. Centralized optimum
$\pi_C=pS+vI-cq$
$\pi_C'=(p-v)(1-F)+v-c=0$
$1-F(q_C)=\frac{c-v}{p-v}$
#### Step 4. Coordination
$0=(p-v)(1-F(q_C))+v-w+r(1-F(q_C))$
$=c-w+r(1-F(q_C))$
$w=c+r(1-F(q_C))$
#### Step 5. Global optimality and IR
q≤t와 q>t의 후보 및 t를 비교한다. 공급자 이윤은 (w−c)q−rB(q). 두 참여자의 기존 이윤 이상인지 검사한다. 제출 답안의 주문량 기준 q−t와 실제 판매량 기준 B(q)는 다르므로 구분했다.

### 심화 검산 · Sales rebate threshold의 경계
보너스는 **주문량 \(q\) 중 판매된 수량이 \(t\)를 넘는 부분**에 대한 것이므로
\[
B(q)=E[(\min(q,X)-t)^+].
\]
\(q\le t\)일 때 \(B=0\). \(q>t\)일 때만
\[
B(q)=\int_t^q(x-t)f(x)dx+(q-t)(1-F(q)).
\]
\[
B'(q)=(q-t)f(q)+1-F(q)-(q-t)f(q)=1-F(q).
\]
즉 \(q>t\)에서 소매 FOC
\[
(p-v+r)(1-F(q))+v-w=0.
\]
통합 최적 주문량에서 \(1-F(q_C)=(c-v)/(p-v)\)를 대입하면 조정 도매가격
\[
\boxed{w=c+r(1-F(q_C))}.
\]
하지만 이는 **해당 수량구간의 FOC 일치 조건**이다. \(q\le t\)의 최적 후보, \(q=t\)의 kink, \(q>t\)의 최적 후보를 전부 비교한 뒤 global optimum이라고 결론 내린다.


### Exam Solution

$B'=1-F(q)\ (q>t)$
$w=c+r(1-F(q_C))$
Check global BR across threshold and both IR constraints.