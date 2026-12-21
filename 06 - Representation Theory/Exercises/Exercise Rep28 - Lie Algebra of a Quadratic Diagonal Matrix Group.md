---
title: "Exercise Rep28: Lie Algebra of a Quadratic Diagonal Matrix Group"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - matrix-groups
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 6, Ex. 6.4, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep28: Lie Algebra of a Quadratic Diagonal Matrix Group

## Problem Statement

> [!question] Exercise 6.4
> Let $G$ be the group of invertible real matrices of the form $\begin{pmatrix}a&b\\0&a^2\end{pmatrix}$. Determine the Lie algebra $L$ of $G$, and compute the bracket on $L$.

> [!info] Tangent vectors and brackets
> The elements of $\operatorname{Lie}(G)$ are the derivatives $P'(0)$ of differentiable paths in $G$ with $P(0)=I$. The bracket on matrices is $[X,Y]=XY-YX$ [S1, §9.6, including (9.6.5), printed pp. 275–276, PDF pp. 287–288].

## Hints

> [!hint]- Hint 1
> Differentiate $a(t)^2$ at $a(0)=1$.

> [!hint]- Hint 2
> Choose $a(t)$ and $b(t)$ realizing any two prescribed derivatives. Then compute both products in the commutator.

## Solution

> [!success]- Solution
> ### Approach
> Realize the linearized constraints by explicit paths and choose a basis that puts the resulting commutator in its simplest form.
>
> ### Proof
> A path through $I$ has $a(0)=1$ and $b(0)=0$. Writing $a'(0)=x$ and $b'(0)=y$ gives $(a^2)'(0)=2x$. Conversely, $a(t)=e^{tx}$ and $b(t)=ty$ give a path in $G$ with exactly these derivatives, since its determinant $e^{3tx}$ never vanishes. Therefore
> $$
> L=\left\{X(x,y)=\begin{pmatrix}x&y\\0&2x\end{pmatrix}:x,y\in\mathbb R\right\}.
> $$
> The diagonal entries cancel in the commutator. The upper-right entry is $(xv+2uy)-(uy+2xv)=uy-xv$, so
> $$
> [X(x,y),X(u,v)]=X(0,uy-xv).
> $$
> For $H=X(1,0)$ and $E=X(0,1)$ this gives $[H,E]=-E$. Thus $(-H,E)$ is a basis in which the bracket is $[-H,E]=E$. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep26 - Jacobi Identity in Dimension Two|Rep26]] — Verify why a skew-symmetric product in this dimension satisfies Jacobi.
- [[06 - Representation Theory/Exercises/Exercise Rep169 - Real Lie Algebras in Dimensions One and Two|Rep169]] — Compare the basis $(-H,E)$ with the two-dimensional nonabelian normal form.
- [[06 - Representation Theory/Exercises/Exercise Rep29 - Lie Algebra of the Determinant-One Diagonal Group|Rep29]] — Compare with the tangent equation for a diagonal subgroup.

## Notes

- **Source status.** The matrix shape and Ex. 6.4 were visually checked at [S1, Ch. 9, §9.6, printed p. 286, PDF p. 298]. The tangent and bracket computations are independent.
