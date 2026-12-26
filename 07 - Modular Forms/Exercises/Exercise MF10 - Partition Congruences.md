---
title: "Exercise MF10: Partition Function and Ramanujan Congruences"
topic: modular-forms
difficulty: advanced
status: not-started
tags:
  - exercise
  - modular-forms
source: "Ono, The Web of Modularity"
created: 2026-01-19
---

# Exercise MF10: Partition Function and Ramanujan Congruences

## Problem Statement

> [!question] Problem
> The partition function $p(n)$ counts the number of ways to write $n$ as a sum of positive integers. It has generating function:
> $$
> \sum_{n=0}^{\infty} p(n) q^n = \prod_{n=1}^{\infty} \frac{1}{1-q^n} = \frac{1}{\eta(\tau)/q^{1/24}}
> $$
>
> **(a)** Compute $p(n)$ for $n = 0, 1, 2, \ldots, 10$.
>
> **(b)** Verify Ramanujan's congruence $p(5n + 4) \equiv 0 \pmod{5}$ for $n = 0, 1, 2, 3$.
>
> **(c)** Using the fact that $\eta(\tau)^5 / \eta(5\tau)$ is a modular form for $\Gamma_0(5)$, explain why Ramanujan's congruence holds for all $n$.
>
> **(d)** State (without proof) the other two Ramanujan congruences and find examples verifying each.

## Hints

> [!hint]- Hint 1
> For part (a), use the recurrence or direct enumeration. The first values are $p(0) = 1, p(1) = 1, p(2) = 2, p(3) = 3, p(4) = 5, \ldots$

> [!hint]- Hint 2
> For part (b), compute $p(4), p(9), p(14), p(19)$ and check divisibility by 5.

> [!hint]- Hint 3
> Use the eta quotient in its product expansion modulo $5$. For the fourth power of the Euler product, multiply the pentagonal series by the Jacobi series for its cube.

## Solution

> [!success]- Solution
> ### Approach
> Compute the small partition counts using the pentagonal recurrence. Then reduce the eta product modulo $5$ and track the exponent class $4$.
>
> ### Proof
> **(a)** Computing $p(n)$:
>
> | $n$ | Partitions | $p(n)$ |
> |-----|------------|--------|
> | 0 | (empty) | 1 |
> | 1 | 1 | 1 |
> | 2 | 2, 1+1 | 2 |
> | 3 | 3, 2+1, 1+1+1 | 3 |
> | 4 | 4, 3+1, 2+2, 2+1+1, 1+1+1+1 | 5 |
> | 5 | 5, 4+1, 3+2, 3+1+1, 2+2+1, 2+1+1+1, 1^5 | 7 |
> | 6 | ... | 11 |
> | 7 | ... | 15 |
> | 8 | ... | 22 |
> | 9 | ... | 30 |
> | 10 | ... | 42 |
>
> **(b)** Verifying $p(5n + 4) \equiv 0 \pmod{5}$:
>
> - $p(4) = 5 \equiv 0 \pmod 5$ ✓
> - $p(9) = 30 = 6 \times 5 \equiv 0 \pmod 5$ ✓
> - $p(14) = 135 = 27 \times 5 \equiv 0 \pmod 5$ ✓
> - $p(19) = 490 = 98 \times 5 \equiv 0 \pmod 5$ ✓
>
> **(c)** Put $F(q)=\prod_{j\ge1}(1-q^j)$. The modularity assertion alone supplies no coefficient congruence. Use the indicated eta quotient in product form. The binomial theorem gives
> $$
> \frac{\eta(\tau)^5}{\eta(5\tau)}=\frac{F(q)^5}{F(q^5)}\equiv1\pmod5,\qquad \frac1{F(q)}\equiv \frac{F(q)^4}{F(q^5)}\pmod5.
> $$
> Use [[07 - Modular Forms/Concepts/Jacobi Triple Product#Euler and Gauss|Euler's pentagonal theorem]] and [[07 - Modular Forms/Concepts/Jacobi Triple Product#Jacobi's cubic identity|Jacobi's cubic identity]] as inputs.
> $$
> F(q)=\sum_{k\in\mathbb Z}(-1)^k q^{k(3k-1)/2},\qquad F(q)^3=\sum_{m\ge0}(-1)^m(2m+1)q^{m(m+1)/2}.
> $$
> The respective exponent residues modulo $5$ are $\{0,1,2\}$ and $\{0,1,3\}$. Only $1+3$ gives $4$, and $m(m+1)/2\equiv3$ forces $m\equiv2$, so the coefficient $2m+1$ vanishes modulo $5$. The factor $1/F(q^5)$ only shifts exponents by multiples of $5$. This proves the congruence for all $n\ge0$.
>
> **(d)** The other Ramanujan congruences:
>
> **Congruence mod 7:** $p(7n + 5) \equiv 0 \pmod{7}$
> - $p(5) = 7 \equiv 0 \pmod 7$ ✓
> - $p(12) = 77 = 11 \times 7 \equiv 0 \pmod 7$ ✓
> - $p(19) = 490 = 70 \times 7 \equiv 0 \pmod 7$ ✓
>
> **Congruence mod 11:** $p(11n + 6) \equiv 0 \pmod{11}$
> - $p(6) = 11 \equiv 0 \pmod{11}$ ✓
> - $p(17) = 297 = 27 \times 11 \equiv 0 \pmod{11}$ ✓
> - $p(28) = 3718 = 338 \times 11 \equiv 0 \pmod{11}$ ✓
>
> **Summary of Ramanujan's congruences:**
> $$
> \boxed{p(5n+4) \equiv 0 \pmod 5}
> $$
> $$
> \boxed{p(7n+5) \equiv 0 \pmod 7}
> $$
> $$
> \boxed{p(11n+6) \equiv 0 \pmod{11}}
> $$
>
> The two congruences in (d) are stated here without proof.

## Related Concepts

- [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi Triple Product]]
- [[07 - Modular Forms/Concepts/Partition Function|Partition Function]]
- [[07 - Modular Forms/Concepts/Eta Function|Eta Function]]
- [[07 - Modular Forms/Concepts/Congruence Subgroups|Congruence Subgroups]]
- [[07 - Modular Forms/Concepts/Modular Forms Definition|Modular Forms Definition]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep10 - Euler Pentagonal Theorem|Rep10]] — Use the pentagonal recurrence to compute the partition counts in the tables.
- [[07 - Modular Forms/Exercises/Exercise MF109 - The Jacobi Cube and Partition Congruences|MF109]] — Derive the two product expansions used in (c) and extend the coefficient argument to modulus seven.

## Notes

- **Character in (c).** The eta quotient has weight two and quadratic character $\chi(d)=(5/d)$ in Kronecker notation by the eta-quotient criterion (external input). If modularity on $\Gamma_0(5)$ is understood to require trivial character, the premise needs this qualification. The proof uses only the product expansion.
- **Correction.** The earlier shifted generating series had zero constant term but the proposed right side began with $5$. The coefficient argument avoids that shift.
