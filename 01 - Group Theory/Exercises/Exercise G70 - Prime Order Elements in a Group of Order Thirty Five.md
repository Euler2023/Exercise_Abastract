---
title: "Exercise G70: Prime-Order Elements in a Group of Order 35"
topic: group-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - group-theory
  - finite-groups
  - cauchy-theorem
  - orders
source: "Michael Artin, Algebra, 2nd ed., Ch. 2, Section 8, Ex. 8.4, printed p. 72, PDF p. 84"
created: 2026-08-23
---

# Exercise G70: Prime-Order Elements in a Group of Order 35

## Problem Statement

> [!question] Exercise 8.4
> Does a group of order $35$ contain an element of order $5$? Of order $7$?

## Hints

> [!hint]- Hint 1
> Apply Cauchy's theorem to each prime divisor of the group order.

## Solution

> [!success]- Solution
> ### Approach
> Factor $35$ and use Cauchy's theorem to obtain both element orders without classifying the group.
>
> ### Proof
> Yes to both. Since
>
> $$
> 35=5\cdot7,
> $$
>
> Cauchy's theorem gives an element of order $5$ and an element of order $7$.
>
> The exact imported input is Cauchy's theorem: if a prime $p$ divides the order of a finite group, then the group contains an element of order $p$.

## Related Concepts

- [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|Cosets and Lagrange's Theorem]]
- [[01 - Group Theory/Concepts/Subgroups|Subgroups]]

## Notes

- **Source status:** The problem statement is transcribed from [S1, Ch. 2, §8, Ex. 8.4, printed p. 72, PDF p. 84]. The solution is an independent derivation for this vault, not a solution printed in Artin.
