---
title: "Exercise R213: The Gaussian Integers Form a Principal Ring"
topic: ring-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - ring-theory
  - gaussian-integers
  - euclidean-domains
  - principal-ideal-domains
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. II, Rings, Exercise 9, printed p. 115, PDF p. 130"
created: 2026-08-28
---

# Exercise R213: The Gaussian Integers Form a Principal Ring

## Problem Statement

> [!question] Exercise 9
> Let $i$ be the complex number $\sqrt{-1}$. Show that the ring $\mathbb Z[i]$ is principal, and hence factorial. What are the units?

## Hints

> [!hint]- Hint 1
> For $z\in\mathbb C$, choose a Gaussian integer by rounding both coordinates of $z$ to nearest integers.

> [!hint]- Hint 2
> Use the norm $N(a+bi)=a^2+b^2$ as a Euclidean function.

## Solution

> [!success]- Solution
> ### Approach
> Approximate the quotient by a Gaussian lattice point and apply the Euclidean norm argument to a nonzero ideal.
>
> ### Proof
> For $\alpha=a+bi\in\mathbb Z[i]$, define
>
> $$
> N(\alpha)=\alpha\overline\alpha=a^2+b^2.
> $$
>
> The norm is multiplicative. Given $\alpha,\beta\in\mathbb Z[i]$ with $\beta\ne0$, choose $q=m+ni\in\mathbb Z[i]$ by rounding the real and imaginary parts of $\alpha/\beta$ to nearest integers. Then
>
> $$
> \left|\frac\alpha\beta-q\right|^2
> \le\frac14+\frac14=\frac12.
> $$
>
> With $r=\alpha-q\beta$, this gives
>
> $$
> N(r)=N(\beta)\left|\frac\alpha\beta-q\right|^2
> \le\frac12N(\beta)<N(\beta).
> $$
>
> Thus $\mathbb Z[i]$ is Euclidean.
>
> Let $I\ne(0)$ be an ideal and choose $0\ne\delta\in I$ with minimal norm. For any $\alpha\in I$, Euclidean division gives $\alpha=q\delta+r$ with either $r=0$ or $N(r)<N(\delta)$. Since $r\in I$, minimality forces $r=0$. Hence every $\alpha\in I$ belongs to $(\delta)$, while $\delta\in I$ gives the reverse inclusion. Therefore $I=(\delta)$, so $\mathbb Z[i]$ is principal and hence factorial.
>
> Finally, $u$ is a unit exactly when $N(u)=1$. The integer solutions of
>
> $$
> a^2+b^2=1
> $$
>
> are $(\pm1,0)$ and $(0,\pm1)$. Thus
>
> $$
> \mathbb Z[i]^\times=\{\pm1,\pm i\}.
> $$

## Related Concepts

- [[02 - Ring Theory/Concepts/Euclidean Domains|Euclidean Domains]]
- [[02 - Ring Theory/Concepts/Principal Ideal Domains|Principal Ideal Domains]]
- [[02 - Ring Theory/Concepts/Unique Factorization Domains|Unique Factorization Domains]]
- [[02 - Ring Theory/Concepts/Ideals|Ideals]]
- [[02 - Ring Theory/Concepts/Subrings|Subrings]]
- [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|Complex Tori and Isogenies]]
- [[01 - Group Theory/Concepts/Semigroups Monoids and Units|Semigroups Monoids and Units]]
- [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein Series]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]

## Related Exercises

- [[02 - Ring Theory/Exercises/Exercise R113 - Gaussian Division with Remainder|R113]] — Division with decreasing norm gives a generator of each nonzero ideal.
- [[08 - Arithmetic Geometry/Exercises/Exercise AG68 - Square and Hexagonal Weierstrass Lattices|AG68]] — The unit $i$ acts on the square lattice and forces the corresponding symmetry of the Weierstrass function.
- [[07 - Modular Forms/Exercises/Exercise MF19 - Special Values of the Modular Invariant at Elliptic Points|MF19]] — The same rotation forces the weight-six series to vanish at $i$.

## Notes

> [!example] All Gaussian ideals give the square torus
> Every nonzero [[02 - Ring Theory/Concepts/Ideals|ideal]] of the [[02 - Ring Theory/Concepts/Subrings|Gaussian integers]] $R=\mathbb Z[i]$ has the form $\alpha R$, so division by $\alpha$ identifies its [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|complex torus]] with $\mathbb C/R$. Its holomorphic group automorphisms are the four [[01 - Group Theory/Concepts/Semigroups Monoids and Units|units]] of $R$. Since $iR=R$, the [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein series]] $G_6(R)=\sum_{0\ne w\in R}w^{-6}$ satisfies $G_6(R)=i^{-6}G_6(R)=-G_6(R)$. Thus $g_3=140G_6$ vanishes there, giving the [[07 - Modular Forms/Concepts/j-Invariant|modular invariant]] $j(i)=1728$ from $j=1728g_2^3/(g_2^3-27g_3^2)$ with $g_2=60G_4\ne0$.
>
> Independent application of [S7, Diamond–Shurman, Ex. 1.1.8, printed p. 10, PDF p. 25. §1.3, printed pp. 26–27, PDF pp. 41–42. §1.4, printed p. 32, PDF p. 47. §3.2, printed pp. 72–73, PDF pp. 86–87].

- **Cross-source boundary:** Artin Exercise R113 constructs the same Euclidean division algorithm for a numerical example; Lang II.9 asks for the structural PID and unit conclusions, so the two numbered tasks remain separate notes.
- **Source status:** The statement was visually checked at [S2, Ch. II, Ex. 9, printed p. 115, PDF p. 130]. The proof is independent.

