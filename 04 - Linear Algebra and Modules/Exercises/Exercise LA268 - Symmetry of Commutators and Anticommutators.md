---
title: "Exercise LA268: Symmetry of Commutators and Anticommutators"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - commutators
  - matrix-symmetry
source: "Michael Artin, Algebra, 2nd ed., Ch. 8, Miscellaneous Ex. M.2, printed p. 258, PDF p. 270"
created: 2026-08-24
---

# Exercise LA268: Symmetry of Commutators and Anticommutators

## Problem Statement

> [!question] Miscellaneous Problem M.2
> Describe the symmetry of the matrices $AB+BA$ and $AB-BA$ in the following cases:
>
> **(a)** $A,B$ symmetric; **(b)** $A,B$ Hermitian; **(c)** $A,B$ skew-symmetric; **(d)** $A$ symmetric and $B$ skew-symmetric.

## Hints

> [!hint]- Hint 1
> Apply transpose or adjoint and remember that the order of a product reverses.

> [!hint]- Hint 2
> Encode symmetry by a sign for each input and multiply the two signs.

## Solution

> [!success]- Solution
> ### Approach
> Track how reversing a product affects its symmetric and antisymmetric combinations under either choice of adjoint.
>
> ### Proof
> Let $\dagger$ denote transpose or conjugate transpose, as appropriate. If $A^\dagger=\epsilon A$ and $B^\dagger=\eta B$ with signs $\epsilon,\eta$, then
>
> $$
> (AB+BA)^\dagger=\epsilon\eta(AB+BA),\qquad
> (AB-BA)^\dagger=-\epsilon\eta(AB-BA).
> $$
>
> These signs give all four cases.
>
> | Assumptions | $AB+BA$ | $AB-BA$ |
> |---|---|---|
> | **(a)** $A^{\mathsf T}=A$, $B^{\mathsf T}=B$ | symmetric | skew-symmetric |
> | **(b)** $A^*=A$, $B^*=B$ | Hermitian | skew-Hermitian |
> | **(c)** $A^{\mathsf T}=-A$, $B^{\mathsf T}=-B$ | symmetric | skew-symmetric |
> | **(d)** $A^{\mathsf T}=A$, $B^{\mathsf T}=-B$ | skew-symmetric | symmetric |
>
> For example, in case **(d)**,
>
> $$
> (AB+BA)^{\mathsf T}=-BA-AB=-(AB+BA),
> $$
>
> while
>
> $$
> (AB-BA)^{\mathsf T}=-BA+AB=AB-BA.
> $$
>
> $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Skew-Symmetric Bilinear Forms|Skew-Symmetric Bilinear Forms]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep25 - Jacobi Identity for Matrix Commutators|Rep25]] — Check the Jacobi identity for the same commutator.
- [[06 - Representation Theory/Exercises/Exercise Rep31 - Lie Algebras of Four Classical Groups|Rep31]] — Skew-symmetric matrices are closed under the Lie bracket.
- [[06 - Representation Theory/Exercises/Exercise Rep46 - Signatures of Trace Forms on Classical Lie Algebras|Rep46]] — The symmetric and skew-symmetric parts have opposite trace signs.

## Notes

- “Skew-Hermitian” means $C^*=-C$; it is the complex analogue of a real skew-symmetric matrix.
- **Source status:** All four cases were visually verified at [S1, Ch. 8, M.2, printed p. 258, PDF p. 270]. The table is independently derived.

