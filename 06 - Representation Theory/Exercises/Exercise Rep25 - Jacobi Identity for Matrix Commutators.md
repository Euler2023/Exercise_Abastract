---
title: "Exercise Rep25: Jacobi Identity for Matrix Commutators"
topic: representation-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - commutators
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 6, Ex. 6.1, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep25: Jacobi Identity for Matrix Commutators

## Problem Statement

> [!question] Exercise 6.1
> Verify the Jacobi identity for the bracket operation $[A,B]=AB-BA$.

> [!info] Jacobi identity
> For square matrices of the same size, Artin's identity reads $[A,[B,C]]+[B,[C,A]]+[C,[A,B]]=0$ [S1, §9.6, (9.6.5)–(9.6.6), printed p. 276, PDF p. 288].

## Hints

> [!hint]- Hint 1
> Expand each double commutator using associativity. Keep track of the order of the factors.

> [!hint]- Hint 2
> The word $ABC$ occurs with a plus sign in $[A,[B,C]]$ and a minus sign in $[C,[A,B]]$. Pair the other five words in the same way.

## Solution

> [!success]- Solution
> ### Approach
> Group the cyclic sum by the six possible orders of the three matrix factors and compare their coefficients.
>
> ### Proof
> Associativity gives
>
> $$
> [A,[B,C]]=ABC-ACB-BCA+CBA,
> $$
>
> with the other two expressions obtained cyclically. Hence
>
> $$
> \begin{aligned}
> &[A,[B,C]]+[B,[C,A]]+[C,[A,B]]\\
> &=(ABC-ACB-BCA+CBA)\\
> &\quad +(BCA-BAC-CAB+ACB)\\
> &\quad +(CAB-CBA-ABC+BAC)=0.
> \end{aligned}
> $$
>
> Every word cancels with its negative, proving the Jacobi identity. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA268 - Symmetry of Commutators and Anticommutators|LA268]] — Check which transpose and adjoint symmetries the commutator preserves.
- [[06 - Representation Theory/Exercises/Exercise Rep118 - Inner Derivations and the Adjoint Lie Map|Rep118]] — Lang uses this commutator and relates Jacobi to the derivation rule.
- [[06 - Representation Theory/Exercises/Exercise Rep26 - Jacobi Identity in Dimension Two|Rep26]] — Compare the argument for arbitrary skew-symmetric products in dimension two.

## Notes

- Only associativity of matrix multiplication is used.
- **Source status.** Ex. 6.1 was visually checked at [S1, Ch. 9, §9.6, printed p. 286, PDF p. 298]. The expansion is independent.
