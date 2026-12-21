---
title: "Exercise Rep30: Adjoint Action of O2 on Its Lie Algebra"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - adjoint-action
  - orthogonal-groups
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 6, Ex. 6.6, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep30: Adjoint Action of O2 on Its Lie Algebra

## Problem Statement

> [!question] Exercise 6.6
> (a) Show that $O_2$ operates by conjugation on its Lie algebra.
>
> (b) Show that this operation is compatible with the bilinear form $\langle A,B\rangle=\frac12\operatorname{trace}AB$.
>
> (c) Use the operation to define a homomorphism $O_2\to O_2$, and describe this homomorphism explicitly.

> [!info] The spaces in part (c)
> The printed target is $O_2$ [S1, §9.6, Ex. 6.6(c), printed p. 286, PDF p. 298]. By Proposition 9.6.1, $L=\operatorname{Lie}(O_2)$ consists of real skew-symmetric $2\times2$ matrices [S1, §9.6, printed p. 275, PDF p. 287]. Its orthogonal group acts on a line. To obtain the requested map into the orthogonal group of the plane, specify how to realize that line action in two dimensions.

## Hints

> [!hint]- Hint 1
> Write $L=\mathbb RJ$, where $J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.

> [!hint]- Hint 2
> Compute $PJP^{\mathsf T}$ for a general $2\times2$ matrix $P$. For orthogonal $P$, use the resulting sign to act on two copies of $L$.

## Solution

> [!success]- Solution
> ### Approach
> Identify the action on the skew-symmetric line with the determinant character, then realize that character on a plane to reach the stated target.
>
> ### Proof
> **(a)** If $A^{\mathsf T}=-A$ and $P\in O_2$, then $(PAP^{-1})^{\mathsf T}=PA^{\mathsf T}P^{-1}=-PAP^{-1}$. Conjugation thus preserves $L$. The identity acts trivially and conjugating first by $Q$ and then by $P$ gives conjugation by $PQ$.
>
> **(b)** Cyclicity of trace gives
> $$
> \langle PAP^{-1},PBP^{-1}\rangle
> =\tfrac12\operatorname{tr}(PABP^{-1})
> =\tfrac12\operatorname{tr}(AB)=\langle A,B\rangle.
> $$
> Since $J^2=-I_2$, the form on the line is $\langle aJ,bJ\rangle=-ab$. Its isometries are multiplication by $\pm1$.
>
> **(c)** Write $P=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. The action on $L$ is given by
> $$
> PJP^{-1}
> =\begin{pmatrix}b&-a\\d&-c\end{pmatrix}
>  \begin{pmatrix}a&c\\b&d\end{pmatrix}
> =(ad-bc)J.
> $$
> Thus conjugation on $L$ is the determinant character. Let it act on both summands of $L\oplus L$. In the basis $(J,0),(0,J)$ the resulting map is
> $$
> \rho\colon O_2\longrightarrow O_2,\qquad
> \rho(P)=(\det P)I_2.
> $$
> Both possible values $\pm I_2$ are orthogonal and $\rho(PQ)=\rho(P)\rho(Q)$ by multiplicativity of determinant. Rotations map to $I_2$ and reflections to $-I_2$, so the kernel is $SO_2$ and the image is $\{\pm I_2\}$. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]

## Related Exercises

- [[01 - Group Theory/Exercises/Exercise G141 - Center of the Special Orthogonal Group|G141]] — Commuting with infinitesimal rotations constrains the center of $SO_n$.
- [[06 - Representation Theory/Exercises/Exercise Rep45 - Adjoint Representation and the Invariant Trace Form|Rep45]] — Check conjugation invariance of the trace pairing on other matrix Lie algebras.
- [[06 - Representation Theory/Exercises/Exercise Rep177 - The Adjoint and Standard Representations of SO3|Rep177]] — Compare the adjoint action of $SO_3$ on its three-dimensional Lie algebra.

## Notes

- **Choice of target action.** The intrinsic adjoint action has target $O(L)\cong\{\pm1\}$. Part (c) asks for a homomorphism into $O_2$ and leaves the embedding open. Adding one trivial line instead gives the equally valid $P\mapsto\operatorname{diag}(\det P,1)$.
- **Trace form.** The form in (b) is negative definite. The Killing form $\operatorname{tr}(\operatorname{ad}_A\operatorname{ad}_B)$ vanishes on this abelian Lie algebra.
- **Source status.** The printed exercise was checked at [S1, Ch. 9, §9.6, printed p. 286, PDF p. 298]. The determinant calculation and both realizations in dimension two are independent.
