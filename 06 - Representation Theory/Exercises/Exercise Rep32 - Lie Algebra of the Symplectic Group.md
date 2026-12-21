---
title: "Exercise Rep32: Lie Algebra of the Symplectic Group"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - symplectic-groups
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 6, Ex. 6.8, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep32: Lie Algebra of the Symplectic Group

## Problem Statement

> [!question] Exercise 6.8
> Determine the Lie algebra of $SP_{2n}$, using block form $M=\begin{pmatrix}A&B\\C&D\end{pmatrix}$.

> [!info] Artin's symplectic group
> In [S1, §9.1, (9.1.4), printed p. 261, PDF p. 273], $SP_{2n}$ consists of the real invertible matrices $P$ with $P^{\mathsf T}SP=S$, where $S=\begin{pmatrix}0&I_n\\-I_n&0\end{pmatrix}$. This is the real symplectic group $Sp(2n,\mathbb R)$. The compact quaternionic group $Sp(n)$ is a different group.

## Hints

> [!hint]- Hint 1
> Differentiate $P(t)^{\mathsf T}SP(t)=S$ at $P(0)=I$ and compare the four blocks.

> [!hint]- Hint 2
> Show sufficiency by computing the derivative of the same expression along $P(t)=e^{tM}$.

## Solution

> [!success]- Solution
> ### Approach
> Solve the infinitesimal symplectic condition for the independent blocks and use exponentiation to realize every admissible block matrix.
>
> ### Proof
> For a differentiable path in the group with $P(0)=I$ and $P'(0)=M$, differentiation gives $M^{\mathsf T}S+SM=0$. With all blocks in $M_n(\mathbb R)$ this reads
> $$
> \begin{pmatrix}
> -C^{\mathsf T}&A^{\mathsf T}\\-D^{\mathsf T}&B^{\mathsf T}
> \end{pmatrix}
> +
> \begin{pmatrix}C&D\\-A&-B\end{pmatrix}=0.
> $$
> Thus $C=C^{\mathsf T}$, $B=B^{\mathsf T}$ and $D=-A^{\mathsf T}$. The two off-diagonal equations give the same restriction.
>
> Conversely, for any such $M$, the path $P(t)=e^{tM}$ has $P(0)=I$, $P'(0)=M$ and
> $$
> \frac{d}{dt}\big(P(t)^{\mathsf T}SP(t)\big)
> =P(t)^{\mathsf T}(M^{\mathsf T}S+SM)P(t)=0.
> $$
> The product is therefore $S$ for all $t$. This gives the full Lie algebra
> $$
> \mathfrak{sp}_{2n}(\mathbb R)
> =\left\{\begin{pmatrix}A&B\\C&-A^{\mathsf T}\end{pmatrix}:
> A,B,C\in M_n(\mathbb R),\ B=B^{\mathsf T},\ C=C^{\mathsf T}\right\}
> $$
> with the matrix commutator as bracket. $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Symplectic Groups|Symplectic Groups]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA295 - Cayley Transform for Classical Matrix Groups|LA295]] — The Cayley transform recovers the same infinitesimal symplectic equation.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA7 - Block Symplectic Matrices|LA7]] — Compare these blocks with explicit symplectic matrices in the group.
- [[06 - Representation Theory/Exercises/Exercise Rep35 - Lie Algebra of an Orthogonal Group of a Bilinear Form|Rep35]] — Use the same derivative for a general real bilinear form.
- [[06 - Representation Theory/Exercises/Exercise Rep36 - Dimensions of Five Classical Groups|Rep36]] — Count the dimensions of the three free blocks.

## Notes

- Counting parameters gives dimension $n^2+2\cdot n(n+1)/2=n(2n+1)$.
- **Source status.** The block form and Ex. 6.8 were visually checked at [S1, Ch. 9, §9.6, printed p. 286, PDF p. 298]. The calculation is independent.
