---
title: "Exercise R315: Iterated Leibniz Rule in Prime Characteristic"
topic: ring-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - ring-theory
  - lang-algebra
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. XIX, Exercise 14, printed p. 757, PDF p. 772"
created: 2026-09-29
---

# Exercise R315: Iterated Leibniz Rule in Prime Characteristic

## Problem Statement

> [!question] Lang XIX.14
> **(a)** For any derivation $D$ of a ring $A$ into itself, prove Leibniz's rule:
> $$
> D^n(xy)=\sum_{i=0}^n\binom ni D^i(x)D^{n-i}(y).
> $$
> **(b)** Suppose $A$ has characteristic $p$. Show that $D^p$ is a derivation.

## Hints

> [!hint]- Hint 1
> Differentiate the formula once and group adjacent terms.

> [!hint]- Hint 2
> For prime $p$, the interior binomial coefficients $\binom pi$ vanish in characteristic $p$.

## Solution

> [!success]- Solution
> ### Approach
> Use Pascal's identity without reordering the factors, then reduce the resulting product rule modulo $p$.
>
> ### Proof
> **Proof scope:** Independent derivation
>
> **(a)** For $n=0$ the formula is the identity $xy=xy$; for $n=1$ it is the derivation rule. Suppose it holds for $n$. Differentiating each summand gives
> $$
> \sum_{i=0}^n\binom ni\left(D^{i+1}(x)D^{n-i}(y)+D^i(x)D^{n+1-i}(y)\right).
> $$
> The coefficient at $D^j(x)D^{n+1-j}(y)$ is $\binom n{j-1}+\binom nj=\binom{n+1}j$, with the missing boundary terms interpreted as zero. This proves the induction. The order of the two factors never changes, so this calculation even works for a noncommutative ring.
>
> **(b)** Here $p$ is prime. For $0<i<p$, the identity $i\binom pi=p\binom{p-1}{i-1}$ and $p\nmid i$ imply that $p$ divides $\binom pi$. The two endpoint terms in (a) give
> $$
> D^p(xy)=D^p(x)y+xD^p(y).
> $$
> The composite $D^p$ is additive, so it is a derivation. If $D$ is an $R$-derivation, every positive iterate is $R$-linear and vanishes on the image of $R$. In particular $D^p$ is again an $R$-derivation.

## Related Concepts

- [[02 - Ring Theory/Concepts/Universal Derivations and Kahler Differentials]]
- [[02 - Ring Theory/Concepts/Polynomial Derivations]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA497 - Connections Curvature and Commutators|LA497]] — Shows that the commutator of two $R$-derivations is again an $R$-derivation.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA498 - Linearity of the p Curvature of a Connection|LA498]] — Uses the same binomial cancellation for a connection acting on a module.

## Notes

- **Source status:** [S2, Ch. XIX, Ex. 14, printed p. 757, PDF p. 772]. The original page image was checked; the solution above is an independent derivation.
- The assertion can fail in composite characteristic. On $A=(\mathbb Z/4\mathbb Z)[t]$, take $D=t\,d/dt$. Then $D^4(t)=t$ and $D^4(t^2)=2^4t^2=0$, whereas the derivation rule for $D^4$ would give $2t^2\ne0$.
