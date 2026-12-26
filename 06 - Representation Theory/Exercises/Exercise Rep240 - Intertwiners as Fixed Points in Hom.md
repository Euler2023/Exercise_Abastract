---
title: "Exercise Rep240: Intertwiners as Fixed Points in Hom"
topic: representation-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - representation-theory
  - intertwiners
  - group-actions
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 12, Section 12.7, Exercise 3, printed p. 371, PDF p. 375"
source_refs:
  - "S10/ch-12/sec-7/ex-3"
created: 2026-12-26
---

# Exercise Rep240: Intertwiners as Fixed Points in Hom

## Problem Statement

> [!question] Original Chapter 12, Exercise 3
> Suppose $(\Pi,V)$ and $(\Sigma,W)$ are representations of a group $G$, and let $\operatorname{Hom}(V,W)$ denote the space of all linear maps from $V$ to $W$. Let $G$ act on $\operatorname{Hom}(V,W)$ by
> $$
> g\cdot A=\Sigma(g)A\Pi(g)^{-1},
> \tag{12.25}
> $$
> for all $g\in G$ and $A\in\operatorname{Hom}(W,V)$. Show that $A$ is an intertwining map of $V$ to $W$ if and only if $g\cdot A=A$ for all $g\in G$.

> [!warning] Source issue — the direction of the map
> The line after (12.25) prints $A\in\operatorname{Hom}(W,V)$ [S10, §12.7, printed p. 371, PDF p. 375]. It should read **$A\in\operatorname{Hom}(V,W)$**. Reading the composition from right to left gives
> $$
> V\xrightarrow{\Pi(g)^{-1}}V\xrightarrow{A}W\xrightarrow{\Sigma(g)}W.
> $$
> This direction agrees with both the opening sentence and the proof of Theorem 12.15, where Hall writes $\operatorname{End}(V,W)$ for the space of maps from $V$ to $W$ and refers the fixed-point assertion to this exercise [S10, §12.3, printed p. 356, PDF p. 360].

> [!info] Intertwining maps
> For matrix Lie group representations, Definition 4.3 requires a linear map $A:V\to W$ to satisfy $A(\Pi(g)v)=\Sigma(g)A(v)$ for every $g\in G$ and $v\in V$ [S10, §4.1, printed p. 78, PDF p. 89]. The same identity defines an intertwiner for any group acting linearly on two spaces over the same field.

## Hints

> [!hint]- Hint 1
> For fixed $g$, write the intertwining identity as an equality of maps. Which factor acts on the input of $A$?

> [!hint]- Hint 2
> Start with $g\cdot A=A$ and compose both sides on the right with $\Pi(g)$. Which map must be invertible for this step to be reversible?

## Solution

> [!success]- Solution
> ### Approach
> The action changes the output by $\Sigma(g)$ and precomposes the input with $\Pi(g)^{-1}$. Undo the precomposition to obtain exactly the intertwining identity.
>
> ### Proof
> Take $A:V\to W$ as in the corrected statement. Composition with fixed linear maps is linear in $A$, and the identity element acts as the identity. For $g,h\in G$,
> $$
> \begin{aligned}
> g\cdot(h\cdot A)
> &=\Sigma(g)\Sigma(h)A\Pi(h)^{-1}\Pi(g)^{-1}\\
> &=\Sigma(gh)A\Pi(gh)^{-1}=(gh)\cdot A.
> \end{aligned}
> $$
> Here the reversed order of the inverses follows from $\Pi(gh)=\Pi(g)\Pi(h)$. This proves that (12.25) is a linear left action.
>
> For each $g$ we may compose on the right with $\Pi(g)$ and reverse the operation by composing with $\Pi(g)^{-1}$. Hence
> $$
> \begin{aligned}
> g\cdot A=A
> &\iff \Sigma(g)A\Pi(g)^{-1}=A\\
> &\iff \Sigma(g)A=A\Pi(g)\\
> &\iff \Sigma(g)A(v)=A(\Pi(g)v)\quad\text{for every }v\in V.
> \end{aligned}
> $$
> Requiring this for every $g\in G$ proves both implications. In particular the fixed space is exactly the space of intertwiners,
> $$
> \operatorname{Hom}(V,W)^G=\operatorname{Hom}_G(V,W).
> $$

## Related Concepts

- [[06 - Representation Theory/Concepts/Representation Theory#Morphisms|Intertwining Operators]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Space of Linear Transformations|Space of Linear Transformations]]
- [[04 - Linear Algebra and Modules/Concepts/Hom Functor#Functorial Properties|Precomposition and Postcomposition]]
- [[01 - Group Theory/Concepts/Group Actions#Definition|Group Actions]]
- [[06 - Representation Theory/Concepts/Characters#Compact Groups and Matrix Entries|Character Orthogonality and Matrix Entries]]
- [[06 - Representation Theory/Concepts/Representation Theory#Haar Averaging|Haar Averaging]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep90 - Averaging an Intertwiner from the Sign Representation|Rep90]] — Artin's signed average produces a fixed map from the sign representation to a three-dimensional representation of $S_3$.
- [[06 - Representation Theory/Exercises/Exercise Rep176 - Intertwiners for Connected Matrix Lie Groups|Rep176]] — Connectedness allows the same intertwining condition to be tested on the associated Lie algebra.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA714 - The Equivariant Isomorphism from the Dual Tensor Product to Hom|LA714]] — The action in (12.25) corresponds to the diagonal action on $V^*\otimes W$ in finite dimensions.
- [[06 - Representation Theory/Exercises/Exercise Rep241 - Orthogonality of Matrix Entries of Inequivalent Irreducibles|Rep241]] — For nonisomorphic irreducibles this fixed space vanishes, forcing the averaged tensor action to be zero.

## Notes

- **Source and proof.** The independent proof uses the corrected domain and the representation laws. Theorem 12.15 uses this identification, so its conclusion plays no role in the proof.
- **Scope.** The argument works for arbitrary groups with no dimension restriction. The map $A$ may have a kernel and the two spaces may have different dimensions. For maps $B:W\to V$, the corresponding action would be $g\cdot B=\Pi(g)B\Sigma(g)^{-1}$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 12|Hall Chapter 12]]
