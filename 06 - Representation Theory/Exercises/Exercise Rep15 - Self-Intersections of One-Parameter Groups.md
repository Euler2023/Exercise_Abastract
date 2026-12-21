---
title: "Exercise Rep15: Self-Intersections of One-Parameter Groups"
topic: representation-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - representation-theory
  - one-parameter-groups
  - exponential-map
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 5, Ex. 5.1, printed p. 285, PDF p. 297"
created: 2026-08-24
---

# Exercise Rep15: Self-Intersections of One-Parameter Groups

## Problem Statement

> [!question] Exercise 5.1
> Can the image of a one-parameter group in $GL_n$ cross itself?

## Hints

> [!hint]- Hint 1
> If $\varphi(s)=\varphi(t)$ with $s<t$, use the homomorphism law to find a period.

> [!hint]- Hint 2
> Compare the tangent vectors at the two parameter values.

## Solution

> [!success]- Solution
> ### Approach
> Translate both parameter values by the same increment to compare the entire local arcs before comparing their tangents.
>
> ### Proof
> Artin's one-parameter groups are differentiable homomorphisms from $(\mathbb R,+)$ into a real or complex general linear group [S1, §9.5, printed p. 272, PDF p. 284]. If $\varphi(s)=\varphi(t)$ for $s<t$, then
>
> $$
> \varphi(t-s)=\varphi(-s)\varphi(t)=I.
> $$
>
> Hence $T=t-s$ is a period, since
>
> $$
> \varphi(u+T)=\varphi(u)\varphi(T)=\varphi(u)
> $$
>
> for every $u$. In particular $\varphi(s+h)=\varphi(t+h)$ for every $h$. The two local arcs coincide point by point. Differentiating with respect to $h$ at zero gives
>
> $$
> \varphi'(s)=\varphi'(t).
> $$
>
> So the image cannot cross itself with two different tangent directions. It may be periodic, in which case the same closed image is traversed repeatedly.
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep23 - Kernels of One-Parameter Groups|Rep23]] — The kernel records all times at which a trajectory repeats.
- [[06 - Representation Theory/Exercises/Exercise Rep16 - One-Parameter Groups in U2|Rep16]] — Two unitary frequencies give examples with and without a period.

## Notes

- “Cross” is interpreted as a genuine self-crossing, not periodic repetition.
- **Source status:** Ex. 5.1 was visually checked at [S1, Ch. 9, §9.5, printed p. 285, PDF p. 297]. The proof uses only the homomorphism law and differentiability.

