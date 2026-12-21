---
title: "Exercise LA414: Index of a Full Rank Sublattice by Determinant"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - lattices
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. XIII, Exercises, Exercise 27, printed p. 548, PDF p. 563"
created: 2026-09-26
---

# Exercise LA414: Index of a Full Rank Sublattice by Determinant

## Problem Statement

> [!question] Lang, Chapter XIII, Exercise 27
> Let $L$ be a free module over $\mathbb Z$ with basis $e_1,\ldots,e_n$. Let $M$ be a free submodule of the same rank, with basis $u_1,\ldots,u_n$. Let $u_i=\sum_jc_{ij}e_j$. Show that the index $(L:M)$ is given by the determinant: $(L:M)=|\det(c_{ij})|$.

## Hints

> [!hint]- Hint 1: Use coordinates
> Identify $L$ with $\mathbb Z^n$ via the $e_j$. The rows of $C=(c_{ij})$ form a basis of the coordinate image of $M$.

> [!hint]- Hint 2: Diagonalize over $\mathbb Z$
> Smith normal form preserves the index and changes $C$ into a diagonal matrix with nonzero diagonal entries.

## Solution

> [!success]- Solution
> ### Approach
> Pass to Smith coordinates and compare the number of residue tuples with the absolute product of the diagonal entries.
>
> ### Proof
> The basis $e_1,\ldots,e_n$ identifies $L$ with $\mathbb Z^n$. The coordinate vectors of $u_1,\ldots,u_n$ are the rows of the integer matrix $C=(c_{ij})$, so the image of $M$ is $C^{\mathsf T}\mathbb Z^n$. Since the $u_i$ are linearly independent over $\mathbb Z$ and have the same rank as $L$, $\det C\ne0$.
>
> By Smith normal form for integer matrices, there are $U,V\in GL_n(\mathbb Z)$ such that
>
> $$
> UC^{\mathsf T}V=\operatorname{diag}(d_1,\ldots,d_n)
> $$
>
> with nonzero integers $d_i$. Multiplication by $U$ is an automorphism of the ambient $\mathbb Z^n$, while multiplication by $V$ only changes the basis of the sublattice. Hence
>
> $$
> (L:M)
> =[\mathbb Z^n:C^{\mathsf T}\mathbb Z^n]
> =[\mathbb Z^n:\operatorname{diag}(d_i)\mathbb Z^n]
> =\prod_{i=1}^n|d_i|
> =|\det C|.
> $$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|Complex Tori and Isogenies]]
- [[07 - Modular Forms/Concepts/Hecke Operators|Hecke Operators]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA310 - Determinant Formula for Lattice Index|LA310]] — Express the basis change as an integer matrix and count cosets by its determinant.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA618 - Invertible Lattice Maps and Isogenies of Complex Tori|LA618]] — The same index counts the kernel of an invertible map between the covering spaces of complex tori.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA432 - Index of a Full Rank Free Abelian Subgroup|LA432]] — Write a basis of the subgroup in ambient coordinates to compute the index by a determinant.

## Notes

> [!example] The determinant of complex multiplication
> On the square lattice, multiplication by $i$ gives [[07 - Modular Forms/Concepts/j-Invariant#Complex multiplication|complex multiplication]]. Take $L=\mathbb Z[i]$ and $M=(a+bi)L$ for integers $a,b$ not both zero. In Lang's row convention, the basis $a+bi,(a+bi)i$ of $M$ gives $\begin{pmatrix}a&b\\-b&a\end{pmatrix}$. The [[04 - Linear Algebra and Modules/Concepts/Determinants|determinant]] $a^2+b^2$ counts the kernel of multiplication by $a+bi$ on the [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|complex torus]] $\mathbb C/L$, since this kernel is $(a+bi)^{-1}L/L\cong L/M$. For $a=2,b=1$ this gives a self-isogeny of degree five, one of the quotients in the level-one [[07 - Modular Forms/Concepts/Hecke Operators|Hecke correspondence]] at five.
>
> Independent application of [S7, Diamond–Shurman, §1.3, printed pp. 27–28, PDF pp. 42–43. §1.3, printed p. 30, PDF p. 45. §5.2, printed pp. 174–175, PDF pp. 188–189].

- **Source and proof status:** [S2, Ch. XIII, Ex. 27, printed p. 548, PDF p. 563]. The source statement was checked visually. Smith normal form is a named prior structure theorem; its application here is explicit.
- **Relationship to existing note:** Exercise LA310 treats a two-dimensional Artin version with a source-ordering error. Lang's statement here has consistent inclusion and works in arbitrary finite rank.

