---
title: "Exercise MF109: The Jacobi Cube and Partition Congruences"
topic: modular-forms
difficulty: advanced
status: not-started
tags:
  - exercise
  - modular-forms
  - q-series
  - hardy-ramanujan
  - adapted-problem
source: "Original problem adapted from G. H. Hardy, Ramanujan (Cambridge, 1940), Lecture VI, §§6.2–6.5, (6.2.1), (6.4.1)–(6.4.3), (6.5.1)–(6.5.2), printed pp. 83–88, PDF pp. 88–93"
adaptation_refs:
  - "Hardy1940/lecture-6/sec-2"
  - "Hardy1940/lecture-6/sec-3"
  - "Hardy1940/lecture-6/sec-4"
  - "Hardy1940/lecture-6/sec-5"
created: 2026-12-26
---

# Exercise MF109: The Jacobi Cube and Partition Congruences

## Problem Statement

> [!question] Original problem adapted from Hardy, Lecture VI
> Work with formal power series. Put $P_n=(q;q)_n=\prod_{r=1}^n(1-q^r)$, $P_0=1$ and $P_\infty=E(q)$. Let $p(n)$ count partitions of $n$, with $p(0)=1$. You may use
> $$
> \begin{aligned}
> J(z;Q)
> &=\sum_{j\in\mathbb Z}(-1)^j z^j Q^{j(j-1)/2}\\
> &=\prod_{r\ge1}(1-Q^r)(1-zQ^{r-1})(1-z^{-1}Q^r).
> \end{aligned}
> $$
> **(a)** With $Q=q$, remove the factor $1-z$ before setting $z=1$. Derive Jacobi's identity
> $$
> E(q)^3=\sum_{j\ge0}(-1)^j(2j+1)q^{j(j+1)/2}.
> $$
> Explain why division and evaluation are legitimate on the series side. Obtain Euler's pentagonal identity from $J(q;q^3)$.
>
> **(b)** Show for each prime $\ell$ that
> $$
> \sum_{n\ge0}p(n)q^n\equiv\frac{E(q)^{\ell-1}}{E(q^\ell)}\pmod\ell.
> $$
> Why does it suffice to inspect one residue class of exponents in the numerator?
>
> **(c)** Use the decomposition $E^4=E\cdot E^3$ and then $E^6=(E^3)^2$. Prove, for all $m\ge0$,
> $$
> p(5m+4)\equiv0\pmod5,\qquad p(7m+5)\equiv0\pmod7.
> $$
> Verify one positive value of $m$ in each case.
>
> **(d)** Try the same termwise argument with $E^{10}=E(E^3)^3$ for the progression $11m+6$. Find a contribution of degree $6$ whose coefficient is a unit modulo $11$. Compute the full coefficient of that degree and explain the difference.

> [!info] Adaptation and proof inputs
> G. H. Hardy, *Ramanujan* (Cambridge, 1940), [Lecture VI, §6.2](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=88), (6.2.1) [printed pp. 83–85, PDF pp. 88–90] gives Euler's identity and Franklin's proof. Section 6.3 [printed p. 86, PDF p. 91] expands the partition generating function. [Sections 6.4–6.5](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=92), (6.4.1)–(6.4.3) and (6.5.1)–(6.5.2) [printed pp. 87–88, PDF pp. 92–93] state the three congruences, quote the cube identity and use completed squares for the first two primes.
>
> The questions, the formal division in (a), the residue tables and the test in (d) are original to this adaptation. The triple product in the displayed convention is the first identity in Kac's Exercise 12.1 [S9, §12.14, printed p. 240, PDF p. 263], with base renamed $Q$. A proof is given in [[07 - Modular Forms/Exercises/Exercise MF108 - A Finite Proof of the Jacobi Triple Product|MF108]].

## Hints

> [!hint]- Hint 1
> The integer indices $-j$ and $j+1$ have the same triangular exponent. Combine their Laurent monomials before evaluating.

> [!hint]- Hint 2
> An inverse series with constant term $1$ and support in multiples of $\ell$ has the same support restriction. List the residues of $j(j+1)/2$ modulo $5$ and $7$ before looking at the factor $2j+1$.

> [!hint]- Hint 3
> In (d) take the term of degree $6$ from one cube and constants from the other factors. To check the total, first cube the polynomial $1-3q+5q^3-7q^6$ modulo $q^7$.

## Solution

> [!success]- Solution
> ### Approach
> Pair the two summands that vanish together at $z=1$. Dividing their sum by $1-z$ records a length $2j+1$. That length will supply the missing prime factor exactly where the triangular exponents alone allow a contribution.
>
> ### Proof
> **(a) The specialization.** Write $T_j=j(j+1)/2$ for $j\ge0$. Each power of $q$ in $J(z;q)$ has a Laurent polynomial coefficient in $z$. Pairing $-j$ with $j+1$ exhausts the integer indices and gives
> $$
> J(z;q)=\sum_{j\ge0}(-1)^j q^{T_j}z^{-j}(1-z^{2j+1}).
> $$
> Dividing by $1-z$ replaces $z^{-j}(1-z^{2j+1})$ by $\sum_{a=-j}^j z^a$. Every coefficient can now be evaluated at $1$, giving $2j+1$. On the product side the factor with $r=1$ in $1-zq^{r-1}$ has been removed. The three remaining products specialize to $E(q)$ each, proving the stated cube identity. Substitution before division would give $0=0$.
>
> At $Q=q^3,z=q$ the three families of exponents are $3r,3r-2,3r-1$. They cover every positive integer once. Hence
> $$
> E(q)=\sum_{k\in\mathbb Z}(-1)^k q^{G_k},\qquad G_k=\frac{k(3k-1)}2.
> $$
> Each product stabilizes in every fixed degree, and the series has only finitely many terms below any bound since $G_k$ grows quadratically. Hardy's bilateral version uses $G_{-k}$.
>
> **(b) Reduction modulo a prime.** In the product of $\sum_{a\ge0}q^{ra}$ over $r\ge1$, the choice of $a$ specifies the multiplicity of part $r$. This gives $\sum_{n\ge0}p(n)q^n=1/E(q)$. By the binomial theorem $(1-q^r)^\ell\equiv1-q^{\ell r}\pmod\ell$, so $E(q)^\ell\equiv E(q^\ell)$. Both sides have constant term $1$. Inverting and multiplying by $E(q)^{\ell-1}$ proves (b).
>
> The denominator contributes the inverse series $\sum_{a\ge0}p(a)q^{\ell a}$. Thus the coefficient of $q^{\ell m+b}$, $0\le b<\ell$, uses only numerator indices $\ell(m-a)+b$ with $0\le a\le m$. It vanishes modulo $\ell$ if each such numerator coefficient vanishes.
>
> **(c) Modulo five.** By (a) the contribution indexed by $(k,j)$ to $E^4$ is $(-1)^{k+j}(2j+1)q^{G_k+T_j}$. Reading the indices from $0$ to $4$ gives
> $$
> \begin{array}{c|ccccc}
> t&0&1&2&3&4\\ \hline
> G_t\bmod 5&0&1&0&2&2\\
> T_t\bmod 5&0&1&3&1&0
> \end{array}
> $$
> These lists also cover negative indices because $2$ is invertible modulo $5$. The only way to get $4$ is $1+3$. Then $j\equiv2\pmod5$, so $5\mid 2j+1$. Each contribution in this class vanishes modulo $5$. Part (b) gives the first congruence.
>
> **Modulo seven.** The index pair $(i,j)$ in $(E^3)^2$ contributes $(-1)^{i+j}(2i+1)(2j+1)q^{T_i+T_j}$. In order from $0$ to $6$ the triangular residues are
> $$
> 0,\ 1,\ 3,\ 6,\ 3,\ 1,\ 0.
> $$
> For a sum of $5$ modulo $7$ the required complements of $0,1,3,6$ are $5,4,2,6$. Only $6$ occurs. Thus $i\equiv j\equiv3\pmod7$ and both odd factors are divisible by $7$. Although the numerator coefficient is divisible by $49$, the reduction in (b) is only modulo $7$. It yields the second congruence.
>
> For a check use the recurrence obtained by taking the coefficient of $q^n$ in $E(q)\sum_{a\ge0}p(a)q^a=1$. Through $n=12$, for $n\ge1$, it reads
> $$
> p(n)=p(n-1)+p(n-2)-p(n-5)-p(n-7)+p(n-12)
> $$
> with $p(t)=0$ for $t<0$. Starting at $p(0)=1$ gives $1,1,2,3,5,7,11,15,22,30,42,56,77$ for indices $0$ through $12$. At $m=1$ this gives $p(9)=30$ and $p(12)=77$.
>
> **(d) Modulo eleven.** The choice $k=0$ and ordered cube indices $(3,0,0)$ contributes $-7q^6$. This term survives modulo $11$. To see what happens after addition, multiply the following truncated series modulo $q^7$.
> $$
> \begin{aligned}
> E^9&\equiv(1-3q+5q^3-7q^6)^3\\
> &\equiv 1-9q+27q^2-12q^3-90q^4+135q^5+54q^6,\\
> E&\equiv1-q-q^2+q^5.
> \end{aligned}
> $$
> The coefficient of $q^6$ in $E^{10}$ is $54-135+90-9=0$. Distinct contributions cancel. Part (b) still works for $\ell=11$, but individual summands in this decomposition need not vanish. This calculation verifies the first case $p(6)=11$ modulo $11$ and gives no proof for all $m$.

## Related Concepts

- [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi Triple Product]]
- [[07 - Modular Forms/Concepts/Partition Function|Partition Function]]
- [[07 - Modular Forms/Concepts/Eta Function#Pentagonal Number Theorem|Eta Function — Pentagonal Number Theorem]]
- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep9 - Jacobi Triple Product|Rep9]] — The affine denominator identity gives the two-variable product from which the cube is extracted.
- [[06 - Representation Theory/Exercises/Exercise Rep10 - Euler Pentagonal Theorem|Rep10]] — Specializing at $Q=q^3,z=q$ gives the other factor in $E^4$ and the recurrence used to check the examples.
- [[07 - Modular Forms/Exercises/Exercise MF10 - Partition Congruences|MF10]] — The eta quotient there yields the same reduction modulo five, with Jacobi's cube supplied as an input.
- [[07 - Modular Forms/Exercises/Exercise MF108 - A Finite Proof of the Jacobi Triple Product|MF108]] — The finite identity and its limit justify the product used at the start of (a).

## Notes

- **Proof status.** Independent solution of the adapted problem, conditional only on the stated triple product. No modular transformation law is required.
- **Boundary.** Hardy states the congruence modulo $11$ in (6.4.3) and flags the difficulty at the end of §6.5 [printed pp. 87–88, PDF pp. 92–93]. The obstruction in (d) concerns termwise divisibility for the particular expansion $E(E^3)^3$.
