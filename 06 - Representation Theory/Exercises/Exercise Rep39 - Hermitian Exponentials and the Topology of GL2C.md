---
title: "Exercise Rep39: Hermitian Exponentials and the Topology of GL2C"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - exponential-map
  - polar-decomposition
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 7, Ex. 7.5, printed p. 287, PDF p. 299"
created: 2026-08-24
---

# Exercise Rep39: Hermitian Exponentials and the Topology of GL2C

## Problem Statement

> [!question] Exercise 7.5
> (a) Prove that the exponential map defines a bijection between the set of all Hermitian matrices and the set of all positive definite Hermitian matrices.
>
> (b) Describe the topological structure of $GL_2(\mathbb C)$ using the polar decomposition (Chapter 8, Exercise M.8) and (a).

> [!info] Polar decomposition in Chapter 8, Exercise M.8
> For invertible complex $P$, the matrix $P^*P$ has a unique positive definite Hermitian square root $R$. Then $U=PR^{-1}$ is unitary and $P=UR$ is the unique factorization of this kind. The exercise also asks how the positive factor describes left unitary orbits [S1, Ch. 8, Ex. M.8, printed p. 259, PDF p. 271].

## Hints

> [!hint]- Hint 1
> Apply the spectral theorem and take the real logarithms of positive eigenvalues.

> [!hint]- Hint 2
> Recover the Hermitian coordinate directly from $P$ as $\tfrac12\log(P^*P)$. To split off the determinant in $U_2$, use $\operatorname{diag}(z,1)$.

## Solution

> [!success]- Solution
> ### Approach
> Establish continuity of the Hermitian logarithm, then combine polar decomposition with a continuous section of the unitary determinant.
>
> ### Proof
> **(a)** By the spectral theorem, a Hermitian $H$ is unitarily diagonalizable with real eigenvalues. On each eigenspace with eigenvalue $\lambda$, $e^H$ acts by $e^\lambda>0$. Conversely, for a positive definite Hermitian $R$ define $\log R$ to act by the real number $\log r$ on the eigenspace of $R$ for $r>0$. This prescription is independent of any choice of basis there. The scalar identities on eigenspaces give $e^{\log R}=R$ and $\log(e^H)=H$, proving bijectivity.
>
> **Continuity.** The exponential series converges uniformly on bounded sets. For a fixed positive definite $R_0$, take a scalar $c$ above its largest eigenvalue. By the spectral theorem $\|I-R_0/c\|<1$ in operator norm. In a neighborhood of $R_0$ we have $\|I-R/c\|\le q<1$, so
> $$
> \log R=(\log c)I-\sum_{m\ge1}\frac{(I-R/c)^m}{m}
> $$
> converges uniformly by the bound $q^m/m$. The equality follows on each eigenspace from the scalar series. Hence $\log$ is continuous even at repeated eigenvalues.
>
> **(b)** For an invertible $P$ put $H=\tfrac12\log(P^*P)$. Then $e^{2H}=P^*P$, so $U=Pe^{-H}$ satisfies $U^*U=I$. The map $P\mapsto(U,H)$ is continuous with continuous inverse $(U,H)\mapsto Ue^H$ by (a). The space of two-by-two Hermitian matrices has two real diagonal entries and one free complex entry, hence real dimension four.
>
> Finally, put $D(z)=\operatorname{diag}(z,1)$. The map $U\mapsto(UD(\det U)^{-1},\det U)$ identifies $U_2$ homeomorphically with $SU_2\times S^1$, with inverse $(Q,z)\mapsto QD(z)$. Each $Q\in SU_2$ has the form $\begin{pmatrix}a&b\\-\bar b&\bar a\end{pmatrix}$ with $|a|^2+|b|^2=1$, by orthonormality of the rows and determinant one. Reading off the first row identifies $SU_2$ with $S^3$. Thus as spaces
> $$
> GL_2(\mathbb C)\cong S^3\times S^1\times\mathbb R^4.
> $$
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|Normal Operators and the Spectral Theorem]]
- [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups|Topology of Matrix Groups]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA274 - Polar Decomposition|LA274]] — Artin's polar decomposition exercise identifies the two factors.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA453 - Exponentials and Logarithms of Symmetric and Skew Adjoint Maps|LA453]] — Lang treats the real symmetric analogue and contrasts skew-adjoint logarithms.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA286 - Topology of U2|LA286]] — Split the unitary group into a three-sphere and a circle as spaces.

## Notes

- The external input is the spectral theorem for Hermitian matrices. The proof constructs both directions of the polar decomposition and verifies their continuity.
- **Source status:** Ex. 7.5 was visually checked at [S1, Ch. 9, §9.7, printed p. 287, PDF p. 299]. The spectral logarithm and product topology are independent.

