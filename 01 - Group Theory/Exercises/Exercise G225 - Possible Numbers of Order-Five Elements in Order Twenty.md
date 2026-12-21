---
title: "Exercise G225: Possible Numbers of Order-Five Elements in Order Twenty"
topic: group-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - group-theory
source: "Michael Artin, Algebra, 2nd ed., Ch. 7, Section 7, Ex. 7.3, printed p. 224, PDF p. 236"
created: 2026-08-27
---

# Exercise G225: Possible Numbers of Order-Five Elements in Order Twenty

## Problem Statement

> [!question] Exercise 7.3
> How many elements of order $5$ might be contained in a group of order $20$?

## Hints

> [!hint]- Hint 1
> Determine $n_5$ by Sylow III.

> [!hint]- Hint 2
> Which divisor of $4$ is congruent to $1$ modulo $5$? Every element of order $5$ generates a Sylow subgroup.

## Solution

> [!success]- Solution
> ### Approach
> Count the Sylow $5$-subgroups first, then count their nonidentity elements.
>
> ### Proof
> The Sylow theorems give $n_5\mid 4$ and $n_5\equiv 1\pmod 5$. Among $1,2,4$, only $1$ satisfies the congruence. Thus $G$ has a unique subgroup $P$ of order $5$.
>
> Every element of order $5$ generates such a subgroup and hence belongs to $P$. Conversely, every nonidentity element of $P$ has order $5$ by Lagrange's theorem. The answer is exactly $5-1=4$ in every group of order $20$. $\square$

## Related Concepts

- [[01 - Group Theory/Concepts/Sylow Theorems|Sylow Theorems]]

## Related Exercises

- [[01 - Group Theory/Exercises/Exercise G230 - Classification of Groups of Orders 33 18 20 and 30|G230]] — Part (c) uses this normal subgroup to classify groups of order $20$.

## Notes

- **Solution correction.** The earlier answer admitted $n_5=4$, which fails the congruence. The affine group also has just four elements of order $5$.
- **Source status:** [S1, Ch. 7, §7, Ex. 7.3, printed p. 224, PDF p. 236]; source PDF checked; solution independently derived.

