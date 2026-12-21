---
title: "Exercise LA36: Solution Set of One Linear Equation"
topic: linear-algebra
difficulty: beginner
status: not-started
tags:
  - exercise
  - linear-algebra
  - linear-systems
source: "Michael Artin, Algebra, 2nd ed., Ch. 1, Section 2, Ex. 2.3, printed p. 32, PDF p. 44"
created: 2026-08-23
---

# Exercise LA36: Solution Set of One Linear Equation

## Problem Statement

> [!question] Exercise 2.3
> Find all solutions of $x_1+x_2+2x_3-x_4=3$.

## Hints

> [!hint]- Hint 1
> Choose three variables freely.

## Solution

> [!success]- Solution
> ### Approach
> Solve for a pivot variable and parametrize the remaining coordinates independently.
>
> ### Proof
> Let $x_2=s$, $x_3=t$, and $x_4=u$. Then
>
> $$
> x_1=3-s-2t+u.
> $$
>
> Thus the full solution set is
>
> $$
> (x_1,x_2,x_3,x_4)=(3-s-2t+u,s,t,u),\qquad s,t,u\in F.
> $$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation|Matrix Representation]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]]

## Notes

- **Source status:** The problem statement is transcribed from [S1, Ch. 1, §2, Ex. 2.3, printed p. 32, PDF p. 44]. The solution is an independent derivation for this vault, not a solution printed in Artin.
