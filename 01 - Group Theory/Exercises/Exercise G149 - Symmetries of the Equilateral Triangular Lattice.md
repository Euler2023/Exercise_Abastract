---
title: "Exercise G149: Symmetries of the Equilateral Triangular Lattice"
topic: group-theory
difficulty: intermediate
status: completed
tags:
  - exercise
  - group-theory
  - crystallographic-groups
  - lattices
source: Michael Artin, Algebra, 2nd ed., Ch. 6, Section 6, Ex. 6.2, printed p. 189, PDF p. 201
created: 2026-08-27
---

# Exercise G149: Symmetries of the Equilateral Triangular Lattice

## Problem Statement

> [!question] Exercise 6.2
> Let $G$ be the group of symmetries of an equilateral triangular lattice $L$. Determine the index in $G$ of the subgroup of translations in $G$.

## Hints

> [!hint]- Hint 1
> The quotient by the translation subgroup is the point group of the lattice.

> [!hint]- Hint 2
> A rotation through $60^\circ$ and a reflection preserve the triangular lattice.

## Solution

> [!success]- Solution
> ### Approach
> Fix a lattice point by translation and inspect the induced permutations of its six nearest neighbors.
>
> ### Proof
> Choose equal-length lattice generators $a,b$ with angle $60^\circ$. Rotation through $60^\circ$ sends
>
> $$
> a\longmapsto b,\qquad b\longmapsto b-a,
> $$
>
> so it preserves $L=\mathbb Za+\mathbb Zb$. Reflection in the line $\mathbb Ra$ also preserves $L$. These two operators generate the full dihedral point group $D_6$, of order $12$.
>
> Let $T$ be the subgroup of translations by vectors of $L$. Sending an isometry to its orthogonal part has kernel $T$ and image $D_6$. Therefore
>
> $$
> G/T\cong D_6,\qquad [G:T]=|D_6|=12.
> $$
>
> $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]
- [[01 - Group Theory/Concepts/Dihedral Groups|Dihedral Groups]]
- [[01 - Group Theory/Concepts/Discrete Isometry Groups and Frieze Groups|Discrete Isometry Groups and Frieze Groups]]
- [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|Complex Tori and Isogenies]]
- [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein Series]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]

## Related Exercises

- [[08 - Arithmetic Geometry/Exercises/Exercise AG68 - Square and Hexagonal Weierstrass Lattices|AG68]] — The same hexagonal rotation acts on the Weierstrass function and its half-period values.
- [[07 - Modular Forms/Exercises/Exercise MF19 - Special Values of the Modular Invariant at Elliptic Points|MF19]] — The vanishing of the weight-four series gives the special value at the triangular lattice.

## Notes

> [!example] Six holomorphic symmetries and the value zero
> Scale the triangular [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|lattice]] to $L=\mathbb Z[\rho]$ with $\rho=e^{2\pi i/3}$. Of the twelve point symmetries, six rotations act holomorphically on the [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|complex torus]] $\mathbb C/L$ and six reflections act antiholomorphically. Since $\rho L=L$, the [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein series]] $G_4(L)=\sum_{0\ne w\in L}w^{-4}$ equals $\rho^{-4}G_4(L)$ and hence vanishes. Thus the [[07 - Modular Forms/Concepts/j-Invariant|modular invariant]] $j=1728g_2^3/(g_2^3-27g_3^2)$ has $j(\rho)=0$, where $g_2=60G_4$, $g_3=140G_6$ and the denominator is nonzero for any lattice.
>
> Independent application of [S7, Diamond–Shurman, Ex. 1.1.8, printed p. 10, PDF p. 25. §1.3, printed pp. 26–27, PDF pp. 41–42. §1.4, printed p. 32, PDF p. 47. §1.4, Corollary 1.4.2, printed p. 34, PDF p. 49. §3.2, printed pp. 72–73, PDF pp. 86–87].

- The lattice has six rotations and six orientation-reversing orthogonal symmetries; Artin's convention gives $|D_6|=12$.
- **Source status:** The statement was visually checked at [S1, Ch. 6, §6, Ex. 6.2, printed p. 189, PDF p. 201]. The computation is independent.

