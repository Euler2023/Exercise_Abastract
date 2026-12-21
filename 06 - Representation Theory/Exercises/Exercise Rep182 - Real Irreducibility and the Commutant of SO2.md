---
title: "Exercise Rep182: Real Irreducibility and the Commutant of SO2"
topic: representation-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - representation-theory
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 8, printed p. 106, PDF p. 117"
source_refs:
  - "S10/ch-4/sec-9/ex-8"
created: 2026-12-21
---

# Exercise Rep182: Real Irreducibility and the Commutant of SO2

## Problem Statement

> [!question] Original Chapter 4, Exercise 8
> Let $\mathrm{SO}(2)$ act on $\mathbb R^2$ in the obvious way. Show that $\mathbb R^2$ is an irreducible real representation under this action, but that Point 2 of Schur’s lemma (Theorem 4.29) fails.

> [!info] The scalar conclusion under consideration
> Point 2 of Hall's Theorem 4.29 states that every intertwining endomorphism of an irreducible **complex** representation $V$ of a group or Lie algebra is $\lambda I$ for some $\lambda\in\mathbb C$ [S10, §4.5, printed p. 94, PDF p. 105]. Test the corresponding assertion for real-linear endomorphisms and real scalars.

## Hints

> [!hint]- Hint 1
> A nonzero proper subspace of the real plane is a line. What does rotation through $\pi/2$ do to a line?

> [!hint]- Hint 2
> Use the same rotation as a candidate intertwiner. Express any planar rotation as a linear combination of the identity and this quarter-turn.

## Solution

> [!success]- Solution
> ### Approach
> Use the quarter-turn both to exclude real invariant lines and to determine a commuting operator from its first column.
>
> ### Proof
> The quarter-turn
> $$
> J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}\in\mathrm{SO}(2)
> $$
> satisfies $J^2=-I$. If a real line $\mathbb Rv$ with $v\ne0$ were invariant under $\mathrm{SO}(2)$, we would have $Jv=av$ for some $a\in\mathbb R$. Applying $J$ again gives $-v=a^2v$, impossible over $\mathbb R$. Since every nonzero proper subspace of $\mathbb R^2$ is a line, the representation is irreducible.
>
> For $R\in\mathrm{SO}(2)$, write its first column as $(a,b)^t$. Orthogonality and determinant $1$ force its second column to be $(-b,a)^t$. Thus
> $$
> R=aI+bJ,\qquad a^2+b^2=1.
> $$
> It follows that $JR=RJ$ for every $R$. This makes $J$ an intertwining endomorphism. But $Je_1=e_2$ is not a multiple of $e_1$, so $J$ cannot be a real scalar operator. This disproves the real analogue of Point 2.
>
> In fact, if an intertwiner $T$ sends $e_1$ to $xe_1+ye_2$, then
> $$
> Te_2=TJe_1=JTe_1=-ye_1+xe_2.
> $$
> Consequently $T=xI+yJ$, and all such operators commute with every $R$. The full commuting algebra is $\mathbb RI+\mathbb RJ\cong\mathbb C$ as a real algebra, via $x+iy\mapsto xI+yJ$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Representation Theory|Irreducibility, Intertwiners, and Schur's Lemma]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Orthogonal and Special Orthogonal Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|Matrix Centralizers]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep1 - Schurs Lemma|Rep1]] — Compare the scalar conclusion over the complex numbers with the real rotation commutant.

## Notes

- **Source status.** Hall states Exercise 8 on printed p. 106 / PDF p. 117 and explicitly notes the field restriction after Theorem 4.29. The proof and the calculation of the commuting algebra are independent.
- **Why the field matters.** Over $\mathbb C$, $J$ has eigenvectors $e_1-ie_2$ and $e_1+ie_2$ with eigenvalues $i$ and $-i$. Both complex lines are invariant under every $aI+bJ$, so the complexified representation is reducible. Point 2 applies separately to each line.
- **Archive navigation.** [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]].
