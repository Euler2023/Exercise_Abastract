---
title: "Exercise LA723: Indecomposability and Nonzero Matrix Paths"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - kac-moody-algebras
  - block-matrices
  - permutations
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 1, Section 1.8, Exercise 1.1, printed p. 12, PDF p. 35"
source_refs:
  - "S9/ch-1/sec-8/ex-1"
created: 2026-12-26
---

# Exercise LA723: Indecomposability and Nonzero Matrix Paths

## Problem Statement

> [!question] Original Exercise 1.1
> Show that if $a_{ij}=0$ implies $a_{ji}=0$, then (1.7.1) is equivalent to the indecomposability of $A$.

> [!info] Direct sums and chains of nonzero entries
> The matrix $A=(a_{ij})$ is a complex $n\times n$ matrix. It is **decomposable** if applying the same permutation to rows and columns gives a block diagonal matrix with two nonempty square blocks [S9, §1.1, unnumbered definition, printed p. 2, PDF p. 25].
>
> In Proposition 1.7(a), condition (1.7.1) asks, for each pair $i,j$, for indices $i_1,\ldots,i_s$ with
> $$
> a_{i i_1}a_{i_1 i_2}\cdots a_{i_s j}\ne0
> $$
> [S9, §1.7, printed p. 11, PDF p. 34]. A direct step uses just $a_{ij}$. We allow the empty path from $i$ to itself, with product $1$.

## Hints

> [!hint]- Hint 1
> In a nontrivial block decomposition, what must happen to any path from an index in the first block to an index in the second?

> [!hint]- Hint 2
> Fix an index and collect all indices reachable from it by paths of nonzero entries. If some index lies outside this set, examine both off-diagonal rectangles for this partition.

## Solution

> [!success]- Solution
> ### Approach
> Use a failed reachability test to produce a simultaneous row and column permutation. The zero-pattern hypothesis supplies the second zero rectangle.
>
> ### Proof
> Suppose first that $A$ is decomposable. Let $I$ and $J$ be the two nonempty sets of original indices labeling its diagonal blocks. Then $a_{uv}=0$ whenever $u\in I$ and $v\in J$. Every path from $i\in I$ to $j\in J$ has a first step leaving $I$, so its product vanishes. Thus (1.7.1) fails.
>
> Conversely, suppose (1.7.1) fails for $i,j$. Define
> $$
> I=\{v:\text{there is a path from }i\text{ to }v\text{ with nonzero product}\},
> \qquad J=\{1,\ldots,n\}\setminus I.
> $$
> We have $i\in I$ and $j\in J$. For $u\in I$ and $v\in J$, the entry $a_{uv}$ must vanish. Otherwise appending the step $u\to v$ to a path reaching $u$ would give a nonzero product reaching $v$. The hypothesis now gives $a_{vu}=0$ as well. Listing the indices of $I$ before those of $J$ in both coordinates yields
> $$
> \begin{pmatrix}A_{II}&0\\0&A_{JJ}\end{pmatrix}.
> $$
> Both blocks are nonempty, so $A$ is decomposable. This proves the equivalence, including size one with the path convention above.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Change of Basis|Matrix Representation — Change of Basis]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]]
- [[01 - Group Theory/Concepts/Symmetric Groups#Permutation Matrices|Permutation Matrices]]
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Generalized Cartan Matrix|Generalized Cartan Matrices]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep253 - Simplicity of the Derived Algebra Modulo Its Center|Rep253]] — The propagation of an ideal uses directed paths of nonzero entries even when the zero pattern is asymmetric.
- [[01 - Group Theory/Exercises/Exercise G387 - Extending Diagram Automorphisms to the Full Lie Algebra|G387]] — A simultaneous permutation of rows and columns tests matrix symmetries as well as block decompositions.
- [[06 - Representation Theory/Exercises/Exercise Rep213 - Simplicity of Complex so5|Rep213]] — In finite type, a connected system of nonorthogonal roots likewise prevents an orthogonal separation.

## Notes

- Independent proof. Without the zero-pattern condition, $\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)$ is indecomposable but has no path from $2$ to $1$. If positive length were required even for $i=j$, the indecomposable matrix $(0)$ of size one would also need to be excluded.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 1|Kac Chapter 1]]
