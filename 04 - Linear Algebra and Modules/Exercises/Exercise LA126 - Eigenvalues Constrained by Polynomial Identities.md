---
title: "Exercise LA126: Eigenvalues Constrained by Polynomial Identities"
topic: linear-algebra
difficulty: beginner
status: not-started
tags:
  - exercise
  - linear-algebra
  - eigenvalues
  - polynomial-identities
source: "Michael Artin, Algebra, 2nd ed., Ch. 4, §5, Ex. 5.3, printed p. 127, PDF p. 139"
created: 2026-08-23
---

# Exercise LA126: Eigenvalues Constrained by Polynomial Identities

## Problem Statement

> [!question] Exercise 5.3
> What complex numbers might be eigenvalues of $T$ if (a) $T^r=I$, or (b) $T^2-5T+6I=0$?

## Hints

> [!hint]- Hint 1
> Apply each operator identity to an eigenvector.

## Solution

> [!success]- Solution
> ### Approach
> Reduce each matrix polynomial relation to a scalar equation on an eigenline.
>
> ### Proof
> If $Tv=\lambda v$ with $v\ne0$, then (a) gives $(\lambda^r-1)v=0$, so $\lambda$ is an $r$th root of unity. In (b), $(\lambda^2-5\lambda+6)v=0$, so $(\lambda-2)(\lambda-3)=0$ and $\lambda\in\{2,3\}$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA100 - A Matrix Satisfies a Polynomial Relation|LA100]] — Apply an annihilating polynomial to an eigenvector to constrain its eigenvalue.

## Notes

- **Source status:** [S1, Ch. 4, §5, Ex. 5.3, printed p. 127, PDF p. 139]; independent solution.

