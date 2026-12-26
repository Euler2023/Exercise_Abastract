---
title: "Exercise LA726: The Cycle Criterion for Symmetrizable Matrices"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - symmetrizable-matrices
  - diagonal-matrices
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 2, Section 2.10, Exercise 2.1, printed p. 27, PDF p. 50"
source_refs:
  - "S9/ch-2/sec-10/ex-1"
created: 2026-12-26
---

# Exercise LA726: The Cycle Criterion for Symmetrizable Matrices

## Problem Statement

> [!question] Original Exercise 2.1
> The matrix $A=(a_{ij})$ is symmetrizable if and only if
> $$
> a_{ij}=0\text{ implies }a_{ji}=0\text{ and}
> $$
> $$
> a_{i_1i_2}a_{i_2i_3}\cdots a_{i_ki_1}
> =a_{i_2i_1}a_{i_3i_2}\cdots a_{i_1i_k}
> \text{ for all }i_1,\ldots,i_k.
> $$

> [!info] Which diagonal rescales the rows?
> In §2.1, (2.1.1), a complex square matrix is symmetrizable if $A=DB$ with $D=\operatorname{diag}(\epsilon_1,\ldots,\epsilon_n)$ invertible and $B$ symmetric [S9, printed p. 16, PDF p. 39]. Thus the matrix acting on the left to make $A$ symmetric is $D^{-1}$. There is no positivity condition for a general complex matrix.

## Hints

> [!hint]- Hint 1
> On an edge where both entries are nonzero, solve $a_{ij}/\epsilon_i=a_{ji}/\epsilon_j$ for $\epsilon_j/\epsilon_i$.

> [!hint]- Hint 2
> Start with $\epsilon=1$ at one vertex in each connected component. Compare two paths to a given vertex by reversing the second path.

## Solution

> [!success]- Solution
> ### Approach
> The ratios of the diagonal entries are prescribed on edges. The product condition says that following these ratios around any closed walk restores the starting value.
>
> ### Proof
> **Necessity.** If $a_{ij}=\epsilon_i b_{ij}$ with $b_{ij}=b_{ji}$, then $a_{ij}$ and $a_{ji}$ vanish together. Put $i_{k+1}=i_1$. In the forward product the scalar factor is $\prod_{s=1}^k\epsilon_{i_s}$ and the remaining factor is $\prod_{s=1}^k b_{i_si_{s+1}}$. Reversal merely permutes the first factors and transposes the entries in the second product. This also proves the equality for cycles containing zeros.
>
> **Sufficiency.** Join distinct $i,j$ by an undirected edge if $a_{ij}\ne0$. The first condition makes this unambiguous. For a directed traversal of that edge put
> $$
> r_{ij}=\frac{a_{ji}}{a_{ij}},\qquad r_{ji}=r_{ij}^{-1}.
> $$
> On a closed walk the product of these ratios is one by the second condition, since all denominators are nonzero. In each component choose a base vertex $o$, and let $\epsilon_i$ be the product along any path from $o$ to $i$, with empty product $1$. If two paths have products $p,q$, the first followed by the reverse of the second has product $p/q=1$. Thus $\epsilon_i$ is well defined and nonzero, including at an isolated vertex.
>
> Appending the edge from $i$ to $j$ gives $\epsilon_j=\epsilon_i a_{ji}/a_{ij}$. Consequently $a_{ij}/\epsilon_i=a_{ji}/\epsilon_j$ on every edge. At a missing edge both entries are zero, and a diagonal entry imposes no constraint. With these diagonal entries $D^{-1}A$ is symmetric, as required.
>
> Two choices of $D$ have the same ratios along each edge. Their entrywise quotient is therefore constant on each connected component, and arbitrary nonzero componentwise factors preserve the equations.

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Invariant forms and symmetrization|Invariant Forms and Symmetrization]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Special Matrices|Diagonal Matrices]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms#Symmetric Matrices|Symmetric Matrices]]
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Generalized Cartan Matrix|Generalized Cartan Matrices]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA723 - Indecomposability and Nonzero Matrix Paths|LA723]] — The nonzero paths here are the paths that detect indecomposability when the zero pattern is symmetric.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA727 - Recovering a Symmetrizer and an Isotropic Complement|LA727]] — The pairing of simple coroots yields exactly the edge ratios used here.
- [[06 - Representation Theory/Exercises/Exercise Rep266 - Proportionality of Invariant Forms and Its Limits|Rep266]] — Connectedness forces the comparison of two nondegenerate invariant forms to use a single scalar.

## Notes

- **Proof status.** Independent proof of both implications and of the freedom to rescale each component.
- For example, take $a_{12}=a_{23}=a_{31}=1$ and $a_{21}=a_{32}=a_{13}=2$. The zero pattern passes the first test, but the triangle products are $1$ and $8$.
- **Finite check.** For all $5^6=15{,}625$ assignments of the six off-diagonal entries of a three-by-three matrix from $\{-2,-1,0,1,2\}$, the zero-pattern and triangle tests agreed with rational row reduction of $a_{ij}u_i=a_{ji}u_j$. Exactly $1{,}457$ assignments passed. To detect a vector with no zero coordinate, one checks that the solution space is contained in none of the three coordinate planes. A finite union of proper linear subspaces cannot cover a vector space over the infinite field $\mathbb Q$. This computation only tests the stated sample.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 2|Kac Chapter 2]]
