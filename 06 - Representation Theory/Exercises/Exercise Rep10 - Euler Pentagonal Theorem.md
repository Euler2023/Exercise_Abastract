---
title: "Exercise Rep10: Euler's Pentagonal Number Theorem"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - kac-moody
  - number-theory
  - partitions
source: "Andrews - The Theory of Partitions"
created: 2026-01-19
---

# Exercise Rep10: Euler's Pentagonal Number Theorem

## Problem Statement

> [!question] Problem
> **Euler's pentagonal number theorem** states:
> $$
> \prod_{n=1}^\infty (1 - q^n) = \sum_{k \in \mathbb{Z}} (-1)^k q^{k(3k-1)/2}
> $$
>
> The exponents $\omega_k = \frac{k(3k-1)}{2}$ are called **generalized pentagonal numbers**:
> $$
> 0, 1, 2, 5, 7, 12, 15, 22, 26, \ldots
> $$
>
> **Part (a):** Derive Euler's pentagonal theorem from the Jacobi triple product by an appropriate substitution.
>
> **Part (b):** Verify the identity for the first few terms by expanding both sides up to $q^7$.
>
> **Part (c):** Use the pentagonal theorem to derive a recurrence for the partition function $p(n)$.

## Background

> [!info] Pentagonal Numbers
> The **$k$-th pentagonal number** is $P_k = \frac{k(3k-1)}{2}$ for $k \geq 1$:
> $$
> 1, 5, 12, 22, 35, \ldots
> $$
>
> The **generalized pentagonal numbers** include $k \leq 0$:
> - $k = 0$: $\omega_0 = 0$
> - $k = 1$: $\omega_1 = 1$
> - $k = -1$: $\omega_{-1} = 2$
> - $k = 2$: $\omega_2 = 5$
> - $k = -2$: $\omega_{-2} = 7$

> [!info] Connection to Partitions
> The generating function for partitions is:
> $$
> \sum_{n=0}^\infty p(n) q^n = \prod_{n=1}^\infty \frac{1}{1-q^n}
> $$
>
> So Euler's theorem gives information about the reciprocal of this generating function.

## Hints

> [!hint]- Hint 1: Jacobi triple product
> In the product with factors $1-zQ^{n-1}$ and $1-z^{-1}Q^n$, the corresponding term of the sum is $(-1)^m z^m Q^{m(m-1)/2}$.

> [!hint]- Hint 2
> Sort the positive integers by their residues modulo $3$.

> [!hint]- Hint 3
> Choose $Q=q^3$ and $z=q$. What powers occur in the three factors?

> [!hint]- Hint 4: Partition recurrence
> If $\prod(1-q^n) = \sum_k (-1)^k q^{\omega_k}$, then:
> $$
> 1 = \left(\sum_{n \geq 0} p(n)q^n\right) \cdot \left(\sum_k (-1)^k q^{\omega_k}\right)
> $$
>
> The coefficient of $q^n$ on the right must equal $\delta_{n,0}$.

## Solution

> [!success]- Solution
> ### Approach
> Choose parameters in the triple product so the exponents cover all three residue classes modulo $3$. Multiply the result by the partition generating function and compare coefficients.
>
> ### Proof
> **Part (a): Deriving from Jacobi triple product**
>
> Use the Jacobi triple product with base $Q$ and variable $z$.
> $$
> \prod_{n\ge1}(1-Q^n)(1-zQ^{n-1})(1-z^{-1}Q^n)=\sum_{m\in\mathbb Z}(-1)^m z^m Q^{m(m-1)/2}.
> $$
> Substitute $Q=q^3$ and $z=q$. The exponents $3n,3n-2,3n-1$ on the product side cover each positive integer exactly once. On the sum side $m+3m(m-1)/2=m(3m-1)/2$, so
> $$
> \prod_{n\ge1}(1-q^n)=\sum_{m\in\mathbb Z}(-1)^m q^{m(3m-1)/2}.
> $$
>
> **Part (b) through $q^7$**
>
> Modulo $q^8$ the first four factors give $1-q-q^2+2q^5$. Multiplication by $1-q^5$ gives $1-q-q^2+q^5+q^6+q^7$. The next two factors give $1-q-q^2+q^5+q^7$. All later factors equal $1$ modulo $q^8$.
>
> **Right side** (pentagonal numbers):
> - $k = 0$: $(-1)^0 q^{0} = 1$
> - $k = 1$: $(-1)^1 q^{1} = -q$
> - $k = -1$: $(-1)^{-1} q^{2} = -q^2$
> - $k = 2$: $(-1)^2 q^{5} = q^5$
> - $k = -2$: $(-1)^{-2} q^{7} = q^7$
> - $k = 3$: $(-1)^3 q^{12} = -q^{12}$
>
> Sum: $1 - q - q^2 + q^5 + q^7 - q^{12} + \cdots$ ✓
>
> ---
>
> **Part (c): Partition recurrence**
>
> Since $\prod(1-q^n)^{-1} = \sum p(n)q^n$:
> $$
> \left(\sum_{n \geq 0} p(n)q^n\right)\left(\sum_{k \in \mathbb{Z}}(-1)^k q^{\omega_k}\right) = 1
> $$
>
> where $\omega_k = k(3k-1)/2$.
>
> Extracting the coefficient of $q^n$ for $n \geq 1$:
> $$
> \sum_{k} (-1)^k p(n - \omega_k) = 0
> $$
>
> where the sum is over $k$ with $\omega_k \leq n$.
>
> **Recurrence**:
> $$
> p(n) = p(n-1) + p(n-2) - p(n-5) - p(n-7) + p(n-12) + p(n-15) - \cdots
> $$
>
> Or explicitly:
> $$
> \boxed{p(n) = \sum_{k \neq 0} (-1)^{k+1} p(n - \omega_k)}
> $$
>
> where $\omega_k = k(3k-1)/2$ and $p(m) = 0$ for $m < 0$.
>
> **Example**: $p(7) = p(6) + p(5) - p(2) - p(0)$
> $$
> = 11 + 7 - 2 - 1 = 15
> $$

## Related Concepts

- [[06 - Representation Theory/Concepts/Weyl Character Formula|Weyl Character Formula]]
- [[06 - Representation Theory/Concepts/Affine Lie Algebras|Affine Lie Algebras]]
- [[07 - Modular Forms/Concepts/Eta Function|Eta Function]]
- [[07 - Modular Forms/Concepts/Partition Function|Partition Function]]
- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep9 - Jacobi Triple Product|Rep9]] — The corrected product convention supplies the exponent $m(m-1)/2$.

## Notes

- **Correction.** With the factors in part (a), taking $z=-q$ gives a positive coefficient of $q$ on the product side. Euler requires $-1$, which fixes the sign. The recurrence starts with $p(0)=1$.
