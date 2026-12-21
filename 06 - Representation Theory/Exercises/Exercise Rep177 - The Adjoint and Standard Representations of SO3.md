---
title: "Exercise Rep177: The Adjoint and Standard Representations of SO3"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-theory
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 2, printed p. 105, PDF p. 116"
source_refs:
  - "S10/ch-4/sec-9/ex-2"
created: 2026-12-21
---

# Exercise Rep177: The Adjoint and Standard Representations of SO3

## Problem Statement

> [!question] Original Chapter 4, Exercise 2
> Show that the adjoint representation and the standard representation are isomorphic representations of the Lie algebra $\mathfrak{so}(3)$. Show that the adjoint and standard representations of the group $\mathrm{SO}(3)$ are isomorphic.

> [!info] The two actions
> Hall works here with three-dimensional real representations [S10, §4.2, Definition 4.9 and the following paragraph, printed pp. 81–82, PDF pp. 92–93]. In the **standard representations** on $\mathbb R^3$, $A\in\mathrm{SO}(3)$ and $X\in\mathfrak{so}(3)$ act by matrix multiplication. In the **adjoint representations** on $\mathfrak{so}(3)$, they act respectively by $B\mapsto ABA^{-1}$ and $B\mapsto [X,B]$.

## Hints

> [!hint]- Hint 1
> Fix $v\in\mathbb R^3$. Write the matrix of the map $w\mapsto v\times w$ and check that every real skew-symmetric $3\times3$ matrix occurs exactly once.

> [!hint]- Hint 2
> A rotation preserves the scalar triple product. Use this to transform $v\times w$ under a rotation $A$, then differentiate the resulting intertwining identity along $A=e^{tX}$.

## Solution

> [!success]- Solution
> ### Approach
> Identify vectors with cross-product operators so that rotation equivariance gives the group intertwiner and differentiation gives the Lie algebra intertwiner.
>
> ### Proof
> For $v=(v_1,v_2,v_3)^T$, define
> $$
> T(v)=
> \begin{pmatrix}
> 0&-v_3&v_2\\
> v_3&0&-v_1\\
> -v_2&v_1&0
> \end{pmatrix},
> \qquad T(v)w=v\times w.
> $$
> This linear map is a bijection from $\mathbb R^3$ onto $\mathfrak{so}(3)$. Indeed, every skew-symmetric $B$ equals $T((B_{32},B_{13},B_{21})^T)$. To see why skew-symmetry characterizes this Lie algebra, differentiate $(e^{tB})^Te^{tB}=I$ at zero. Conversely, if $B^T=-B$, the product is $e^{-tB}e^{tB}=I$, and the determinant of $e^{tB}$ is continuously valued in $\{1,-1\}$ and starts at $1$.
>
> **Group action.** For every $A\in\mathrm{SO}(3)$ and $v,w,z\in\mathbb R^3$, orthogonality and $\det A=1$ give
> $$
> \begin{aligned}
> ((Av)\times(Aw))\cdot(Az)
> &=\det(Av,Aw,Az)\\
> &=\det(v,w,z)\\
> &=(A(v\times w))\cdot(Az).
> \end{aligned}
> $$
> As $Az$ ranges over $\mathbb R^3$, nondegeneracy of the dot product gives $(Av)\times(Aw)=A(v\times w)$. Therefore $T(Av)Aw=AT(v)w$ for every $w$, so
> $$
> T(Av)=AT(v)A^{-1}=\operatorname{Ad}_A(T(v)).
> $$
>
> **Lie algebra action.** For $X\in\mathfrak{so}(3)$ take $A=e^{tX}$ and differentiate at $t=0$. Linearity of $T$ gives
> $$
> T(Xv)=XT(v)-T(v)X=[X,T(v)]=\operatorname{ad}_X(T(v)).
> $$
> Thus $T$ is an isomorphism for each pair of representations.

## Related Concepts

- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep172 - The Cross Product Model of su2|Rep172]] — Compare the cross-product bracket with the action of skew-symmetric matrices on three-space.

## Notes

- Hall states the group isomorphism of representations and refers to Exercise 2 [S10, printed p. 82, PDF p. 93]. The cross-product construction and verification above are independent.
- Extending $T$ complex-linearly gives the corresponding isomorphism from $\mathbb C^3$ to $\mathfrak{so}(3)\otimes_{\mathbb R}\mathbb C$. The Lie algebra identity extends by complex linearity in $X$ as well. For an orientation-reversing orthogonal matrix the determinant calculation introduces a minus sign, so the group argument depends on the restriction to rotations.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]]
