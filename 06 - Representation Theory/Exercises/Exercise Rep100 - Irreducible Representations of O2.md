---
title: "Exercise Rep100: Irreducible Representations of O2"
topic: representation-theory
difficulty: advanced
status: not-started
tags: [exercise, representation-theory]
source: "Michael Artin, Algebra, 2nd ed., Ch. 10, Section 8, Ex. 8.7, printed p. 320, PDF p. 332"
created: 2026-08-27
---

# Exercise Rep100: Irreducible Representations of O2

## Problem Statement

> [!question] Exercise 8.7
> Using the results of Exercise 8.6, determine the irreducible representations of the orthogonal group $O_2$.

> [!info] Exercise 8.6 recalled
> Keep Artin's finite-dimensional complex convention [S1, §10.1, printed p. 293, PDF p. 305] and the differentiability assumption on rotations from Exercise 8.6 [S1, Ch. 10, printed p. 320, PDF p. 332]. Its conclusion, proved in Rep99, is that a circle representation splits into weight spaces $V_k$, where rotation through $\theta$ acts by $e^{ik\theta}$ for $k\in\mathbb Z$. A weight space may have dimension greater than one.

## Hints

> [!hint]- Hint 1
> A reflection sends the circle character $\chi_k$ to $\chi_{-k}$.

> [!hint]- Hint 2
> Start with a single nonzero weight vector $v$. How large can the orbit span of $v$ be once a reflection $s$ is allowed?

## Solution

> [!success]- Solution
> ### Approach
> Restrict to rotations and use irreducibility to reduce the reflection action to a sign on weight zero or an exchange of opposite nonzero weights.
>
> ### Proof
> Write $r_\theta$ for a rotation and $s=\operatorname{diag}(1,-1)$ for a reflection. Every element of $O_2$ is a rotation or a rotation times $s$, since multiplying a determinant $-1$ element by $s$ gives determinant $1$. We have $s^2=1$ and $sr_\theta s=r_{-\theta}$.
>
> Let $V$ be irreducible and write $S=\rho(s)$. By Exercise 8.6, $V=\bigoplus_k V_k$ under rotations. If $v\in V_k$, then
>
> $$
> \rho(r_\theta)Sv=S\rho(r_{-\theta})v=e^{-ik\theta}Sv.
> $$
>
> Thus $S$ exchanges $V_k$ and $V_{-k}$.
>
> **Only weight zero.** Rotations act trivially. Since $S^2=I$, the projections $(I\pm S)/2$ decompose $V$ into its two sign spaces. Every line in either is invariant, so irreducibility forces dimension one. The signs give the trivial and determinant characters.
>
> **A nonzero weight.** By applying $S$ if necessary, take $k>0$ and $0\ne v\in V_k$. The vectors $v,Sv$ lie in distinct weight spaces and span a plane invariant under rotations and $S$. Irreducibility forces this plane to equal $V$, so both weights have multiplicity one. In the basis $v,Sv$ the matrices are
>
> $$
> \rho_k(r_\theta)=\begin{pmatrix}e^{ik\theta}&0\\0&e^{-ik\theta}\end{pmatrix},
> \qquad
> \rho_k(s)=\begin{pmatrix}0&1\\1&0\end{pmatrix}.
> $$
>
> Conversely these matrices respect addition of angles, the period $2\pi$, and the two relations with $s$, so they give representations. Rotation through $\pi/(2k)$ has distinct eigenvalues $i,-i$. Its only invariant lines are the coordinate axes, which $S$ interchanges. Hence the plane is irreducible. Distinct positive $k$ give different weight sets on restriction to $SO_2$, so there are no further identifications. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Characters|Characters]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory Definition]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep99 - Representations of the Circle Group|Rep99]] — Restricting to the rotation subgroup gives the weight decomposition.
- [[06 - Representation Theory/Exercises/Exercise Rep182 - Real Irreducibility and the Commutant of SO2|Rep182]] — The standard rotation plane illustrates the difference between real and complex irreducibility.

## Notes

- **Source status:** Artin states Exercise 8.7 in Chapter 10's exercise Section 8 [S1, printed p. 320, PDF p. 332]. The classification is an independent deduction from Exercise 8.6.

