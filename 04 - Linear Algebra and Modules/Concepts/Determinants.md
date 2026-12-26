---
title: Determinants
topic: linear-algebra
tags:
  - concept
  - definition
  - linear-algebra
created: 2026-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 1, §§1.4–1.6, printed pp. 18–31, PDF pp. 30–43"
source_status: partially-verified
status: not-started
---

# Determinants

## Definition

> [!info] Definition (Determinant)
> The **determinant** is the unique function $\det: M_n(F) \to F$ satisfying:
> 1. **Multilinearity.** The determinant is linear in each row separately.
> 2. **Alternation.** The determinant vanishes whenever two rows coincide.
> 3. **Normalization.** $\det(I) = 1$.

Artin requires vanishing for equal adjacent rows in Theorem 1.4.7(iii) and deduces the swap rule and vanishing for any two equal rows in Theorem 1.4.10(b,d) [S1, Ch. 1, §1.4, printed pp. 20–21, PDF pp. 32–33]. In characteristic $2$, the swap rule alone cannot force vanishing because $-1=1$.

> [!info] Explicit Formula
> $$
> \det(A) = \sum_{\sigma \in S_n} \text{sgn}(\sigma) \prod_{i=1}^n a_{i,\sigma(i)}
> $$

## Key Properties

1. $\det(AB) = \det(A) \det(B)$
2. $\det(A^T) = \det(A)$
3. $\det(A^{-1}) = 1/\det(A)$
4. $\det(\alpha A) = \alpha^n \det(A)$ for $n \times n$ matrix
5. $A$ is invertible iff $\det(A) \neq 0$
6. $\det$ is unchanged by adding a multiple of one row to another

## Computation Methods

### Cofactor Expansion
$$
\det(A) = \sum_{j=1}^n (-1)^{i+j} a_{ij} M_{ij}
$$
where $M_{ij}$ is the $(i,j)$-minor.

### Row Reduction
Use [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Elementary Matrices|elementary row operations]] to reach [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Special Matrices|triangular form]]. Multiply the diagonal entries, reverse the sign for each row swap, and divide by each nonzero row scaling factor. Row additions leave the determinant unchanged.

### Special Matrices
| Type | Determinant |
|------|-------------|
| Diagonal/Triangular | Product of diagonal |
| Block diagonal | Product of block determinants |
| $2 \times 2$ | $ad - bc$ |

## Geometric Interpretation

> [!tip] Volume
> $|\det(A)|$ = volume of parallelepiped spanned by column vectors of $A$.
>
> $\text{sgn}(\det(A))$ = orientation (positive = preserves, negative = reverses).

## Applications

> [!abstract] Cramer's Rule
> For $Ax = b$ with $\det(A) \neq 0$:
> $$
> x_i = \frac{\det(A_i)}{\det(A)}
> $$
> where $A_i$ has column $i$ replaced by $b$.

> [!abstract] Inverse Formula
> $$
> A^{-1} = \frac{1}{\det(A)} \text{adj}(A)
> $$
> where $\text{adj}(A)_{ij} = (-1)^{i+j} M_{ji}$.

## Examples

> [!example] Example 1: 2×2 matrix
> $\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$
>
> Fixing $t$ gives the equation $ad-bc=t$. Its solutions form the [[09 - Set Theory and Foundations/Concepts/Fibers of a Map#Counting matrices with a prescribed determinant|fiber]] over $t$. Over $\mathbb F_p$, the matrices with zero first column account for the entire excess in the fiber over $0$.

> [!example] Example 2: 3×3 matrix
> Using Sarrus' rule or cofactor expansion.

> [!example] Example 3: Vandermonde matrix
> $\det\begin{pmatrix} 1 & x_1 & x_1^2 \\ 1 & x_2 & x_2^2 \\ 1 & x_3 & x_3^2 \end{pmatrix} = (x_2-x_1)(x_3-x_1)(x_3-x_2)$

## Related to Eigenvalues

$$
\det(A) = \prod_{i=1}^n \lambda_i
$$
$$
\text{tr}(A) = \sum_{i=1}^n \lambda_i
$$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Invariants Under Similarity|Matrix Representation — Invariants Under Similarity]]
- [[04 - Linear Algebra and Modules/Concepts/Gram Determinants|Gram Determinants]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]]
- [[04 - Linear Algebra and Modules/Concepts/Rank and Nullity|Rank and Nullity]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

This note has a named source with printed-page and physical-PDF-page provenance, and the cited bounded slice was checked for the core definitions or results used here. Because the note may also contain independent exposition or claims beyond that slice, its overall status remains partially verified unless a claim-level audit is recorded.
