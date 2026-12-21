---
title: "Exercise Rep47: Complex Spin Isomorphism from the Adjoint Representation"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - adjoint-representation
  - special-orthogonal-group
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Miscellaneous Ex. M.13, printed p. 289, PDF p. 301"
created: 2026-08-24
---

# Exercise Rep47: Complex Spin Isomorphism from the Adjoint Representation

## Problem Statement

> [!question] Miscellaneous Exercise M.13
> Use the adjoint representation of $SL_2(\mathbb C)$ (Exercise M.11) to define an isomorphism
>
> $$
> SL_2(\mathbb C)/\{\pm I\}\cong SO_3(\mathbb C).
> $$

> [!info] Exercise M.11
> Artin's adjoint action is $X\mapsto PXP^{-1}$ on the Lie algebra. It preserves the defining trace form $B(X,Y)=\operatorname{tr}(XY)$ by cyclicity [S1, Ch. 9, Ex. M.11, printed p. 289, PDF p. 301]. For $SL_2(\mathbb C)$ we use its complex Lie algebra of traceless matrices.

## Hints

> [!hint]- Hint 1
> Restrict the invariant trace form to the three-dimensional space $\mathfrak{sl}_2(\mathbb C)$.

> [!hint]- Hint 2
> Consider the alternating volume form $B([X,Y],Z)$. Show that an isometry of determinant one preserves the bracket. Then examine the images of the three usual basis matrices.

## Solution

> [!success]- Solution
> ### Approach
> Recover the bracket from the trace pairing and volume form, then align the image of $H$ and rescale the two root vectors by diagonal conjugation.
>
> ### Proof
> Put $V=\mathfrak{sl}_2(\mathbb C)$, with $H=\operatorname{diag}(1,-1)$, $E=E_{12}$ and $F=E_{21}$. These are the tangent directions to $SL_2(\mathbb C)$ since the differential of determinant at $I$ is trace and $\det e^{tX}=e^{t\operatorname{tr}X}$. In this basis the Gram matrix of $B$ is
>
> $$
> \begin{pmatrix}2&0&0\\0&0&1\\0&1&0\end{pmatrix}.
> $$
>
> It is nonsingular. The basis $H/\sqrt2,(E+F)/\sqrt2,i(E-F)/\sqrt2$ is orthonormal, identifying $SO(V,B)$ with $SO_3(\mathbb C)$.
>
> **Why the determinant is one.** By cyclicity of trace,
>
> $$
> \omega(X,Y,Z)=B([X,Y],Z)=B(X,[Y,Z]).
> $$
>
> This is alternating in the first two and in the last two arguments, with $\omega(H,E,F)=2$. Every linear map on $V$ multiplies this volume form by its determinant. Conjugation preserves both brackets and $B$, so it preserves $\omega$ and has determinant one. Thus $P\mapsto\operatorname{Ad}_P$ is a homomorphism into $SO(V,B)$. Commuting with $H$ forces a matrix to be diagonal and commuting with $E$ forces the diagonal entries to agree. The kernel in $SL_2(\mathbb C)$ is therefore $\{\pm I\}$.
>
> **Why every such isometry occurs.** If $T\in SO(V,B)$, it preserves $\omega$ and $B$. Hence for all $Z$,
>
> $$
> B([TX,TY],TZ)=\omega(X,Y,Z)=B(T[X,Y],TZ).
> $$
>
> Nondegeneracy and surjectivity of $T$ give $[TX,TY]=T[X,Y]$. Now $T(H)$ is traceless with $\operatorname{tr}(T(H)^2)=2$. For a traceless two-by-two matrix $X$ we have $X^2=-(\det X)I$ by direct multiplication. Thus $T(H)$ has eigenvalues $1,-1$. Choose corresponding eigenvectors as the columns of $P$ and scale one column to obtain $\det P=1$.
>
> The bracket automorphism $S=\operatorname{Ad}_{P^{-1}}T$ fixes $H$ and commutes with $[H,-]$. The eigenspaces for $2,-2$ are $\mathbb CE,\mathbb CF$, respectively, so $S(E)=aE$ and $S(F)=bF$. Since $[E,F]=H$, we have $ab=1$. Pick $s\in\mathbb C^\times$ with $s^2=a$. Conjugation by $D=\operatorname{diag}(s,s^{-1})$ agrees with $S$ on all three basis vectors. Consequently $T=\operatorname{Ad}_{PD}$.
>
> The first isomorphism theorem gives $SL_2(\mathbb C)/\{\pm I\}\cong SO_3(\mathbb C)$. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory Definition]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep45 - Adjoint Representation and the Invariant Trace Form|Rep45]] — The trace-pairing identity supplies the invariant form.
- [[06 - Representation Theory/Exercises/Exercise Rep41 - Conjugation Representation and PSL2 as an Algebraic Group|Rep41]] — Add the scalar line to recover conjugation on all two-by-two matrices.
- [[06 - Representation Theory/Exercises/Exercise Rep44 - Adjoint Map from SL2R to the Lorentz Group|Rep44]] — Over the reals the image preserves a time orientation.

## Notes

- This is the complex adjoint form of the double-cover phenomenon already seen in $SU_2\to SO_3$.
- The usual determinant-of-exponential identity follows by triangularizing $X$ over $\mathbb C$ and exponentiating its diagonal entries. The explicit construction of $PD$ proves surjectivity without a connectedness theorem.
- **Source status:** M.13 was visually checked at [S1, Ch. 9, Misc. Ex. M.13, printed p. 289, PDF p. 301]. The adjoint-kernel and surjectivity proof are independent.
