---
title: "Exercise G227: Sylow Two-Subgroups of Four Rotation Groups"
topic: group-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - group-theory
source: "Michael Artin, Algebra, 2nd ed., Ch. 7, Section 7, Ex. 7.5, printed p. 224, PDF p. 236"
created: 2026-08-27
---

# Exercise G227: Sylow Two-Subgroups of Four Rotation Groups

## Problem Statement

> [!question] Exercise 7.5
> Find Sylow $2$-subgroups of **(a)** $D_{10}$, **(b)** $T$, **(c)** $O$, **(d)** $I$.

## Hints

> [!hint]- Hint 1
> Use $T\cong A_4$, $O\cong S_4$, $I\cong A_5$.

## Solution

> [!success]- Solution
> ### Approach
> Extract the largest power of two in each group order and exhibit a subgroup of that size in the corresponding rotation or permutation model.
>
> ### Proof
> With Artin's convention $|D_{10}|=20$, a Sylow $2$-subgroup is $\langle r^5,s\rangle\cong V_4$. In $T\cong A_4$, it is the normal Klein four group. In $O\cong S_4$, it is a dihedral group of order $8$, for example $\langle(1234),(13)\rangle$. In $I\cong A_5$, it is any Klein four group consisting of the identity and three double transpositions. $\square$

## Related Concepts

- [[01 - Group Theory/Concepts/Sylow Theorems|Sylow Theorems]]
- [[01 - Group Theory/Concepts/Dihedral Groups|Dihedral Groups]]
- [[01 - Group Theory/Concepts/Symmetric Groups|Symmetric Groups]]

## Notes

- **Source status:** [S1, Ch. 7, §7, Ex. 7.5, printed p. 224, PDF p. 236]; source PDF checked; solution independently derived.

