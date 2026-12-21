---
title: "Exercise LA115: Singularity of the Commutator Operator"
topic: linear-algebra
difficulty: beginner
status: not-started
tags:
  - exercise
  - linear-algebra
  - commutators
  - singular-operators
source: "Michael Artin, Algebra, 2nd ed., Ch. 4, §3, Ex. 3.4, printed p. 126, PDF p. 138"
created: 2026-08-23
---

# Exercise LA115: Singularity of the Commutator Operator

## Problem Statement

> [!question] Exercise 3.4
> Let $B$ be a complex $n\times n$ matrix. Prove or disprove: The linear operator $T$ on the space of all $n\times n$ matrices defined by $T(A)=AB-BA$ is singular.

## Hints

> [!hint]- Hint 1
> Test the identity matrix.

> [!hint]- Hint 2
> For $n\ge1$, the identity also shows that the centralizer of $B$ has positive dimension.

## Solution

> [!success]- Solution
> ### Approach
> Exhibit a nonzero element of the centralizer to rule out injectivity of the commutator map.
>
> ### Proof
> Assume $n\ge1$. The assertion is true. Since
>
> $$
> T(I)=IB-BI=0
> $$
>
> and $I\ne0$, the kernel is nontrivial. Thus $T$ is singular for every $B$ (indeed, every polynomial in $B$ also lies in the kernel).

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA170 - Rank and Spectrum of the Commutator Operator|LA170]] — Reversing the order changes the sign and leads to a sharper rank bound.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA59 - The Identity Is Not a Matrix Commutator|LA59]] — Trace gives a separate obstruction to surjectivity.
- [[06 - Representation Theory/Exercises/Exercise Rep118 - Inner Derivations and the Adjoint Lie Map|Rep118]] — With the commutator bracket this operator is the negative of the adjoint action of $B$.

## Notes

- **Deduplication:** LA59 concerns which matrices can be values of a commutator; this exercise concerns the kernel of the commutator operator, so they are related but not duplicates.
- **Source status:** [S1, Ch. 4, §3, Ex. 3.4, printed p. 126, PDF p. 138]; independent solution.

