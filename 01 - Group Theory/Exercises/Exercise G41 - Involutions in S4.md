---
title: "Exercise G41: Involutions in $S_4$"
topic: group-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - group-theory
  - symmetric-groups
  - orders
  - cycle-notation
source: "Michael Artin, Algebra, 2nd ed., Ch. 2, Section 4, Ex. 4.9, printed p. 71, PDF p. 83"
created: 2026-08-23
---

# Exercise G41: Involutions in $S_4$

## Problem Statement

> [!question] Exercise 4.9
> How many elements of order $2$ does $S_4$ contain?

## Hints

> [!hint]- Hint 1
> An involution is a product of disjoint transpositions.

## Solution

> [!success]- Solution
> ### Approach
> Count unordered pairs of letters and partitions into two unordered pairs separately.
>
> ### Proof
> There are $\binom42=6$ single transpositions. A product of two disjoint transpositions corresponds to a partition of four letters into two unordered pairs; there are
>
> $$
> \frac{1}{2}\binom42=3
> $$
>
> such elements. Therefore $S_4$ has
>
> $$
> 6+3=9
> $$
>
> elements of order $2$.

## Related Concepts

- [[01 - Group Theory/Concepts/Symmetric Groups|Symmetric Groups]]

## Notes

- **Source status:** The problem statement is transcribed from [S1, Ch. 2, §4, Ex. 4.9, printed p. 71, PDF p. 83]. The solution is an independent derivation for this vault, not a solution printed in Artin.
