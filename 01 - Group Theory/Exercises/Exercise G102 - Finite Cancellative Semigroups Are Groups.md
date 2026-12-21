---
title: "Exercise G102: Finite Cancellative Semigroups Are Groups"
topic: group-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - group-theory
  - semigroups
  - cancellation
  - finite-groups
source: "Michael Artin, Algebra, 2nd ed., Ch. 2, Miscellaneous Problems, Ex. M.5, printed p. 75, PDF p. 87"
created: 2026-08-23
---

# Exercise G102: Finite Cancellative Semigroups Are Groups

## Problem Statement

> [!question] Exercise M.5
> Let $S$ be a finite semigroup (see Exercise M.4) in which the Cancellation Law 2.2.3 holds. Prove that $S$ is a group.

> [!info] Artin's convention and cancellation
> In Exercise M.4 a semigroup already has an associative law and an identity $1$ [S1, printed p. 75, PDF p. 87]. In this vault the term for this convention is *monoid*. The cancellation hypothesis means that $ab=ac$ or $ba=ca$ implies $b=c$ [S1, Proposition 2.2.3, printed p. 41, PDF p. 53].

## Hints

> [!hint]- Hint 1
> For fixed $a$, left and right multiplication by $a$ are injective maps on a finite set.

## Solution

> [!success]- Solution
> ### Approach
> Use finiteness to solve the two inverse equations, then use associativity to identify their solutions.
>
> ### Proof
> Fix $a\in S$. The maps $L_a(x)=ax$ and $R_a(x)=xa$ are injective by cancellation, hence bijective because $S$ is finite. Therefore there are $b,c\in S$ such that
>
> $$
> ab=1,\qquad ca=1.
> $$
>
> Associativity gives
>
> $$
> c=c(ab)=(ca)b=b.
> $$
>
> Thus $b$ is a two-sided inverse of $a$. Every element has an inverse, so $S$ is a group.

## Related Concepts

- [[01 - Group Theory/Concepts/Semigroups Monoids and Units|Semigroups, Monoids, and Units]]
- [[01 - Group Theory/Concepts/Group Definition|Group Definition]]

## Related Exercises

- [[01 - Group Theory/Exercises/Exercise G101 - Classification of Monogenic Semigroups|G101]] — This is the preceding exercise that fixes the identity convention.

## Notes

- **Source status:** The problem statement is transcribed from [S1, Ch. 2, Misc. Problems, Ex. M.5, printed p. 75, PDF p. 87]. The solution is an independent derivation for this vault, not a solution printed in Artin.
