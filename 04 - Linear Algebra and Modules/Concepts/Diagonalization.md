---
title: Diagonalization
topic: linear-algebra
tags:
  - concept
  - definition
  - linear-algebra
created: 2026-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 4, §§4.6–4.7, printed pp. 116–125, PDF pp. 128–137; Serge Lang, Algebra, rev. 3rd ed., Ch. XIV, Exercise 13, printed pp. 568-569, PDF pp. 583-584"
source_status: partially-verified
status: not-started
---

# Diagonalization

## Definition

> [!info] Definition (Diagonalizable)
> A [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|linear transformation]] $T: V \to V$ (or matrix $A$) is **diagonalizable** if there exists a [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|basis]] of $V$ consisting of [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|eigenvectors]] of $T$.
>
> Equivalently, $A$ is diagonalizable if $A = PDP^{-1}$ for some invertible $P$ and diagonal $D$.

## Intuition

The equation $AP=PD$ says that each column $v_j$ of $P$ satisfies $Av_j=D_{jj}v_j$. The need for an invertible $P$ is exactly the requirement of a full eigenbasis.

## Key Properties

### Diagonalizability Criteria

> [!abstract] Theorem (Diagonalizability)
> For $A\in M_n(k)$ over a field $k$, each of the following is equivalent to diagonalizability **over $k$**:
> 1. The dimensions of its eigenspaces for eigenvalues in $k$ sum to $n$.
> 2. Its characteristic polynomial splits over $k$, and every eigenvalue has equal [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors#Key Properties|geometric and algebraic multiplicities]].
> 3. Its [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity#Minimal Polynomial|minimal polynomial]] is a product of distinct linear factors in $k[t]$.
>
> Having no repeated roots in an algebraic closure alone is insufficient. For example, $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ has minimal polynomial $t^2+1$ and is diagonalizable over $\mathbb C$, but not over $\mathbb R$.

**Proof.** Eigenspaces for distinct eigenvalues are independent, so (1) gives an eigenbasis. In that basis (2) holds and the minimal polynomial is the product of $t-\lambda$ over the distinct diagonal entries. Conversely (2) gives (1) by summing multiplicities. For (3), write the distinct roots as $\lambda_i$. The Lagrange polynomials $p_i(t)=\prod_{j\ne i}(t-\lambda_j)/(\lambda_i-\lambda_j)$ sum to $1$ and $(t-\lambda_i)p_i(t)$ is divisible by the minimal polynomial. Thus $v=\sum_i p_i(A)v$ is a sum of eigencomponents.

> [!tip] Sufficient Conditions
> - An $n\times n$ matrix over $k$ with $n$ distinct eigenvalues **in $k$** is diagonalizable over $k$.
> - A real symmetric matrix is orthogonally diagonalizable over $\mathbb R$.
> - A complex [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms#Hermitian Matrices|Hermitian matrix]], or more generally a complex normal matrix ($A^*A=AA^*$), is unitarily diagonalizable over $\mathbb C$ (the [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|spectral theorem]]).

## The Diagonalization Process

For matrix $A \in M_n(F)$:
1. Find the distinct eigenvalues in $F$.
2. Find basis for each eigenspace $E_{\lambda_i}$
3. Check if eigenvectors form a basis for $F^n$
4. If so, take $P=[v_1\ \cdots\ v_n]$ and $D=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$ with $\lambda_j$ the eigenvalue of $v_j$, including repetitions.
5. Then $A = PDP^{-1}$

## Applications

> [!tip] Computing Powers
> If $A = PDP^{-1}$, then $A^k = PD^kP^{-1}$, which is easy to compute.

> [!tip] Matrix Exponential
> Over $\mathbb R$ or $\mathbb C$, the [[06 - Representation Theory/Concepts/Exponential Map|matrix exponential]] satisfies $e^A = Pe^DP^{-1}$ where $e^D = \text{diag}(e^{\lambda_1}, \ldots, e^{\lambda_n})$.

## Examples

> [!example] Example 1: Diagonalizable over $\mathbb R$
> $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ has eigenvalues $5, 2$ with eigenvectors $(1,1)^T, (1,-2)^T$.
> So $A = \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix} \begin{pmatrix} 5 & 0 \\ 0 & 2 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}^{-1}$

> [!example] Example 2: Not diagonalizable
> $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ has only eigenvalue $1$ with geometric multiplicity $1 < 2$.

> [!example] Example 3: Symmetric matrix
> All symmetric matrices over $\mathbb{R}$ are orthogonally diagonalizable.

## Theorems

> [!abstract] Proposition (independent) — Simultaneous diagonalization
> A family of diagonalizable endomorphisms of a finite-dimensional space over $k$ has a common eigenbasis over $k$ exactly when the endomorphisms commute pairwise.

**Proof.** Common diagonal matrices commute. Conversely, if all operators are scalar, every basis works. Otherwise split the space into eigenspaces of a nonscalar member. Commutation makes each eigenspace invariant under every member. Each restriction has minimal polynomial dividing the original, so it is still diagonalizable. Apply induction on dimension to each proper eigenspace and combine the bases. The argument allows infinite families.

## Jordan Normal Form

> [!info] Definition (Jordan Form)
> When the characteristic polynomial of $A$ splits over $k$, $A$ has a **Jordan normal form** over $k$:
> $$
> J = \begin{pmatrix} J_1 & & \\ & \ddots & \\ & & J_k \end{pmatrix},
> \qquad
> J_i = \begin{pmatrix} \lambda_i & 1 & & \\ & \lambda_i & \ddots & \\ & & \ddots & 1 \\ & & & \lambda_i \end{pmatrix}.
> $$
> Diagonalizability is the case in which all blocks have size one. See [[04 - Linear Algebra and Modules/Concepts/Jordan Canonical Form|Jordan Canonical Form]].

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Canonical Forms|Matrix Representation — Canonical Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]] (orthogonal diagonalization)
- [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|Normal Operators and the Spectral Theorem]] (precise hypotheses and orthonormal-eigenbasis proofs)
- [[04 - Linear Algebra and Modules/Concepts/Jordan Canonical Form|Jordan Canonical Form]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|Matrix Centralizers and Similarity]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms|Matrix Logarithms]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

This note has a named source with printed-page and physical-PDF-page provenance, and the cited bounded slice was checked for the core definitions or results used here. Because the note may also contain independent exposition or claims beyond that slice, its overall status remains partially verified unless a claim-level audit is recorded.

The base-field condition in the minimal-polynomial criterion was checked against [S2, Ch. XIV, Ex. 13(a)-(b), printed pp. 568-569, PDF pp. 583-584] on 2026-09-29. The exercise states the criterion; its full independent proof, including invariant subspaces and simultaneous diagonalization, is in [[04 - Linear Algebra and Modules/Exercises/Exercise LA429 - Diagonalizability and Simultaneous Diagonalization|Exercise LA429]]. The split-field condition for Jordan form follows from [S2, Ch. XIV, §2, Theorem 2.4 and Corollary 2.5, printed pp. 558-559, PDF pp. 573-574]. The spectral theorem is invoked here; its precise normal, Hermitian, unitary and real symmetric statements and expanded proofs are supplied in [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|the spectral-theorem note]], checked against [S1, §8.6, printed pp. 242–245, PDF pp. 254–257].
