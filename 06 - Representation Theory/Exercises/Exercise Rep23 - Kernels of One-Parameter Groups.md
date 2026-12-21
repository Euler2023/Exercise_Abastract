---
title: "Exercise Rep23: Kernels of One-Parameter Groups"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - one-parameter-groups
  - kernels
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 5, Ex. 5.9, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep23: Kernels of One-Parameter Groups

## Problem Statement

> [!question] Exercise 5.9
> Let $\varphi:\mathbb R^+\to GL_n$ be a one-parameter group. Prove that $\ker\varphi$ is either trivial, or an infinite cyclic group, or the whole group.

## Hints

> [!hint]- Hint 1
> Regard $\mathbb R^+$ as the additive group of real numbers and note that the kernel is closed.

> [!hint]- Hint 2
> Classify closed subgroups of $(\mathbb R,+)$ using the least positive element when it exists.

## Solution

> [!success]- Solution
> ### Approach
> Use the infimum of positive periods to distinguish a dense kernel from a discrete one, then apply closedness or division with remainder.
>
> ### Proof
> Artin writes $\mathbb R^+$ for the additive group of all real numbers [S1, §9.5, printed p. 272, PDF p. 284]. The homomorphism $\varphi$ is differentiable, hence continuous, so
>
> $$
> K=\ker\varphi=\varphi^{-1}(\{I\})
> $$
>
> is a closed subgroup of $\mathbb R$.
>
> If $K=\{0\}$ or $K=\mathbb R$, the first or third alternative holds. Otherwise $K$ contains a nonzero element and its negative, so it contains positive elements. Put
>
> $$
> a=\inf(K\cap(0,\infty)).
> $$
>
> If $a=0$, given $x\in\mathbb R$ and $\varepsilon>0$, choose $h\in K$ with $0<h<\varepsilon$. Then $q=\lfloor x/h\rfloor$ satisfies $qh\in K$ and $0\le x-qh<h$. Density and closedness would give $K=\mathbb R$. Hence $a>0$. A sequence of positive elements of $K$ tends to $a$, so closedness gives $a\in K$. For any $x\in K$, division with remainder writes $x=qa+r$ with $q\in\mathbb Z$ and $0\le r<a$. Since $r=x-qa\in K$, minimality forces $r=0$. Thus
>
> $$
> K=a\mathbb Z,
> $$
>
> an infinite cyclic group. These are all possibilities.
>
> $\square$

## Related Concepts

- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep15 - Self-Intersections of One-Parameter Groups|Rep15]] — Two equal values of the flow yield a period in its kernel.
- [[01 - Group Theory/Exercises/Exercise G115 - Discrete and Dense Subgroups|G115]] — The discrete-or-dense alternative for additive subgroups explains the infimum argument.
- [[06 - Representation Theory/Exercises/Exercise Rep24 - Differentiable Homomorphisms from the Circle Group|Rep24]] — A kernel containing $2\pi\mathbb Z$ allows a flow to descend to the circle.

## Notes

- The three cases correspond respectively to an injective flow, a periodic flow, and the constant flow.
- **Source status:** Ex. 5.9 was visually checked at [S1, Ch. 9, §9.5, printed p. 286, PDF p. 298]. The closed-subgroup classification is proved above rather than imported.

