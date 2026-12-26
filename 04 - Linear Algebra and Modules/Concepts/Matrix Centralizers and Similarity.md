---
title: Matrix Centralizers and Similarity
aliases:
  - Matrix Centralizers
  - Similar Matrices
topic: linear-algebra
tags:
  - concept
  - definition
  - linear-algebra
  - matrix-groups
  - centralizers
  - matrix-similarity
created: 2026-08-24
source: "Michael Artin, Algebra, 2nd ed., Ch. 1, Ex. M.3, printed p. 35, PDF p. 47; Ch. 4, §4.5, printed p. 115, PDF p. 127; Ch. 7, Section 2, printed p. 197, PDF p. 209; exercise applications printed pp. 221–222, PDF pp. 233–234; Serge Lang, Algebra, rev. 3rd ed., Ch. XIV, §2, printed p. 556, PDF p. 571"
source_status: partially-verified
status: not-started
---

# Matrix Centralizers and Similarity

## Definition

> [!info] Similarity
> Matrices $A,B\in M_n(F)$ are **similar** if there is a $P\in GL_n(F)$ such that
>
> $$
> B=PAP^{-1}.
> $$

> [!info] Matrix centralizer
> The centralizer of $A$ in $GL_n(F)$ is
>
> $$
> Z_{GL_n(F)}(A)=\{P\in GL_n(F):PA=AP\}.
> $$

Similarity is the orbit relation for conjugation by [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|the general linear group]] on **all** matrices. Only when the matrices themselves are invertible is this conjugacy inside $GL_n(F)$. It represents the same linear operator written in [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Change of Basis|two different bases]].

## Intuition

Commutation is equivalent to preserving the operator, so every commuting automorphism preserves the kernel and image of each polynomial in it. Indeed $Pf(A)=f(A)P$, and $P^{-1}$ commutes as well. This imposes conditions even inside a repeated eigenspace.

## Computational Principle

The equation $PAP^{-1}=A$ is equivalent to the linear system $PA=AP$. One first solves this system inside the vector space $M_n(F)$, then keeps only the invertible solutions.

For a finite field, write $C(A)$ for the similarity class. The orbit–stabilizer theorem gives

$$
|C(A)|=\frac{|GL_n(F)|}{|Z_{GL_n(F)}(A)|}.
$$

## Key Properties

1. A commuting matrix preserves every eigenspace and generalized eigenspace of $A$.
2. If $A$ has $n$ distinct [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|eigenvalues]] in $F$, its centralizer is diagonal in an eigenbasis.
3. If $A$ is [[04 - Linear Algebra and Modules/Concepts/Diagonalization|diagonalizable over $F$]], the centralizer acts by arbitrary independent automorphisms of all its eigenspaces. Without that hypothesis a repeated eigenspace can carry additional invariant subspaces.
4. The centralizer of a single [[04 - Linear Algebra and Modules/Concepts/Jordan Canonical Form|Jordan block]] consists of invertible polynomials in its nilpotent part; in matrix form these are upper triangular Toeplitz matrices.
5. Similar matrices have the same [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors#Characteristic Polynomial|characteristic polynomial]], [[#Minimal Polynomial|minimal polynomial]], determinant, [[#Trace|trace]], and rank data. When the characteristic polynomial splits, they also have the same [[04 - Linear Algebra and Modules/Concepts/Jordan Canonical Form#Definition|Jordan type]].
6. Conjugacy in $SL_n(F)$ can be finer than conjugacy in $GL_n(F)$ because the determinant of a conjugating matrix cannot always be adjusted to $1$.

## Trace

> [!info] Definition (Matrix Trace)
> The **trace** of $A=(a_{ij})\in M_n(F)$ is the sum of its diagonal entries, $\operatorname{tr}(A)=\sum_{i=1}^n a_{ii}$.

For $X,Y\in M_n(F)$, expanding the diagonal gives
$$
\operatorname{tr}(XY)=\sum_{i,j}x_{ij}y_{ji}
=\sum_{j,i}y_{ji}x_{ij}=\operatorname{tr}(YX).
$$
Taking $X=P$ and $Y=AP^{-1}$ gives $\operatorname{tr}(PAP^{-1})=\operatorname{tr}(AP^{-1}P)=\operatorname{tr}(A)$ for every $P\in GL_n(F)$.

## Minimal Polynomial

> [!info] Definition (Minimal Polynomial of a Matrix)
> For $A\in M_n(F)$ with $n\ge 1$, the **minimal polynomial** $m_A(t)$ is the unique monic polynomial of least degree in $F[t]$ satisfying $m_A(A)=0$.

The $n^2+1$ matrices $I,A,\ldots,A^{n^2}$ are linearly dependent in the $n^2$-dimensional space $M_n(F)$. A nonzero relation gives an annihilating polynomial, which we can make monic by dividing by its leading coefficient. Two distinct monic polynomials of least degree would give a nonzero annihilating polynomial of smaller degree by subtraction.

If $B=PAP^{-1}$, cancellation of adjacent factors $P^{-1}P$ gives $B^k=PA^kP^{-1}$ for every $k\ge 0$. Thus $f(B)=Pf(A)P^{-1}$ for every $f\in F[t]$. The same polynomials annihilate $A$ and $B$, so $m_B=m_A$.

## Examples

> [!example] Distinct eigenvalues
> The centralizer of $\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$ with distinct $\lambda_i$ consists of invertible diagonal matrices in that eigenbasis.

> [!example] One Jordan block
> The centralizer of $J_3(1)$ in $GL_3(F)$ is
>
> $$
> \left\{\begin{pmatrix}a&b&c\\0&a&b\\0&0&a\end{pmatrix}:a\ne0\right\}.
> $$

> [!warning] A repeated eigenspace with restricted action
> Take $A=J_2(0)\oplus[0]$. Its kernel is $\operatorname{span}(e_1,e_3)$ and its image is $Fe_1$. Swapping $e_1,e_3$ on the kernel cannot extend to a commuting automorphism because it moves the image.

> [!example] Splitting a similarity class in the special linear group
> Over $\mathbb R$, $J_2(1)$ and $\operatorname{diag}(1,-1)J_2(1)\operatorname{diag}(1,-1)$ are similar. Every conjugator between them is the displayed reflection times a member of the centralizer, whose determinant is $a^2>0$. Thus no such conjugator has determinant one.

## Theorems

> [!abstract] Proposition (independent) — Two centralizer computations
> For a diagonalizable $A$ over $F$, restriction gives $Z_{GL_n(F)}(A)\cong\prod_\lambda GL(E_\lambda)$. For one Jordan block $A=\lambda I+N$ of size $n$, the centralizer consists of the matrices $\sum_{j=0}^{n-1}c_jN^j$ with $c_0\ne0$.

**Proof.** For the first assertion the restrictions determine the map on the direct sum, and every tuple extends by blocks because $A$ is scalar on each. For the second, $e_n,Ne_n,\ldots,N^{n-1}e_n$ is a basis in the upper Jordan convention. Expand $Pe_n=\sum_j c_jN^je_n$. Commutation determines $PN^ke_n=N^kPe_n$ on the whole basis, so $P=\sum_jc_jN^j$. Conversely every polynomial commutes, and the diagonal entries are all $c_0$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Invariants Under Similarity|Matrix Representation — Invariants Under Similarity]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|Conjugacy Classes, Centralizers, and the Class Equation]]
- [[04 - Linear Algebra and Modules/Concepts/Diagonalization|Diagonalization]]
- [[04 - Linear Algebra and Modules/Concepts/Jordan Canonical Form|Jordan Canonical Form]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin defines trace and poses the cyclic identity and similarity invariance as exercises [S1, Ch. 1, Ex. M.3, printed p. 35, PDF p. 47]. He also proves invariance of the characteristic polynomial and deduces trace invariance from its coefficients [S1, §4.5, Propositions 4.5.11 and 4.5.13, printed p. 115, PDF p. 127]. Lang defines the minimal polynomial as the monic generator of the ideal of annihilating polynomials [S2, Ch. XIV, §2, printed p. 556, PDF p. 571]. The calculations in the Trace and Minimal Polynomial sections are independent derivations.

Artin explicitly recommends solving $PA=AP$ to compute a matrix centralizer and demonstrates the method in $SL_2(\mathbb F_3)$. [S1, Ch. 7, §2, printed p. 197, PDF p. 209] The centralizer descriptions, repeated-eigenspace obstruction and real conjugacy example are independently proved here.
