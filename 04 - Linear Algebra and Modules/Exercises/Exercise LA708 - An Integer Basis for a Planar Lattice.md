---
title: "Exercise LA708: An Integer Basis for a Planar Lattice"
topic: linear-algebra
difficulty: beginner
status: not-started
tags:
  - exercise
  - linear-algebra
  - lattices
  - integer-bases
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 11, Section 11.8, Exercise 1, printed p. 341, PDF p. 346"
source_refs:
  - "S10/ch-11/sec-8/ex-1"
created: 2026-12-26
---

# Exercise LA708: An Integer Basis for a Planar Lattice

## Problem Statement

> [!question] Original Chapter 11, Exercise 1
> Let $\Gamma$ denote the set of all vectors in $\mathbb R^2$ that can be expressed in the form
> $$
> a(1,1)+b(3,1)+c(2,-4),
> $$
> for $a,b,c\in\mathbb Z$. Then $\Gamma$ is a subgroup of $\mathbb R^2$ and $\Gamma$ is discrete, since it is contained in $\mathbb Z^2$. Find linearly independent vectors $v_1$ and $v_2$ in $\Gamma$ such that $\Gamma$ consists precisely of the set of integer linear combinations of $v_1$ and $v_2$. (Compare Lemma 11.3.)

> [!info] Background — Lemma 11.3
> Every discrete additive subgroup of a finite-dimensional real inner product space is the integer span of some real-linearly independent vectors [S10, §11.1, printed p. 310, PDF p. 315]. The exercise asks for the vectors explicitly.

## Hints

> [!hint]- Hint 1
> Which two generators have the same second coordinate? Subtract them to get a horizontal vector in $\Gamma$.

> [!hint]- Hint 2
> Use $(1,1)$ to match the second coordinate of $(2,-4)$. Is the remaining horizontal vector an integer multiple of the difference found above?

## Solution

> [!success]- Solution
> ### Approach
> Replace one generator by a difference that isolates the horizontal direction. Express each original generator in the resulting pair and check that all coefficients are integers.
>
> ### Proof
> Put $u_1=(1,1)$, $u_2=(3,1)$ and $u_3=(2,-4)$. Take
> $$
> v_1=u_1=(1,1),\qquad v_2=u_2-u_1=(2,0).
> $$
> Both vectors lie in $\Gamma$, so $\mathbb Z v_1+\mathbb Z v_2\subseteq\Gamma$. Their column determinant is $-2$, proving real linear independence.
>
> For the reverse inclusion, the three generators satisfy
> $$
> u_1=v_1,\qquad u_2=v_1+v_2,\qquad u_3=-4v_1+3v_2.
> $$
> Hence $au_1+bu_2+cu_3=(a+b-4c)v_1+(b+3c)v_2$ has integer coordinates in the new basis. This proves $\Gamma=\mathbb Z v_1\oplus\mathbb Z v_2$.
>
> As a check, $(x,y)=mv_1+nv_2$ gives $m=y$ and $n=(x-y)/2$. Thus $\Gamma$ consists exactly of the integer pairs with $x\equiv y\pmod 2$. The other coset in $\mathbb Z^2$ is $(1,0)+\Gamma$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Basis and Dimension]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA193 - Changes of Lattice Basis|LA193]] — Replacing $u_2$ by $u_2-u_1$ gives a change of lattice basis with determinant one.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA310 - Determinant Formula for Lattice Index|LA310]] — The absolute determinant of the basis matrix gives the same index two as the parity test.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA325 - When Three Complex Generators Form a Lattice|LA325]] — The general three-generator problem tests rational coordinates in a real basis, while here the third generator already has integer coordinates.

## Notes

- **Source and proof.** Hall gives the existence result and poses the example. The basis construction and parity check are independent.
- **Another basis.** The first two generators also work since $u_3=-7u_1+3u_2$. Real linear independence alone would not guarantee that the third generator belongs to their integer span.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 11|Hall Chapter 11]]
