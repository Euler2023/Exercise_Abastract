---
title: "Exercise Rep97: Complexification of Quaternionic Left Multiplication"
topic: representation-theory
difficulty: advanced
status: not-started
tags: [exercise, representation-theory]
source: "Michael Artin, Algebra, 2nd ed., Ch. 10, Section 8, Ex. 8.4, printed p. 320, PDF p. 332"
created: 2026-08-27
---

# Exercise Rep97: Complexification of Quaternionic Left Multiplication

## Problem Statement

> [!question] Exercise 8.4
> Left multiplication defines a representation of $SU_2$ on the space $\mathbb R^4$ with coordinates $x_0,\ldots,x_3$, as in Section 9.3. Decompose the associated complex representation into irreducible representations.

## Hints

> [!hint]- Hint 1
> Regard $\mathbb H$ as the underlying real space of the standard complex $SU_2$-module.

## Solution

> [!success]- Solution
> ### Approach
> Split the complexification of the underlying real module into the standard module and its conjugate.
>
> ### Proof
> Identifying $\mathbb H\cong\mathbb C^2$, left multiplication is the underlying real representation of the standard complex module $V$. For any complex representation viewed as real,
>
> $$
> V_{\mathbb R}\otimes_{\mathbb R}\mathbb C\cong V\oplus\overline V.
> $$
>
> The standard $SU_2$ representation is self-conjugate: the invariant alternating form identifies $\overline V\cong V$. Hence the complexified four-dimensional representation decomposes as
>
> $$
> V\oplus V,
> $$
>
> two copies of the irreducible standard two-dimensional representation. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]]
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory Definition]]

## Notes

- **Source status:** [S1, Ch. 10, §8, Ex. 8.4, printed p. 320, PDF p. 332]; decomposition independently derived.

