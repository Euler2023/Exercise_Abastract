---
title: "Exercise Rep38: A Path-Connected Nonabelian Two-Dimensional Matrix Group"
topic: representation-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
  - affine-group
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 7, Ex. 7.4, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep38: A Path-Connected Nonabelian Two-Dimensional Matrix Group

## Problem Statement

> [!question] Exercise 7.4
> Find a path-connected, nonabelian subgroup of $GL_2$ of dimension $2$.

## Hints

> [!hint]- Hint 1
> Use the orientation-preserving affine group of the real line.

> [!hint]- Hint 2
> The group law sends a pair of parameters $(x,y),(a,b)$ to $(xa,xb+y)$.

## Solution

> [!success]- Solution
> ### Approach
> Use the two parameters of a positive affine map as global coordinates and test commutativity with a dilation and a translation.
>
> ### Proof
> Take
>
> $$
> G=\left\{\begin{pmatrix}x&y\\0&1\end{pmatrix}:x>0,\ y\in\mathbb R\right\}.
> $$
>
> Writing $g(x,y)$ for the displayed matrix gives $g(x,y)g(a,b)=g(xa,xb+y)$, identity $g(1,0)$ and inverse $g(1/x,-y/x)$. Thus $G$ is a subgroup. Reading off its top row is continuous and inverse to the parametrization, so $(x,y)\mapsto\begin{pmatrix}x&y\\0&1\end{pmatrix}$ is a homeomorphism from $(0,\infty)\times\mathbb R$, so $G$ is path connected and two-dimensional. It is nonabelian because
>
> $$
> \begin{pmatrix}2&0\\0&1\end{pmatrix}
> \begin{pmatrix}1&1\\0&1\end{pmatrix}
> \ne
> \begin{pmatrix}1&1\\0&1\end{pmatrix}
> \begin{pmatrix}2&0\\0&1\end{pmatrix}.
> $$
>
> $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|Path Connectedness and Path Components]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep19 - One-Parameter Groups of the Positive Affine Group|Rep19]] — Compute every one-parameter subgroup of this example.
- [[06 - Representation Theory/Exercises/Exercise Rep34 - Complex Lie Algebras of Dimension at Most Three|Rep34]] — Complexifying its tangent algebra gives the nonabelian two-dimensional class.

## Notes

- Differentiating $g(x(t),y(t))$ at the identity gives the span of $E_{11},E_{12}$. Both directions occur along $g(e^t,0)$ and $g(1,t)$. Their bracket $[E_{11},E_{12}]=E_{12}$ realizes the nonabelian two-dimensional Lie algebra.
- **Source status:** Ex. 7.4 was visually checked at [S1, Ch. 9, §9.7, printed p. 286, PDF p. 298]. The example and verification are independent.

