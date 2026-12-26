---
title: "Exercise Rep192: Closed Subgroups from Heisenberg Subalgebras"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
  - lie-algebras
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 5, Section 5.11, Exercise 10, printed p. 136, PDF p. 146"
source_refs:
  - "S10/ch-5/sec-11/ex-10"
created: 2026-12-26
---

# Exercise Rep192: Closed Subgroups from Heisenberg Subalgebras

## Problem Statement

> [!question] Original Chapter 5, Exercise 10
> Let $\mathfrak a$ be a subalgebra of the Lie algebra of the Heisenberg group. Show that $\exp(\mathfrak a)$ is a connected Lie subgroup of the Heisenberg group and that this subgroup is closed.

> [!info] The real Heisenberg group and Hall's subgroup convention
> Write $E_{ij}$ for the matrix units. Hall uses
> $$
> \mathfrak h=\{aE_{12}+bE_{13}+cE_{23}:a,b,c\in\mathbb R\},
> \qquad H=I+\mathfrak h
> $$
> [S10, §1.2.6, (1.13), printed pp. 11–12, PDF pp. 23–24, and §3.4, Proposition 3.26, (3.10), printed p. 59, PDF p. 71].
>
> For any subgroup $L$ of $H$, its Lie algebra consists of the $X\in\mathfrak h$ with $e^{tX}\in L$ for every real $t$. Hall calls $L$ a connected Lie subgroup if this set is a Lie subalgebra and every element of $L$ is a finite product of exponentials from it [S10, §5.9, Definitions 5.18–5.19, printed pp. 128–129, PDF pp. 138–139].

## Hints

> [!hint]- Hint 1
> What is the product of any three strictly upper triangular $3\times3$ matrices? Use the answer to compute $\exp X$ and its inverse map on $H$.

> [!hint]- Hint 2
> Compute the logarithm of $e^Xe^Y$ using that inverse. Which term needs closure of $\mathfrak a$ under brackets? Use the same inverse to test membership in $\exp(\mathfrak a)$.

## Solution

> [!success]- Solution
> ### Approach
> Use the polynomial logarithm as a global coordinate on $H$. It converts multiplication into a sum with a bracket correction and turns subgroup membership into a closed linear condition.
>
> ### Proof
> The only possibly nonzero entry of a product of two members of $\mathfrak h$ is the $(1,3)$ entry. Multiplication by a third member kills it. Hence for $X,N\in\mathfrak h$,
> $$
> e^X=I+X+\tfrac12X^2,\qquad
> \ell(I+N)=N-\tfrac12N^2.
> $$
> Since $(X+\tfrac12X^2)^2=X^2$ and $(N-\tfrac12N^2)^2=N^2$, substitution gives $\ell(e^X)=X$ and $e^{\ell(I+N)}=I+N$. Both maps are continuous polynomials.
>
> **Multiplication.** Set $L=\exp(\mathfrak a)$. For $X,Y\in\mathfrak a$ we have
> $$
> \begin{aligned}
> e^Xe^Y-I&=X+Y+\tfrac12 X^2+XY+\tfrac12 Y^2,\\
> (e^Xe^Y-I)^2&=(X+Y)^2,\\
> \ell(e^Xe^Y)&=X+Y+\tfrac12(XY-YX)\in\mathfrak a.
> \end{aligned}
> $$
> The last inclusion uses $[X,Y]\in\mathfrak a$. Thus $e^Xe^Y\in L$. The elements $I=e^0$ and $(e^X)^{-1}=e^{-X}$ also lie in $L$, so $L$ is a subgroup.
>
> **Lie algebra and connectedness.** If $X\in\mathfrak a$, then $tX\in\mathfrak a$ for every real $t$, so $X\in\operatorname{Lie}(L)$. Conversely, if $X\in\operatorname{Lie}(L)$, then $X\in\mathfrak h$ and $e^X\in L$, so $X=\ell(e^X)\in\mathfrak a$. Every element of $L$ is already a single exponential from this Lie algebra. This proves the conditions in Definition 5.19, and $t\mapsto e^{tX}$ gives a path from $I$ to $e^X$.
>
> **Closedness.** The linear subspace $\mathfrak a$ is closed in the finite-dimensional real vector space $\mathfrak h$. Its inverse image $L=\ell^{-1}(\mathfrak a)$ under the continuous map $\ell:H\to\mathfrak h$ is closed in $H$.

## Related Concepts

- [[01 - Group Theory/Concepts/Heisenberg Group|Heisenberg Group]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Subalgebras and Ideals|Subalgebras and Ideals]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms|Matrix Logarithms]]
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA687 - The Heisenberg Exponential is Bijective|LA687]] — The same polynomial inverse recovers the three coordinates of a Heisenberg logarithm.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA696 - Termination of the BCH Series for Strictly Upper Triangular Matrices|LA696]] — The vanishing of triple products here extends to products of $n$ strictly upper triangular matrices of size $n$.
- [[06 - Representation Theory/Exercises/Exercise Rep193 - Generating the Heisenberg Group from a Plane|Rep193]] — Dropping bracket closure lets products of exponentials generate a third direction.

## Notes

- **Source and proof.** Hall poses this exercise on printed p. 136 / PDF p. 146. The computation above independently derives the two-step product formula in this matrix model.
- **Why the inverse matters.** A continuous image of a closed subspace can fail to be closed. Here the global continuous logarithm makes the subgroup a preimage of a closed set.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 5|Hall Chapter 5]]
