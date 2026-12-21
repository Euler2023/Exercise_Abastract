---
title: "Exercise G28: Products of Permutations as Disjoint Cycles"
topic: group-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - group-theory
  - permutations
  - cycle-notation
source: "Michael Artin, Algebra, 2nd ed., Ch. 1, Section 5, Ex. 5.1, printed p. 34, PDF p. 46"
created: 2026-08-23
---

# Exercise G28: Products of Permutations as Disjoint Cycles

## Problem Statement

> [!question] Exercise 5.1
> Write the following products as products of disjoint cycles:
> 
> $$
> (12)(13)(14)(15),\quad (123)(234)(345),\quad
> (1234)(2345),\quad (12)(23)(34)(45)(51).
> $$

## Hints

> [!hint]- Hint 1
> Apply the rightmost cycle first, following Artin's function-composition convention.

## Solution

> [!success]- Solution
> ### Approach
> Trace each unused letter through the factors from right to left until its orbit closes.
>
> ### Proof
> Following each index through the factors from right to left gives
>
> $$
> (12)(13)(14)(15)=(15432),
> $$
>
> $$
> (123)(234)(345)=(12)(45),
> $$
>
> $$
> (1234)(2345)=(12453),
> $$
>
> and
>
> $$
> (12)(23)(34)(45)(51)=(2345),
> $$
>
> with omitted indices fixed.

## Related Concepts

- [[01 - Group Theory/Concepts/Symmetric Groups|Symmetric Groups]]
- [[01 - Group Theory/Concepts/Group Definition|Group Definition]]

## Notes

- **Source status:** The problem statement is transcribed from [S1, Ch. 1, §5, Ex. 5.1, printed p. 34, PDF p. 46]. The solution is an independent derivation for this vault, not a solution printed in Artin.
