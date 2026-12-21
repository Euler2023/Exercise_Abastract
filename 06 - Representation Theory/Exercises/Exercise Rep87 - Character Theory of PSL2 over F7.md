---
title: "Exercise Rep87: Character Theory of PSL2 over F7"
topic: representation-theory
difficulty: advanced
status: not-started
tags: [exercise, representation-theory]
source: "Michael Artin, Algebra, 2nd ed., Ch. 10, Section 6, Ex. 6.11, printed p. 319, PDF p. 331"
created: 2026-08-27
---

# Exercise Rep87: Character Theory of PSL2 over F7

## Problem Statement

> [!question] Exercise 6.11
> The character table for $G=PSL_2(\mathbb F_7)$ is below, with $\gamma=\frac12(-1+\sqrt7i)$ and $\gamma'=\frac12(-1-\sqrt7i)$.
>
> | | (1) | (21) | (24) | (24) | (42) | (56) |
> |---|---:|---:|---:|---:|---:|---:|
> | | $1$ | $a$ | $b$ | $c$ | $d$ | $e$ |
> | $\chi_1$ | 1 | 1 | 1 | 1 | 1 | 1 |
> | $\chi_2$ | 3 | -1 | $\gamma$ | $\gamma'$ | 1 | 0 |
> | $\chi_3$ | 3 | -1 | $\gamma'$ | $\gamma$ | 1 | 0 |
> | $\chi_4$ | 6 | 2 | -1 | -1 | 0 | 0 |
> | $\chi_5$ | 7 | -1 | 0 | 0 | -1 | 1 |
> | $\chi_6$ | 8 | 0 | 1 | 1 | 0 | -1 |
>
> **(a)** Use it to give two proofs that this group is simple.
>
> **(b)** Identify, so far as possible, columns that correspond to the conjugacy classes of the elements
>
> $$
> \begin{pmatrix}1&1\\0&1\end{pmatrix},\qquad
> \begin{pmatrix}2&0\\0&4\end{pmatrix},
> $$
>
> and find matrices that represent the remaining conjugacy classes.
>
> **(c)** $G$ operates on the set of eight one-dimensional subspaces of $\mathbb F_7^2$. Decompose the associated character into irreducible characters.

## Hints

> [!hint]- Hint 1
> The class sizes are $1,21,24,24,42,56$ and the element orders are $1,2,7,7,4,3$.

## Solution

> [!success]- Solution
> ### Approach
> Use class sizes to test simplicity and element orders to locate the given matrices in the table.
>
> ### Proof
> **(a)** No proper union of the nonidentity classes, together with $1$, has size dividing $168$; hence there is no proper nontrivial normal subgroup. Alternatively, the kernel columns of every nontrivial irreducible character contain only the identity, so a proper quotient cannot have a nontrivial irreducible character.
>
> **(b)** The unipotent matrix has order $7$ in $PSL_2(\mathbb F_7)$, so it lies in one of the two size-$24$ columns $b,c$; its inverse lies in the other when the classes differ. The diagonal matrix has order $3$, hence lies in the size-$56$ column $e$. Representatives for the size-$21$ and size-$42$ columns may be chosen as
>
> $$
> \begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad
> \begin{pmatrix}1&1\\1&2\end{pmatrix},
> $$
>
> of projective orders $2$ and $4$ respectively.
>
> **(c)** Fixed-line counting gives the permutation character $(8,0,1,1,0,2)$. Comparing with the source table yields
>
> $$
> \mathbb C[\mathbb P^1(\mathbb F_7)]=\chi_1\oplus\chi_5,
> $$
>
> where $\chi_5$ has degree $7$. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Characters|Characters]]
- [[01 - Group Theory/Concepts/Group Actions|Group Actions]]
- [[07 - Modular Forms/Concepts/Congruence Subgroups|Congruence Subgroups]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA90 - Orders of GL2 and SL2 over Fp|LA90]] — Specialize the determinant-one group count to $p=7$ and divide by the order of the line stabilizer.
- [[01 - Group Theory/Exercises/Exercise G358 - Degree of a Modular Curve Projection|G358]] — Explain why the sign leaves the degree of this level-seven projection equal to the line count.

## Notes

> [!example] Eight lines at level seven
> The [[07 - Modular Forms/Concepts/Congruence Subgroups#Important Congruence Subgroups|congruence subgroup]] $\Gamma_0(7)$ is the inverse image of the upper triangular subgroup under reduction onto $SL_2(\mathbb F_7)$ [Diamond–Shurman, S7, §1.2, printed p. 13, PDF p. 28].
>
> The map $g\Gamma_0(7)\mapsto g\,\mathbb F_7(1,0)^{\mathsf T}$ identifies the left cosets with the eight lines in part (c). Indeed the action is transitive by completion to a determinant-one basis, and the stabilizer is exactly $\Gamma_0(7)$. Thus the coset action has [[06 - Representation Theory/Concepts/Characters|character]] $\chi_1+\chi_5$. Since $-I\in\Gamma_0(7)$, the same index $8$ gives the degree of the [[07 - Modular Forms/Concepts/Modular Curves and Moduli|modular curve]] projection $X_0(7)\to X(1)$ [Diamond–Shurman, S7, §3.1, printed p. 66, PDF p. 80].

- The full source table and matrices were visually checked at [S1, Ch. 10, §6, Ex. 6.11, printed p. 319, PDF p. 331].
