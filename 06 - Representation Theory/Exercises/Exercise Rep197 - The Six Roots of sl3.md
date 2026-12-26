---
title: "Exercise Rep197: The Six Roots of sl3"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - weights
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 6, Section 6.9, Exercise 1, printed p. 165, PDF p. 173"
source_refs:
  - "S10/ch-6/sec-9/ex-1"
created: 2026-12-26
---

# Exercise Rep197: The Six Roots of sl3

## Problem Statement

> [!question] Original Chapter 6, Exercise 1
> Show that the roots listed in (6.3) are the only roots.

> [!info] The two diagonal matrices and the list in (6.3)
> Write $E_{ij}$ for the matrix unit in row $i$, column $j$. Hall's basis of $\mathfrak{sl}(3;\mathbb C)$ consists of
> $$
> H_1=\operatorname{diag}(1,-1,0),\qquad H_2=\operatorname{diag}(0,1,-1),
> $$
> $$
> X_1=E_{12},\qquad X_2=E_{23},\qquad X_3=E_{13},\qquad Y_j=X_j^{\mathrm{tr}}.
> $$
> See the unnumbered basis display and the commutation relations (6.1) [S10, §6.2, printed pp. 142–143, PDF pp. 150–151].
>
> Definition 6.4 calls $\alpha=(a_1,a_2)\ne(0,0)$ a root if some nonzero $Z\in\mathfrak{sl}(3;\mathbb C)$ satisfies $[H_k,Z]=a_kZ$ for $k=1,2$. The root and vector pairs in (6.3) are
> $$
> \begin{array}{cc|cc}
> \alpha&Z&\alpha&Z\\ \hline
> (2,-1)&X_1&(-2,1)&Y_1\\
> (-1,2)&X_2&(1,-2)&Y_2\\
> (1,1)&X_3&(-1,-1)&Y_3
> \end{array}
> $$
> [S10, §6.2, printed pp. 144–145, PDF pp. 152–153].

## Hints

> [!hint]- Hint 1
> For diagonal $H$, what happens to entry $(i,j)$ of $Z$ under multiplication by $H$ on the left and on the right?

> [!hint]- Hint 2
> Choose one nonzero entry of a root vector. Show that its position determines both eigenvalues and that its row and column must differ.

## Solution

> [!success]- Solution
> ### Approach
> Read both commutator equations at a single nonzero entry. This tests arbitrary linear combinations of the basis elements at once.
>
> ### Proof
> Let $H_k=\operatorname{diag}(h_{k1},h_{k2},h_{k3})$ and $Z=(z_{ij})$. For $k=1,2$ the equation $[H_k,Z]=a_kZ$ reads
> $$
> (h_{ki}-h_{kj})z_{ij}=a_kz_{ij}
> $$
> at each position $(i,j)$. If $Z$ is a root vector, choose $z_{ij}\ne0$. Cancellation gives
> $$
> (a_1,a_2)=d_i-d_j,\qquad
> d_1=(1,0),\quad d_2=(-1,1),\quad d_3=(0,-1),
> $$
> where $d_i=(h_{1i},h_{2i})$. The nonzero-root condition forces $i\ne j$. The differences for $(i,j)=(1,2),(2,3),(1,3)$ are respectively
> $$
> (2,-1),\qquad (-1,2),\qquad (1,1).
> $$
> Reversing the indices negates each pair. This exhausts the possibilities.
>
> Conversely, for each $i\ne j$ the traceless matrix $E_{ij}$ satisfies both commutator equations for $d_i-d_j$. These six differences are distinct, so the entry calculation also forces every root vector for $d_i-d_j$ to be a multiple of $E_{ij}$. The remaining joint eigenspace, for $(0,0)$, consists of all traceless diagonal matrices and has basis $H_1,H_2$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Root Systems#Root Space Decomposition|Root Space Decomposition]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Basic Definitions|Weights and Weight Spaces]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep7 - Root System of sl3|Rep7]] — Evaluating its coordinate functionals $\varepsilon_i-\varepsilon_j$ on $H_1,H_2$ gives precisely the pairs in (6.3).
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA170 - Rank and Spectrum of the Commutator Operator|LA170]] — The spectrum of one commutator on the full matrix space comes from eigenvalue differences, and here each matrix unit supplies two differences at once.
- [[06 - Representation Theory/Exercises/Exercise Rep200 - Restricting the Adjoint Representation of sl3 to sl2|Rep200]] — Keeping only the first eigenvalue merges several of these root spaces when restricting the adjoint representation.

## Notes

- **Source and proof.** Hall points out the simultaneous eigenbasis immediately after (6.3) [S10, §6.2, printed p. 145, PDF p. 153]. The entrywise proof here is an independent derivation.
- **Dimension check.** The six root lines and the two-dimensional zero-weight space account for all $3^2-1=8$ dimensions.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 6|Hall Chapter 6]]
