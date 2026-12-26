---
title: "Exercise LA714: The Equivariant Isomorphism from the Dual Tensor Product to Hom"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - tensor-products
  - dual-spaces
  - intertwiners
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 12, Section 12.7, Exercise 4, printed p. 372, PDF p. 376"
source_refs:
  - "S10/ch-12/sec-7/ex-4"
created: 2026-12-26
---

# Exercise LA714: The Equivariant Isomorphism from the Dual Tensor Product to Hom

## Problem Statement

> [!question] Original Chapter 12, Exercise 4
> If $V$ and $W$ are finite-dimensional vector spaces, let $\Phi:V^*\otimes W\to\operatorname{Hom}(V,W)$ be the unique linear map such that for all $\xi\in V^*$ and $w\in W$, we have
> $$
> \Phi(\xi\otimes w)(v)=\xi(v)w,\qquad v\in V.
> $$
>
> (a) Show that $\Phi$ is an isomorphism.
>
> (b) Let $(\Pi,V)$ and $(\Sigma,W)$ be representations of a group $G$, let $G$ act on $V^*$ as in Sect. 4.3.3, and let $G$ act on $\operatorname{Hom}(V,W)$ as in (12.25). Show that the map $\Phi:V^*\otimes W\to\operatorname{Hom}(V,W)$ in Part (a) is an intertwining map.

> [!warning] Source issue — the domain in Exercise 3
> Formula (12.25) gives $g\cdot A=\Sigma(g)A\Pi(g)^{-1}$. The next line of Exercise 3 prints $A\in\operatorname{Hom}(W,V)$, reversing the spaces [S10, §12.7, printed p. 371, PDF p. 375]. The formula requires **$A:V\to W$**, as correctly specified in part (b) here. The proof of Theorem 12.15 also uses this direction and names the space $\operatorname{End}(V,W)$ [S10, §12.3, printed p. 356, PDF p. 360].

> [!info] The tensor product and the two actions
> By the universal property, a bilinear map on $V^*\times W$ determines a unique linear map on $V^*\otimes W$ with the prescribed values on simple tensors [S10, §4.3.2, Definition 4.13, printed pp. 85–86, PDF pp. 96–97].
>
> The dual space $V^*$ consists of linear functionals. Definition 4.21 and (4.9) give $\Pi^*(g)=[\Pi(g^{-1})]^{\mathrm{tr}}$, so $(\Pi^*(g)\xi)(v)=\xi(\Pi(g)^{-1}v)$. This transpose is algebraic, with no complex conjugation [S10, §4.3.3, printed pp. 89–90, PDF pp. 100–101].
>
> The same $g$ acts on both factors by $g\cdot(\xi\otimes w)=\Pi^*(g)\xi\otimes\Sigma(g)w$ [S10, §4.3.2, Proposition 4.16 and Definition 4.20, printed pp. 87, 89, PDF pp. 98, 100]. The intertwining condition is $\Phi(g\cdot t)=g\cdot\Phi(t)$ for every $g\in G$ and tensor $t$ [S10, §4.1, Definition 4.3, printed p. 78, PDF p. 89]. These formulas for matrix Lie groups make sense for any group.

## Hints

> [!hint]- Hint 1
> Choose a basis $e_1,\ldots,e_n$ of $V$ and write $v$ using the dual basis $e^1,\ldots,e^n$. Which vectors in $W$ determine a linear map $A:V\to W$?

> [!hint]- Hint 2
> Try $\sum_j e^j\otimes A(e_j)$ as the tensor representing $A$. Check both compositions, testing the one on the tensor product on simple tensors.

> [!hint]- Hint 3
> In (b), evaluate both candidate maps $V\to W$ at $v$. Track where $\Pi(g)^{-1}$ acts in each expression.

## Solution

> [!success]- Solution
> ### Approach
> Reconstruct a map from the images of a basis using its coordinate functionals. The dual action on a functional then accounts for precomposition on the space of maps.
>
> ### Proof
> **(a) Constructing the inverse.** Work over a common field $F$. The map $(\xi,w)\mapsto(v\mapsto\xi(v)w)$ is linear in either argument when the other is fixed, so the universal property gives exactly the linear map $\Phi$ in the question.
>
> Fix a basis $e_1,\ldots,e_n$ of $V$ with dual basis $e^1,\ldots,e^n$, so $e^j(e_k)=\delta_{jk}$. Define the linear map
> $$
> \Psi:\operatorname{Hom}(V,W)\longrightarrow V^*\otimes W,
> \qquad \Psi(A)=\sum_{j=1}^n e^j\otimes A(e_j).
> $$
> Every $v\in V$ has the expansion $v=\sum_j e^j(v)e_j$. Hence
> $$
> \Phi(\Psi(A))(v)=\sum_j e^j(v)A(e_j)=A(v).
> $$
> Conversely, $\sum_j\xi(e_j)e^j=\xi$ because the two functionals agree on each basis vector. Thus
> $$
> \Psi(\Phi(\xi\otimes w))
> =\sum_j e^j\otimes \xi(e_j)w
> =\left(\sum_j \xi(e_j)e^j\right)\otimes w
> =\xi\otimes w.
> $$
> Simple tensors span the tensor product, so $\Psi\Phi$ is the identity everywhere. This proves that $\Phi$ is an isomorphism and that the formula for $\Psi$ is independent of the chosen basis.
>
> **(b) Equivariance.** For any $g\in G$, $\xi\in V^*$, $w\in W$ and $v\in V$,
> $$
> \begin{aligned}
> \Phi(g\cdot(\xi\otimes w))(v)
> &=(\Pi^*(g)\xi)(v)\,\Sigma(g)w\\
> &=\xi(\Pi(g)^{-1}v)\,\Sigma(g)w\\
> &=\Sigma(g)\bigl(\Phi(\xi\otimes w)(\Pi(g)^{-1}v)\bigr)\\
> &=\bigl(g\cdot\Phi(\xi\otimes w)\bigr)(v).
> \end{aligned}
> $$
> Equality for every $v$ proves equality of the maps $V\to W$. Linearity extends it from simple tensors to all of $V^*\otimes W$, proving the intertwining condition.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Tensor Product#Universal Property|Universal Property of the Tensor Product]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Space of Linear Transformations|Space of Linear Transformations]]
- [[04 - Linear Algebra and Modules/Concepts/Hom Functor#Functorial Properties|Contravariance in the First Argument]]
- [[06 - Representation Theory/Concepts/Representation Theory#Morphisms|Intertwining Operators]]
- [[06 - Representation Theory/Concepts/Characters#Compact Groups and Matrix Entries|Character Orthogonality and Matrix Entries]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA692 - Existence and Uniqueness of Tensor Products|LA692]] — The universal property proved there gives the unique extension of the rank-one formula in part (a).
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA483 - Basis Independence of Casimir Tensors|LA483]] — After exchanging tensor factors and identifying a space with its dual by a form, the tensor representing the identity becomes Lang's Casimir tensor.
- [[06 - Representation Theory/Exercises/Exercise Rep240 - Intertwiners as Fixed Points in Hom|Rep240]] — The fixed maps under the action in part (b) are exactly the intertwiners from $V$ to $W$.
- [[06 - Representation Theory/Exercises/Exercise Rep241 - Orthogonality of Matrix Entries of Inequivalent Irreducibles|Rep241]] — The equivariant isomorphism identifies the image of the averaged tensor action with the space of intertwiners.

## Notes

- **Source and proof.** Hall assigns this identification in the proof of Theorem 12.15. The inverse and the verification of equivariance above are independent derivations.
- **Dimension hypothesis.** Only the basis of $V$ needs to be finite. If $V=0$ the empty sum gives the inverse between zero spaces. If both spaces are infinite dimensional, every finite sum of simple tensors still gives a finite-rank map. For example, the identity of an infinite-dimensional space lies outside the image when $W=V$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 12|Hall Chapter 12]]
