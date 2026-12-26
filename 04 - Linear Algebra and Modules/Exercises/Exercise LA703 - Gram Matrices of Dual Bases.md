---
title: "Exercise LA703: Gram Matrices of Dual Bases"
topic: linear-algebra
difficulty: beginner
status: not-started
tags:
  - exercise
  - linear-algebra
  - dual-bases
  - inner-products
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 8, Section 8.12, Exercise 3, printed pp. 238–239, PDF pp. 245–246"
source_refs:
  - "S10/ch-8/sec-12/ex-3"
created: 2026-12-26
---

# Exercise LA703: Gram Matrices of Dual Bases

## Problem Statement

> [!question] Original Chapter 8, Exercise 3
> Let $E$ be a finite-dimensional real inner product space, let $\{v_1,\ldots,v_r\}$ be basis for $E$, and let $\{v_1^*,\ldots,v_r^*\}$ the dual basis, satisfying $\langle v_j^*,v_k\rangle=\delta_{jk}$ for all $j$ and $k$. Let $G$ and $H$ be the Gram matrices for these two bases: $G_{jk}=\langle v_j,v_k\rangle$ and $H_{jk}=\langle v_j^*,v_k^*\rangle$. Show that $G$ and $H$ are inverses of each other.

> [!warning] Source wording
> The first sentence prints “be basis for $E$” and “let $\{v_1^*,\ldots,v_r^*\}$ the dual basis” [S10, §8.12, printed p. 238, PDF p. 245]. Read these as “be a basis for $E$” and “let $\{v_1^*,\ldots,v_r^*\}$ be the dual basis.”

> [!info] Dual vectors in the original space
> Hall first takes the coordinate functionals $\xi_j\in E^*$ satisfying $\xi_j(v_k)=\delta_{jk}$. He then calls their inner product representatives $v_j^*\in E$ the dual basis, so $\xi_j(u)=\langle v_j^*,u\rangle$ [S10, §8.8, unnumbered discussion following Proposition 8.40, printed p. 222, PDF p. 229]. This identification lets us take inner products between the dual vectors.

## Hints

> [!hint]- Printed hint
> First show that for any $u\in E$, we have $u=\sum_j\langle v_j^*,u\rangle v_j$. Then apply this result to the vector $u=v_k^*$.

> [!hint]- Hint 1
> If $u=\sum_j c_jv_j$, what does pairing with $v_i^*$ do to the coefficients?

> [!hint]- Hint 2
> Expand $v_k^*$ in the original basis and pair the expansion with $v_i$. Compare the result with the $(i,k)$ entry of $GH$.

## Solution

> [!success]- Solution
> ### Approach
> Each column of $H$ records a dual vector in the original basis. Multiplication by $G$ converts those coordinates into pairings with the original basis vectors.
>
> ### Proof
> For completeness, the map $E\to E^*$ taking $x$ to $\langle x,\cdot\rangle$ is linear and injective, since an element in its kernel has $\langle x,x\rangle=0$. The two spaces have the same finite dimension, so it is an isomorphism. The coordinate functionals therefore have unique representatives $v_j^*$, which form a basis.
>
> Write $u=\sum_{j=1}^r c_jv_j$. Then
> $$
> \langle v_i^*,u\rangle
> =\sum_{j=1}^r c_j\langle v_i^*,v_j\rangle
> =\sum_{j=1}^r c_j\delta_{ij}=c_i.
> $$
> Substituting these coefficients and then taking $u=v_k^*$ gives
> $$
> u=\sum_{j=1}^r\langle v_j^*,u\rangle v_j,\qquad
> v_k^*=\sum_{j=1}^r H_{jk}v_j.
> $$
> Pairing the second equality with $v_i$ yields
> $$
> (GH)_{ik}=\sum_{j=1}^r G_{ij}H_{jk}
> =\langle v_i,v_k^*\rangle
> =\langle v_k^*,v_i\rangle
> =\delta_{ki}.
> $$
> Hence $GH=I_r$. Both Gram matrices are symmetric because the inner product is real, so $HG=(GH)^{\mathsf T}=I_r$ as well.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Dual Basis|Dual Basis]]
- [[04 - Linear Algebra and Modules/Concepts/Gram Determinants|Gram Determinants]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA212 - Positive Semidefinite Gram Matrix|LA212]] — Equality of the ranks of a real matrix and its Gram matrix explains why a basis has an invertible Gram matrix.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA350 - Bases Duals and Discriminants of Euclidean Lattices|LA350]] — The inverse transpose of a lattice basis matrix gives the dual columns and hence the inverse Gram matrix.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA468 - Coordinate Differences and Dual Bases on Trace Zero Diagonals|LA468]] — Partial sums of diagonal entries recover coordinates by the same dual-basis calculation.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA704 - Testing the Simple Root Order on an Open Chamber|LA704]] — Pairing with the dual vectors of a simple root basis tests the signs of its expansion coefficients.

## Notes

- **Source and proof.** The question is on printed p. 238 / PDF p. 245 and its hint on printed p. 239 / PDF p. 246. The proof follows the hint independently. Hall uses this exercise in the two-dimensional step of the proof of Lemma 8.41, equation (8.10) [S10, §8.8, statement on printed p. 223, PDF p. 230, proof on printed p. 227, PDF p. 234].

> [!example] Two nonorthogonal vectors
> In $\mathbb R^2$ take $v_1=(1,0)$ and $v_2=(-1,1)$. Their dual vectors are $v_1^*=(1,1)$ and $v_2^*=(0,1)$. The negative off-diagonal entry of the first Gram matrix becomes positive in the second.
> $$
> G=\begin{pmatrix}1&-1\\-1&2\end{pmatrix},\qquad
> H=\begin{pmatrix}2&1\\1&1\end{pmatrix},\qquad GH=I_2.
> $$

- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 8|Hall Chapter 8]]
