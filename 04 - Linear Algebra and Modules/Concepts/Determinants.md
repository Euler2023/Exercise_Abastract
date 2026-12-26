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

## Intuition

Expand each row in the coordinate basis. Alternation kills all terms that repeat a basis vector. The surviving terms correspond to permutations, and each row swap changes the sign. This gives the displayed formula with the [[01 - Group Theory/Concepts/Symmetric Groups#Determinant and Sign|sign of the permutation]] mapped into $F$.

## Key Properties

1. $\det(AB) = \det(A) \det(B)$
2. $\det(A^T) = \det(A)$
3. $\det(A^{-1}) = 1/\det(A)$ for invertible $A$
4. $\det(\alpha A) = \alpha^n \det(A)$ for $n \times n$ matrix
5. $A$ is invertible, equivalently its columns are [[04 - Linear Algebra and Modules/Concepts/Linear Independence|linearly independent]], iff $\det(A) \neq 0$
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
> For $A\in M_n(\mathbb R)$, $|\det(A)|$ is the Euclidean volume of the parallelepiped spanned by its columns. For a [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space#Full Lattices and Covolume|full lattice basis]] this volume is its covolume.
>
> For invertible real $A$, the sign determines whether $A$ preserves or reverses orientation.

## Examples

> [!example] Example 1: 2×2 matrix
> $\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$
>
> Fixing $t$ gives the equation $ad-bc=t$. Its solutions form the [[09 - Set Theory and Foundations/Concepts/Fibers of a Map#Counting matrices with a prescribed determinant|fiber]] over $t$. Over $\mathbb F_p$, the matrices with zero first column account for the entire excess in the fiber over $0$.

> [!example] Example 2: 3×3 matrix
> Expanding the first row gives $\det\begin{pmatrix}1&2&0\\0&3&1\\4&0&1\end{pmatrix}=3-2(-4)=11$.

> [!example] Example 3: Vandermonde matrix
> $\det\begin{pmatrix} 1 & x_1 & x_1^2 \\ 1 & x_2 & x_2^2 \\ 1 & x_3 & x_3^2 \end{pmatrix} = (x_2-x_1)(x_3-x_1)(x_3-x_2)$

## Theorems

> [!abstract] Theorem 1.4.9 (Artin) — Multiplicativity
> For $A,B\in M_n(F)$, $\det(AB)=\det(A)\det(B)$. [S1, printed p. 21, PDF p. 33]

**Independent proof.** For fixed $B$, the function $A\mapsto\det(AB)$ is alternating and multilinear in the rows of $A$. Expanding as above determines it from its value at $I$, namely $\det B$. This argument includes singular $B$.

## Applications

> [!abstract] Cramer's Rule
> For $Ax = b$ with $\det(A) \neq 0$:
> $$
> x_i = \frac{\det(A_i)}{\det(A)}
> $$
> where $A_i$ has column $i$ replaced by $b$.

> [!abstract] Inverse Formula
> For an invertible square matrix $A$,
> $$
> A^{-1} = \frac{1}{\det(A)} \text{adj}(A)
> $$
> where $\text{adj}(A)_{ij} = (-1)^{i+j} M_{ji}$.

**Proof of both formulas.** The $(i,j)$ entry of $A\operatorname{adj}(A)$ is a cofactor expansion along row $j$ after replacing that row by row $i$. This gives $\det A$ when $i=j$ and zero otherwise by alternation. Divide by $\det A$ to obtain the inverse, then expand $\det(A_i)$ along its replaced column to recover the $i$th entry of $A^{-1}b$.

## Related to Eigenvalues

Work in a splitting field for the [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors#Characteristic Polynomial|characteristic polynomial]]. List all $n$ roots with algebraic multiplicity. Comparing the constant and degree-$(n-1)$ coefficients of $\det(tI-A)=\prod_i(t-\lambda_i)$ gives the formulas below. A nonidentity permutation moves at least two indices, so only the diagonal product contributes in degree $n-1$.

$$
\det(A) = \prod_{i=1}^n \lambda_i
$$
$$
\text{tr}(A) = \sum_{i=1}^n \lambda_i
$$

The determinant is a polynomial in the entries, hence continuous on real or complex matrix spaces. Its sign is therefore constant along [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups#Continuous Invariants|paths of invertible real matrices]]. It is also a [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|similarity invariant]], since the two change-of-basis factors cancel. For an [[04 - Linear Algebra and Modules/Concepts/Skew-Symmetric Bilinear Forms#Determinants and the Pfaffian|alternating matrix]] of even size the determinant is a square. For [[04 - Linear Algebra and Modules/Concepts/Symplectic Groups#Useful Identities|real symplectic matrices]] it equals $1$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Invariants Under Similarity|Matrix Representation — Invariants Under Similarity]]
- [[04 - Linear Algebra and Modules/Concepts/Gram Determinants|Gram Determinants]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]]
- [[04 - Linear Algebra and Modules/Concepts/Rank and Nullity|Rank and Nullity]]
- [[01 - Group Theory/Concepts/Symmetric Groups#Determinant and Sign|Symmetric Groups — Determinant and Sign]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Exterior Algebra|Exterior Algebra]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin’s Theorems 1.4.7, 1.4.9 and 1.4.10 were checked at [S1, §1.4, printed pp. 20–21, PDF pp. 32–33]. The row expansion, multiplicativity argument, cofactor applications and coefficient comparison above are independent derivations. The geometric volume interpretation and cofactor expansion are standard inputs.
