---
title: "Exercise LA710: A Maximal Commutative Subgroup of SO(n) Outside Every Torus"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - orthogonal-groups
  - centralizers
  - maximal-tori
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 11, Section 11.8, Exercise 5, printed p. 342, PDF p. 347"
source_refs:
  - "S10/ch-11/sec-8/ex-5"
created: 2026-12-26
---

# Exercise LA710: A Maximal Commutative Subgroup of SO(n) Outside Every Torus

## Problem Statement

> [!question] Original Chapter 11, Exercise 5
> Let $K=\mathrm{SO}(n)$, where $n\ge3$. Let $H$ be the (commutative) subgroup of $K$ consisting of the diagonal matrices in $\mathrm{SO}(n)$. (Of course, the diagonal entries have to be $\pm1$ and the number of diagonal entries equal to $-1$ must be even.) Show that $H$ is a maximal commutative subgroup of $K$ and that $H$ is not contained in a maximal torus.

> [!note] Printed note
> This example shows that in Lemma 11.37, the assumption that $S$ be connected cannot be omitted. (Otherwise, we could take $S=H$ and $x=I$ and we would conclude that there is a maximal torus $S'$ containing $H$.)

> [!info] Eigenspaces and the connectedness hypothesis
> Proposition A.2 says that if $A$ and $B$ are commuting linear operators on a finite-dimensional vector space, then $B$ maps each eigenspace of $A$ into itself [S10, §A.1, printed p. 410, PDF p. 414].
>
> A torus in $K$ is a subgroup isomorphic to a finite product of circles. Such a subgroup is connected and commutative. A maximal torus is maximal by inclusion among tori in $K$ [S10, §§11.1–11.2, Definitions 11.1 and 11.6, printed pp. 310, 314, PDF pp. 315, 319].
>
> Hall assumes that $K$ is a connected compact matrix Lie group. Lemma 11.37 states that if $S$ is a connected commutative subgroup of $K$ and $x$ commutes with every element of $S$, then some maximal torus of $K$ contains both $S$ and $x$ [S10, Chapter 11 opening, printed p. 310, PDF p. 315 and §11.7, printed p. 337, PDF p. 342]. The compactness of $\mathrm{SO}(n)$ is discussed after Definition 1.8, and its connectedness is assigned to Chapter 1, Exercise 13 [S10, §§1.3.1 and 1.6, printed pp. 16, 28, PDF pp. 28, 40].

## Hints

> [!hint]- Hint 1
> Fix distinct indices $i,j$. Can you make the signs at $i$ and $j$ different while keeping an even number of minus signs?

> [!hint]- Printed hint
> Use Proposition A.2.

> [!hint]- Hint 2
> Intersect the $+1$ eigenspaces of all elements of $H$ fixing $e_i$. Which coordinates can a vector in the intersection have?

> [!hint]- Hint 3
> Compute the centralizer of $H$ in $K$. Any torus containing $H$ would lie inside that centralizer.

## Solution

> [!success]- Solution
> ### Approach
> Two simultaneous sign changes can distinguish any chosen pair of coordinate lines when a third index is available. This forces the centralizer to be diagonal. A torus containing the subgroup would then have to be finite.
>
> ### Proof
> A real diagonal orthogonal matrix has entries $\pm1$, and its determinant is the product of these signs. Thus
> $$
> H=\left\{\operatorname{diag}(\varepsilon_1,\ldots,\varepsilon_n):
> \varepsilon_j\in\{1,-1\},\ \prod_j\varepsilon_j=1\right\}.
> $$
> Diagonal matrices commute. The first $n-1$ signs determine the last, so $|H|=2^{n-1}>1$.
>
> **Centralizer.** Suppose $B\in K$ commutes with every $D\in H$. Fix $i$ and take $j\ne i$. Choose $k$ distinct from $i,j$, possible since $n\ge3$. Let $D$ negate $e_j$ and $e_k$ and fix all other basis vectors. Then $D\in H$ and $De_i=e_i$. By Proposition A.2,
> $$
> D(Be_i)=B(De_i)=Be_i.
> $$
> Every vector fixed by $D$ has zero $j$-th and $k$-th coordinates. In particular $(Be_i)_j=0$. Varying $j\ne i$ proves $Be_i\in\mathbb R e_i$. This holds for all $i$, so $B$ is diagonal and hence in $H$. Conversely $H$ centralizes itself. Therefore $Z_K(H)=H$.
>
> **Maximality and tori.** If $C$ is any commutative subgroup with $H\subseteq C\subseteq K$, then every member of $C$ centralizes $H$, so $C\subseteq Z_K(H)=H$. This proves maximality. In particular, a torus containing $H$ would equal $H$. A finite set of distinct matrices is discrete in its subspace topology, so $H$, with more than one element, is disconnected. A torus is connected, giving a contradiction. Thus no torus contains $H$.
>
> For the printed note, $S=H$ is commutative and $I\in Z_K(H)$. The conclusion of Lemma 11.37 fails for these choices, exactly where the connectedness of $S$ fails.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Orthogonal Matrices|Orthogonal Matrices]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|Matrix Centralizers and Similarity]]
- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]
- [[06 - Representation Theory/Concepts/Lie Groups#Connected Components|Connected Components]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA197 - Centralizers of a Half-Turn and a Reflection|LA197]] — In dimension three each nonidentity element of $H$ is a half-turn, and intersecting their centralizers forces all three axes to be preserved.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA662 - Path Connectedness of the Special Orthogonal Group|LA662]] — The ambient group in the counterexample satisfies the connectedness hypothesis on $K$ in Lemma 11.37.
- [[01 - Group Theory/Exercises/Exercise G382 - Even Signed Permutations as the Weyl Group of Type D|G382]] — The diagonal part of the even signed permutation group consists of these same even sign changes.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA711 - Simultaneous Diagonalization of Commutative Subgroups of SU(n)|LA711]] — Upon embedding $\mathrm{SO}(n)$ into $\mathrm{SU}(n)$, these signs lie in a connected diagonal torus of the larger group.

## Notes

- **Source and proof.** Hall supplies the hint and the connectedness counterexample. The independent proof computes the full centralizer using sign changes and proves the stronger assertion that no torus contains $H$.
- **Source issue.** The discussion after Theorem 11.36 calls $T$ “a maximal commutative subgroup of $T$” [S10, §11.7, printed p. 337, PDF p. 342]. The last $T$ should read $K$. The following parenthesis specifies that no commutative subgroup of $K$ properly contains $T$, as follows from $Z_K(T)=T$.
- **Why $n\ge3$ matters.** In $\mathrm{SO}(2)$ the diagonal subgroup is $\{I,-I\}$. Both elements commute with every plane rotation, so this subgroup lies properly in the circle of rotations.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 11|Hall Chapter 11]]
