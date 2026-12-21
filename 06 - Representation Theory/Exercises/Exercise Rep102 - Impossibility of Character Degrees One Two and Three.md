---
title: "Exercise Rep102: Impossibility of Character Degrees One Two and Three"
topic: representation-theory
difficulty: intermediate
status: not-started
tags: [exercise, representation-theory]
source: "Michael Artin, Algebra, 2nd ed., Ch. 10, Miscellaneous Ex. M.2, printed p. 321, PDF p. 333"
created: 2026-08-27
---

# Exercise Rep102: Impossibility of Character Degrees One Two and Three

## Problem Statement

> [!question] Miscellaneous Exercise M.2
> What can be said about a group that has exactly three irreducible characters, of dimensions $1$, $2$, and $3$, respectively?

## Hints

> [!hint]- Hint 1
> Use both the degree-square formula and the meaning of having only one linear character.

## Solution

> [!success]- Solution
> ### Approach
> Compute the proposed group order and use the normal Sylow subgroup to construct a forbidden linear character.
>
> ### Proof
> The degree-square formula would give
>
> $$
> |G|=1^2+2^2+3^2=14.
> $$
>
> Having only one one-dimensional character means $G^{\mathrm{ab}}$ is trivial, so $G$ would be perfect. But every group of order $14$ has a normal Sylow $7$-subgroup and a quotient of order $2$, hence a nontrivial linear character. This is a contradiction. Therefore no finite group has exactly those three irreducible character degrees. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Characters|Characters]]
- [[01 - Group Theory/Concepts/Sylow Theorems|Sylow Theorems]]

## Notes

- **Source status:** [S1, Ch. 10, Misc. Ex. M.2, printed p. 321, PDF p. 333].

