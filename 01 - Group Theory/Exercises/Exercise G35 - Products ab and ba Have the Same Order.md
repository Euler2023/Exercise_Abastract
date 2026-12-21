---
title: "Exercise G35: Products $ab$ and $ba$ Have the Same Order"
topic: group-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - group-theory
  - orders
  - conjugation
source: "Michael Artin, Algebra, 2nd ed., Ch. 2, Section 4, Ex. 4.3, printed p. 70, PDF p. 82"
created: 2026-08-23
---

# Exercise G35: Products $ab$ and $ba$ Have the Same Order

## Problem Statement

> [!question] Exercise 4.3
> Let $a,b\in G$. Prove that $ab$ and $ba$ have the same order.

## Hints

> [!hint]- Hint 1
> Show the two elements are conjugate.

## Solution

> [!success]- Solution
> ### Approach
> Transport the equation $(ab)^m=1$ by conjugation to compare the exponents that annihilate the two products.
>
> ### Proof
> Conjugating $ab$ by $b$ gives
>
> $$
> b(ab)b^{-1}=ba.
> $$
>
> Conjugation preserves all powers and hence preserves order. Therefore $ab$ and $ba$ have the same order, finite or infinite.

## Related Concepts

- [[01 - Group Theory/Concepts/Group Definition|Group Definition]]

## Notes

- **Source status:** The problem statement is transcribed from [S1, Ch. 2, §4, Ex. 4.3, printed p. 70, PDF p. 82]. The solution is an independent derivation for this vault, not a solution printed in Artin.
