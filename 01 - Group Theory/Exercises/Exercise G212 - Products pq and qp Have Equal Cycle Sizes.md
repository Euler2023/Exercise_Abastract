---
title: "Exercise G212: Products pq and qp Have Equal Cycle Sizes"
topic: group-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - group-theory
source: "Michael Artin, Algebra, 2nd ed., Ch. 7, Section 5, Ex. 5.5, printed p. 223, PDF p. 235"
created: 2026-08-27
---

# Exercise G212: Products pq and qp Have Equal Cycle Sizes

## Problem Statement

> [!question] Exercise 5.5
> Let $p,q$ be permutations. Prove that $pq$ and $qp$ have cycles of equal sizes.

## Hints

> [!hint]- Hint 1
> Show that the two products are conjugate.

## Solution

> [!success]- Solution
> ### Approach
> Transport the cycles of $pq$ by relabeling their entries with $q$ to obtain the cycles of $qp$.
>
> ### Proof
> The identity $q(pq)q^{-1}=qp$ shows that the products are conjugate. Conjugation only relabels entries in the disjoint cycles, so their cycle sizes agree. $\square$

## Related Concepts

- [[01 - Group Theory/Concepts/Symmetric Groups|Symmetric Groups]]
- [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|Conjugacy Classes Centralizers and the Class Equation]]

## Notes

- **Source status:** [S1, Ch. 7, §5, Ex. 5.5, printed p. 223, PDF p. 235]; source PDF checked; solution independently derived.

