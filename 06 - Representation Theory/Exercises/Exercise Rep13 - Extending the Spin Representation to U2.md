---
title: "Exercise Rep13: Extending the Spin Representation to U2"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - spin-representation
  - unitary-groups
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 4, Ex. 4.3, printed p. 284, PDF p. 296"
created: 2026-08-24
---

# Exercise Rep13: Extending the Spin Representation to U2

## Problem Statement

> [!question] Exercise 4.3
> Extend the orthogonal representation $\varphi:SU_2\to SO_3$ to a homomorphism $\Phi:U_2\to SO_3$, and describe the kernel of $\Phi$.

> [!info] The orthogonal representation
> In Theorem 9.4.1 the map $\gamma$ sends $P\in SU_2$ to conjugation on the unit imaginary quaternions. It is onto $SO_3$ with kernel $\{\pm I\}$. The exercise calls this map $\varphi$ [S1, §9.4, printed p. 269, PDF p. 281]. In the matrix model the imaginary quaternions are the traceless skew-Hermitian matrices [S1, (9.3.2)–(9.3.3), printed p. 266, PDF p. 278].

## Hints

> [!hint]- Hint 1
> Let $U_2$ act by conjugation on the real vector space of traceless skew-Hermitian $2\times2$ matrices.

> [!hint]- Hint 2
> Scalar unitary matrices act trivially, and every unitary matrix is a scalar multiple of an element of $SU_2$.

## Solution

> [!success]- Solution
> ### Approach
> Factor a unitary matrix into a scalar and an $SU_2$ matrix, then use the kernel of the spin map to settle the sign ambiguity and identify the new kernel.
>
> ### Proof
> Let
>
> $$
> V=\{A\in M_2(\mathbb C):A^*=-A,\ \operatorname{tr}A=0\}.
> $$
>
> This is a three-dimensional real inner-product space with
>
> $$
> \langle A,B\rangle=-\frac12\operatorname{tr}(AB).
> $$
>
> Indeed, a matrix in $V$ has the form $\begin{pmatrix}it&z\\-\bar z&-it\end{pmatrix}$ with $t\in\mathbb R$, $z\in\mathbb C$, and its squared norm is $t^2+|z|^2$.
>
> For $P\in U_2$, choose $z\in S^1$ with $z^2=\det P$. Then $Q=z^{-1}P$ belongs to $SU_2$. Define
>
> $$
> \Phi(P)(A)=PAP^*=QAQ^{-1}=\varphi(Q)(A).
> $$
>
> The two choices of $z$ replace $Q$ by $-Q$, giving the same rotation. Composition of conjugations proves multiplicativity, and taking $z=1$ on $SU_2$ exhibits the desired extension. In particular $\Phi$ is onto.
>
> We have $\Phi(P)=I$ exactly when $Q=\pm I$, by Theorem 9.4.1. Conversely every unitary scalar commutes with every $A$. Hence
>
> $$
> \ker\Phi=\{zI:|z|=1\}\cong S^1.
> $$
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA290 - Matrix of the Spin Rotation|LA290]] — Compute the spin rotation in coordinates.
- [[06 - Representation Theory/Exercises/Exercise Rep33 - Cross Product su2 and so3 as Lie Algebras|Rep33]] — Identify the bracket on the imaginary quaternion space.
- [[06 - Representation Theory/Exercises/Exercise Rep47 - Complex Spin Isomorphism from the Adjoint Representation|Rep47]] — Compare the kernel of the complex adjoint map.

## Notes

- The restriction to $SU_2$ has the smaller kernel $\{\pm I\}$.
- **Source status:** The spin homomorphism in §9.4 and Ex. 4.3 were checked at [S1, Ch. 9, §9.4, printed pp. 269–271 and 284, PDF pp. 281–283 and 296]. The extension and kernel proof are independent.
