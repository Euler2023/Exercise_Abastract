---
title: "Exercise Rep43: Topological Structure of SL2R"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - matrix-topology
  - special-linear-group
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Miscellaneous Ex. M.7, printed p. 288, PDF p. 300"
created: 2026-08-24
---

# Exercise Rep43: Topological Structure of SL2R

## Problem Statement

> [!question] Miscellaneous Exercise M.7
> Let $G=SL_2$. A ray in $\mathbb R^2$ is a half line leading from the origin to infinity. The rays are in bijective correspondence with the points on the unit $1$-sphere in $\mathbb R^2$.
>
> (a) Determine the stabilizer $H$ of the ray $\{re_1:r\ge0\}$.
>
> (b) Prove that $f:H\times SO_2\to G$, $f(P,B)=PB$, is a homeomorphism (not a homomorphism).
>
> (c) Use (b) to identify the topological structure of $SL_2$.

## Hints

> [!hint]- Hint 1
> Use the unique upper-triangular-times-rotation decomposition with positive diagonal.

> [!hint]- Hint 2
> Normalize the second row of $Q$ first. It determines the second row of the rotation factor.

## Solution

> [!success]- Solution
> ### Approach
> Recover the rotation continuously from the bottom row and use the remaining ray stabilizer to parametrize the other two coordinates.
>
> ### Proof
> **(a)** Stabilizing the positive ray forces the first column to be $(a,0)^{\mathsf T}$ with $a>0$. The determinant condition then gives
>
> $$
> H=\left\{\begin{pmatrix}a&b\\0&a^{-1}\end{pmatrix}:a>0,\ b\in\mathbb R\right\}.
> $$
>
> **(b)** Write the bottom row of $Q$ as $(c,d)$ and set $r=\sqrt{c^2+d^2}>0$. Define
>
> $$
> B=\frac1r\begin{pmatrix}d&-c\\c&d\end{pmatrix},
> \qquad P=QB^{\mathsf T}.
> $$
>
> Then $B\in SO_2$, the bottom row of $P$ is $(0,r)$ and $\det P=1$, so $P\in H$ and $Q=PB$. Conversely the second row of $Q$ is a positive multiple of the second row of $B$, which determines $B$ uniquely in $SO_2$. Both formulas are continuous, so they give a continuous inverse to multiplication.
>
> In $H\times SO_2$ the elements $(\operatorname{diag}(2,1/2),I)$ and $(I,R_{\pi/2})$ commute, but their images do not. Here $R_{\pi/2}$ is the quarter-turn, which exchanges the coordinate lines.
>
> **(c)** The parameterization $(a,b)\mapsto(\log a,b)$ identifies $H$ with $\mathbb R^2$, while $SO_2\cong S^1$. Therefore
>
> $$
> SL_2(\mathbb R)\cong\mathbb R^2\times S^1
> $$
>
> as a topological space.
>
> $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups|Topology of Matrix Groups]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]]
- [[07 - Modular Forms/Concepts/Modular Group|Modular Group]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep44 - Adjoint Map from SL2R to the Lorentz Group|Rep44]] — Path connectedness of the source controls the image in the Lorentz group.
- [[06 - Representation Theory/Exercises/Exercise Rep20 - Conjugacy and Flows in a Positive Borel Group|Rep20]] — Study conjugacy and one-parameter subgroups in this same ray stabilizer.
- [[01 - Group Theory/Exercises/Exercise G140 - Comparing PSLn with PGLn|G140]] — The positive determinant action identifies the upper half-plane with the orbit of $i$ under $\mathrm{SL}_2(\mathbb R)$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA351 - Fixed Points and Dynamics of Mobius Transformations|LA351]] — Solving a fractional fixed-point equation identifies the stabilizer of $i$.

## Notes

> [!example] The upper half-plane as a homogeneous space
> Act by fractional linear transformations as in the [[07 - Modular Forms/Concepts/Modular Group|modular group]] action [Diamond–Shurman, S7, §1.1, printed p. 2, PDF p. 17]. Solving $Mi=i$ in $\mathrm{SL}_2(\mathbb R)$ gives $a=d$, $b=-c$ and $a^2+b^2=1$, so the stabilizer of $i$ is $K=\mathrm{SO}_2$. For the ray stabilizer $H$ of (a),
> $$
> P=\begin{pmatrix}a&b\\0&a^{-1}\end{pmatrix},\quad a>0,
> \qquad Pi=ab+ia^2.
> $$
> Every $x+iy$ in the [[07 - Modular Forms/Concepts/Modular Group#Action on Upper Half-Plane|upper half-plane]] occurs once, with $a=\sqrt y$ and $b=x/\sqrt y$. Thus part (b) identifies $G/K$ with $\mathbb H$. Taking the left quotient by $\mathrm{SL}_2(\mathbb Z)$ now gives the open [[07 - Modular Forms/Concepts/Modular Curves and Moduli|modular curve]] $Y(1)$. The centre $\{\pm I\}$ already acts trivially.

- This product is topological, not a direct-product decomposition of groups.
- **Source status:** M.7 was visually checked at [S1, Ch. 9, Misc. Ex. M.7, printed p. 288, PDF p. 300]. The decomposition and topology are independently derived.
