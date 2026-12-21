---
title: "Exercise R251: Mobius Inversion with Abelian Group Values"
topic: ring-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - ring-theory
  - lang-algebra
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. V, Algebraic Extensions, Exercise 21, printed p. 254, PDF p. 269"
created: 2026-09-06
---

# Exercise R251: Mobius Inversion with Abelian Group Values

## Problem Statement

> [!question] Lang, Chapter V, Exercise 21
> Let $\mathbb Z^+$ be the set of positive integers, and $A$ an additive abelian group. Let $f:\mathbb Z^+\to A$ and $g:\mathbb Z^+\to A$ be maps. Suppose that for all $n$,
> $$
> f(n)=\sum_{d\mid n}g(d).
> $$
> Let $\mu$ be the Möbius function (cf. Exercise 12 of Chapter II). Prove that
> $$
> g(n)=\sum_{d\mid n}\mu(n/d)f(d).
> $$

> [!info] The function in Lang II.12(c)
> The [[02 - Ring Theory/Concepts/Dirichlet Convolution and Mobius Inversion|Möbius function]] has $\mu(1)=1$, takes the value $(-1)^r$ on a product of $r$ distinct primes and is zero on multiples of a prime square. Under Dirichlet convolution it is the inverse of the constant function $1$, so $\sum_{d\mid n}\mu(d)$ is $1$ for $n=1$ and $0$ otherwise [S2, Ch. II, Ex. 12(c), printed p. 116, PDF p. 131].

## Hints

> [!hint]- Hint 1
> Interchange the two finite divisor sums and use $\sum_{d\mid m}\mu(d)=0$ for $m>1$.

## Solution

> [!success]- Solution
> ### Approach
> Regroup the finite divisor sums by their group-valued term and use the squarefree divisor sum to cancel all but one coefficient.
>
> ### Proof
> **Proof scope:** Solution and proof status
>
> For a positive integer $m$ with distinct prime divisors $p_1,\ldots,p_r$, only squarefree divisors contribute to the Möbius sum, and
> $$
> \sum_{d\mid m}\mu(d)=(1-1)^r.
> $$
> It equals one when $m=1$ (the empty product) and zero otherwise.
>
> Because $A$ is abelian, we may regroup finite sums. Integer multiplication means repeated addition or its additive inverse; no multiplication of two elements of $A$ is needed. Therefore
> $$
> \begin{aligned}
> \sum_{d\mid n}\mu(n/d)f(d)
> &=\sum_{d\mid n}\mu(n/d)\sum_{e\mid d}g(e)\\
> &=\sum_{e\mid n}\left(\sum_{h\mid n/e}\mu((n/e)/h)\right)g(e)\\
> &=g(n).
> \end{aligned}
> $$
> In the last step, the inner sum is zero unless $e=n$, when it is one.

## Related Concepts

- [[02 - Ring Theory/Concepts/Dirichlet Convolution and Mobius Inversion|Dirichlet Convolution and Mobius Inversion]]
- [[01 - Group Theory/Concepts/Group Definition|Group Definition]]
- [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein Series]]

## Related Exercises

- [[02 - Ring Theory/Exercises/Exercise R216 - Dirichlet Convolution and Mobius Inversion|R216]] — Compare ring-valued Dirichlet convolution with inversion for functions taking values in an arbitrary abelian group.
- [[07 - Modular Forms/Exercises/Exercise MF18 - Bernoulli Numbers Zeta Values and Eisenstein Coefficients|MF18]] — Its weight-four Fourier expansion supplies the divisor sum inverted here.
- [[03 - Field Theory/Exercises/Exercise F82 - Counting Irreducible Polynomials over a Finite Field|F82]] — Apply inversion to the degree-weighted sum counting all roots of $X^{q^n}-X$.

## Notes

> [!example] Modular forms and inversion of a divisor sum
> Let $a_n$ be the coefficient of $q^n$ in the normalized [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein series]] $E_4$, where $q=e^{2\pi i\tau}$ and $\operatorname{Im}\tau>0$. For $n\ge1$, [S7, Ex. 1.1.7(a),(b), printed pp. 9–10, PDF pp. 24–25] gives $a_n=240\sum_{d\mid n}d^3$. Applying [[02 - Ring Theory/Concepts/Dirichlet Convolution and Mobius Inversion|Möbius inversion]] in the additive group of integers yields
> $$
> \sum_{d\mid n}\mu(n/d)a_d=240n^3.
> $$
> At $n=2$ this reads $2160-240=240\cdot8$. The constant coefficient $a_0=1$ never enters the inversion.

- **Routing:** Divisor convolution and the Möbius identity provide the entire calculation, so this note is in Ring Theory with the existing Möbius material. Only an additive abelian group of values is required.

- **Source status:** The numbered statement, multipart structure, and notation were checked against the original PDF [S2, Ch. V, Ex. 21, printed p. 254, PDF p. 269]. The solution is an independent derivation except where a source-contained argument, external input, or conjectural boundary is explicitly identified.
