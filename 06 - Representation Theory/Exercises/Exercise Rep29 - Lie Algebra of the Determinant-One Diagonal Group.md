---
title: "Exercise Rep29: Lie Algebra of the Determinant-One Diagonal Group"
topic: representation-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - diagonal-matrices
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 6, Ex. 6.5, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep29: Lie Algebra of the Determinant-One Diagonal Group

## Problem Statement

> [!question] Exercise 6.5
> Show that the set defined by $xy=1$ is a subgroup of the group of invertible diagonal $2\times2$ matrices, and compute its Lie algebra.

> [!info] The identity and its tangent space
> Use real diagonal matrices as in Artin's Chapter 9 convention. The Lie algebra consists of velocities at $I$ of differentiable paths in the subgroup [S1, §9.1, printed p. 262, PDF p. 274, and §9.6, printed p. 275, PDF p. 287].

## Hints

> [!hint]- Hint 1
> Identify the equation $xy=1$ as a kernel condition.

> [!hint]- Hint 2
> Differentiate $x(t)y(t)=1$ at $(1,1)$, then realize each candidate velocity with an exponential path.

## Solution

> [!success]- Solution
> ### Approach
> Use reciprocal diagonal entries to pass from the determinant kernel to opposite tangent velocities and compute their bracket.
>
> ### Proof
> The determinant on the group of invertible diagonal matrices is a homomorphism sending $\operatorname{diag}(x,y)$ to $xy$. Its kernel is the stated set, so it is a subgroup.
>
> A path through $I$ satisfies $x(0)=y(0)=1$ and $x(t)y(t)=1$. Differentiating at zero gives $x'(0)+y'(0)=0$. Conversely, the path $\operatorname{diag}(e^{at},e^{-at})$ lies in the kernel and has velocity $\operatorname{diag}(a,-a)$ at zero. Hence
> $$
> L=\{\operatorname{diag}(a,-a):a\in\mathbb R\}.
> $$
> All diagonal matrices commute, so this one-dimensional Lie algebra has zero bracket. $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|Path Connectedness and Path Components]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep17 - One-Parameter Groups of Invertible Diagonal Matrices|Rep17]] — Impose the determinant-one condition on a diagonal one-parameter group.
- [[06 - Representation Theory/Exercises/Exercise Rep27 - Conjugacy Orbits of Traceless Two by Two Matrices|Rep27]] — See where the nonzero diagonal matrices lie in the conjugacy classification.
- [[06 - Representation Theory/Exercises/Exercise Rep119 - Lie Algebra of a Matrix Algebraic Group|Rep119]] — Read off the same relation from $(1+ta)(1+tb)=1$ with $t^2=0$.

## Notes

- The projection onto the first diagonal entry is a homeomorphism onto $\mathbb R^\times$ with inverse $x\mapsto\operatorname{diag}(x,x^{-1})$. Thus there are two components. Every path through $I$ stays in the positive component near zero.
- **Source status.** Ex. 6.5 was visually checked at [S1, Ch. 9, §9.6, printed p. 286, PDF p. 298]. The proof is independent.
