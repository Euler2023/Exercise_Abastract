---
title: "Exercise LA408: Order of SL2 Modulo an Integer"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - matrix-groups
  - modular-arithmetic
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. XIII, Exercise 19, printed p. 547, PDF p. 562"
created: 2026-09-26
---

# Exercise LA408: Order of SL2 Modulo an Integer

## Problem Statement

> [!question] Lang, Chapter XIII, Exercise 19
> Show that the order of $SL_2(\mathbb Z/N\mathbb Z)$ is equal to
>
> $$
> N^3\prod_{p\mid N}\left(1-\frac1{p^2}\right),
> $$
>
> where the product is taken over all primes dividing $N$.

> [!info] Context
> Exercise 18 takes $N$ to be a positive integer and asks for the surjectivity of reduction $SL_2(\mathbb Z)\to SL_2(\mathbb Z/N\mathbb Z)$ [S2, Ch. XIII, Ex. 18, printed p. 547, PDF p. 562]. The count below needs only lifts between consecutive prime powers.

## Hints

> [!hint]- Hint 1
> First calculate $|SL_2(\mathbb Z/p^e\mathbb Z)|$ by reducing modulo $p$ one power at a time.

> [!hint]- Hint 2
> The kernel between the levels $p^{j+1}$ and $p^j$ is controlled by traceless matrices over $\mathbb F_p$.

> [!hint]- Hint 3
> Use the Chinese remainder theorem to multiply the prime-power counts.

## Solution

> [!success]- Solution
> ### Approach
> Correct the determinant of each lift to prove surjectivity, then count the trace-zero kernels and combine the local orders by the Chinese remainder theorem.
>
> ### Proof
> **Proof scope:** Independently derived solution
>
> Fix a prime $p$ and $e\ge1$. The reduction map $SL_2(\mathbb Z/p^{j+1}\mathbb Z)\to SL_2(\mathbb Z/p^j\mathbb Z)$ is surjective for every $j\ge1$: lift the four entries of a determinant-one matrix arbitrarily, obtaining a matrix $B$ whose determinant is a unit congruent to $1$ modulo $p^j$, then replace $B$ by $B\operatorname{diag}(1,(\det B)^{-1})$.
>
> A matrix in the kernel has the form $I+p^jX$ modulo $p^{j+1}$, where $X\in M_2(\mathbb F_p)$. Its determinant is $1+p^j\operatorname{tr}X$ modulo $p^{j+1}$, because $2j\ge j+1$. Hence it lies in $SL_2$ exactly when $\operatorname{tr}X=0$. There are $p^3$ such matrices, one free choice for each off-diagonal entry and one diagonal entry.
>
> Over $\mathbb F_p$, the first column $u$ may be any of the $p^2-1$ nonzero vectors. For each such $u$, the map $v\mapsto\det(u,v)$ is a nonzero linear functional on $\mathbb F_p^2$. It is surjective with one-dimensional kernel, so its fiber over $1$ has $p$ elements. This gives $p(p^2-1)$ choices of the two columns. Multiplying by the $e-1$ kernel orders yields
>
> $$
> |SL_2(\mathbb Z/p^e\mathbb Z)|
> =p^{3(e-1)}p(p^2-1)
> =p^{3e}\left(1-\frac1{p^2}\right).
> $$
>
> Write $N=\prod_{p\mid N}p^{e_p}$. The Chinese remainder isomorphism $\mathbb Z/N\mathbb Z\cong\prod_{p\mid N}\mathbb Z/p^{e_p}\mathbb Z$ induces the corresponding product decomposition of $SL_2$, since determinant one is checked componentwise. Multiplying the prime-power orders and using $\prod p^{e_p}=N$ yields the stated formula. For $N=1$, the empty product and the trivial group both have order $1$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[02 - Ring Theory/Concepts/Quotient Rings|Quotient Rings]]
- [[07 - Modular Forms/Concepts/Congruence Subgroups|Congruence Subgroups]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA405 - Orders of Special and Projective Special Linear Groups|LA405]] — Counts $SL_n$ over a finite field, including the first level $SL_2(\mathbb F_p)$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA407 - Reduction of SL2 Integers Is Surjective|LA407]] — Proves surjectivity of reduction from $SL_2(\mathbb Z)$ for arbitrary positive $N$.
- [[01 - Group Theory/Exercises/Exercise G329 - Lifting Full SL2 Modulo Prime Powers|G329]] — Uses the conjugation action on the traceless congruence layers to lift a full subgroup.
- [[01 - Group Theory/Exercises/Exercise G347 - Orders and Indices of Congruence Subgroups|G347]] — Recover the order formula and interpret it as the index of the principal congruence subgroup.
- [[01 - Group Theory/Exercises/Exercise G358 - Degree of a Modular Curve Projection|G358]] — Track the central sign when converting the index to the degree of a modular curve projection.

## Notes

> [!example] Why level four gives degree twenty-four
> This count gives the index of the [[07 - Modular Forms/Concepts/Congruence Subgroups|principal congruence subgroup]] $\Gamma(N)$ in $SL_2(\mathbb Z)$. For the [[07 - Modular Forms/Concepts/Modular Curves and Moduli|modular curves]] $X(N)\to X(1)$, the degree instead counts cosets of $\{\pm I\}\Gamma(N)$ [Diamond–Shurman, S7, §1.2, printed p. 13, PDF p. 28 and §3.1, printed p. 66, PDF p. 80].
>
> Consequently the count is halved precisely when $N>2$, since $-I\equiv I\pmod N$ exactly when $N$ divides $2$. At $N=4$ this gives $4^3(1-2^{-2})/2=24$. The entries lie in $\mathbb Z/4\mathbb Z$, where $2$ is a nonzero zero divisor, so the order formula over the field $\mathbb F_4$ would give the wrong group.

- **Source and proof status:** The formula, including the factor $1-p^{-2}$, was checked against [S2, Ch. XIII, Ex. 19, printed p. 547, PDF p. 562]. The proof is independently derived; the Chinese remainder theorem is the named external standard input.
