---
title: "Exercise LA692: Existence and Uniqueness of Tensor Products"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 7, printed pp. 105–106, PDF pp. 116–117"
source_refs:
  - "S10/ch-4/sec-9/ex-7"
created: 2026-12-21
---

# Exercise LA692: Existence and Uniqueness of Tensor Products

## Problem Statement

> [!question] Original Chapter 4, Exercise 7
> Prove Theorem 4.14.

> [!info] Definition 4.13 and Theorem 4.14
> Let $U,V$ be finite-dimensional vector spaces over the same field $F=\mathbb R$ or $\mathbb C$. A tensor product is a vector space $W$ with a bilinear map $\phi:U\times V\to W$ such that every bilinear map $\psi:U\times V\to X$ to an $F$-vector space factors uniquely as $\psi=\widetilde\psi\circ\phi$ for a linear map $\widetilde\psi:W\to X$.
>
> Prove that a tensor product exists and is unique up to canonical isomorphism. Specifically, for two tensor products $(W_1,\phi_1)$ and $(W_2,\phi_2)$, show there is a unique vector space isomorphism $\Phi:W_1\to W_2$ making the diagram commute.
> $$
> \begin{array}{ccc}
> U\times V & \xrightarrow{\ \phi_1\ } & W_1\\
> \phi_2\ \searrow & & \swarrow\ \Phi\\
> & W_2 &
> \end{array}
> \qquad \Phi\circ\phi_1=\phi_2.
> $$
> For any tensor product $(W,\phi)$ and any bases $e_1,\ldots,e_n$ of $U$ and $f_1,\ldots,f_m$ of $V$, also prove that
> $$
> \{\phi(e_j,f_k)\mid 1\le j\le n,\ 1\le k\le m\}
> $$
> is a basis of $W$. In particular, $\dim(U\otimes V)=(\dim U)(\dim V)$.
>
> [S10, §4.3.2, Definition 4.13 and Theorem 4.14, printed pp. 85–86, PDF pp. 96–97.]

## Hints

> [!hint]- Printed hints
> For existence, choose bases $\{e_j\}$ and $\{f_k\}$ for $U$ and $V$. Then define a space $W$ which has as a basis $\{w_{jk}\mid 1\leq j\leq n,1\leq k\leq m\}$. Define $\phi(e_j,f_k)=w_{jk}$ and extend by bilinearity. For uniqueness, use the universal property.

> [!hint]- Hint 1
> In the proposed model, write $\phi(u,v)$ using the coordinates of $u$ and $v$. Which numbers multiply $w_{jk}$?

> [!hint]- Hint 2
> Given $\psi$, the factorization determines $\widetilde\psi(w_{jk})$. Use these values to construct a linear map, then verify the equality on an arbitrary pair $(u,v)$.

> [!hint]- Hint 3
> Apply the universal property in each direction between two tensor products. Compare each composite with the identity by precomposing with the appropriate bilinear map. Finally, transport the constructed basis to any tensor product.

## Solution

> [!success]- Solution
> ### Approach
> Model simple tensors by coordinate arrays and use uniqueness of the induced linear maps to identify any two models and their tensor bases.
>
> ### Proof
> **Existence.** Fix bases as in the hint. Take $W_0$ to be the space of $n\times m$ arrays over $F$ and $w_{jk}$ the array with a single $1$ in entry $(j,k)$ and zeros elsewhere. These form a basis, since each array has a unique expansion with its entries as coefficients. Define
> $$
> \phi_0\left(\sum_{j=1}^n a_j e_j,\sum_{k=1}^m b_k f_k\right)
> =\sum_{j=1}^n\sum_{k=1}^m a_j b_k w_{jk}.
> $$
> Coordinates are unique, and the products $a_jb_k$ are linear in either argument with the other fixed. Thus $\phi_0$ is well defined and bilinear, with $\phi_0(e_j,f_k)=w_{jk}$.
>
> For any bilinear $\psi:U\times V\to X$, define the linear map $T:W_0\to X$ by $T(w_{jk})=\psi(e_j,f_k)$ on the basis. For $u=\sum_j a_je_j$ and $v=\sum_k b_kf_k$, bilinearity gives
> $$
> T(\phi_0(u,v))=\sum_{j,k}a_jb_k\psi(e_j,f_k)=\psi(u,v).
> $$
> Every factorization must take $w_{jk}=\phi_0(e_j,f_k)$ to $\psi(e_j,f_k)$, so $T$ is unique. This proves the universal property.
>
> **Canonical isomorphism.** For arbitrary tensor products $(W_1,\phi_1)$ and $(W_2,\phi_2)$, use the universal property of the first with target map $\phi_2$, then of the second with target map $\phi_1$. This gives unique linear maps $\Phi:W_1\to W_2$ and $\Psi:W_2\to W_1$ satisfying
> $$
> \Phi\circ\phi_1=\phi_2,\qquad \Psi\circ\phi_2=\phi_1.
> $$
> Now $(\Psi\circ\Phi)\circ\phi_1=\phi_1=\mathrm{id}_{W_1}\circ\phi_1$. Uniqueness for the factorization of $\phi_1$ gives $\Psi\circ\Phi=\mathrm{id}_{W_1}$. Likewise $(\Phi\circ\Psi)\circ\phi_2=\phi_2$ gives $\Phi\circ\Psi=\mathrm{id}_{W_2}$. Thus $\Phi$ is invertible and is already unique among linear maps satisfying the diagram.
>
> **The basis in any tensor product.** Given $(W,\phi)$, use the canonical isomorphism $W_0\to W$ that carries $\phi_0$ to $\phi$. It sends each $w_{jk}$ to $\phi(e_j,f_k)$, so these vectors form a basis. There are $nm$ of them, proving the dimension formula. If either factor has dimension zero, $W_0$ is the zero space with empty basis and every bilinear map on $U\times V$ is zero, so the same construction applies.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product and Its Universal Property]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Basis and Dimension]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep186 - Diagonal and Independent Actions on a Tensor Square|Rep186]] — Use the universal property to construct the two tensor-square actions from bilinear maps.

## Notes

- **Source status.** Hall assigns the proof of Theorem 4.14 to Exercise 7 [S10, printed p. 86, PDF p. 97]. The question appears on printed p. 105 / PDF p. 116 and its hints continue on printed p. 106 / PDF p. 117. The proof here is independently derived from those hints.
- **Routing.** The construction uses bases, bilinear maps, and the universal property of vector-space tensor products. It requires no group or Lie algebra action.
- **Archive navigation.** [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]].
