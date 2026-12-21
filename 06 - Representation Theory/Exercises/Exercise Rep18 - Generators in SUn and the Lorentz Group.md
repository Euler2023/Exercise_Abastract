---
title: "Exercise Rep18: Generators in SUn and the Lorentz Group"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - one-parameter-groups
  - lorentz-group
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 5, Ex. 5.4, printed p. 285, PDF p. 297"
created: 2026-08-24
---

# Exercise Rep18: Generators in SUn and the Lorentz Group

## Problem Statement

> [!question] Exercise 5.4
> Find the conditions on a matrix $A$ so that $e^{tA}$ is a one-parameter group in
>
> (a) the special unitary group $SU_n$;
>
> (b) the Lorentz group $O_{3,1}$.

## Hints

> [!hint]- Hint 1
> Differentiate each defining matrix equation at $t=0$.

> [!hint]- Hint 2
> Use $\det(e^{tA})=e^{t\operatorname{tr}A}$.

## Solution

> [!success]- Solution
> ### Approach
> Obtain the infinitesimal conditions at zero and prove their sufficiency by tracking the determinant and the preserved forms along the whole exponential curve.
>
> ### Proof
> **(a)** Take $A\in M_n(\mathbb C)$. Differentiating $(e^{tA})^*e^{tA}=I$ at $t=0$ gives
>
> $$
> A^*+A=0.
> $$
>
> By Lemma 9.5.9 [S1, printed p. 274, PDF p. 286], the determinant condition is
>
> $$
> 1=\det(e^{tA})=e^{t\operatorname{tr}A}
> $$
>
> for all real $t$. Differentiating at zero gives $\operatorname{tr}A=0$. Conversely, if $A^*=-A$, the power series gives $(e^{tA})^*=e^{-tA}$, and trace zero makes the determinant one. Thus
>
> $$
> e^{tA}\in SU_n\ \text{for all }t
> \iff A^*=-A\ \text{and }\operatorname{tr}A=0.
> $$
>
> **(b)** Since $O_{3,1}$ consists of real matrices, $A$ must itself be real as the derivative at zero. Take $A\in M_4(\mathbb R)$ and put $J=I_{3,1}=\operatorname{diag}(1,1,1,-1)$. Differentiating
>
> $$
> (e^{tA})^{\mathsf T}Je^{tA}=J
> $$
>
> at $t=0$ gives
>
> $$
> A^{\mathsf T}J+JA=0.
> $$
>
> Conversely, under this condition
>
> $$
> \frac{d}{dt}\left((e^{tA})^{\mathsf T}Je^{tA}\right)
> =(e^{tA})^{\mathsf T}(A^{\mathsf T}J+JA)e^{tA}=0.
> $$
>
> The expression in parentheses equals $J$ at zero, so it equals $J$ for every $t$.
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[04 - Linear Algebra and Modules/Concepts/Indefinite Bilinear Forms and Lorentz Groups|Indefinite Bilinear Forms and Lorentz Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep31 - Lie Algebras of Four Classical Groups|Rep31]] — The same differentiated equations describe the tangent spaces of both groups.
- [[06 - Representation Theory/Exercises/Exercise Rep35 - Lie Algebra of an Orthogonal Group of a Bilinear Form|Rep35]] — Replacing the Lorentz matrix by a general bilinear form gives the same derivative test.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA177 - Determinant of the Matrix Exponential|LA177]] — The determinant of the exponential detects the trace constraint.

## Notes

- These are the defining equations of the Lie algebras $\mathfrak{su}_n$ and $\mathfrak{o}_{3,1}$.
- **Source status:** Ex. 5.4 was visually checked at [S1, Ch. 9, §9.5, printed p. 285, PDF p. 297]. The differentiation and converse arguments are independent.

