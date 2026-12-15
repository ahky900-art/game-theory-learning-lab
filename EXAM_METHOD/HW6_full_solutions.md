# Homework 6 — Full Solution

## Q1. Sequential first-price auction

### Problem line-by-line
Each bidder privately observes \(v_i\sim U[0,1]\). Bidder 1 submits \(b_1\); Bidder 2 observes it and either matches/buys or steps out. Both are risk-neutral.

### (a) Equilibrium
Bidder 2 matches \(b_1\) if buying, so payoff is \(v_2-b_1\). Therefore:
\[
v_2-b_1\ge0\iff v_2\ge b_1
\]
\[
b_2^*(v_2)=
\begin{cases}0&v_2<b_1\quad(\text{step out})\b_1&v_2\ge b_1\quad(\text{buy})\end{cases}
\]
Since \(v_2\sim U[0,1]\), density is 1:
\[
P(v_2<b_1)=F(b_1)=\int_0^{b_1}1\,dv_2=b_1
\]
Bidder 1 wins with probability \(b_1\), earning \(v_1-b_1\) if winning:
\[
E[\pi_1]=b_1(v_1-b_1)
\]
\[
FOC=v_1-2b_1=0\Rightarrow b_1^*=v_1/2,\quad SOC=-2<0
\]

### (b) Efficiency
For \(v_1=.8,v_2=.6\), sealed-bid equilibrium bids are .4 and .3, so bidder 1 wins and total bidder payoff is .4. Sequentially bidder 2 matches .4 and wins; bidder payoff sum is .2. Lower-value bidder can win, so allocation is not efficient in general.

### Line-by-line verification

Bidder 2 observes \(b_1\). Matching is sufficient to win, so bidding above \(b_1\) only raises the payment. If she matches, payoff is \(v_2-b_1\); if she exits, payoff is 0. Therefore:
\[
v_2-b_1\ge0\iff v_2\ge b_1.
\]
So she matches for \(v_2>b_1\), exits for \(v_2<b_1\), and is indifferent at equality. The PDF assigns equality to matching, which is a valid best response:
\[
b_2^*(v_2;b_1)=
\begin{cases}0&v_2<b_1\\b_1&v_2\ge b_1.\end{cases}
\]

Bidder 1 wins when \(v_2<b_1\). Since \(v_2\sim U[0,1]\), density \(f(v_2)=1\):
\[
P(Win_1)=P(v_2<b_1)=\int_0^{b_1}1\,dv_2=b_1
\quad(0\le b_1\le1).
\]
If she wins, surplus is \(v_1-b_1\); otherwise payoff is zero:
\[
E[\pi_1]=b_1(v_1-b_1)=v_1b_1-b_1^2.
\]
FOC:
\[
\frac{dE[\pi_1]}{db_1}=v_1-2b_1=0
\Rightarrow b_1^*=v_1/2.
\]
SOC \(=-2<0\), so it is a maximum.

For efficiency, use \(v_1=.8,v_2=.6\). In the standard sealed-bid equilibrium, bids are .4 and .3, so the higher-value bidder wins. Sequentially, Bidder 2 observes .4 and matches because .6>.4; the lower-value bidder wins. This is allocative inefficiency. The sum of bidder payoffs falls from .4 to .2, but bidder payoff sum excludes seller revenue; allocation to the lower-value bidder is the clearest welfare diagnosis.

### 추가 상세 풀이 · 왜 첫 번째 참가자의 낙찰확률이 \(b_1\)인가?

Bidder 2는 Bidder 1의 입찰 \(b_1\)을 관찰한다. 물건을 사려면 최소한 \(b_1\)을 match해야 하므로 구매 순효용은 \(v_2-b_1\), 기권은 0이다. 따라서 \(v_2<b_1\)이면 기권한다.

\[
P(\text{Bidder 1 wins})=P(v_2<b_1).
\]

\(v_2\sim U[0,1]\)이므로 \(f(v_2)=1\)이고 \(0\le b_1\le1\)에서

\[
P(v_2<b_1)=\int_0^{b_1}1\,dv_2=[v_2]_0^{b_1}=b_1.
\]

\[
EU_1=b_1(v_1-b_1)=v_1b_1-b_1^2.
\]

\[
\frac{dEU_1}{db_1}=v_1-2b_1=0\Rightarrow \boxed{b_1^*=v_1/2}.
\]

경쟁적 배분이 효율적인지는 **winning bidder의 value가 최대인가**로 평가한다. \(v_1=.8,v_2=.6\)이면 Bidder 1의 \(b_1=.4\), Bidder 2는 .6>.4이므로 match해서 낙찰받는다. 낮은 가치 .6이 높은 가치 .8 대신 받으므로 allocative inefficiency다.


### Exam Solution
\[
\underbrace{v_2-b_1}_{\text{surplus from matching}}\ge0
\Rightarrow Buy\iff v_2\ge b_1
\]
\[
\underbrace{P(v_2<b_1)}_{\text{Bidder 2 exits}}=
\underbrace{F(b_1)}_{U[0,1]\text{ CDF}}=b_1
\]
\[
E[\pi_1]=\underbrace{b_1}_{P(win)}\underbrace{(v_1-b_1)}_{\text{surplus if win}}
\]
\[
FOC:\ v_1-2b_1=0,\quad SOC=-2<0
\Rightarrow\boxed{b_1^*=v_1/2}
\]

## Q2. Principal-agent moral hazard

### Problem line-by-line
Outcomes are 30,000 and 60,000. Agent chooses \(e=4\) or \(e=6\). Principal payoff \(R(e)-w\); Agent utility \(\sqrt w-e^2\); reservation utility 114.
\[
P(60,000|e=6)=2/3,\quad P(30,000|e=6)=1/3
\]
\[
P(60,000|e=4)=1/3,\quad P(30,000|e=4)=2/3
\]

### (a) Symmetric information
Effort is observable, so pay the minimum fixed wage satisfying IR.
For \(e=4\):
\[
\sqrt{w_L}-16\ge114\Rightarrow\sqrt{w_L}\ge130
\Rightarrow w_L=130^2=16,900
\]
\[
E[R|4]=\frac23(30,000)+\frac13(60,000)=40,000
\Rightarrow\pi_P(4)=40,000-16,900=23,100
\]
For \(e=6\):
\[
\sqrt{w_H}-36\ge114\Rightarrow\sqrt{w_H}\ge150
\Rightarrow w_H=150^2=22,500
\]
\[
E[R|6]=\frac13(30,000)+\frac23(60,000)=50,000
\Rightarrow\pi_P(6)=50,000-22,500=27,500
\]
Choose \(e=6\).

### (b) Hidden effort: induce e=6
Let \(w_H,w_L\) be wages after high and low outcomes.
\[
EU(4)=\frac13\sqrt{w_H}+\frac23\sqrt{w_L}-16
\]
\[
EU(6)=\frac23\sqrt{w_H}+\frac13\sqrt{w_L}-36
\]
IC \(EU(6)\ge EU(4)\):
\[
\frac13(\sqrt{w_H}-\sqrt{w_L})\ge20
\Rightarrow\sqrt{w_H}-\sqrt{w_L}\ge60
\]
IR \(EU(6)\ge114\):
\[
\frac23\sqrt{w_H}+\frac13\sqrt{w_L}-36\ge114
\Rightarrow2\sqrt{w_H}+\sqrt{w_L}\ge450
\]
At the optimum both bind:
\[
\sqrt{w_H}-\sqrt{w_L}=60,\quad
2\sqrt{w_H}+\sqrt{w_L}=450
\]
\[
3\sqrt{w_H}=510\Rightarrow\sqrt{w_H}=170,\quad\sqrt{w_L}=110
\]
\[
w_H=28,900,\quad w_L=12,100
\]
\[
E[w]=\frac23(28,900)+\frac13(12,100)=23,300
\]
\[
\pi_P=50,000-23,300=26,700,\quad Loss=27,500-26,700=\boxed{800}
\]

### Line-by-line verification

The Agent's utility is \(U(w,e)=\sqrt w-e^2\); IR requires utility at least 114. Under symmetric information, effort is observable, so the Principal can pay a fixed wage just sufficient for IR.

**Effort \(e=4\):**
\[
\sqrt{w_L}-16\ge114
\Rightarrow\sqrt{w_L}\ge130
\Rightarrow w_L\ge130^2=16{,}900.
\]
Expected revenue:
\[
E[R\mid4]=\frac23(30{,}000)+\frac13(60{,}000)=40{,}000.
\]
Profit \(=40{,}000-16{,}900=23{,}100\).

**Effort \(e=6\):**
\[
\sqrt{w_H}-36\ge114
\Rightarrow\sqrt{w_H}\ge150
\Rightarrow w_H\ge150^2=22{,}500.
\]
Expected revenue:
\[
E[R\mid6]=\frac13(30{,}000)+\frac23(60{,}000)=50{,}000.
\]
Profit \(=50{,}000-22{,}500=27{,}500\). Thus observable-effort benchmark selects \(e=6\).

**Hidden effort: derive IC.** With high effort, high revenue probability is \(2/3\); with low effort it is \(1/3\):
\[
EU(6)=\frac23\sqrt{w_H}+\frac13\sqrt{w_L}-36,
\quad
EU(4)=\frac13\sqrt{w_H}+\frac23\sqrt{w_L}-16.
\]
To induce \(e=6\), require \(EU(6)\ge EU(4)\):
\[
\frac13\sqrt{w_H}-\frac13\sqrt{w_L}\ge20
\Rightarrow\boxed{\sqrt{w_H}-\sqrt{w_L}\ge60}.
\]

**Hidden effort: derive IR.**
\[
EU(6)\ge114
\Rightarrow\frac23\sqrt{w_H}+\frac13\sqrt{w_L}\ge150
\Rightarrow\boxed{2\sqrt{w_H}+\sqrt{w_L}\ge450}.
\]

The Principal minimizes expected wages while satisfying both conditions. At the cost-minimizing corner, both bind:
\[
\sqrt{w_H}-\sqrt{w_L}=60,\quad
2\sqrt{w_H}+\sqrt{w_L}=450.
\]
Let \(x=\sqrt{w_H},y=\sqrt{w_L}\). Then \(y=x-60\), so \(2x+x-60=450\), \(x=170\), \(y=110\). Hence
\[
w_H=170^2=28{,}900,\quad w_L=110^2=12{,}100.
\]
Expected wage under \(e=6\):
\[
E[w]=\frac23(28{,}900)+\frac13(12{,}100)=23{,}300.
\]
Principal profit \(=50{,}000-23{,}300=26{,}700\); information loss:
\[
27{,}500-26{,}700=\boxed{800}.
\]
**Check the PDF's e=4 comparison:** expected revenue is 40,000; expected wage is \(\frac13(28,900)+\frac23(12,100)=17,700\); profit is 22,300, below 26,700.

### 추가 상세 풀이 · IR과 IC를 별도의 제약으로 세우기

원칙은 **IR = 계약을 받아들이는가**, **IC = 받아들인 뒤 목표 노력 \(e=6\)을 실제 택하는가**다. Agent 효용 \(U(w,e)=\sqrt w-e^2\)이고 outside option 114.

고노력 6을 유도하려면
\[
IR_6:\quad \frac23\sqrt{w_H}+\frac13\sqrt{w_L}-36\ge114,
\]
\[
IC_{6,4}:\quad \frac23\sqrt{w_H}+\frac13\sqrt{w_L}-36
\ge\frac13\sqrt{w_H}+\frac23\sqrt{w_L}-16.
\]

IC를 이항하면
\[
\frac13(\sqrt{w_H}-\sqrt{w_L})\ge20
\Rightarrow \sqrt{w_H}-\sqrt{w_L}\ge60.
\]
IR은 \(2\sqrt{w_H}+\sqrt{w_L}\ge450\). 모두 binding이라고 놓으면
\[
x-y=60,\quad2x+y=450
\Rightarrow 3x=510\Rightarrow x=170,y=110.
\]
따라서 \(w_H=170^2=28900\), \(w_L=110^2=12100\), \(E[w\mid e=6]=\frac23(28900)+\frac13(12100)=23300\). Principal profit \(50000-23300=26700\). 완전정보에서는 \(27500\)이므로 정보비용 \(800\).

**검산:** 고노력 Agent 기대효용 \(2(170)/3+110/3-36=114\); 저노력 효용 \(170/3+2(110)/3-16=114\). 두 노력이 무차별이므로 **weak IC**만 충족한다. 고노력을 *엄격하게* 유도하려면 조금 더 큰 임금격차가 필요하다.


### Exam Solution
\[
IR:\underbrace{\sqrt w-e^2}_{\text{Agent utility}}\ge\underbrace{114}_{\text{reservation utility}}
\]
\[
e=4:\ w_L=16,900;\quad e=6:\ w_H=22,500
\]
\[
IC_6:\underbrace{EU(6)}_{\frac23\sqrt{w_H}+\frac13\sqrt{w_L}-36}
\ge\underbrace{EU(4)}_{\frac13\sqrt{w_H}+\frac23\sqrt{w_L}-16}
\]
\[
\sqrt{w_H}-\sqrt{w_L}\ge60,\quad
2\sqrt{w_H}+\sqrt{w_L}\ge450
\]
\[
\sqrt{w_H}-\sqrt{w_L}=60,\quad2\sqrt{w_H}+\sqrt{w_L}=450
\]
\[
\boxed{w_H=28,900,\ w_L=12,100,\ \pi_P=26,700,\ Loss=800}
\]

## Q3. Principal-agent with different beliefs

### Problem line-by-line
Owner and waiter disagree about revenue probabilities. Under effort \(e=2\), Principal believes high revenue probability .8, Agent believes .7. Under \(e=0\), both use .4. Agent effort cost is 2 and reservation utility is 10.

Agent's beliefs determine IC and IR:
\[
EU_A(2)=.7w_H+.3w_L-2,\quad EU_A(0)=.4w_H+.6w_L
\]
IC:
\[
EU_A(2)\ge EU_A(0)
\Rightarrow .3(w_H-w_L)\ge2
\Rightarrow w_H-w_L\ge20/3
\]
IR:
\[
EU_A(2)\ge10
\Rightarrow .7w_H+.3w_L-2\ge10
\Rightarrow w_L\ge40-\frac73w_H
\]
At the optimum both bind:
\[
w_L=w_H-\frac{20}{3}=40-\frac73w_H
\Rightarrow \frac{10}{3}w_H=\frac{140}{3}
\]
\[
\boxed{w_H=14,\quad w_L=22/3}
\]
The incentive spread is \(20/3\), larger than the risk-neutral classroom benchmark \(13-8=5\). Since the agent is more pessimistic about high revenue, stronger incentives and a higher high-outcome wage are required. The source compares the Principal's expected wage cost and reports an additional \(2/3\).

### Line-by-line verification

The Principal and Agent do not use the same probabilities. Agent beliefs determine IC and IR; Principal beliefs determine expected wage cost and profit.

Under effort \(e=2\), the Agent assigns probability .7 to high revenue and .3 to low revenue; under \(e=0\), .4 and .6:
\[
EU_A(2)=.7w_H+.3w_L-2,\quad EU_A(0)=.4w_H+.6w_L.
\]
IC:
\[
.7w_H+.3w_L-2\ge.4w_H+.6w_L
\]
\[
.3(w_H-w_L)\ge2
\Rightarrow w_H-w_L\ge20/3.
\]
IR, with reservation utility 10:
\[
.7w_H+.3w_L-2\ge10
\Rightarrow .7w_H+.3w_L\ge12
\Rightarrow w_L\ge40-\frac73w_H.
\]
At the cost-minimizing intersection, both bind:
\[
w_L=w_H-\frac{20}{3}=40-\frac73w_H.
\]
Multiply by 3: \(3w_H-20=120-7w_H\), so \(10w_H=140\), \(w_H=14\), \(w_L=22/3\).

Check Agent utility:
\[
EU_A(2)=.7(14)+.3(22/3)-2=10,
\quad EU_A(0)=.4(14)+.6(22/3)=10.
\]
Both IR and IC bind. The Agent is indifferent between working and shirking; weak IC makes work a best response, but strict implementation would require a small extra incentive.

Principal's expected wage cost uses the Principal's .8/.2 beliefs:
\[
E_P[w]_{new}=.8(14)+.2(22/3)=38/3.
\]
Classroom benchmark cost is \(.8(13)+.2(8)=12\). The increase is \(38/3-12=2/3\), so Principal profit falls by \(2/3\) when expected revenue is unchanged. Under the Agent's beliefs, the old contract gives \(.7(13)+.3(8)-2=9.5<10\), so it violates the new IR condition.

### 추가 상세 풀이 · Principal과 Agent가 서로 다른 확률을 사용하는 이유

같은 \(e=2\)에 대해 Agent는 성공확률 .7, Principal은 .8이라고 믿는다. **Agent의 IC/IR에는 Agent의 주관확률**, 계약 비용을 계산하는 **Principal의 기대임금에는 Principal 확률**을 쓴다.

\[
IC:\quad(.7-.4)w_H+(.3-.6)w_L\ge2
\Rightarrow .3(w_H-w_L)\ge2.
\]

\[
IR:\quad.7w_H+.3w_L-2\ge10.
\]

두 제약이 binding이면 \(w_H-w_L=20/3\)와 \(7w_H+3w_L=120\). \(w_L=w_H-20/3\)을 넣어
\[
7w_H+3w_H-20=120\Rightarrow w_H=14,\quad w_L=22/3.
\]
Agent 관점의 기대효용을 다시 구하면
\[
.7(14)+.3(22/3)-2=9.8+2.2-2=10.
\]
Principal 관점의 기대 임금은
\[
.8(14)+.2(22/3)=\frac{38}{3}.
\]
기존 benchmark 12보다 \(2/3\) 비싸다. **Agent beliefs와 Principal beliefs를 혼합해서 하나의 확률로 계산하면 오답**이다.


### Exam Solution
\[
IC:\underbrace{.7w_H+.3w_L-2}_{EU_A(2)}
\ge\underbrace{.4w_H+.6w_L}_{EU_A(0)}
\Rightarrow w_H-w_L\ge20/3
\]
\[
IR:\underbrace{.7w_H+.3w_L-2}_{EU_A(2)}\ge10
\Rightarrow w_L\ge40-\frac73w_H
\]
\[
w_L=w_H-\frac{20}{3}=40-\frac73w_H
\Rightarrow\boxed{w_H=14,\ w_L=22/3}
\]

## Q4. Promotion tournament

### Problem line-by-line
Two workers compete for promotion. Higher output receives manager wage \(w_M\), the other receives \(w\), with \(w_M>w\). Shirk gives output 0 for sure. Work hard gives \(H\) with probability \(1/2\), otherwise 0. Ties are broken by a fair coin. Effort cost is \(e\).

### (a) Both work hard
\[
P=P(q_1>q_2)+\frac12P(q_1=q_2)
\]
\[
P(q_1>q_2)=P(H,0)=1/4
\]
\[
P(q_1=q_2)=P(H,H)+P(0,0)=1/4+1/4=1/2
\]
\[
P=1/4+\frac12(1/2)=\boxed{1/2}
\]

### (b) Both shirk
Outputs tie at zero with probability 1:
\[
P=0+\frac12(1)=\boxed{1/2}
\]

### (c) Worker 1 works, Worker 2 shirks
\[
P(q_1>q_2)=1/2,\quad P(q_1=q_2)=1/2
\]
\[
P=1/2+\frac12(1/2)=\boxed{3/4}
\]

### (d) Incentive condition
The original solution averages over the other worker's effort choices:
\[
U(Work)=\frac12\left(\frac34w_M+\frac14w-e\right)
+\frac12\left(\frac12w_M+\frac12w-e\right)
=\frac58w_M+\frac38w-e
\]
\[
U(Shirk)=\frac12\left(\frac14w_M+\frac34w\right)
+\frac12\left(\frac12w_M+\frac12w\right)
=\frac38w_M+\frac58w
\]
\[
U(Work)>U(Shirk)
\Rightarrow\frac14(w_M-w)>e
\Rightarrow\boxed{w_M>w+4e}
\]

### Line-by-line verification

Promotion probability is
\[
P_1=P(q_1>q_2)+\frac12P(q_1=q_2),
\]
because Worker 1 wins outright when output is higher and wins half the time on a tie.

**Both work:** \(P(H,0)=1/4\); ties occur at \((H,H)\) and \((0,0)\), total \(1/2\). Thus \(P_1=1/4+(1/2)(1/2)=1/2\).

**Both shirk:** outputs tie at zero with probability 1. Thus \(P_1=0+(1/2)(1)=1/2\).

**Worker 1 works, Worker 2 shirks:** Worker 1 wins outright with probability \(1/2\) and ties with probability \(1/2\). Thus \(P_1=1/2+(1/2)(1/2)=3/4\). By symmetry, if Worker 1 shirks and Worker 2 works, Worker 1's promotion probability is \(1/4\).

**Incentive condition when both are meant to work.** Hold the other worker at Work. If I Work, my promotion probability is \(1/2\), so
\[
U(Work\mid Work)=\frac12w_M+\frac12w-e.
\]
If I Shirk while the other Works, I only get promoted when the other worker produces 0 and I win the tie-break: probability \((1/2)(1/2)=1/4\). Therefore
\[
U(Shirk\mid Work)=\frac14w_M+\frac34w.
\]
Subtract:
\[
U(Work)-U(Shirk)=\frac14(w_M-w)-e.
\]
Strict preference for Work requires
\[
\boxed{w_M>w+4e}.
\]
At equality the worker is indifferent, so Work remains a weak best response but is not strictly induced. The PDF averages over the other worker's effort states with 1/2 weights even though no such probability is stated in the question; the unilateral comparison above avoids that unsupported assumption and gives the same threshold.

### 추가 상세 풀이 · Promotion tournament 확률 경우를 빠짐없이 계산

두 사람이 Work할 때 가능한 결과는 네 개이고 각각 확률 \(1/4\): (H,H), (H,0), (0,H), (0,0). Worker1은 (H,0)에서 반드시 승진, (H,H)와 (0,0)에서 각각 반반 승진한다.
\[
P_1(Work,Work)=1/4+(1/2)(1/4+1/4)=1/2.
\]
둘 다 shirk이면 (0,0)만 발생해 \(P_1=1/2\). 본인 Work, 상대 Shirk이면 (H,0) 확률 1/2에서 승진, (0,0) 확률 1/2에서 반반 승진 → \(P_1=1/2+1/4=3/4\). 본인 Shirk, 상대 Work이면 \(P_1=1/4\).

**둘 다 Work하려는 전략의 NE 조건은** 상대가 Work한다고 고정한 상태에서 내 Work와 Shirk를 비교한다.
\[
U(Work\mid Work)=\frac12w_M+\frac12w-e,
\]
\[
U(Shirk\mid Work)=\frac14w_M+\frac34w.
\]
\[
U(Work)-U(Shirk)=\frac14(w_M-w)-e.
\]
따라서 엄격한 노동유인 조건 \(\boxed{w_M-w>4e}\). 등호이면 Work가 weak best response이므로 NE는 될 수 있지만 강한 유도는 아니다.

**원문 해설 중 불필요한 가정:** 상대 노력에 1/2 확률을 임의로 부여해 평균을 취할 필요가 없다. Nash 검증은 다른 플레이어의 전략을 **고정한 일방이탈** 비교다.


### Exam Solution
\[
P=\underbrace{P(q_1>q_2)}_{\text{higher output}}
+\underbrace{\frac12P(q_1=q_2)}_{\text{tie-break coin flip}}
\]
\[
(e,e):P=1/4+\frac12(1/2)=1/2,\quad
(e,0):P=1/2+\frac12(1/2)=3/4
\]
\[
\underbrace{U(Work)}_{\text{expected wage minus effort cost}}
=\frac58w_M+\frac38w-e
\]
\[
\underbrace{U(Shirk)}_{\text{expected wage, no effort cost}}
=\frac38w_M+\frac58w
\]
\[
U(Work)>U(Shirk)\Rightarrow\boxed{w_M>w+4e}
\]
