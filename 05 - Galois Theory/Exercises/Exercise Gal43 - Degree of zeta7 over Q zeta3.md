---
title: "Exercise Gal43: Degree of zeta7 over Q(zeta3)"
topic: galois-theory
difficulty: beginner
status: completed
tags:
  - exercise
  - galois-theory
  - cyclotomic-extensions
source: Michael Artin, Algebra, 2nd ed., Ch. 16, Section 10, Ex. 10.1, printed p. 509, PDF p. 521
created: 2026-08-12
---

# Exercise Gal43: Degree of $\zeta_7$ over $\mathbb Q(\zeta_3)$

## Problem Statement

> [!question] Exercise 10.1
> Determine the degree of $\zeta_7$ over $\mathbb Q(\zeta_3)$.

## Hints

> [!hint]- Hint 1
> Compare the quadratic subfield of $\mathbb Q(\zeta_7)$ with $\mathbb Q(\zeta_3)$.

## Solution

> [!success]- Solution
> ### Approach
> Determine the intersection of the two cyclotomic fields from their quadratic subfields.
>
> ### Proof
> The fields have degrees $6$ and $2$ over $\mathbb Q$. The unique quadratic subfield of $\mathbb Q(\zeta_7)$ is $\mathbb Q(\sqrt{-7})$, whereas $\mathbb Q(\zeta_3)=\mathbb Q(\sqrt{-3})$. Hence their intersection is $\mathbb Q$, and
> $$
> [\mathbb Q(\zeta_3,\zeta_7):\mathbb Q(\zeta_3)]=[\mathbb Q(\zeta_7):\mathbb Q]=6.
> $$

## Related Concepts

- [[05 - Galois Theory/Concepts/Cyclotomic Extensions|Cyclotomic Extensions]]

## Notes

The unique quadratic subfield formula is Theorem 16.10.12.
