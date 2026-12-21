---
title: "Exercise LA140: Similarity of AB and BA When A Is Invertible"
topic: linear-algebra
difficulty: beginner
status: not-started
tags:
  - exercise
  - linear-algebra
  - similarity
  - matrix-products
source: "Michael Artin, Algebra, 2nd ed., Ch. 4, §6, Ex. 6.7, printed p. 129, PDF p. 141"
created: 2026-08-23
---

# Exercise LA140: Similarity of AB and BA When A Is Invertible

## Problem Statement

> [!question] Exercise 6.7
> If $A,B$ are $n\times n$ and $A$ is nonsingular, prove that $AB$ is similar to $BA$.

## Hints

> [!hint]- Hint 1
> Conjugate $AB$ by $A$.

## Solution

> [!success]- Solution
> ### Approach
> Move the invertible factor to the opposite end of the product by a change of basis.
>
> ### Proof
> Directly,
>
> $$
> A^{-1}(AB)A=BA.
> $$
>
> Since $A$ is invertible, this is a similarity transformation.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation|Matrix Representation]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA65 - The Push Through Inverse Identity|LA65]] — Compare similarity for an invertible factor with the nonzero eigenvalue argument for rectangular factors.

## Notes

- **Source status:** [S1, Ch. 4, §6, Ex. 6.7, printed p. 129, PDF p. 141]; independent solution.

