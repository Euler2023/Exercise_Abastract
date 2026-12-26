---
title: "Exercise MF110: Gap Conditions and Residues Modulo Five"
topic: modular-forms
difficulty: intermediate
status: not-started
tags:
  - exercise
  - modular-forms
  - q-series
  - hardy-ramanujan
  - adapted-problem
source: "Original problem adapted from G. H. Hardy, Ramanujan (Cambridge, 1940), Lecture VI, §§6.8–6.13, (6.8.1–2), (6.10.1–2), (6.12.2) and (6.13.4), printed pp. 90–96, PDF pp. 95–101, with Lecture XII, §12.2, printed pp. 212–213, PDF pp. 217–218"
adaptation_refs:
  - "Hardy1940/lecture-6/sec-8"
  - "Hardy1940/lecture-6/sec-9"
  - "Hardy1940/lecture-6/sec-10"
  - "Hardy1940/lecture-6/sec-11"
  - "Hardy1940/lecture-6/sec-12"
  - "Hardy1940/lecture-6/sec-13"
  - "Hardy1940/lecture-12/sec-2"
created: 2026-12-26
---

# Exercise MF110: Gap Conditions and Residues Modulo Five

## Problem Statement

> [!question] Two ways of restricting a partition
> Why might the partition $5+3+1$ of $9$ have anything to do with $4+4+1$? Compare two counting rules. For $s\in\{0,1\}$ let
>
> - $A_s(n,m)$ count partitions of $n$ into exactly $m$ parts, each at least $1+s$, with consecutive parts in descending order differing by at least $2$.
> - $B_s(n)$ count partitions of $n$ into parts congruent to $\pm(1+s)\pmod 5$, with repetitions allowed.
>
> Include the empty partition of $0$. Work with formal power series. Put $P_m=(q;q)_m=\prod_{k=1}^m(1-q^k)$, $P_0=1$, $E(q)=P_\infty$, and
> $$
> F_s(y,q)=\sum_{n,m\ge0} A_s(n,m)y^m q^n,\qquad
> C_s(q)=\sum_{n\ge0} B_s(n)q^n .
> $$
> Do not assume the Rogers–Ramanujan identities. The aim is to isolate the precise step needed to prove them.
>
> **I. The gap condition.**
>
> **(a)** List the partitions of $9$ under both rules for each $s$. Does the agreement of the counts persist if both lists are restricted to one part?
>
> **(b)** Find the partition of least weight with $m$ parts under rule $A_s$. By subtracting it row by row, prove
> $$
> F_s(y,q)=\sum_{m\ge0}\frac{y^m q^{m(m+s)}}{P_m}.
> $$
>
> **(c)** Separate the partitions according to whether the smallest permitted part occurs. Obtain a functional equation relating $F_s(y,q)$, $F_s(yq,q)$ and $F_s(yq^2,q)$. Recover the answer to (b) by uniqueness.
>
> **II. The residue condition.**
>
> **(d)** Express $C_s$ as a product. Which three residue classes survive in $E(q)C_s(q)$? Find $r_s\in\{1,2\}$ such that this product equals $J(q^{r_s};q^5)$, using the identity below. Compute the first five nonzero terms in each case.
>
> **(e)** Let $p(k)$ count unrestricted partitions, with $p(0)=1$ and $p(k)=0$ for $k<0$. Express $B_s(n)$ as a finite alternating sum of values of $p$. Check (a) this way. State the two series identities still needed to conclude that $F_s(1,q)=C_s(q)$.
>
> **III. Recovering the two numerators from one Fourier expansion.**
>
> **(f)** For an invertible indeterminate $t$, expand $J(-x^{1/2}t;x)$ in powers of $x^{1/2}$. Pair opposite powers of $t$ and put $t=e^{i\theta}$. Determine the harmonic at $x^{9/2}$ and resolve the discrepancy in the source below. Then return to the Laurent expansion and recover both numerators in (d) by specializing $x=q^5$ and choosing $t$. Justify the substitutions.

> [!info] Adaptation and permitted input
> This problem adapts G. H. Hardy, *Ramanujan* (Cambridge, 1940), Lecture VI. The two counting rules come from [(6.8.1)–(6.8.2) and §6.9](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=95), including Hardy's $n=9$ example for $s=0$ [printed pp. 90–92, PDF pp. 95–97]. The product reduction is §6.10, (6.10.1)–(6.10.2) [printed pp. 92–93, PDF pp. 97–98]. The shift in §§6.11–6.12 gives $H_2(a,q)=H_2(aq,q)+aH_2(aq^2,q)$ in (6.12.2) [printed pp. 93–95, PDF pp. 98–100]. The marked partition proof, the second enumeration, the convolution test and the final choice of $t$ are added here.
>
> You may use the [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi triple product]], the unnumbered factorization in Hardy, Lecture XII, §12.2 [printed pp. 212–213, PDF pp. 217–218], with $a=-z$ and $b=-Q/z$.
> $$
> J(z;Q)=\sum_{j\in\mathbb Z}(-1)^jz^jQ^{j(j-1)/2}
> =\prod_{k\ge1}(1-Q^k)(1-zQ^{k-1})(1-z^{-1}Q^k).
> $$

> [!warning] Source issue in §6.13
> In the numerator on the left of [(6.13.4)](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=101) Hardy prints $2x^{9/2}\cos 2\theta$. The preceding unnumbered theta formula has $2x^{9/2}\cos 3\theta$ [printed p. 96, PDF p. 101]. Part (f) decides between the two.

## Hints

> [!hint]- Hint 1 — A staircase
> Read from the smallest part upwards. How little can each successive part increase? For the remaining rows, consider the differences between successive lengths.

> [!hint]- Hint 2 — Moving the lower bound
> Increasing every part by one replaces $y$ by $yq$. After removing a part $1+s$, the other parts are at least $3+s$.

> [!hint]- Hint 3 — Missing residue classes
> The two factors containing $z$ in the product select opposite residues. The factors of $C_s$ cancel two residue classes of $E$ before this selection.

> [!hint]- Hint 4 — A Laurent variable
> First treat $t$ and $t^{-1}$ as formal symbols. Match $-x^{1/2}t$ to the argument of $J$ in (d) before attempting any trigonometric substitution.

## Solution

> [!success]- Solution
> ### Approach
> Mark the number of parts while removing the staircase. On the other side, multiply by the Euler product to expose the three residue classes of a theta product. Comparing the two calculations identifies exactly what remains to be proved.
>
> ### Proof
> **(a)** Write $a^k$ in a partition list for $k$ copies of the part $a$. For $s=0$ the two lists are
> $$
> \begin{aligned}
> A_0&:\quad (9),\ (8,1),\ (7,2),\ (6,3),\ (5,3,1),\\
> B_0&:\quad (9),\ (6,1^3),\ (4,4,1),\ (4,1^5),\ (1^9).
> \end{aligned}
> $$
> For $s=1$ they are
> $$
> \begin{aligned}
> A_1&:\quad (9),\ (7,2),\ (6,3),\\
> B_1&:\quad (7,2),\ (3,3,3),\ (3,2,2,2).
> \end{aligned}
> $$
> The totals agree in each case. The one-part counts agree for $s=0$, but for $s=1$ the part $9$ is allowed only on the gap side. Even for $s=0$, the two-part counts are $3$ and $0$. Thus a length-preserving correspondence cannot explain the two identities.
>
> **(b)** In descending order the unique minimum has entries $d_i=1+s+2(m-i)$ for $1\le i\le m$, with sum $m(m+s)$. Subtracting $d_i$ from each $\lambda_i$ gives $\mu_1\ge\cdots\ge\mu_m\ge0$, and adding $d_i$ back recovers every admissible $\lambda$ once. Put $\mu_{m+1}=0$. The independent increments $\mu_i-\mu_{i+1}$ contribute $i(\mu_i-\mu_{i+1})$ to the weight, giving the product $1/P_m$. The empty staircase gives $1$ at $m=0$. Restoring the weight and marking the length yields the stated sum.
>
> **(c)** If the part $1+s$ is absent, subtract $1$ from every part. If it is present, remove it and subtract $2$ from every remaining part. Each operation maps its class bijectively to the whole family, with inverse given by the reverse additions and, in the second case, appending $1+s$. Hence
> $$
> F_s(y,q)=F_s(yq,q)+yq^{1+s}F_s(yq^2,q).
> $$
> This has the form of (6.12.2) with $a=yq^{1+s}$. Writing $c_m$ for the coefficient of $y^m$ gives $c_0=1$ and $(1-q^m)c_m=q^{2m-1+s}c_{m-1}$ for $m\ge1$. Each $1-q^m$ is a unit. Iteration gives $c_m=q^{m(m+s)}/P_m$, proving uniqueness.
>
> **(d)** Each allowed size contributes a geometric series. Thus
> $$
> C_s(q)=\prod_{\substack{k\ge1\\ k\equiv\pm(1+s)\bmod 5}}(1-q^k)^{-1}.
> $$
> Cancellation against $E$ leaves $0,\pm r_s$ modulo $5$, where $r_s=2-s$. These are precisely the exponents $5k$, $5(k-1)+r_s$ and $5k-r_s$ for $k\ge1$. The permitted identity gives
> $$
> E(q)C_s(q)=J(q^{r_s};q^5)
> =\sum_{j\in\mathbb Z}(-1)^j q^{D_s(j)},\qquad
> D_s(j)=\frac{5j^2-(1+2s)j}{2}.
> $$
> The indices $0,1,-1,2,-2$ give
> $$
> \begin{aligned}
> E(q)C_0(q)&=1-q^2-q^3+q^9+q^{11}+\cdots,\\
> E(q)C_1(q)&=1-q-q^4+q^7+q^{13}+\cdots.
> \end{aligned}
> $$
> For $k\ge1$, $D_s(k)<D_s(-k)<D_s(k+1)$, so these terms occur in increasing order.
>
> **(e)** Allowing each positive part size freely gives $1/E(q)=\sum_{n\ge0}p(n)q^n$. Coefficient extraction yields
> $$
> B_s(n)=\sum_{j\in\mathbb Z}(-1)^j p\bigl(n-D_s(j)\bigr).
> $$
> Only finitely many terms survive since $D_s(j)$ grows quadratically. Using the pentagonal recurrence from [[06 - Representation Theory/Exercises/Exercise Rep10 - Euler Pentagonal Theorem|Rep10]] gives
> $$
> \begin{aligned}
> B_0(9)&=p(9)-p(7)-p(6)+p(0)=30-15-11+1=5,\\
> B_1(9)&=p(9)-p(8)-p(5)+p(2)=30-22-7+2=3.
> \end{aligned}
> $$
> The two assertions still needed are
> $$
> E(q)\sum_{m\ge0}\frac{q^{m(m+s)}}{P_m}
> =\sum_{j\in\mathbb Z}(-1)^j q^{D_s(j)}
> \qquad(s=0,1).
> $$
> Indeed $E$ is invertible, and $y=1$ is legitimate because $m(m+s)\le n$ bounds the lengths at each weight $n$. The triple product evaluates $E C_s$ whereas the staircase evaluates $F_s$. Equating $E F_s(1,q)$ with the bilateral sum requires a further argument.
>
> **(f)** The signs cancel and the exponent becomes $j/2+j(j-1)/2=j^2/2$. Thus
> $$
> \begin{aligned}
> J(-x^{1/2}t;x)
> &=1+\sum_{j\ge1} x^{j^2/2}(t^j+t^{-j})\\
> &=E(x)\prod_{k\ge1}
> (1+x^{k-1/2}t)(1+x^{k-1/2}t^{-1}).
> \end{aligned}
> $$
> With $t=e^{i\theta}$ the coefficient at $x^{9/2}$ is $2\cos(3\theta)$ since only $j=\pm3$ contribute. This verifies the preceding unnumbered formula and corrects (6.13.4). For instance, at $\theta=\pi/2$ the correct coefficient vanishes while the printed one gives $-2$.
>
> In the Laurent expression choose $x=q^5$ and $t=-q^{r_s-5/2}$. The argument $-x^{1/2}t$ becomes $q^{r_s}$. Each paired term gives $(-1)^j(q^{D_s(j)}+q^{D_s(-j)})$. These exponents tend to infinity, and the two product exponents are $5(k-1)+r_s$ and $5k-r_s$, both positive and increasing. The specialization is therefore well defined coefficient by coefficient, even though $t$ has negative degree in $q^{1/2}$.

## Related Concepts

- [[07 - Modular Forms/Concepts/Goldbach Partitions|Goldbach Partitions]] also distinguishes a length-marked coefficient from the sum over all lengths.

- [[07 - Modular Forms/Concepts/Partition Function|Partition Function]]
- [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi Triple Product]]
- [[07 - Modular Forms/Concepts/Rogers-Ramanujan Identities|Rogers-Ramanujan Identities]]
- [[02 - Ring Theory/Concepts/Formal Power Series|Formal Power Series]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep9 - Jacobi Triple Product|Rep9]] — Its first identity supplies $J(z;Q)$ with $v=z$ and $u=Q/z$.
- [[06 - Representation Theory/Exercises/Exercise Rep10 - Euler Pentagonal Theorem|Rep10]] — The base $q^3$ covers every residue class and supplies the recurrence used in (e).
- [[07 - Modular Forms/Exercises/Exercise MF108 - A Finite Proof of the Jacobi Triple Product|MF108]] — The finite product argument proves the identity used in (d) and (f).
- [[07 - Modular Forms/Exercises/Exercise MF111 - From Finite Rogers Sums to Both Infinite Products|MF111]] — Finite sums and a rectangle decomposition establish the two equalities left open in (e).
- [[07 - Modular Forms/Exercises/Exercise MF114 - Counting Prime Partitions by Length|MF114]] — The prime product tracks length with a second variable and exhibits the diagonal correction at length two.

## Notes

- This is a newly composed exercise based on Hardy's exposition. The questions, hints and solution are independent adaptations. Hardy writes $x$ for the variable called $q$ in parts I and II.
- The staircase changes the size of a partition and retains its length after padding with zeroes. It gives a bijection for fixed $m$ in (b). It does not send individual gap partitions to partitions with the prescribed residues.
- In [[07 - Modular Forms/Exercises/Exercise MF111 - From Finite Rogers Sums to Both Infinite Products|MF111]], $R_s$ denotes the gap series $F_s(1,q)$. Its second numerator $J(q^4;q^5)$ agrees with $J(q;q^5)$ here by reversing $j$ in the bilateral sum.
