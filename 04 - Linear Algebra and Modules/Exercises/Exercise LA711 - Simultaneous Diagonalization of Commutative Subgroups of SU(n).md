---
title: "Exercise LA711: Simultaneous Diagonalization of Commutative Subgroups of SU(n)"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - simultaneous-diagonalization
  - unitary-groups
  - maximal-tori
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 11, Section 11.8, Exercise 6, printed p. 342, PDF p. 347"
source_refs:
  - "S10/ch-11/sec-8/ex-6"
created: 2026-12-26
---

# Exercise LA711: Simultaneous Diagonalization of Commutative Subgroups of SU(n)

## Problem Statement

> [!question] Original Chapter 11, Exercise 6
> Suppose $K=\mathrm{SU}(n)$ and $H$ is any commutative subgroup of $K$. Show that $H$ is conjugate to a subgroup of the diagonal subgroup of $K$ and thus that $H$ is contained in a maximal torus. This result should be contrasted with the result of Exercise 5.

> [!info] Unitary eigenspaces and the diagonal torus
> Proposition A.2 says that commuting linear operators on a finite-dimensional space preserve each other's eigenspaces. Theorem A.3 gives an orthonormal eigenbasis for a complex normal matrix. In particular, a unitary matrix has such a basis and its eigenvalues have modulus one [S10, §§A.1–A.2, printed pp. 410–411, PDF pp. 414–415].
>
> A maximal torus is a subgroup isomorphic to a product of circles and maximal by inclusion among such subgroups. Hall's diagonal example in $\mathrm{SU}(n)$ is
> $$
> T=\left\{\operatorname{diag}(z_1,\ldots,z_n): |z_j|=1,\ \prod_j z_j=1\right\}
> $$
> [S10, §11.1, Definition 11.1 and following example, printed p. 310, PDF p. 315 and §11.2, Definition 11.6 and following discussion, printed pp. 314–315, PDF pp. 319–320].
>
> Exercise 5 asks one to show that in $\mathrm{SO}(n)$ for $n\ge3$, the determinant-one diagonal sign matrices form a maximal commutative subgroup contained in no maximal torus [S10, §11.8, printed p. 342, PDF p. 347].

## Hints

> [!hint]- Hint 1
> The subgroup may be infinite. Which finite quantity decreases when you pass to the eigenspaces of a nonscalar unitary matrix?

> [!hint]- Hint 2
> Check that every member of $H$ restricts to a unitary operator on each such eigenspace. What determinant condition, if any, survives restriction?

> [!hint]- Hint 3
> Once you have a common orthonormal eigenbasis, multiply its first vector by a phase to make the change of basis have determinant one.

## Solution

> [!success]- Solution
> ### Approach
> Induct on the dimension of the space to find a common orthonormal eigenbasis for the whole family. A phase change in one eigenvector then puts the conjugating matrix in $\mathrm{SU}(n)$.
>
> ### Proof
> **A common basis.** We prove that any pairwise commuting family of unitary operators on a finite-dimensional complex inner product space $V$ has a common orthonormal eigenbasis. If every operator is scalar, any orthonormal basis works. This includes the case $\dim V=1$.
>
> Otherwise choose a nonscalar member $A$. By Theorem A.3, $V$ is the orthogonal direct sum of its eigenspaces $V_\lambda$. There are at least two distinct eigenvalues, since an operator diagonal in a basis with only one eigenvalue is scalar. Thus each $V_\lambda$ has smaller dimension than $V$.
>
> For any other member $B$ and any $v\in V_\lambda$, Proposition A.2 applies because
> $$
> A(Bv)=B(Av)=\lambda Bv.
> $$
> The restriction of $B$ to $V_\lambda$ preserves the inner product and is injective, hence surjective by finite dimensionality. The restricted family is therefore unitary and still commutes. Its members need not have determinant one on $V_\lambda$. By induction, each $V_\lambda$ has a common orthonormal eigenbasis for the restrictions. Joining these bases gives the desired basis of $V$.
>
> **Conjugation inside $K$.** Apply this result to $H$ on $\mathbb C^n$. Let $U$ have the resulting basis vectors as columns, so $U^{-1}hU$ is diagonal for every $h\in H$. Since $U^*U=I$, its determinant $\delta$ has modulus one. Put
> $$
> D=\operatorname{diag}(\delta^{-1},1,\ldots,1),\qquad Q=UD.
> $$
> Then $Q$ is unitary and $\det Q=1$. Diagonal matrices commute, so
> $$
> Q^{-1}hQ=D^{-1}(U^{-1}hU)D=U^{-1}hU\in T,
> $$
> where membership in $T$ follows from unitarity and preservation of the determinant under conjugation. Thus $Q^{-1}HQ\subseteq T$.
>
> **Maximality.** The first $n-1$ entries of $T$ are free phases and the last is the inverse of their product, giving $T\cong(S^1)^{n-1}$. Suppose $B$ commutes with every $t\in T$. Comparing entries gives $(t_{jj}-t_{kk})B_{jk}=0$. For each $j\ne k$, choose $t$ with $t_{jj}=i$, $t_{kk}=-i$ and all remaining diagonal entries one. Then $t\in T$ and $B_{jk}=0$. Hence every commutative subgroup of $K$ containing $T$ equals $T$. In particular $T$ is a maximal torus.
>
> We have $H\subseteq QTQ^{-1}$. This conjugate is a torus, and conjugating any larger torus back by $Q^{-1}$ would contradict maximality of $T$. Thus $H$ lies in a maximal torus of $K$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem#Spectral Theorem|Spectral Theorem]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Unitary Matrices|Unitary Matrices]]
- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA446 - Simultaneous Spectral Theorem for Hermitian Maps|LA446]] — For two commuting Hermitian maps, the second map is diagonalized separately on each eigenspace of the first.
- [[06 - Representation Theory/Exercises/Exercise Rep105 - Simultaneous Diagonalization of Commuting Finite-Order Matrices|Rep105]] — Finite order over $\mathbb C$ gives diagonalizability of each of two commuting matrices, while unitarity here also gives an orthonormal basis.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA709 - The Normalizer of the Diagonal Torus in SU(n)|LA709]] — A diagonal element with simple spectrum gives another proof that $T$ is its own centralizer in $K$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA710 - A Maximal Commutative Subgroup of SO(n) Outside Every Torus|LA710]] — The diagonal sign subgroup for $n\ge3$ lies in no torus of $\mathrm{SO}(n)$ even though it lies in $T$ inside $\mathrm{SU}(n)$.

## Notes

- **Source and proof.** Hall states Theorem A.3 without proof in §A.2. The simultaneous diagonalization argument and determinant correction here are independent derivations. They require no finiteness, closedness or connectedness assumption on $H$.
- **Contrast with Exercise 5.** The same sign matrices already have a common real orthonormal eigenbasis. The difference is that the real diagonal entries of an orthogonal matrix can only be signs, whereas the complex phases in $T$ vary continuously. In fact $T\cap\mathrm{SO}(n)$ is exactly the finite subgroup of Exercise 5.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 11|Hall Chapter 11]]
