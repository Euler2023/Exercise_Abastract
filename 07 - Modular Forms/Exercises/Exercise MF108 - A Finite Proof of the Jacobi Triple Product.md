---
title: "Exercise MF108: A Finite Proof of the Jacobi Triple Product"
topic: modular-forms
difficulty: advanced
status: not-started
tags:
  - exercise
  - modular-forms
  - q-series
  - hardy-ramanujan
  - adapted-problem
source: "Original problem adapted from G. H. Hardy, Ramanujan (Cambridge, 1940), XII §12.2, printed pp. 212–213, PDF pp. 217–218, and VI §§6.2, 6.13, printed pp. 83, 95–96, PDF pp. 88, 100–101"
adaptation_refs:
  - "Hardy1940/lecture-12/sec-2"
  - "Hardy1940/lecture-6/sec-2"
  - "Hardy1940/lecture-6/sec-13"
created: 2026-12-26
---

# Exercise MF108: A Finite Proof of the Jacobi Triple Product

## Problem Statement

> [!question] How can a finite polynomial determine an infinite product?
> Let $Q,z$ be indeterminates. Write $(t;Q)_n=\prod_{r=0}^{n-1}(1-tQ^r)$, $P_n=(Q;Q)_n$ and $E(Q)=\prod_{r\ge1}(1-Q^r)$. Empty products equal one. You may use the conclusion of any earlier part in the next.
>
> **I. A polynomial hidden in a quotient**
>
> 1. For $0\le k\le n$ set $C_{n,k}=P_n/(P_kP_{n-k})$ and put $C_{n,k}=0$ outside this range. Find a recurrence expressing $C_{n+1,k}$ in terms of $C_{n,k}$ and $C_{n,k-1}$. Prove that $C_{n,k}$ is a polynomial in $Q$ with nonnegative integer coefficients.
> 2. Expand $(t;Q)_n$ in powers of $t$ in terms of the $C_{n,k}$.
>
> **II. Center the polynomial**
>
> 3. Apply I to $(zQ^{-N};Q)_{2N}$. Extract a monomial so that the remaining product is $(z;Q)_N(Q/z;Q)_N$. Find its coefficient of $z^m$ for every integer $m$.
> 4. Work modulo $Q^{D+1}$, with $D\ge0$. Which $m$ can occur? Give an explicit sufficient bound on $N$ for the coefficients to stabilize. Deduce the Jacobi triple product, including the factor independent of $z$. Check the coefficient of $Q^0$.
>
> **III. Two ways to choose the exponents**
>
> 5. Write $J(z;Q)$ for the bilateral series obtained after multiplying the limiting product in II by $E(Q)$. Express Ramanujan's $f(a,b)$ in terms of $J$ and recover the signs of the two root variables in Rep9.
> 6. From $f(-q,-q^2)$ recover Euler's pentagonal series. From $f(q,q^3)$ obtain a product for $\sum_{r\ge0}q^{r(r+1)/2}$. Explain why no triangular number is counted twice.

> [!info] Adapted from Hardy, with a new proof problem
> In *Ramanujan* (Cambridge, 1940), [XII §12.2](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=218), printed pp. 212–213, PDF pp. 217–218, Hardy gives the unnumbered series
> $$
> f(a,b)=1+(a+b)+ab(a^2+b^2)+a^3b^3(a^3+b^3)+\cdots
> $$
> and the Jacobi factorization, followed by Euler's and Gauss's specializations. VI §6.2, (6.2.1), printed p. 83, PDF p. 88, gives Euler's formula with the index reversed. [VI §6.13](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=100), printed pp. 95–96, PDF pp. 100–101, expands an infinite product and invokes a theta identity. The centered finite product, stabilization bound and questions here are new. In Kac, §10.11, Exercise 10.9 [S9, printed p. 185, PDF p. 208], the first sum has terms $(-1)^m u^{m(m-1)/2}v^{m(m+1)/2}$.

## Hints

> [!hint]- Hint 1
> Clear the two denominators of $C_{n,k}$ and $C_{n,k-1}$ using $P_kP_{n+1-k}$. Match the new factor $1-tQ^n$.

> [!hint]- Hint 2
> Write $1-zQ^{-r}=-zQ^{-r}(1-Q^r/z)$ for each $1\le r\le N$. The central coefficient occurs at $k=N$.

> [!hint]- Hint 3
> A factor $1-Q^j$ with $j>D$ can be discarded even in a denominator. For the last question, split the bilateral sum into $m\ge1$ and $m\le0$.

## Solution

> [!success]- Solution
> ### Approach
> Center a finite binomial expansion at $k=N$. For fixed $m=k-N$, the three finite factorials all tend to the same unit. Their quotient accounts for the missing third product.
>
> ### Proof
> **1.** The recurrence is
> $$
> C_{n+1,k}=C_{n,k}+Q^{n+1-k}C_{n,k-1}\qquad(0\le k\le n+1).
> $$
> In the interior the numerators over $P_kP_{n+1-k}$ add to
> $$
> P_n\bigl(1-Q^{n+1-k}+Q^{n+1-k}(1-Q^k)\bigr)=P_{n+1}.
> $$
> Both endpoints give $1$. Starting at $C_{0,0}=1$ proves polynomiality and nonnegativity by induction.
>
> **2.** Induct on $n$ starting with the empty product. Multiplication by $1-tQ^n$ adds the old coefficient of $t^k$ to $-Q^n$ times that of $t^{k-1}$. Factoring out $(-1)^kQ^{k(k-1)/2}$ leaves precisely the recurrence in 1. Thus
> $$
> (t;Q)_n=\sum_{k=0}^n(-1)^kQ^{k(k-1)/2}C_{n,k}t^k.
> $$
>
> **3.** First work with Laurent polynomials in both variables. Changing the $N$ negative powers in the product gives
> $$
> (z;Q)_N(Q/z;Q)_N=(-z)^{-N}Q^{N(N+1)/2}(zQ^{-N};Q)_{2N}.
> $$
> Put $k=N+m$. The exponent $k(k-1)/2-Nk+N(N+1)/2$ becomes $m(m-1)/2$. The coefficient is therefore $(-1)^mQ^{m(m-1)/2}C_{2N,N+m}$, zero for $|m|>N$. All remaining $Q$-exponents are nonnegative.
>
> **4.** Only $m(m-1)/2\le D$ contributes. In particular $|m|\le M=\lfloor(1+\sqrt{1+8D})/2\rfloor$. Take $N\ge D+M$. Each of $2N,N+m,N-m$ is then at least $D$, so all three factorials are congruent to $E(Q)$ modulo $Q^{D+1}$. Their constant terms are $1$, hence $C_{2N,N+m}\equiv E(Q)^{-1}$. The first omitted factors on the left start in degrees $N$ and $N+1$. Multiplying by $E(Q)$ and letting $D$ vary proves
> $$
> J(z;Q)=\sum_{m\in\mathbb Z}(-1)^mz^mQ^{m(m-1)/2}
> =E(Q)(z;Q)_\infty(Q/z;Q)_\infty.
> $$
> The terms $m=0,1$ give $1-z$, the only surviving factor on the product side at $Q=0$.
>
> **5.** Pairing opposite indices recovers the indicated expansion of $f$ from
> $$
> J(-a;ab)=\sum_{m\in\mathbb Z}a^{m(m+1)/2}b^{m(m-1)/2}.
> $$
> The exponents are nonnegative and their sum is $m^2$. The product factors start with $1+a,1+b,1-ab$. More precisely the monomials in the $n$th triple have total degrees $2n-1,2n-1,2n$. Hence the product and the bilateral sum specialize coefficientwise. Take $a=-v,b=-u$. Since $(-1)^{m^2}=(-1)^m$, we get the first sum of Rep9, with $Q=uv,z=v$.
>
> **6.** In $J(q;q^3)$ the exponents of the factors are $3n,3n-2,3n-1$ for $n\ge1$. They cover all positive integers once, giving
> $$
> E(q)=\sum_{m\in\mathbb Z}(-1)^m q^{m(3m-1)/2}.
> $$
> In $J(-q;q^4)$ the exponent is $m(2m-1)$. For $m\ge1$ this is the triangular number of index $2m-1$, and for $m\le0$ it has index $-2m$. These indices partition the nonnegative integers. Hence
> $$
> \sum_{r\ge0}q^{r(r+1)/2}
> =E(q^4)\prod_{j\ge1,\ j\ \mathrm{odd}}(1+q^j)
> =\frac{E(q^2)}{\prod_{j\ge1,\ j\ \mathrm{odd}}(1-q^j)}.
> $$
> Indeed $1+q^j=(1-q^{2j})/(1-q^j)$, and the $2j$ for odd $j$ supply exactly the positive even exponents missing from $E(q^4)$.

## Related Concepts

- [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi Triple Product]]
- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]]
- [[02 - Ring Theory/Concepts/Formal Power Series|Formal Power Series]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep9 - Jacobi Triple Product|Rep9]] — The affine denominator formula gives the same bilateral series by a different argument.
- [[06 - Representation Theory/Exercises/Exercise Rep10 - Euler Pentagonal Theorem|Rep10]] — Apply the first specialization in III to compute the partition recurrence.
- [[07 - Modular Forms/Exercises/Exercise MF109 - The Jacobi Cube and Partition Congruences|MF109]] — Remove the vanishing factor at $z=1$ to get an identity for $E(Q)^3$.
- [[07 - Modular Forms/Exercises/Exercise MF110 - Gap Conditions and Residues Modulo Five|MF110]] — Replacing the base $q^3$ by $q^5$ leaves two residue classes uncovered.
- [[07 - Modular Forms/Exercises/Exercise MF111 - From Finite Rogers Sums to Both Infinite Products|MF111]] — The same third factor emerges from a rectangle decomposition of partitions.

## Notes

The proof is independent of the affine denominator formula and of Hardy's cited theta identity. Passing to the limit for each fixed $m$ needs the finite bound in part 4 to justify the bilateral sum. The auxiliary substitution involving $Q^{-N}$ is made before any infinite series is formed.
