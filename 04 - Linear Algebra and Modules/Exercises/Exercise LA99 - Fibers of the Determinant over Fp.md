---
title: "Exercise LA99: Fibers of the Determinant over $\\mathbb F_p$"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - determinants
  - finite-fields
  - counting
source: "Michael Artin, Algebra, 2nd ed., Ch. 3, Miscellaneous Problems, Ex. M.1, printed p. 101, PDF p. 113"
created: 2026-08-23
---

# Exercise LA99: Fibers of the Determinant over $\mathbb F_p$

## Problem Statement

> [!question] Exercise M.1
> Consider the determinant function $\det:F^{2\times2}\to F$, where $F=\mathbb F_p$ is the prime field of order $p$ and $F^{2\times2}$ is the space of $2\times2$ matrices. Show that this map is surjective, that all nonzero values of the determinant are taken on the same number of times, but that there are more matrices with determinant $0$ than with determinant $1$.

**Terminology.** The [[09 - Set Theory and Foundations/Concepts/Fibers of a Map#Definition|fiber]] over $t$ is $F_t=\{A\in F^{2\times2}\mid\det A=t\}$. Its size is the number of times the value $t$ occurs [S1, Ch. 2, §2.7, (2.7.11), printed p. 55, PDF p. 67].

## Hints

> [!hint]- Hint 1
> Diagonal matrices prove surjectivity.

> [!hint]- Hint 2
> Scaling one row gives bijections between nonzero fibers.

> [!hint]- Hint 3
> Use the known count of $GL_2(\mathbb F_p)$.

## Solution

> [!success]- Solution
> ### Approach
> Identify nonzero determinant fibers as translates of the special linear group and count the remaining matrices by subtraction.
>
> ### Proof
> The matrix $\operatorname{diag}(a,1)$ has determinant $a$, so the map is surjective. For $a,b\ne0$, scaling the first row by $b/a$ is a bijection from the fiber over $a$ to the fiber over $b$. Thus every nonzero fiber has the same size.
>
> The $p-1$ nonzero fibers partition $GL_2(\mathbb F_p)$. An invertible matrix has $p^2-1$ choices for its first column and $p^2-p$ for its second, which must lie outside the $p$-element span of the first. Thus the fiber over $1$, namely $SL_2(\mathbb F_p)$, has
>
> $$
> N=\frac{(p^2-1)(p^2-p)}{p-1}=p(p^2-1)=p^3-p
> $$
>
> elements. Since there are $p^4$ total matrices, the zero fiber has
>
> $$
> p^4-(p-1)N=p^3+p^2-p=N+p^2
> $$
>
> elements, strictly more than the fiber over $1$.

## Related Concepts

- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]] — Counting by the first column explains the extra $p^2$ matrices in the zero fiber.
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[03 - Field Theory/Concepts/Finite Fields|Finite Fields]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA90 - Orders of GL2 and SL2 over Fp|LA90]] — Counting ordered bases gives the number of invertible matrices shared equally among the nonzero fibers.

## Notes

- **Source status:** The problem statement is transcribed from [S1, Ch. 3, Misc. Problems, Ex. M.1, printed p. 101, PDF p. 113]. The solution is an independent derivation for this vault, not a solution printed in Artin.
