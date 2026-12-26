---
title: "Exercise Rep198: Weights of a Dual sl3 Representation"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - weights
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 6, Section 6.9, Exercise 2, printed p. 165, PDF p. 173"
source_refs:
  - "S10/ch-6/sec-9/ex-2"
created: 2026-12-26
---

# Exercise Rep198: Weights of a Dual sl3 Representation

## Problem Statement

> [!question] Original Chapter 6, Exercise 2
> Let $\pi$ be an irreducible finite-dimensional representation of $\mathfrak{sl}(3;\mathbb C)$ acting on a space $V$ and let $\pi^*$ be the dual representation to $\pi$, acting on $V^*$, as defined in Sect. 4.3.3. Show that the weights of $\pi^*$ are the negatives of the weights of $\pi$.

> [!info] The dual action and the weight basis
> For a finite-dimensional representation of a Lie algebra, Definition 4.21, equation (4.10), gives $\pi^*(Z)=-\pi(Z)^{\mathrm{tr}}$ on the linear dual. Thus
> $$
> (\pi^*(Z)\ell)(v)=-\ell(\pi(Z)v).
> $$
> The transpose here involves no complex conjugation [S10, §4.3.3, printed pp. 89–90, PDF pp. 100–101].
>
> Hall takes representations of $\mathfrak{sl}(3;\mathbb C)$ to be finite dimensional and complex linear. For $H_1=\operatorname{diag}(1,-1,0)$ and $H_2=\operatorname{diag}(0,1,-1)$, a weight is a joint eigenvalue pair of $\pi(H_1)$ and $\pi(H_2)$. Its multiplicity is the dimension of the joint eigenspace [S10, §6.2, basis, standing convention and Definition 6.1, (6.2), printed pp. 142–144, PDF pp. 150–152].
>
> Proposition 6.9 gives a simultaneous eigenbasis for these two operators in every irreducible representation [S10, §6.4, printed p. 148, PDF p. 156].

## Hints

> [!hint]- Printed hint
> Choose a basis for $V$ in which both $\pi(H_1)$ and $\pi(H_2)$ are diagonal.

> [!hint]- Hint 1
> Take the dual basis and evaluate $\pi^*(H_k)\ell_i$ on each original basis vector $v_j$.

> [!hint]- Hint 2
> For the reverse inclusion, choose $v_j$ on which a given nonzero dual weight vector takes a nonzero value. Use this same $j$ for both $H_1$ and $H_2$.

## Solution

> [!success]- Solution
> ### Approach
> Passing to the dual basis preserves the pairing of the two diagonal entries belonging to each basis vector. The minus sign in the dual action changes both entries together.
>
> ### Proof
> By Proposition 6.9, choose a basis $v_1,\ldots,v_n$ with $\pi(H_k)v_j=m_{kj}v_j$ for $k=1,2$. Write $\lambda_j=(m_{1j},m_{2j})$ and let $\ell_1,\ldots,\ell_n$ be the dual basis. For each $i,j$ and both values of $k$,
> $$
> \begin{aligned}
> (\pi^*(H_k)\ell_i)(v_j)
> &=-\ell_i(\pi(H_k)v_j)\\
> &=-m_{kj}\delta_{ij}=-m_{ki}\ell_i(v_j).
> \end{aligned}
> $$
> Equality on a basis gives $\pi^*(H_k)\ell_i=-m_{ki}\ell_i$. Thus each $\ell_i$ has weight $-\lambda_i$. Every weight of $V$ occurs among the $\lambda_i$ because the basis is a union of bases of the weight spaces.
>
> Conversely, if $0\ne\ell\in V^*$ has weight $\nu=(\nu_1,\nu_2)$, then
> $$
> (\nu_k+m_{kj})\ell(v_j)=0\qquad(k=1,2)
> $$
> for all $j$. At least one $\ell(v_j)$ is nonzero, forcing $\nu=-\lambda_j$. In fact the only possible nonzero coefficients of $\ell=\sum_j\ell(v_j)\ell_j$ occur at such indices. Hence
> $$
> (V^*)_{-\lambda}=\operatorname{span}\{\ell_j:\lambda_j=\lambda\},
> \qquad \dim (V^*)_{-\lambda}=\dim V_\lambda.
> $$
> The two weight sets are negatives of each other, with matching multiplicities.

## Related Concepts

- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Dual Representation|Dual Representation]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Weight Space Decomposition|Weight Space Decomposition]]
- [[04 - Linear Algebra and Modules/Concepts/Diagonalization|Diagonalization]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep181 - Irreducibility and the Double Dual|Rep181]] — The same evaluation formula turns invariance in the dual space into invariance of an annihilator in the original space.
- [[06 - Representation Theory/Exercises/Exercise Rep199 - Lowest Weight and Dual Highest Weight for sl3|Rep199]] — Negating the lowest weight gives the highest weight of the dual.

## Notes

- **Source and proof.** The question and printed hint are from [S10, §6.9, printed p. 165, PDF p. 173]. This independent derivation uses Proposition 6.9 and also proves equality of multiplicities.
- **Scope.** Irreducibility supplies the weight basis through Proposition 6.9. The dual-basis calculation applies to any finite-dimensional space with a simultaneous eigenbasis for the two operators.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 6|Hall Chapter 6]]
