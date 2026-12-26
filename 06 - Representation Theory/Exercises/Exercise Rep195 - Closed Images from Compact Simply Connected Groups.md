---
title: "Exercise Rep195: Closed Images from Compact Simply Connected Groups"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
  - lie-algebras
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 5, Section 5.11, Exercise 13, printed p. 137, PDF p. 147"
source_refs:
  - "S10/ch-5/sec-11/ex-13"
created: 2026-12-26
---

# Exercise Rep195: Closed Images from Compact Simply Connected Groups

## Problem Statement

> [!question] Original Chapter 5, Exercise 13
> Let $G$ be a matrix Lie group with Lie algebra $\mathfrak g$, let $\mathfrak h$ be a subalgebra of $\mathfrak g$, and let $H$ be the unique connected Lie subgroup of $G$ with Lie algebra $\mathfrak h$. Suppose that there exists a simply connected, *compact* matrix Lie group $K$ such that the Lie algebra of $K$ is isomorphic to $\mathfrak h$. Show that $H$ is closed. Is $H$ necessarily isomorphic to $K$?

> [!info] The two groups in the argument
> Hall's Theorem 5.20 gives the unique connected Lie subgroup for a real Lie subalgebra of a matrix Lie group. By Definition 5.19, $H$ consists of finite products of exponentials from $\mathfrak h$ [S10, §5.9, printed p. 129, PDF p. 139].
>
> If $K$ and $G$ are matrix Lie groups with $K$ simply connected, Theorem 5.6 integrates each Lie algebra homomorphism $\phi:\mathfrak k\to\mathfrak g$ to a unique Lie group homomorphism $\Phi:K\to G$ satisfying $\Phi(e^X)=e^{\phi(X)}$ for $X\in\mathfrak k$ [S10, §5.7, printed p. 119, PDF p. 129].

## Hints

> [!hint]- Hint 1
> Compose the given isomorphism with the inclusion of $\mathfrak h$ into $\mathfrak g$. Which target group is already known to be a matrix Lie group?

> [!hint]- Hint 2
> Compare the image of each exponential in $K$ with the generators of $H$. Apply compactness only after proving equality of the two subgroups.

> [!hint]- Hint 3
> For the isomorphism question, compare the centers of $\mathrm{SU}(2)$ and $\mathrm{SO}(3)$ even though their Lie algebras have the same bracket table.

## Solution

> [!success]- Solution
> ### Approach
> Integrate into the ambient group $G$ and identify the image by exponential generation. To test for an isomorphism, look for a group invariant that the Lie algebra misses.
>
> ### Proof
> **Identify the image.** Write $\mathfrak k=\operatorname{Lie}(K)$. Compose an isomorphism $\mathfrak k\to\mathfrak h$ with the inclusion $\mathfrak h\hookrightarrow\mathfrak g$ to obtain $\phi$. Since $K$ is simply connected, Theorem 5.6 supplies $\Phi:K\to G$ as above. This choice of target avoids assuming closedness of $H$.
>
> Since $K$ is connected, Corollary 3.47 [S10, §3.8, printed p. 71, PDF p. 83] writes each $k\in K$ as $e^{X_1}\cdots e^{X_m}$ with $X_j\in\mathfrak k$. Hence
> $$
> \Phi(k)=e^{\phi(X_1)}\cdots e^{\phi(X_m)}\in H.
> $$
> Conversely, each $h\in H$ is $e^{Y_1}\cdots e^{Y_r}$ with $Y_j\in\mathfrak h$. Since $\phi(\mathfrak k)=\mathfrak h$, choose $X_j\in\mathfrak k$ with $\phi(X_j)=Y_j$. Then $h=\Phi(e^{X_1}\cdots e^{X_r})$. This proves $\Phi(K)=H$. The image of compact $K$ under the continuous map $\Phi$ is compact, hence closed in the Hausdorff group $G$.
>
> **The groups can differ.** Take $K=\mathrm{SU}(2)$, $G=\mathrm{SO}(3)$ and $\mathfrak h=\mathfrak{so}(3)$. The group $K$ is compact because the unitary and determinant equations are closed conditions and every entry has modulus at most one. Proposition 1.15 gives its simple connectedness [S10, §1.3.3, printed p. 19, PDF p. 31]. Example 5.15 identifies $K$ as a universal cover of the connected group $G$, with isomorphic Lie algebras by Definition 5.12 [S10, §5.8, printed p. 126, PDF p. 136]. Since $G$ is connected, Corollary 3.47 implies $H=G$ here.
>
> Now $-I_2$ is a nonidentity central element of $K$. If $R$ is central in $G$, then it commutes with both
> $$
> \operatorname{diag}(1,-1,-1),\qquad
> \operatorname{diag}(-1,1,-1).
> $$
> Their respective $+1$ eigenspaces are the first two coordinate lines, so $R$ preserves each, and orthogonality forces it to preserve the third line too. Thus $R$ is diagonal. The cyclic coordinate permutation also belongs to $G$, and commuting with it forces all three entries to agree. The only real scalar $r$ with $r^3=1$ is $1$, so $R=I_3$. An isomorphism would identify the centers, which answers the second question in the negative.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Homomorphisms|Lie Groups]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups|Topology of Matrix Groups]]
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]]
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]

## Related Exercises

- [[01 - Group Theory/Exercises/Exercise G380 - Centers Distinguish SU2 and SO3|G380]] — The center computation distinguishes the groups even as abstract groups.
- [[06 - Representation Theory/Exercises/Exercise Rep33 - Cross Product su2 and so3 as Lie Algebras|Rep33]] — Artin's cross product model constructs the Lie algebra isomorphism in the counterexample.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA666 - A Nonclosed Image of a Matrix Lie Group Homomorphism|LA666]] — A homomorphism from a noncompact real line can have a nonclosed image in a torus.

## Notes

- **Source and proof.** The problem appears on printed p. 137 / PDF p. 147. The image and center arguments are independent. The proof imports Hall's integration and exponential generation results. Hall's proof of Proposition 1.15 uses the simple connectedness of $S^3$ as a topological input.
- **Role of the hypotheses.** Simple connectedness of $K$ supplies a global map into $G$. Compactness of $K$ makes its image closed. The example shows why one cannot infer a group isomorphism from an isomorphism of Lie algebras alone.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 5|Hall Chapter 5]]
