---
title: "Exercise G210: Element Orders in S7"
topic: group-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - group-theory
source: "Michael Artin, Algebra, 2nd ed., Ch. 7, Section 5, Ex. 5.3, printed p. 223, PDF p. 235"
created: 2026-08-27
---

# Exercise G210: Element Orders in S7

## Problem Statement

> [!question] Exercise 5.3
> Determine the orders of the elements of $S_7$.

## Hints

> [!hint]- Hint 1
> Take least common multiples of the parts of every partition of $7$.

## Solution

> [!success]- Solution
> ### Approach
> Enumerate disjoint-cycle types using their total length and retain the distinct orders of the resulting permutations.
>
> ### Proof
> The order is the least common multiple of the disjoint-cycle lengths. The partitions of $7$ yield exactly
>
> $$
> 1,2,3,4,5,6,7,10,12.
> $$
>
> These occur for types $1^7$, $2,1^5$, $3,1^4$, $4,1^3$, $5,1^2$, $3,2,1^2$, $7$, $5,2$, and $4,3$. No other partition gives a new least common multiple. $\square$

## Related Concepts

- [[01 - Group Theory/Concepts/Symmetric Groups|Symmetric Groups]]

## Notes

- **Source status:** [S1, Ch. 7, §5, Ex. 5.3, printed p. 223, PDF p. 235]; source PDF checked; solution independently derived.
