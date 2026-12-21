---
title: "Exercise G201: Centralizer of an Involution in the Icosahedral Group"
topic: group-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - group-theory
source: "Michael Artin, Algebra, 2nd ed., Ch. 7, Section 4, Ex. 4.3, printed p. 222, PDF p. 234"
created: 2026-08-27
---

# Exercise G201: Centralizer of an Involution in the Icosahedral Group

## Problem Statement

> [!question] Exercise 4.3
> What is the centralizer of an element of order $2$ of the icosahedral group $I$?

## Hints

> [!hint]- Hint 1
> Use the conjugacy class of the fifteen half-turns.

## Solution

> [!success]- Solution
> ### Approach
> Compute the centralizer order from the half-turn orbit and identify its subgroup structure in $A_5$.
>
> ### Proof
> The group $I\cong A_5$ has $15$ elements of order $2$, all conjugate (the double transpositions). Hence an involution $x$ has centralizer of order $60/15=4$. The identity, $x$, and the other two half-turns about axes perpendicular to the same inscribed rectangular configuration form a Klein four group. Thus
>
> $$
> Z_I(x)\cong C_2\times C_2.
> $$
>
> $\square$

## Related Concepts

- [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|Conjugacy Classes Centralizers and the Class Equation]]
- [[01 - Group Theory/Concepts/Symmetric Groups|Alternating Groups]]

## Notes

- **Source status:** [S1, Ch. 7, §4, Ex. 4.3, printed p. 222, PDF p. 234]; problem checked against the source PDF; solution independently derived for this vault.
