---
title: "Exercise G224: Extending Sylow Subgroups Along a Group Inclusion"
topic: group-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - group-theory
source: "Michael Artin, Algebra, 2nd ed., Ch. 7, Section 7, Ex. 7.2, printed p. 224, PDF p. 236; Serge Lang, Algebra, rev. 3rd ed., Ch. I, Groups, Exercise 21, printed p. 77, PDF p. 92"
created: 2026-08-27
---

# Exercise G224: Extending Sylow Subgroups Along a Group Inclusion

## Problem Statement

> [!question] Exercise 7.2
> Let $G_1\subset G_2$, and let $H_1$ be a Sylow $p$-subgroup of $G_1$. Prove that some Sylow $p$-subgroup $H_2$ of $G_2$ satisfies $H_1=H_2\cap G_1$.

> [!question] Lang Exercise 21
> Let $H\le G$ be finite groups and let $P_H$ be a Sylow $p$-subgroup of $H$. Prove that some Sylow $p$-subgroup $P$ of $G$ satisfies $P_H=P\cap H$.

## Hints

> [!hint]- Hint 1
> Put $H_1$ inside a Sylow subgroup of $G_2$.

## Solution

> [!success]- Solution
> ### Approach
> Extend the smaller Sylow subgroup in the ambient group and use maximality after intersecting back with the smaller group.
>
> ### Proof
> By Sylow I–II, the $p$-subgroup $H_1$ is contained in some Sylow $p$-subgroup $H_2$ of $G_2$. Then $H_2\cap G_1$ is a $p$-subgroup of $G_1$ containing $H_1$. Maximality of the Sylow subgroup $H_1$ forces equality. $\square$

## Related Concepts

- [[01 - Group Theory/Concepts/Sylow Theorems|Sylow Theorems]]

## Notes

- **Source status:** [S1, Ch. 7, §7, Ex. 7.2, printed p. 224, PDF p. 236]; source PDF checked; solution independently derived.
- **Additional source:** [S2, Ch. I, Ex. 21, printed p. 77, PDF p. 92]; the statement is identical after renaming the groups.
