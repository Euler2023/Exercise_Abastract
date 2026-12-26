---
title: Symplectic Groups
aliases:
  - Real Symplectic Group
  - SP2n
topic: linear-algebra
tags:
  - concept
  - definition
  - linear-algebra
  - matrix-groups
  - symplectic-groups
created: 2026-08-10
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 1, printed pp. 261–262, PDF pp. 273–274; Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., §§1.2.4, 1.2.8, Theorem 1.6 and Exercise 6, printed pp. 9–10, 12–16, 27, PDF pp. 21–22, 24–28, 39"
source_status: verified
status: not-started
---

# Symplectic Groups

## Definition

On $\mathbb R^{2n}$ let
$$
J=\begin{pmatrix}0&I_n\\-I_n&0\end{pmatrix},
\qquad
\omega(x,y)=x^{\mathsf T}Jy.
$$
The form $\omega$ is [[04 - Linear Algebra and Modules/Concepts/Skew-Symmetric Bilinear Forms|skew-symmetric]] and nondegenerate. Artin's real symplectic group is
$$
SP_{2n}(\mathbb R)
=\{P\in GL_{2n}(\mathbb R):P^{\mathsf T}JP=J\}.
$$
Its elements are precisely the invertible linear maps preserving $\omega$.

## Intuition

The matrix $P^{\mathsf T}JP$ records all pairings between columns of $P$. The first $n$ columns pair trivially among themselves, as do the last $n$. Column $i$ pairs to $1$ with column $n+i$ and to $0$ with all other columns.

## Key Properties

### Useful Identities

If $P\in SP_{2n}$, then
$$
P^{-1}=-JP^{\mathsf T}J,
\qquad
PJP^{\mathsf T}=J.
$$
Multiply $P^{\mathsf T}JP=J$ by $J^{-1}=-J$ on the left and $P^{-1}$ on the right to obtain the inverse formula. Invert the defining equation and multiply on the two sides by $P$ and $P^{\mathsf T}$ for the second identity. [S10, §1.2.4, (1.7)–(1.9), printed pp. 9–10, PDF pp. 21–22]

Taking [[04 - Linear Algebra and Modules/Concepts/Determinants|determinants]] in $P^{\mathsf T}JP=J$ gives
$$
(\det P)^2=1.
$$
The stronger conclusion $\det P=1$ follows from the [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups#Path-Connectedness of $SP_{2n}$|polar-decomposition path]] to the identity, since a continuous sign cannot change along a [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|path]].

## Examples

### Standard Block Matrices

The following matrices are symplectic:
$$
-J=\begin{pmatrix}0&-I\\I&0\end{pmatrix},
$$
$$
\begin{pmatrix}A^{\mathsf T}&0\\0&A^{-1}\end{pmatrix}
\quad(A\in GL_n(\mathbb R)),
$$
and
$$
\begin{pmatrix}I&B\\0&I\end{pmatrix}
\quad(B=B^{\mathsf T}).
$$
They represent, respectively, interchange of the two Lagrangian coordinate blocks, a compatible change of coordinates, and a symplectic shear.

## Low Dimension

For every real $2\times2$ matrix $P$,
$$
P^{\mathsf T}JP=(\det P)J.
$$
Therefore
$$
SP_2(\mathbb R)=SL_2(\mathbb R).
$$
For $n\ge2$, $\operatorname{diag}(2,1/2,1,\ldots,1)$ has determinant $1$ but multiplies $\omega(e_1,e_{n+1})$ by $2$.

## Notation Warning

Artin's $SP_{2n}$ means the noncompact real matrix group preserving a skew form. In Lie theory, $Sp(n)$ often denotes the **compact quaternionic unitary group**. These groups are related historically but are not the same object:
$$
SP_{2n}(\mathbb R)\ne Sp(n).
$$

## Theorems

### Symplectic Bases

A basis
$$
e_1,\ldots,e_n,f_1,\ldots,f_n
$$
is **symplectic** when
$$
\omega(e_i,e_j)=\omega(f_i,f_j)=0,
\qquad
\omega(e_i,f_j)=\delta_{ij}.
$$

> [!abstract] Symplectic Basis Extension (independent, real case)
> Every nonzero vector $v$ can be chosen as the first vector of a symplectic basis.

To prove this, choose $w$ with $\omega(v,w)=1$, possible by nondegeneracy. The plane $U=\operatorname{span}(v,w)$ is nondegenerate, so
$$
\mathbb R^{2n}=U\oplus U^{\perp_\omega}.
$$
The restricted form on $U^{\perp_\omega}$ is again nondegenerate; induction completes the basis.

It follows that $SP_{2n}$ acts transitively on $\mathbb R^{2n}\setminus\{0\}$: extend any two nonzero vectors to symplectic bases and send one basis to the other.

#### Paired columns in the compact group

> [!abstract] Proposition 1.5 (Hall) and its column interpretation
> On $\mathbb C^{2n}$ write $\mathcal J(\alpha,\beta)=(-\overline\beta,\overline\alpha)$ and use $\langle x,y\rangle=x^*y$. A unitary $U$ belongs to $Sp(n)$ exactly when it commutes with $\mathcal J$. Thus if $u_1,\ldots,u_n,\mathcal Ju_1,\ldots,\mathcal Ju_n$ is an orthonormal basis, the matrix with these columns lies in $Sp(n)=U(2n)\cap Sp(n;\mathbb C)$. Conversely every element has this form. [S10, §1.2.8, printed pp. 12–13, PDF pp. 24–25]

**Independent check in both directions.** Here $\mathcal Jx=-J\bar x$, so $\langle\mathcal Jx,y\rangle=x^{\mathsf T}Jy$. For unitary $U$, preservation of this bilinear pairing is equivalent to $U^{-1}\mathcal JU=\mathcal J$ by nondegeneracy of the Hermitian product. Since $\mathcal Je_i=e_{n+i}$ and $\mathcal J^2=-I$, commutation on all coordinate vectors is exactly the stated pairing of columns. This compact group is closed in $U(2n)$ by the preservation equation. The real group contains unbounded shears.

> [!abstract] Theorem 1.6 (Hall) — Paired eigenvectors
> A complex $2n\times 2n$ matrix $U$ belongs to $Sp(n)$ exactly when there is an orthonormal eigenbasis $u_1,\ldots,u_n,v_1,\ldots,v_n$ with $v_j=\mathcal Ju_j$, $Uu_j=e^{i\theta_j}u_j$ and $Uv_j=e^{-i\theta_j}v_j$ for real $\theta_j$, and the pairings $\omega(u_j,u_k)=\omega(v_j,v_k)=0$, $\omega(u_j,v_k)=\delta_{jk}$. [S10, printed pp. 14–16, PDF pp. 26–28. Exercise 6, printed p. 27, PDF p. 39]

**Proof.** Choose a unit eigenvector $u$ of the [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Unitary Matrices|unitary matrix]] $U\in Sp(n)$. Its eigenvalue has modulus one. By commutation and antilinearity, $v=\mathcal Ju$ has conjugate eigenvalue. It is unit and orthogonal to $u$ because $\omega(u,u)=0$. The plane they span is stable under both $U$ and $\mathcal J$, and so is its orthogonal complement since $U$ is unitary and $\mathcal J$ antiunitary. Induct on the complement. The pairings follow from $\omega(x,y)=\langle\mathcal Jx,y\rangle$. Conversely the given diagonal action on an orthonormal basis makes $U$ unitary and commutes with $\mathcal J$ on every pair. Apply Proposition 1.5.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Skew-Symmetric Bilinear Forms|Skew-Symmetric Bilinear Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[01 - Group Theory/Concepts/Group Actions|Group Actions]]
- [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups|Topology of Matrix Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Basis and Dimension]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

The definition and notation are **stated in the source**. [S1, Ch. 9, §9.1, formula (9.1.4), printed pp. 261–262, PDF pp. 273–274] The symplectic-basis argument and displayed consequences are independently proved here or in the linked exercises. Hall proves the forward direction of the paired-eigenvector theorem and assigns its converse. The verification using the antilinear operator is supplied here.
