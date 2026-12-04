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
\begin{cases}0&v_2<b_1\quad(\text{step out})\\b_1&v_2\ge b_1\quad(\text{buy})\end{cases}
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

### Exam Solution
\[
\\underbrace{v_2-b_1}_{\text{surplus from matching}}\ge0
\Rightarrow Buy\iff v_2\ge b_1
\]
\[
\\underbrace{P(v_2<b_1)}_{\text{Bidder 2 exits}}=
\\underbrace{F(b_1)}_{U[0,1]\text{ CDF}}=b_1
\]
\[
E[\pi_1]=\\underbrace{b_1}_{P(win)}\\underbrace{(v_1-b_1)}_{\text{surplus if win}}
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
