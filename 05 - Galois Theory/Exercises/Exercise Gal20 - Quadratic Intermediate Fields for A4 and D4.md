---
title: "Exercise Gal20: Quadratic Intermediate Fields for A4 and D4"
topic: galois-theory
difficulty: intermediate
status: not-started
tags: [exercise, galois-theory, galois-correspondence]
source: "Michael Artin, Algebra, 2nd ed., Ch. 16, Section 7, Ex. 7.3, printed p. 507, PDF p. 519"
created: 2026-08-12
---

# Exercise Gal20: Quadratic Intermediate Fields for $A_4$ and $D_4$

## Problem Statement

> [!question] Exercise 7.3
> How many $L$ with $[L:F]=2$ occur when the Galois group is (a) $A_4$, (b) $D_4$?

## Hints

> [!hint]- Hint 1
> Count index-two subgroups.

## Solution

> [!success]- Solution
> ### Approach
> Find the kernels of surjections onto $C_2$ and apply the subgroup-field correspondence.
>
> ### Proof
> Index-two subgroups are kernels of nontrivial homomorphisms to $C_2$. The abelianization of $A_4$ is $C_3$, so there is no such homomorphism and the answer is $0$.
>
> For Artin's order-eight $D_4=\langle r,s\rangle$, the abelianization is $C_2\times C_2$. It has three nonzero homomorphisms to $C_2$, hence three index-two subgroups and three quadratic intermediate fields.

## Related Concepts

- [[05 - Galois Theory/Concepts/Fundamental Theorem|Galois Correspondence]]
- [[01 - Group Theory/Concepts/Dihedral Groups|Dihedral Groups]]

## Notes

The convention $|D_4|=8$ matches Artin.
