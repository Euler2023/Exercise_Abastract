---
title: "Exercise Rep16: One-Parameter Groups in U2"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - one-parameter-groups
  - unitary-groups
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 5, Ex. 5.2, printed p. 285, PDF p. 297"
created: 2026-08-24
---

# Exercise Rep16: One-Parameter Groups in U2

## Problem Statement

> [!question] Exercise 5.2
> Determine the one-parameter groups in $U_2$.

## Hints

> [!hint]- Hint 1
> Differentiate $(e^{tA})^*e^{tA}=I$ at $t=0$.

> [!hint]- Hint 2
> Apply the spectral theorem to the skew-Hermitian generator $A$.

## Solution

> [!success]- Solution
> ### Approach
> Characterize the allowed generators in both directions and use a unitary eigenbasis to express the flow as two independent rotations.
>
> ### Proof
> By Artin's Theorem 9.5.2, every differentiable homomorphism $\varphi\colon(\mathbb R,+)\to GL_2(\mathbb C)$ has the form $e^{tA}$ with $A=\varphi'(0)$ [S1, printed pp. 272–273, PDF pp. 284–285]. It lies in $U_2$ for every $t$ exactly when
>
> $$
> (e^{tA})^*e^{tA}=I.
> $$
>
> Differentiating at $t=0$ gives $A^*+A=0$. Conversely, if $A^*=-A$, then
>
> $$
> (e^{tA})^*=e^{tA^*}=e^{-tA}=(e^{tA})^{-1},
> $$
>
> so $e^{tA}\in U_2$. The matrix $-iA$ is Hermitian and has a unitary eigenbasis with real eigenvalues by Corollary 8.6.7 [S1, printed p. 244, PDF p. 256]. Thus there are $U\in U_2$ and $\alpha,\beta\in\mathbb R$ such that
>
> $$
> A=U
> \begin{pmatrix}i\alpha&0\\0&i\beta\end{pmatrix}U^*.
> $$
>
> Therefore all one-parameter groups in $U_2$ are precisely
>
> $$
> \varphi(t)=U
> \begin{pmatrix}e^{i\alpha t}&0\\0&e^{i\beta t}\end{pmatrix}U^*.
> $$
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|Normal Operators and the Spectral Theorem]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep18 - Generators in SUn and the Lorentz Group|Rep18]] — Imposing determinant one adds a trace condition on the generator.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA659 - Closure of an Irrational One Parameter Subgroup|LA659]] — An irrational frequency ratio gives a dense image in a two-dimensional torus.
- [[06 - Representation Theory/Exercises/Exercise Rep24 - Differentiable Homomorphisms from the Circle Group|Rep24]] — A prescribed period of $2\pi$ forces integral frequencies.

## Notes

- A positive period $T$ requires $\alpha T,\beta T\in2\pi\mathbb Z$ and these conditions suffice. With one zero frequency there is always such a period. With both zero the map is constant. With both nonzero there is a period exactly when $\beta/\alpha$ is rational. For an irrational ratio, fixing the first phase by taking $t=(\theta+2\pi n)/\alpha$ lets the second phase run through a dense irrational rotation as in LA659.
- **Source status:** Ex. 5.2 was visually checked at [S1, Ch. 9, §9.5, printed p. 285, PDF p. 297]. Artin proves the generator criterion in Proposition 9.5.8(c) [S1, printed p. 274, PDF p. 286]. The explicit parametrization above follows by diagonalization.

