---
title: "Exercise LA294: Fixed-Trace Quadrics in SL2R"
topic: linear-algebra
difficulty: advanced
status: not-started
tags:
  - exercise
  - linear-algebra
  - quadrics
  - conjugacy-classes
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Miscellaneous Ex. M.1, printed p. 287, PDF p. 299"
created: 2026-08-24
---

# Exercise LA294: Fixed-Trace Quadrics in SL2R

## Problem Statement

> [!question] Miscellaneous Exercise M.1
> Let $G=SL_2(\mathbb R)$, let $A=\begin{pmatrix}x&y\\z&w\end{pmatrix}$ be a matrix in $G$, and let $t$ be its trace. Substituting $t-x$ for $w$, the condition $\det A=1$ becomes $x(t-x)-yz=1$. For fixed trace $t$, the locus of solutions of this equation is a quadric in $x,y,z$-space. Describe the quadrics that arise this way, and decompose them into conjugacy classes.

## Hints

> [!hint]- Hint 1
> Put $u=x-t/2$, $v=(y+z)/2$, and $r=(y-z)/2$.

> [!hint]- Hint 2
> The sign of $t^2-4$ distinguishes hyperbolic, parabolic, and elliptic matrices.

## Solution

> [!success]- Solution
> ### Approach
> Subtract the scalar part to identify the fixed-trace quadric and use oriented bases to distinguish the conjugacy classes on its sheets and cone.
>
> ### Proof
> Set $u=x-t/2$, $v=(y+z)/2$ and $r=(y-z)/2$. Subtracting the scalar part gives a bijection
> $$
> A\longmapsto X=A-\frac t2 I=
> \begin{pmatrix}u&v+r\\v-r&-u\end{pmatrix}
> $$
> that commutes with conjugation. The determinant condition becomes
> $$
> u^2+v^2-r^2=t^2/4-1,\qquad X^2=(t^2/4-1)I.
> $$
>
> **If $|t|>2$**, the surface is a one-sheeted hyperboloid. There are two distinct real eigenvalues. Order them once and for all, choose a real eigenbasis, and rescale its first vector to make the determinant of the basis matrix one. This puts every such $A$ in the same diagonal form by $SL_2(\mathbb R)$ conjugation.
>
> **If $|t|<2$**, the surface has two sheets. Write $t=2\cos\theta$ with $0<\theta<\pi$ and let $J=X/\sin\theta$, so $J^2=-I$. For every $w\ne0$ the pair $w,Jw$ is independent. The sign of $\det(w,Jw)$ is constant on the punctured plane by continuity and is invariant under determinant-one conjugation. At $w=e_1$ its sign is that of $v-r$, namely $-\operatorname{sgn}r$ because $r^2>v^2$. With this sign $\epsilon$, the positive basis $w,\epsilon Jw$ can be scaled uniformly to have determinant one. In it $A$ is rotation by $\epsilon\theta$. Thus each sheet is one orbit.
>
> **If $t=\pm2$**, the surface is a cone. Its vertex gives the singleton class $A=(t/2)I$. Off the vertex $X$ is nonzero with $X^2=0$. Choose $w$ with $Xw\ne0$. Then $Xw,w$ is a basis. The function
> $$
> \det(Xw,w)=(r-v)w_1^2+2u w_1w_2+(r+v)w_2^2
> $$
> has matrix of determinant $r^2-v^2-u^2=0$ and trace $2r$. Its nonzero values have sign $\epsilon=\operatorname{sgn}r$, invariant under determinant-one conjugation. Scale the positive basis $\epsilon Xw,w$ uniformly to determinant one. In this basis $X=\epsilon E_{12}$. Hence each punctured half-cone is one orbit, represented by $(t/2)I+\epsilon E_{12}$. $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Quadratic Forms|Quadratic Forms]]
- [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|Conjugacy Classes, Centralizers, and the Class Equation]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep27 - Conjugacy Orbits of Traceless Two by Two Matrices|Rep27]] — Subtracting half the trace reduces the orbit problem to the trace-zero action.
- [[06 - Representation Theory/Exercises/Exercise Rep42 - Elements of SL2R on One-Parameter Groups|Rep42]] — Decide which of these conjugacy classes meet a real one-parameter group.
- [[06 - Representation Theory/Exercises/Exercise Rep44 - Adjoint Map from SL2R to the Lorentz Group|Rep44]] — Conjugation preserves the Lorentz quadratic form in these coordinates.

## Notes

- The two-sheeted elliptic locus is the geometric manifestation of the two orientation-sensitive real conjugacy classes with the same characteristic polynomial.
- **Source status:** M.1 was visually checked at [S1, Ch. 9, Misc. Ex. M.1, printed p. 287, PDF p. 299]. The coordinate reduction and orbit decomposition are independent.

