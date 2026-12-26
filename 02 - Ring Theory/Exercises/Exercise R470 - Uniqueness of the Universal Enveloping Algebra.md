---
title: "Exercise R470: Uniqueness of the Universal Enveloping Algebra"
topic: ring-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - ring-theory
  - universal-property
  - lie-algebras
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 9, Section 9.8, Exercise 1, printed p. 264, PDF p. 271"
source_refs:
  - "S10/ch-9/sec-8/ex-1"
created: 2026-12-26
---

# Exercise R470: Uniqueness of the Universal Enveloping Algebra

## Problem Statement

> [!question] Original Chapter 9, Exercise 1
> Suppose $(i,U(\mathfrak g))$ and $(i',U'(\mathfrak g))$ are algebras as in Theorem 9.7. Show that there is an isomorphism $\Phi:U(\mathfrak g)\to U'(\mathfrak g)$ such that $\Phi(1)=1$ and such that
> $$
> \Phi(i(X))=i'(X)
> $$
> for all $X\in\mathfrak g$.

> [!info] Theorem 9.7 — the universal property
> For a Lie algebra $\mathfrak g$ over a field $F$, Hall constructs a unital associative $F$-algebra $U$ and a linear map $i:\mathfrak g\to U$ with three properties [S10, §9.3, Theorem 9.7(1)–(3) and (9.4), printed p. 247, PDF p. 254].
>
> 1. The map $i$ satisfies $i([X,Y])=i(X)i(Y)-i(Y)i(X)$.
> 2. The image $i(\mathfrak g)$ generates $U$ as a unital algebra.
> 3. If $\mathcal A$ is a unital associative $F$-algebra and $j:\mathfrak g\to\mathcal A$ is linear and satisfies the same commutator identity, there is a unique unital algebra homomorphism $f:U\to\mathcal A$ with $f\circ i=j$.
>
> Hall uses the order $(U,i)$ immediately after the theorem. The exercise lists the structure map first.

## Hints

> [!hint]- Hint 1
> Think of the second enveloping algebra as a target algebra. Which map from $\mathfrak g$ into this target already respects brackets?

> [!hint]- Printed hint
> Use the defining property of $U(\mathfrak g)$ to construct $\Phi$.

> [!hint]- Hint 2
> Reverse the roles of the two pairs. Compare each composite with the identity by specifying the same target map $j$ in Theorem 9.7(3).

## Solution

> [!success]- Solution
> ### Approach
> Extend each structure map through the other universal pair. Uniqueness of extension then forces the two composites to be identities.
>
> ### Proof
> Write $U=U(\mathfrak g)$ and $U'=U'(\mathfrak g)$. By property (1) for $i'$,
> $$
> i'([X,Y])=i'(X)i'(Y)-i'(Y)i'(X).
> $$
> Thus we may apply property (3) for $(i,U)$ with $\mathcal A=U'$ and $j=i'$. It produces a unique algebra homomorphism $\Phi:U\to U'$ satisfying $\Phi(1_U)=1_{U'}$ and $\Phi\circ i=i'$.
>
> Since $i$ also satisfies (1), property (3) for $(i',U')$ gives a unital algebra homomorphism $\Psi:U'\to U$ with $\Psi\circ i'=i$. The composites satisfy
> $$
> \begin{aligned}
> (\Psi\circ\Phi)\circ i&=\Psi\circ i'=i=\operatorname{id}_U\circ i,\\
> (\Phi\circ\Psi)\circ i'&=\Phi\circ i=i'=\operatorname{id}_{U'}\circ i'.
> \end{aligned}
> $$
> Both maps compared in the first line are unital endomorphisms of $U$. Applying uniqueness in (3) with $\mathcal A=U$ and $j=i$ gives $\Psi\circ\Phi=\operatorname{id}_U$. The second line gives $\Phi\circ\Psi=\operatorname{id}_{U'}$ by the same uniqueness for $U'$ with $j=i'$. Hence $\Phi$ is an isomorphism with inverse $\Psi$, uniquely determined by the required conditions.

## Related Concepts

- [[02 - Ring Theory/Concepts/Ring Homomorphisms#Definition|Unital Ring Homomorphisms]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Homomorphisms|Lie Algebra Homomorphisms]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Universal Enveloping Algebra|Universal Enveloping Algebra]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA692 - Existence and Uniqueness of Tensor Products|LA692]] — Two universal bilinear maps give inverse comparison maps by the same two applications of uniqueness.
- [[06 - Representation Theory/Exercises/Exercise Rep191 - Uniqueness of the Universal Cover over a Matrix Lie Group|Rep191]] — Uniqueness of integration forces both comparison maps of universal covers to be inverses.
- [[02 - Ring Theory/Exercises/Exercise R471 - Injectivity of the Canonical Map for Matrix Lie Algebras|R471]] — A faithful matrix inclusion supplies a target for the same extension property without requiring a second universal pair.

## Notes

- **Source and proof.** Hall states the canonical isomorphism and assigns its proof to this exercise in the unnumbered discussion after Theorem 9.7 [S10, §9.3, printed p. 248, PDF p. 255]. The proof here independently follows the printed hint. It uses neither PBW nor injectivity of the structure maps.
- **What is unique?** The choice of the map on $\mathfrak g$ matters. For a one-dimensional abelian Lie algebra $FX$, the polynomial algebra $F[t]$ with $i(X)=t$ has the universal property because evaluation at any single element of a unital algebra is a unique unital extension. The automorphism $t\mapsto t+1$ has inverse $t\mapsto t-1$, but it fails to fix $i(X)$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 9|Hall Chapter 9]]
