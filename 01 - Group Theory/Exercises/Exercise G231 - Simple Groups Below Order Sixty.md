---
title: "Exercise G231: Simple Groups Below Order Sixty"
topic: group-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - group-theory
source: "Michael Artin, Algebra, 2nd ed., Ch. 7, Section 7, Ex. 7.10, printed p. 224, PDF p. 236; Serge Lang, Algebra, rev. 3rd ed., Ch. I, Groups, Exercise 27, printed p. 77, PDF p. 92"
created: 2026-08-27
---

# Exercise G231: Simple Groups Below Order Sixty

## Problem Statement

> [!question] Exercise 7.10
> Prove that the only simple groups of order less than $60$ are groups of prime order.

> [!question] Lang Exercise 27
> Show that every group of order less than $60$ is solvable.

## Hints

> [!hint]- Hint 1
> Sylow counting reduces the composite candidates to $12,24,30,36,48,56$.

> [!hint]- Hint 2
> If a simple group has several Sylow subgroups for one prime, conjugating them gives a faithful permutation action. For the solvability assertion, apply induction to a normal subgroup and the quotient.

## Solution

> [!success]- Solution
> ### Approach
> Bound the Sylow counts using the largest prime divisor of the order. Use the resulting obstruction to simplicity as the induction step for solvability.
>
> ### Proof
> ##### Artin, Exercise 7.10
>
> A group of prime order is cyclic and simple. The trivial group is excluded by the definition of a simple group. A group of composite prime-power order has a nontrivial center by the class equation, hence a central subgroup of prime order, which is proper and normal.
>
> Suppose that a simple group of order $m<60$ has at least two prime divisors. For every prime $q\mid m$, the number $n_q$ of Sylow $q$-subgroups exceeds one. Conjugation on them is transitive with a proper normal kernel, so the kernel is trivial and $G$ embeds in $S_{n_q}$.
>
> Let $p$ be the largest prime divisor. By Sylow's theorems $n_p\ge p+1$ and $pn_p\mid m$. Thus $p\le7$.
>
> - If $p=7$, then $m=56$ and $n_7=8$. The $48$ elements of order seven leave exactly eight elements including the identity. Every Sylow $2$-subgroup consists of those eight elements, contradicting $n_2>1$.
> - If $p=5$, then $n_5$ is $6$ or $11$. The latter would give a larger prime divisor of $m$. Thus $m=30$. Now $n_3=10$ by divisibility and congruence. The distinct subgroups of orders five and three would supply $6\cdot4+10\cdot2=44$ nonidentity elements.
> - If $p=3$, then $m=2^a3^b$ with $a,b\ge1$. Since $n_3$ divides $2^a$ and is $1$ modulo $3$, it is either $4$ or $16$. For $n_3=4$, the embedding in $S_4$ leaves orders $12$ and $24$ by Lagrange's theorem. Order $24$ gives $S_4$, which has $A_4$ as a proper normal subgroup. At order $12$ the four Sylow $3$-subgroups use eight nonidentity elements, so just one Sylow $2$-subgroup is possible. For $n_3=16$ we have $m=48$ and $n_2=3$, which would embed $G$ in $S_3$.
>
> These contradictions exhaust all cases.
>
> ##### Lang, Exercise 27
>
> Induct on $m$, starting with the trivial group and groups of prime order, all abelian. If $m$ is composite, the preceding argument provides a nontrivial proper normal subgroup $N$. Both $N$ and $G/N$ are solvable by induction. The derived series of $G$ maps onto that of $G/N$, so it eventually lies in $N$. Its subsequent terms lie in the successive derived subgroups of $N$, and hence reach the identity. $\square$

## Related Concepts

- [[01 - Group Theory/Concepts/Sylow Theorems|Sylow Theorems]]
- [[01 - Group Theory/Concepts/Simple Groups|Simple Groups]]

## Notes

- **Source status:** [S1, Ch. 7, §7, Ex. 7.10, printed p. 224, PDF p. 236]; source PDF checked; solution independently derived.
- **Additional source:** [S2, Ch. I, Ex. 27, printed p. 77, PDF p. 92]; Lang's solvability conclusion is deduced by induction from the Artin simple-group classification.
