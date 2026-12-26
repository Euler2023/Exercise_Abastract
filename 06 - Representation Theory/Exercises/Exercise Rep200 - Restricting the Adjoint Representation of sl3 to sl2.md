---
title: "Exercise Rep200: Restricting the Adjoint Representation of sl3 to sl2"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - weights
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 6, Section 6.9, Exercise 4, printed p. 165, PDF p. 173"
source_refs:
  - "S10/ch-6/sec-9/ex-4"
created: 2026-12-26
---

# Exercise Rep200: Restricting the Adjoint Representation of sl3 to sl2

## Problem Statement

> [!question] Original Chapter 6, Exercise 4
> Consider the adjoint representation of $\mathfrak{sl}(3;\mathbb C)$ as a representation of $\mathfrak{sl}(2;\mathbb C)$ by restricting the adjoint representation to the subalgebra spanned by $X_1$, $Y_1$, and $H_1$. Decompose this representation as a direct sum of irreducible representations of $\mathfrak{sl}(2;\mathbb C)$. Which representations occur and with what multiplicity?

> [!info] The embedded subalgebra and the irreducible labels
> Write $E_{ij}$ for a matrix unit. Hall uses the basis
> $$
> H_1=\operatorname{diag}(1,-1,0),\qquad H_2=\operatorname{diag}(0,1,-1),
> $$
> $$
> X_1=E_{12},\qquad X_2=E_{23},\qquad X_3=E_{13},\qquad Y_j=X_j^{\mathrm{tr}}.
> $$
> The upper left $2\times2$ block identifies $\mathfrak s=\operatorname{span}_{\mathbb C}\{X_1,Y_1,H_1\}$ with $\mathfrak{sl}(2;\mathbb C)$. In particular $[H_1,X_1]=2X_1$, $[H_1,Y_1]=-2Y_1$, and $[X_1,Y_1]=H_1$ [S10, §6.2, basis and bracket displays, printed pp. 142–143, PDF pp. 150–151].
>
> Theorem 4.32 gives one irreducible complex representation of $\mathfrak{sl}(2;\mathbb C)$ up to isomorphism in each dimension $m+1$, $m\ge0$. Hall denotes it by $\pi_m$ [S10, §4.6, printed p. 96, PDF p. 107].

## Hints

> [!hint]- Hint 1
> The subalgebra acts by commutators on all eight dimensions. Separate the upper left block, the first two entries of the last column, and the first two entries of the last row.

> [!hint]- Hint 2
> Find a traceless diagonal matrix with its first two diagonal entries equal. Which of the two zero-weight directions does this account for?

> [!hint]- Hint 3
> Starting with $X_1$, $X_3$, and $Y_2$, apply $\operatorname{ad}_{Y_1}$ repeatedly. Check that $\operatorname{ad}_{X_1}$ links each resulting string in reverse order.

## Solution

> [!success]- Solution
> ### Approach
> Construct four invariant subspaces explicitly. Their bases give the irreducible summands and distinguish the two copies of the two-dimensional representation.
>
> ### Proof
> On $\mathfrak{sl}(3;\mathbb C)$ write $D=\operatorname{ad}_{H_1}$, $E=\operatorname{ad}_{X_1}$ and $F=\operatorname{ad}_{Y_1}$. Each operator acts by taking the bracket with its subscript on the left. Use
> $$
> [E_{ij},E_{kl}]=\delta_{jk}E_{il}-\delta_{li}E_{kj},
> \qquad [H_1,E_{ij}]=(h_i-h_j)E_{ij},\quad (h_1,h_2,h_3)=(1,-1,0).
> $$
> Set $C=H_1+2H_2=\operatorname{diag}(1,1,-2)$. The following rows list ordered bases, their $D$-eigenvalues, and the images of those bases under $F$ and $E$ in the same order.
> $$
> \begin{array}{c|c|c|c}
> \text{Basis}&\text{Weights}&F&E\\ \hline
> (X_1,-H_1,-2Y_1)&(2,0,-2)&(-H_1,-2Y_1,0)&(0,2X_1,-2H_1)\\
> (X_3,X_2)&(1,-1)&(X_2,0)&(0,X_3)\\
> (Y_2,-Y_3)&(1,-1)&(-Y_3,0)&(0,Y_2)\\
> (C)&(0)&(0)&(0)
> \end{array}
> $$
> For instance $[E_{21},E_{32}]=-E_{31}$ and $[E_{12},-E_{31}]=E_{32}$ explain the signs in the third row. In the last row $C$ commutes with the upper left block because its restriction there is scalar.
>
> Each row spans an invariant subspace. Together the rows contain nonzero multiples of all six off-diagonal matrix units and two independent diagonal matrices, so their sum is direct and fills the entire space.
>
> To prove irreducibility within a row, take a nonzero vector in an invariant subspace of that row. Its nonzero components can be isolated by polynomials in $D$ because the weights in the row are distinct. Explicitly, for a weight $r$ occurring in that vector, apply
> $$
> \prod_{s\ne r}\frac{D-sI}{r-s},
> $$
> where $s$ runs through the other weights of the row. This gives a nonzero multiple of one basis vector. The table shows that $E$ and $F$ carry it through every adjacent position in the row with nonzero coefficients, so the invariant subspace is the whole row.
>
> The dimensions are $3,2,2,1$. By Theorem 4.32 the decomposition is
> $$
> \left.\operatorname{ad}_{\mathfrak{sl}(3;\mathbb C)}\right|_{\mathfrak s}
> \cong\pi_2\oplus\pi_1^{\oplus2}\oplus\pi_0.
> $$
> The adjoint module of $\mathfrak s$ occurs once, the standard module twice, and the trivial module once.

## Related Concepts

- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/sl2 Representations#Finite-Dimensional Representations|Finite-Dimensional sl₂ Representations]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Direct Sum|Direct Sum]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Multiplicity|Weight Multiplicity]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep197 - The Six Roots of sl3|Rep197]] — The first entries of the six root pairs give the nonzero $H_1$-weights in the table.
- [[06 - Representation Theory/Exercises/Exercise Rep179 - The sl2 Relations on a Weight Basis|Rep179]] — Its lowering-basis formulas explain the raising coefficients $2,2$ in the three-dimensional row and $1$ in each two-dimensional row.

## Notes

- **Source and proof.** The question is from [S10, §6.9, printed p. 165, PDF p. 173]. The direct decomposition and proof of irreducibility are independent. Theorem 4.32 identifies the resulting isomorphism classes.
- **Indexing.** The linked concept page uses $V_n$ for an $n$-dimensional irreducible. In that notation the result is $V_3\oplus V_2^{\oplus2}\oplus V_1$.
- **Multiplicity check.** The weights $2,1,0,-1,-2$ have multiplicities $1,2,2,2,1$. The two zero-weight lines lie in different summands, and only $\mathbb C C$ is fixed by the entire subalgebra.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 6|Hall Chapter 6]]
