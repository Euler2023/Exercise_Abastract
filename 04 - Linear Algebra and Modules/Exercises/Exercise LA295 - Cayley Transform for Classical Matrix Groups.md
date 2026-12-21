---
title: "Exercise LA295: Cayley Transform for Classical Matrix Groups"
topic: linear-algebra
difficulty: advanced
status: not-started
tags:
  - exercise
  - linear-algebra
  - cayley-transform
  - classical-groups
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Miscellaneous Ex. M.6, printed p. 288, PDF p. 300"
created: 2026-08-24
---

# Exercise LA295: Cayley Transform for Classical Matrix Groups

## Problem Statement

> [!question] Miscellaneous Exercise M.6 — Cayley transform
> Let $U$ denote the set of matrices $A$ such that $I+A$ is invertible, and define $A'=(I-A)(I+A)^{-1}$.
>
> (a) Prove that if $A$ is in $U$, then so is $A'$, and that $(A')'=A$.
>
> (b) Let $V$ denote the vector space of real skew-symmetric $n\times n$ matrices. Prove that $A\mapsto(I-A)(I+A)^{-1}$ defines a homeomorphism from a neighborhood of $0$ in $V$ to a neighborhood of $I$ in $SO_n$.
>
> (c) Is there an analogous statement for the unitary group?
>
> (d) Let $S=\begin{pmatrix}0&I\\-I&0\end{pmatrix}$. Show that a matrix $A$ in $U$ is symplectic if and only if $(A')^{\mathsf T}S=-SA'$.

## Hints

> [!hint]- Hint 1
> Compute $I+A'$ and $I-A'$ before applying the transform again.

> [!hint]- Hint 2
> Substitute $A=(I-A')(I+A')^{-1}$ into the defining equation of each classical group.

## Solution

> [!success]- Solution
> ### Approach
> Establish the domain of the involution and clear its invertible denominators to turn form preservation into a linear constraint.
>
> ### Proof
> **(a)** Since
>
> $$
> I+A'=2(I+A)^{-1},
> \qquad I-A'=2A(I+A)^{-1},
> $$
>
> the first matrix is invertible and a second application gives $(A')'=A$.
>
> **(b)** For $A^{\mathsf T}=-A$, a solution of $(I+A)v=0$ satisfies $0=v^{\mathsf T}(I+A)v=\|v\|^2$. Thus $I+A$ is invertible on the entire skew-symmetric space. Write $X=A'$. The identity
>
> $$
> (I+A)^{\mathsf T}(X^{\mathsf T}X-I)(I+A)
> =(I-A)^{\mathsf T}(I-A)-(I+A)^{\mathsf T}(I+A)
> =-2(A^{\mathsf T}+A)
> $$
>
> gives the equivalence of skew-symmetry of $A$ and orthogonality of $X$. The path $(tA)'$ starts at $I$ and stays orthogonal, so its determinant is always one. By (a) the inverse is the same rational formula. It follows that the transform is a homeomorphism onto $\{X\in SO_n:\det(I+X)\ne0\}$, an open neighborhood of $I$.
>
> **(c)** For $A^*=-A$, take the real part of $v^*(I+A)v$ to obtain $\|v\|^2$, again proving invertibility. The same identity with conjugate transpose yields a homeomorphism from skew-Hermitian matrices onto the unitary matrices without eigenvalue $-1$.
>
> **(d)** Put $X=A'$, so $A=(I-X)(I+X)^{-1}$. Multiplying $A^{\mathsf T}SA=S$ on the left by $(I+X)^{\mathsf T}$ and on the right by $I+X$ gives
>
> $$
> (I-X)^{\mathsf T}S(I-X)=(I+X)^{\mathsf T}S(I+X).
> $$
>
> Cancelling common terms yields $X^{\mathsf T}S+SX=0$, which is exactly
>
> $$
> (A')^{\mathsf T}S=-SA'.
> $$
>
> Every step is reversible, proving the equivalence.
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Symplectic Groups|Symplectic Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep31 - Lie Algebras of Four Classical Groups|Rep31]] — Identify the tangent equations of the orthogonal and unitary groups.
- [[06 - Representation Theory/Exercises/Exercise Rep32 - Lie Algebra of the Symplectic Group|Rep32]] — Compare the symplectic equation in part (d) with its block form.
- [[06 - Representation Theory/Exercises/Exercise Rep36 - Dimensions of Five Classical Groups|Rep36]] — Use the skew-matrix spaces as local coordinates for dimension counts.

## Notes

- The Cayley transform exchanges a neighborhood in a classical group with a neighborhood in its Lie algebra.
- **Source status:** The complete multipart statement was visually checked at [S1, Ch. 9, Misc. Ex. M.6, printed p. 288, PDF p. 300]. The algebraic equivalences and domain statements are independent.

