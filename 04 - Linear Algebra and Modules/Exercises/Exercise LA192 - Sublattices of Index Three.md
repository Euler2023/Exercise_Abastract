---
title: "Exercise LA192: Sublattices of Index Three"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - lattices
  - quotient-modules
source: "Michael Artin, Algebra, 2nd ed., Ch. 6, Section 5, Ex. 5.3, printed p. 188, PDF p. 200"
created: 2026-08-24
---

# Exercise LA192: Sublattices of Index Three

## Problem Statement

> [!question] Exercise 5.3
> How many sublattices of index $3$ are contained in a lattice $L$ in $\mathbb R^2$?

## Hints

> [!hint]- Hint 1
> Reduce $L$ modulo $3L$. An index-$3$ sublattice contains $3L$.

> [!hint]- Hint 2
> Count the one-dimensional subspaces of the two-dimensional vector space $L/3L\cong\mathbb F_3^2$.

## Solution

> [!success]- Solution
> ### Approach
> Pass to the quotient modulo $3L$ and identify the desired sublattices with lines over $\mathbb F_3$.
>
> ### Proof
> Let $H\le L$ have index $3$. The quotient $L/H$ has order $3$, so it is annihilated by $3$; hence $3L\subseteq H$. By the correspondence theorem, such $H$ are in bijection with subspaces $H/3L$ of
>
> $$
> L/3L\cong\mathbb F_3^2.
> $$
>
> Since
>
> $$
> [L:H]=[L/3L:H/3L]=3,
> $$
>
> the subspace $H/3L$ has order $3$, so it is a line in $\mathbb F_3^2$. There are $3^2-1=8$ nonzero vectors, and every line contains $3-1=2$ nonzero vectors. Therefore the number of lines, and hence the number of index-$3$ sublattices, is
>
> $$
> \frac{3^2-1}{3-1}=4.
> $$
>
> Thus $L$ contains exactly four sublattices of index $3$. $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]
- [[04 - Linear Algebra and Modules/Concepts/Quotient Modules|Quotient Modules]]
- [[04 - Linear Algebra and Modules/Concepts/Vector Spaces|Vector Spaces]]
- [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|Complex Tori and Isogenies]]
- [[07 - Modular Forms/Concepts/Hecke Operators|Hecke Operators]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA628 - Torsion Lattices in the Prime Hecke Correspondence|LA628]] — The prime Hecke correspondence labels these same lines by their generators in the torsion subgroup.

## Notes

> [!example] The four quotients in the Hecke correspondence at 3
> After scaling, choose $L=\mathbb Z\tau+\mathbb Z$ with $\operatorname{Im}\tau>0$ and form the [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|complex torus]] $E_\tau=\mathbb C/L$. For each index-three [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|sublattice]] $H$, division by $3$ identifies $H/3L$ with $(\tfrac13H)/L$, a subgroup of order $3$ in $E_\tau$. The generators $(\tau+r)/3$ for $r=0,1,2$ and $1/3$, taken modulo $L$, give the four lines. Quotienting by them gives $E_{(\tau+r)/3}$ and $E_{3\tau}$, respectively, after scaling the last quotient lattice by $3$. The level-one [[07 - Modular Forms/Concepts/Hecke Operators|Hecke operator]] $T_3$ counts each kernel once, even when two quotient tori are isomorphic.
>
> Independent application of [S7, Diamond–Shurman, §5.2, printed pp. 174–175, PDF pp. 188–189].

- More generally, a rank-two lattice has $p+1$ sublattices of index $p$ for every prime $p$.
- **Source status:** The problem is from [S1, Ch. 6, §5, Ex. 5.3, printed p. 188, PDF p. 200]. The quotient-space count is an independent solution.

