---
title: "Exercise Rep21: One-Parameter Groups of Upper Triangular Matrices"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - one-parameter-groups
  - triangular-matrices
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 5, Ex. 5.7, printed p. 285, PDF p. 297"
created: 2026-08-24
---

# Exercise Rep21: One-Parameter Groups of Upper Triangular Matrices

## Problem Statement

> [!question] Exercise 5.7
> Determine the one-parameter groups in the group of invertible $n\times n$ upper triangular matrices.

## Hints

> [!hint]- Hint 1
> Differentiate an upper triangular path at the identity.

> [!hint]- Hint 2
> Every power of an upper triangular matrix is upper triangular.

## Solution

> [!success]- Solution
> ### Approach
> Read the generator from the entries below the diagonal and check invertibility of the converse exponential directly on the diagonal.
>
> ### Proof
> Let $B_n$ be the group of invertible real upper triangular matrices. If $\varphi(t)$ is a one-parameter group in $B_n$, then Theorem 9.5.2 [S1, printed pp. 272–273, PDF pp. 284–285] gives $\varphi(t)=e^{tA}$ and
>
> $$
> A=\varphi'(0)
> $$
>
> is upper triangular because every entry below the diagonal vanishes identically along the path.
>
> Conversely, if $A$ is any real upper triangular matrix, every power $A^k$ is upper triangular, so $e^{tA}$ is upper triangular. Its diagonal entries are
>
> $$
> e^{ta_{11}},\ldots,e^{ta_{nn}},
> $$
>
> which are positive and hence nonzero. Therefore $e^{tA}\in B_n$ for every $t$. Thus the one-parameter groups are exactly
>
> $$
> \varphi_A(t)=e^{tA}
> \quad\text{with }A\text{ upper triangular}.
> $$
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Borel Subgroups|Borel Subgroups]]
- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|Path Connectedness and Path Components]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep17 - One-Parameter Groups of Invertible Diagonal Matrices|Rep17]] — Restricting to diagonal generators produces power curves.
- [[06 - Representation Theory/Exercises/Exercise Rep20 - Conjugacy and Flows in a Positive Borel Group|Rep20]] — In dimension two, the determinant-one condition makes the generator traceless.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA373 - Nilpotent Upper-Triangular Algebras and Exponential Coordinates|LA373]] — For strictly upper triangular generators the exponential series terminates.

## Notes

- Over $\mathbb R$ the signs of the diagonal entries cannot change along an invertible triangular path. Conversely, the straight segment from $I$ to any upper triangular matrix with positive diagonal stays invertible, so these matrices form the identity component.
- For complex matrices the same classification holds with complex upper triangular generators. The diagonal exponentials are always nonzero, though they need not be positive.
- **Source status:** Ex. 5.7 was visually checked at [S1, Ch. 9, §9.5, printed p. 285, PDF p. 297]. The tangent and exponential arguments are independent.

