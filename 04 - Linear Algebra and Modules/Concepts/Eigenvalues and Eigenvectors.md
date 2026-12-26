---
title: Eigenvalues and Eigenvectors
topic: linear-algebra
tags:
  - concept
  - definition
  - linear-algebra
created: 2026-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 4, §§4.4–4.6, printed pp. 111–119, PDF pp. 123–131"
source_status: verified
status: not-started
---

# Eigenvalues and Eigenvectors

## Definition

> [!info] Definition (Eigenvalue and Eigenvector)
> Let $T: V \to V$ be a [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|linear transformation]]. A scalar $\lambda \in F$ is an **eigenvalue** of $T$ if there exists a non-zero vector $v \in V$ such that:
> $$
> T(v) = \lambda v
> $$
> The vector $v$ is called an **eigenvector** corresponding to $\lambda$.

> [!info] Definition (Eigenspace)
> The **eigenspace** for eigenvalue $\lambda$ is:
> $$
> E_\lambda = \ker(T - \lambda I) = \{v \in V : T(v) = \lambda v\}
> $$

## Characteristic Polynomial

> [!info] Definition (Characteristic Polynomial)
> For a matrix $A \in M_n(F)$:
> $$
> p_A(t) = \det(tI-A).
> $$
> The eigenvalues over $F$ are exactly the roots of $p_A$ in $F$, since $tI-A$ has zero [[04 - Linear Algebra and Modules/Concepts/Determinants|determinant]] exactly when it has nonzero kernel. [S1, §4.5, Corollary 4.5.9, printed p. 115, PDF p. 127] This is the sign convention used in Artin; the alternative convention $\det(A-tI)$ has the same roots but differs by the factor $(-1)^n$.

## Intuition

An eigenvector spans an invariant line on which $T$ acts by a scalar. That scalar depends on the field in which one looks for invariant lines. In particular, a real rotation can have two complex eigenlines and no real one.

## Key Properties

1. **Algebraic multiplicity**: multiplicity of $\lambda$ as root of $p_A(t)$
2. **Geometric multiplicity**: $\dim E_\lambda = \dim \ker(A - \lambda I)$
3. Geometric multiplicity $\leq$ algebraic multiplicity
4. Eigenvectors for distinct eigenvalues are linearly independent
5. $\text{tr}(A) = \sum \lambda_i$ and $\det(A) = \prod \lambda_i$ in a splitting field, counting roots with algebraic multiplicity.

To see (3), extend a basis of $E_\lambda$ to one of $V$ in finite dimension. The resulting upper block triangular matrix has leading block $\lambda I_d$ with $d=\dim E_\lambda$, so $(t-\lambda)^d$ divides $p_A(t)$. For (4), apply $\prod_{j\ne i}(T-\lambda_j I)$ to a relation among vectors with distinct eigenvalues. Only the $i$th term survives, multiplied by a nonzero scalar. In fact the eigenspaces form a [[04 - Linear Algebra and Modules/Concepts/Direct Sum|direct sum]], equal to $V$ precisely in the [[04 - Linear Algebra and Modules/Concepts/Diagonalization|diagonalizable case]].

## Finding Eigenvalues and Eigenvectors

1. Compute $\det(A - \lambda I) = 0$
2. Solve for $\lambda$ (eigenvalues)
3. For each $\lambda$, solve $(A - \lambda I)v = 0$ for eigenvectors

## Examples

> [!example] Example 1: Rotation matrix
> $R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ has eigenvalues $\pm i$ (no real eigenvectors).

> [!example] Example 2: Diagonal matrix
> $D = \text{diag}(d_1, \ldots, d_n)$ has eigenvalues $d_i$ with eigenvectors $e_i$.

> [!example] Example 3: 2×2 matrix
> $A = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix}$: eigenvalues $\lambda = 3, 2$ with eigenvectors $(1, 0)^T$ and $(1, -1)^T$.

> [!example] Example 4: Projection
> If $P^2=P$, every eigenvalue satisfies $\lambda^2=\lambda$. The eigenvalue $0$ occurs exactly when the kernel is nonzero, and $1$ exactly when the image is nonzero.

## Special Cases

| Matrix Type         | Eigenvalue Properties |
| ------------------- | --------------------- |
| Real symmetric / complex Hermitian | All real eigenvalues  |
| Real orthogonal / complex unitary  | Every complex eigenvalue satisfies $\lvert\lambda\rvert=1$ |
| Positive-definite real symmetric / complex Hermitian | All $\lambda > 0$     |
| Nilpotent           | All $\lambda = 0$     |

For the first three rows use the [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|spectral theorem]], or compare $\langle v,Av\rangle$ and $\langle Av,v\rangle$ for self-adjoint $A$ and $\|Av\|$ with $\|v\|$ for isometries. The last row follows from $A^m v=\lambda^m v$. The [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups|topology of matrix groups]] uses these eigenvalue restrictions to construct paths through unitary matrices. A real [[01 - Group Theory/Concepts/Orthogonal Transformations of the Plane#Eigenvalue Characterization of Reflections|plane reflection]] has eigenvalues $1,-1$ on its axis and perpendicular line. A complex symmetric matrix such as $[i]$ need not have real spectrum.

## Theorems

> [!abstract] Cayley-Hamilton Theorem
> Every matrix satisfies its own characteristic polynomial: $p_A(A) = 0$.

**Independent proof.** Write $\operatorname{adj}(tI-A)=\sum_k B_kt^k$ and expand $(tI-A)\operatorname{adj}(tI-A)=p_A(t)I$. Apply the linear rule $\sum_k C_kt^k\mapsto\sum_k A^kC_k$. The terms $A^{k+1}B_k-A^kAB_k$ cancel on the left. The right side becomes $p_A(A)$. This avoids assuming that evaluation is multiplicative for arbitrary matrix coefficients.

## Related Concepts

- [[01 - Group Theory/Concepts/Rotations Reflections and Glide Reflections|Rotations Reflections and Glide Reflections]] uses the $1$-eigenspace of a linear part to find fixed directions before considering translations.
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]]
- [[04 - Linear Algebra and Modules/Concepts/Diagonalization|Diagonalization]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Invariants Under Similarity|Matrix Representation — Invariants Under Similarity]]
- [[06 - Representation Theory/Concepts/Characters|Characters]] (trace of representation)
- [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|Normal Operators and the Spectral Theorem]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|Matrix Centralizers and Similarity]]
- [[04 - Linear Algebra and Modules/Concepts/Jordan Canonical Form|Jordan Canonical Form]]
- [[01 - Group Theory/Concepts/Orthogonal Transformations of the Plane|Orthogonal Transformations of the Plane]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

The definitions, characteristic-polynomial convention, and basic eigenvalue statements were checked against Artin, Chapter 4, §§4.4–4.6 [printed pp. 111–119, PDF pp. 123–131]. The short explanations and examples in this note are independent exposition. The row about orthogonal/unitary matrices uses the standard norm-preservation argument and is not stated in the cited Artin slice.
