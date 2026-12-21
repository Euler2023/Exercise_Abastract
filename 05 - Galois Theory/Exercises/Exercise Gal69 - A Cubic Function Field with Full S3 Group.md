---
title: "Exercise Gal69: A Cubic Function Field with Full S3 Group"
topic: galois-theory
difficulty: advanced
status: not-started
tags: [exercise, galois-theory, function-fields, ramification]
source: "Michael Artin, Algebra, 2nd ed., Ch. 16, Miscellaneous Ex. M.9, printed p. 512, PDF p. 524"
created: 2026-08-12
---

# Exercise Gal69: A Cubic Function Field with Full $S_3$ Group

## Problem Statement

> [!question] Exercise *M.9
> Let $f(t,x)$ be an irreducible polynomial in $\mathbb C[t,x]$ that is monic and cubic when regarded as a polynomial in $x$. Assume that for some $t_0$, the polynomial $f(t_0,x)$ has one simple root and one double root. Prove that the splitting field $K$ of $f(x)$ over $\mathbb C(t)$ has degree $6$.

> [!warning] Source issue — the double root may come from a node
> The printed assertion is false. A double root $x_0$ can arise from two distinct unramified points of the normalization. One sufficient extra hypothesis is $f_t(t_0,x_0)\ne 0$. The solution treats both versions.

## Hints

> [!hint]- Hint 1
> Compare the roots of $x^3-3tx-t-t^2$ at $t=1$ with their behavior on the parameter line $t=z^3$. Try $x=z+z^2$.

> [!hint]- Hint 2
> For the strengthened statement translate $x_0$ to $0$. Which term of the cubic discriminant can vanish to exactly first order at $t_0$?

## Solution

> [!success]- Solution
> ### Approach
> Parametrize a cubic whose branches cross. Then use the discriminant to see what changes when the plane curve is smooth at the double root.
>
> ### Proof
> **Counterexample to the printed statement.** Take the polynomial in [[08 - Arithmetic Geometry/Exercises/Exercise AG11 - Branch Points and Gluing Data|AG11]], part (h),
> $$
> f(t,x)=x^3-3tx-t-t^2.
> $$
> It satisfies [[02 - Ring Theory/Concepts/Irreducible Polynomials#Eisenstein's criterion|Eisenstein's criterion]] at $t$ in $\mathbb C[t][x]$ since $-t(1+t)$ is divisible by $t$ exactly once. Yet
> $$
> f(1,x)=(x-2)(x+1)^2,\qquad f_t(1,-1)=0.
> $$
> Set $t=z^3$ and choose a primitive cube root of unity $\zeta$. For $w=\zeta^k z$ with $k=0,1,2$ we have
> $$
> (w+w^2)^3=w^3+3w^3(w+w^2)+w^6.
> $$
> Thus the three distinct rational functions $\zeta^k z+\zeta^{2k}z^2$ are all the roots. The splitting field lies in $\mathbb C(z)$, which has degree $3$ over $\mathbb C(t)$ by Eisenstein applied to $Z^3-t$. A single root already has degree $3$ by irreducibility, so $K=\mathbb C(z)$ and $[K:\mathbb C(t)]=3$.
>
> At $t=1$ the two parameters $\zeta$ and $\zeta^2$ both give $x=-1$. Since $dt/dz=3z^2$ is nonzero at both, each branch returns to itself around a small loop. The apparent collision yields no transposition.
>
> **Proof with $f_t(t_0,x_0)\ne0$.** Put $y=x-x_0$ and write
> $$
> f(t,x_0+y)=y^3+a(t)y^2+b(t)y+c(t).
> $$
> The root multiplicities give $a(t_0)\ne0$ and $b(t_0)=c(t_0)=0$. Also $c'(t_0)=f_t(t_0,x_0)\ne0$. In the [[02 - Ring Theory/Concepts/Polynomial Discriminants|cubic discriminant]]
> $$
> D=a^2b^2-4b^3-4a^3c-27c^2+18abc
> $$
> every term except $-4a^3c$ vanishes to order at least two. Thus $D$ has a simple zero and cannot be a square in $\mathbb C(t)$. The product of the three pairwise root differences squares to $D$ and changes sign under odd permutations. If every automorphism were even, the product would lie in the base field by Galois theory, a contradiction.
>
> By [[02 - Ring Theory/Concepts/Irreducible Polynomials#Gauss's lemma and primitive polynomials|Gauss's lemma]] the cubic is irreducible over $\mathbb C(t)$, so its Galois group acts transitively. Its order is divisible by $3$ by [[01 - Group Theory/Concepts/Group Actions#Fundamental Theorem|orbit–stabilizer]] and by $2$ since every odd element of $S_3$ is a transposition. The group is therefore $S_3$, and the splitting field has degree $6$.

## Related Concepts

- [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy|Branch Points and Monodromy]]
- [[02 - Ring Theory/Concepts/Polynomial Discriminants|Polynomial Discriminants]]
- [[02 - Ring Theory/Concepts/Irreducible Polynomials|Irreducible Polynomials]]
- [[03 - Field Theory/Concepts/Function Fields|Function Fields]]
- [[03 - Field Theory/Concepts/Splitting Fields|Splitting Fields]]
- [[05 - Galois Theory/Concepts/Galois Group|Galois Group]]
- [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces|Riemann Surfaces]]
- [[01 - Group Theory/Concepts/Group Actions|Group Actions]]

## Related Exercises

- [[08 - Arithmetic Geometry/Exercises/Exercise AG11 - Branch Points and Gluing Data|AG11]] — Part (h) supplies an irreducible cubic whose double root comes from two unramified branches.
- [[05 - Galois Theory/Exercises/Exercise Gal87 - Galois Groups of Six Rational Function Cubics|Gal87]] — Compare the discriminant square test for irreducible cubics over $\mathbb C(t)$ with a double-root specialization.

## Notes

The statement is from Artin [S1, Ch. 16, *M.9, printed p. 512, PDF p. 524]. The counterexample uses his polynomial from [S1, Ch. 15, §15.9, Ex. 9.2(h), printed p. 475, PDF p. 487]. Both arguments above are independent derivations.

Artin's [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#The Local Cycle Criterion|Lemma 15.9.13]] says that a root of multiplicity $k$ with $f_t\ne0$ gives a local $k$-cycle [S1, printed p. 469, PDF p. 481]. Here the extra condition gives a transposition. The discriminant proof avoids importing the monodromy–Galois correspondence.
