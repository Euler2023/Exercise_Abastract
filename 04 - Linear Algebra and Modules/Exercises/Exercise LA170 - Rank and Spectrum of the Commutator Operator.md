---
title: "Exercise LA170: Rank and Spectrum of the Commutator Operator"
topic: linear-algebra
difficulty: advanced
status: not-started
tags:
  - exercise
  - linear-algebra
  - commutators
  - eigenvalues
  - rank
source: "Michael Artin, Algebra, 2nd ed., Ch. 5, §2, Ex. 2.3, printed p. 151, PDF p. 163"
created: 2026-08-24
---

# Exercise LA170: Rank and Spectrum of the Commutator Operator

## Problem Statement

> [!question] Exercise 2.3
> Let $A$ be an $n\times n$ complex matrix.
>
> (a) Consider the linear operator $T$ defined on the space $\mathbb C^{n\times n}$ of all complex matrices by the rule $T(M)=AM-MA$. Prove that the rank of this operator is at most $n^2-n$.
>
> (b) Determine the eigenvalues of $T$ in terms of the eigenvalues $\lambda_1,\ldots,\lambda_n$ of $A$.

## Hints

> [!hint]- Hint 1
> Put $A$ in Jordan form. Each Jordan block of size $r$ supplies $r$ independent matrices commuting with $A$.

> [!hint]- Hint 2
> For the spectrum, order the units by increasing row and, within each row, decreasing column.

## Solution

> [!success]- Solution
> ### Approach
> Bound the rank using commuting powers within each Jordan block and read the spectrum from a triangular matrix for the commutator.
>
> ### Proof
> **(a)** If $J=P^{-1}AP$, then $P^{-1}T(M)P=J(P^{-1}MP)-(P^{-1}MP)J$. This intertwining identity permits a change to Jordan form over $\mathbb C$.
>
> In a block $J_r(\lambda)=\lambda I+N$, the powers $I,N,\ldots,N^{r-1}$ commute with the block. They are independent since each occupies a different superdiagonal, counting the diagonal as the zeroth. Extend them by zero outside this block. Different blocks have disjoint support, giving $n$ independent elements of $\ker T$ in all. Rank-nullity gives $\operatorname{rank}T\le n^2-n$.
>
> **(b)** Take $A=(a_{ij})$ upper triangular in this basis, with diagonal entries $\lambda_i$. Then
>
> $$
> T(E_{ij})=(\lambda_i-\lambda_j)E_{ij}
> +\sum_{p<i}a_{pi}E_{pj}-\sum_{q>j}a_{jq}E_{iq}.
> $$
>
> Order the units by increasing $i$ and then decreasing $j$. Every unit in either sum precedes $E_{ij}$, so the operator matrix is upper triangular with diagonal entries $\lambda_i-\lambda_j$.
>
> Therefore these $n^2$ differences, counted with algebraic multiplicity, are the eigenvalues of $T$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Rank and Nullity|Rank and Nullity]]
- [[04 - Linear Algebra and Modules/Concepts/Jordan Canonical Form|Jordan Canonical Form]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA115 - Singularity of the Commutator Operator|LA115]] — The identity matrix already gives one zero eigenvector.
- [[06 - Representation Theory/Exercises/Exercise Rep118 - Inner Derivations and the Adjoint Lie Map|Rep118]] — The commutator operator is the adjoint action of $A$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA468 - Coordinate Differences and Dual Bases on Trace Zero Diagonals|LA468]] — Adjacent diagonal entries give the simple differences among these eigenvalues.

## Notes

- **Deduplication:** LA115 only proves singularity from $T(I)=0$; this exercise strengthens it to an $n$-dimensional kernel bound and computes the full spectrum.
- **Source status:** [S1, Ch. 5, §2, Ex. 2.3, printed p. 151, PDF p. 163]; independent solution.
