---
title: "Exercise MF115: The Goldbach Singular Series from Finite Fourier Sums"
topic: modular-forms
difficulty: advanced
status: not-started
tags:
  - exercise
  - modular-forms
  - number-theory
  - hardy-ramanujan
  - adapted-problem
  - goldbach
source: "Original problem adapted from G. H. Hardy, Ramanujan (Cambridge, 1940), Lecture IX, §9.5, (9.5.3), printed pp. 137–138, PDF pp. 142–143, and §9.8, (9.8.1)–(9.8.5), printed pp. 143–145, PDF pp. 148–150, with R. K. Guy, Unsolved Problems in Number Theory (3rd ed., Springer, 2004), C1, printed p. 159, PDF p. 177, and A8, printed p. 32, PDF p. 51"
adaptation_refs:
  - "Hardy1940/lecture-9/sec-5"
  - "Hardy1940/lecture-9/sec-8"
  - "Guy2004/section-C1"
  - "Guy2004/section-A8"
created: 2026-12-26
---

# Exercise MF115: The Goldbach Singular Series from Finite Fourier Sums

## Problem Statement

> [!question] Adapted problem — Why should divisibility by three double a local factor?
> For an integer $N\ge1$, let $R(N)$ count ordered prime pairs $(p,r)$ with $p+r=N$, and let $g(N)$ count only pairs with $p\le r$. Repetition is allowed. We will derive the arithmetic factor in the Hardy–Littlewood prediction by counting congruence solutions exactly.
>
> **I. Two counts and a model.**
>
> 1. Express $R(N)$ in terms of $g(N)$ and a diagonal correction. Check the result at $N=10$.
> 2. For $m\ge1$ put $U_m=(\mathbb Z/m\mathbb Z)^\times$, $\varphi(m)=|U_m|$, and
> $$
> T_m(N)=\#\{(u,v)\in U_m^2:u+v\equiv N\pmod m\},
> \qquad D_m(N)=\frac{mT_m(N)}{\varphi(m)^2}.
> $$
> Use the single residue $0$ for $U_1$. Explain why the average of $D_m(N)$ over $N\bmod m$ is one.
>
> **II. Local restrictions.** Fix $y\ge2$ and put $W=\prod_{p\le y}p$, where all products indexed by $p$ run over primes.
>
> 1. Determine $T_p(N)$ and $D_p(N)$ according as $p\mid N$ or $p\nmid N$. Treat $p=2$ explicitly. How does $D_3(N)$ change when $N$ becomes divisible by $3$?
> 2. Prove $D_W(N)=\prod_{p\mid W} D_p(N)$. For $W=30$ and $N=10$, check the product by listing the ordered residue pairs.
>
> **III. The same count by Fourier sums.** Write $e(t)=\exp(2\pi i t)$ and define
> $$
> c_d(N)=\sum_{h\in U_d}e(-hN/d),\qquad
> L_W(a)=\frac1{\varphi(W)}\sum_{u\in U_W}e(au/W).
> $$
> The Möbius function satisfies $\mu(1)=1$, vanishes on multiples of a prime square, and equals $(-1)^k$ on a product of $k$ distinct primes.
>
> 1. Prove $D_W(N)=\sum_{a=0}^{W-1} L_W(a)^2e(-aN/W)$. What would the squared absolute value count?
> 2. Reduce $a/W$ to $h/d$, taking $0/1$ when $a=0$. Show that $L_W(a)=\mu(d)/\varphi(d)$ and deduce
> $$
> D_W(N)=\sum_{d\mid W}\frac{\mu(d)^2 c_d(N)}{\varphi(d)^2}.
> $$
>
> **IV. From the finite sum to the singular series.**
>
> 1. For each fixed $N\ge1$, prove absolute convergence of
> $$
> \mathfrak S(N)=\sum_{d\ge1}\frac{\mu(d)^2 c_d(N)}{\varphi(d)^2}.
> $$
> Justify $\lim_{y\to\infty}D_W(N)=\mathfrak S(N)$. Why is the restriction $N\ne0$ useful?
> 2. Evaluate $\mathfrak S(N)$ for odd $N$. For even $N$ prove
> $$
> \mathfrak S(N)=2C_2\prod_{\substack{p\mid N\\p>2}}\frac{p-1}{p-2},
> \qquad
> C_2=\prod_{p>2}\left(1-\frac1{(p-1)^2}\right)>0.
> $$
>
> **V. What follows for primes?** Assume the Hardy–Littlewood prediction for $R(N)$ stated below. Deduce the corresponding asymptotic for $g(N)$ as $N$ tends to infinity through even integers. Explain why the exact calculation of $\mathfrak S(N)$ alone does not prove the prediction. Compare the model with $R(9)$.

> [!info] Adaptation and sources
> G. H. Hardy, *Ramanujan* (Cambridge, 1940), Lecture IX, [§9.5](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=142) [printed pp. 137–138, PDF pp. 142–143], defines $c_d(N)$ in an unnumbered display and proves $c_d(N)=\sum_{b\mid\gcd(d,N)}b\mu(d/b)$ in (9.5.3). In [§9.8](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=148) [printed pp. 143–145, PDF pp. 148–150], his model for $2s$ squares, $s$ a positive integer, uses the normalized quadratic sum $q^{-1}\sum_{j=1}^q e(hj^2/q)$. In (9.8.4)–(9.8.5) its $2s$-th power is multiplied by $e(-hN/q)$ and summed over primitive frequencies $h\bmod q$ and denominators $q$. Hardy describes the comparison with actual representation numbers at this stage as heuristic.
>
> R. K. Guy, *Unsolved Problems in Number Theory* (3rd ed., 2004), [C1](file:///E:/project/math/ant/input/2004_Book_UnsolvedProblemsInNumberTheory.pdf#page=177) [printed p. 159, PDF p. 177], reports Hardy and Littlewood's **Conjecture A**. With the ordered convention corresponding to the factor $2C_2$, the prediction for even $N\to\infty$ is
> $$
> R(N)\sim\mathfrak S(N)\frac{N}{(\log N)^2}.
> $$
> Guy writes $N_2(n)$ without explicitly specifying order. His [A8](file:///E:/project/math/ant/input/2004_Book_UnsolvedProblemsInNumberTheory.pdf#page=51) [printed p. 32, PDF p. 51] gives the product defining $C_2$ under the name $c$ in the related problem of prime differences.
>
> This exercise replaces Hardy's quadratic averages by averages over units and proves an exact identity at each finite modulus. The questions and proof are independent adaptations. Only Part V assumes the prime-counting conjecture.

> [!warning] Source issue in Hardy (9.8.3)
> [Printed p. 144, PDF p. 149](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=149) prints $\pi^{-s}$ in (9.8.3). Raising the $\sqrt{\pi}$ in (9.8.1) to the power $2s$ gives $\pi^s$, in agreement with the auxiliary function below it and (9.8.4). When the Gauss sum vanishes, Hardy uses a little-oh estimate in place of asymptotic equivalence. The factor $\pi^s$ belongs to the square problem and does not enter $D_W$.

## Hints

> [!hint]- Hint 1 — Choose one residue
> Once $u$ is chosen, $v$ is forced. For a prime modulus, which two forbidden values of $u$ can coincide?

> [!hint]- Hint 2 — Recover the congruence
> Sum $e(a(u+v-N)/W)$ over all frequencies $a$. Keep track of the sign of $v$ when you factor the sum.

> [!hint]- Hint 3 — A frequency with a smaller denominator
> The reduction $U_W\to U_d$ has fibers of equal size for $d\mid W$. For squarefree $d$, split the reduced sum into factors of prime modulus. A nontrivial additive character sums to $-1$ over the nonzero residues of a prime field.

> [!hint]- Hint 4 — Separate the exceptional primes
> First expand a finite product for the sum of absolute values over $d\mid W$. Outside the prime divisors of $N$, compare its local increments with $1/(p-1)^2$.

## Solution

> [!success]- Solution
> ### Approach
> Count the same pairs in two ways. The Chinese remainder theorem separates the prime moduli. Fourier orthogonality instead sorts the frequencies by their reduced denominators. Absolute convergence identifies the two limits. The final comparison with primes needs a separate conjecture.
>
> ### Proof
> **I.1.** Let $\delta(N)$ be $1$ if $N=2p$ for some prime $p$ and $0$ otherwise. Interchanging the primes gives two ordered pairs from each unequal pair and only one from a diagonal pair. Thus
> $$
> R(N)=2g(N)-\delta(N).
> $$
> At $N=10$ the unordered representations are $3+7$ and $5+5$, giving $g(10)=2$ and $R(10)=3$.
>
> **I.2.** Every pair in $U_m^2$ has a unique sum modulo $m$. Hence $\sum_{N\bmod m} T_m(N)=\varphi(m)^2$, which gives the claimed average. Equivalently, $D_m(N)$ is the probability of this sum for two independent uniform units divided by $1/m$.
>
> **II.1.** The first residue $u$ must avoid $0$ and $N$ so that $u$ and $N-u$ are units. These exclusions coincide precisely when $p\mid N$. Therefore
> $$
> \begin{aligned}
> p\mid N &: \quad T_p(N)=p-1,\qquad D_p(N)=\frac{p}{p-1},\\
> p\nmid N &: \quad T_p(N)=p-2,\qquad D_p(N)=\frac{p(p-2)}{(p-1)^2}.
> \end{aligned}
> $$
> The factor at $2$ is $2$ for even $N$ and $0$ for odd $N$. At $3$ it changes from $3/4$ to $3/2$ when $3$ divides $N$. This doubles the factor at $3$ alone.
>
> **II.2.** The Chinese remainder theorem identifies $U_W$ bijectively with $\prod_{p\mid W}U_p$. Indeed, with $M_p=W/p$ choose $b_pM_p\equiv1\pmod p$. The residues $u_p$ lift to $\sum_{p\mid W}u_pb_pM_p$, uniquely modulo $W$ because a difference divisible by every prime factor is divisible by $W$. This lift is a unit exactly when every $u_p$ is nonzero. The sum condition holds precisely when each component sum is $N\bmod p$. Thus both $T_W(N)$ and $\varphi(W)$ factor, proving the claim.
>
> For $N=10$ the pairs modulo $30$ are $(11,29),(17,23),(23,17),(29,11)$. Since $\varphi(30)=8$,
> $$
> D_{30}(10)=\frac{30\cdot4}{8^2}=\frac{15}{8}
> =2\cdot\frac34\cdot\frac54.
> $$
> The four pairs all sum to $40$ as integers. The three prime pairs summing to $10$ each contain $3$ or $5$, which are excluded from $U_{30}$.
>
> **III.1.** The geometric sum $\sum_{a=0}^{W-1}e(ak/W)$ is $W$ when $W\mid k$ and $0$ otherwise. Apply this to $k=u+v-N$ and divide by $\varphi(W)^2$ to get
> $$
> D_W(N)=\sum_{a=0}^{W-1}e(-aN/W)
> \left(\frac1{\varphi(W)}\sum_{u\in U_W}e(au/W)\right)^2.
> $$
> Complex conjugation of one factor replaces $u+v$ by $u-v$. The counts happen to agree for units since $v\mapsto-v$ permutes $U_W$.
>
> **III.2.** For $a/W=h/d$ in lowest terms, $d\mid W$. Each residue of $U_d$ occurs $\varphi(W)/\varphi(d)$ times upon reduction, since the components at the primes in $W/d$ are free. Hence
> $$
> L_W(a)=\frac1{\varphi(d)}\sum_{v\in U_d}e(hv/d).
> $$
> For each $p\mid d$ choose $b_p$ inverse to $d/p$ modulo $p$. The construction in II.2 now gives
> $$
> \sum_{v\in U_d}e(hv/d)
> =\prod_{p\mid d}\left(\sum_{v_p=1}^{p-1} e(hb_pv_p/p)\right)
> =\prod_{p\mid d}(-1)=\mu(d).
> $$
> Each inner sum is the full zero sum with the term at zero removed, since $p\nmid hb_p$. For $d=1$ the sum and the empty product are both one. For each divisor $d$ the fractions with denominator $d$ occur exactly once as $h$ runs over $U_d$ represented in $[0,d)$. Summing the remaining phases gives $c_d(N)$ and proves the formula.
>
> **IV.1.** Apply the same decomposition to the phase $e(-Nv/d)$. For squarefree $d$ each $b_p$ permutes $U_p$ by multiplication, so $c_d(N)=\prod_{p\mid d}c_p(N)$. A geometric sum gives $c_p(N)=p-1$ for $p\mid N$ and $-1$ otherwise. Therefore
> $$
> \sum_{d\mid W}\frac{|c_d(N)|}{\varphi(d)^2}
> =\prod_{p\le y}\left(1+\frac{|c_p(N)|}{(p-1)^2}\right).
> $$
> Only finitely many primes divide the fixed positive $N$. For the remaining primes the sum of the increments is bounded by $\sum_{k\ge1}k^{-2}$. Since $1+t\le\exp(t)$ for $t\ge0$, the products are bounded. The sums on the left increase to the sum of absolute values over squarefree $d$, which exhausts all nonzero terms. Thus the series converges absolutely and the finite sums of III.2 converge to it.
>
> At $N=0$ every prime would contribute $1/(p-1)$ to the increment. In fact the product would be $\prod_{p\le y}(1-1/p)^{-1}$, at least $\sum_{k\le y}1/k$ by expanding its geometric series. It diverges.
>
> **IV.2.** By II.2 and IV.1 the limit is zero for odd $N$. For even $N$ take out $D_2(N)=2$. The usual odd-prime factor is $1-1/(p-1)^2$. At a prime dividing $N$, the ratio of the actual factor to this one is
> $$
> \frac{p}{p-1}\frac{(p-1)^2}{p(p-2)}=\frac{p-1}{p-2}.
> $$
> This gives the claimed formula. For $0\le t\le1/4$ integration of $1/(1-t)$ gives $0\le-\log(1-t)\le 2t$. Applying this bound to $1/(p-1)^2$ for $p>2$ proves that the logarithm of $C_2$ converges to a finite real value. In particular $\mathfrak S(N)\ge2C_2>0$ on the even integers.
>
> **V.** Along even integers the predicted main term tends to infinity by this lower bound. Consequently the correction $\delta(N)\le1$ is negligible. Under Conjecture A,
> $$
> g(N)\sim C_2\frac{N}{(\log N)^2}
> \prod_{\substack{p\mid N\\p>2}}\frac{p-1}{p-2}.
> $$
> Part IV takes a limit in $y$ for each fixed $N$. It gives no estimate for the number of prime pairs in the integer interval $2\le p\le N-2$ as $N$ grows. Units may be composite, congruence permits other sums, and a prime dividing $W$ is excluded. For example $\mathfrak S(9)=0$, yet $2+7$ and $7+2$ give $R(9)=2$. Positivity of the local factors for even $N$ alone cannot supply a global representation.

## Related Concepts

- [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]]
- [[07 - Modular Forms/Concepts/Goldbach Partitions|Goldbach Partitions]]
- [[02 - Ring Theory/Concepts/Product Rings and the Chinese Remainder Theorem|Product Rings and the Chinese Remainder Theorem]]
- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]]

## Related Exercises

- [[07 - Modular Forms/Exercises/Exercise MF60 - Translation Averaging Selects Fourier Indices|MF60]] — The same geometric sum selects frequencies divisible by the modulus.
- [[07 - Modular Forms/Exercises/Exercise MF94 - Theta Series and Sums of Two Six and Eight Squares|MF94]] — Compare the normalized quadratic sums in the square problem with the unit averages in Part III.
- [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums|MF112]] — Fourier inversion detects a congruence, and recovering an integer coefficient also requires control of all other exponents in that residue class.
- [[07 - Modular Forms/Exercises/Exercise MF114 - Counting Prime Partitions by Length|MF114]] — The length-two specialization counts unordered prime pairs and explains the diagonal correction.

## Notes

- **Proof scope.** Parts I–IV prove the local formula independently. The passage to an asymptotic for prime pairs in Part V is conditional. All prime counts here are unweighted.
- **Finite check.** For $1\le N\le200$ and $W=2,6,30,210,2310$, direct enumeration of unit pairs, multiplication of the local factors and summation of the divisor terms using the prime values of $c_p(N)$ agreed in all $1{,}000$ cases.
