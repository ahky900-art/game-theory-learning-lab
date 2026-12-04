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
\pi_1=i_1(10-i_{2L})+(1-p)i_1(10-i_{2H})-i_1^2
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

## Q3. Public good with private costs

### Problem interpretation
The public good gives benefit 4 to both players if either pays. A player who chooses Pay bears own cost \(c_i\); Free-ride bears no cost.

### (a) Common knowledge \(c_1=c_2=1\)
| | P2 Pay | P2 Free |
|---|---:|---:|
| P1 Pay | (3,3) | (3,4) |
| P1 Free | (4,3) | (0,0) |
If opponent pays, Free is better; if opponent free-rides, Pay is better.
\[
\boxed{(Pay,Free),(Free,Pay)}
\]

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

### Exam Solution
\[
\underbrace{E[\pi(Pay)]}_{\text{benefit less own cost}}=4-c_i,\quad
\underbrace{E[\pi(Free)]}_{\text{benefit if opponent pays}}=4(1-p)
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
