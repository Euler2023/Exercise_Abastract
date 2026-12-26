---
title: "Exercise Rep191: Uniqueness of the Universal Cover over a Matrix Lie Group"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 5, Section 5.11, Exercise 9, printed p. 136, PDF p. 146"
source_refs:
  - "S10/ch-5/sec-11/ex-9"
created: 2026-12-26
---

# Exercise Rep191: Uniqueness of the Universal Cover over a Matrix Lie Group

## Problem Statement

> [!question] Original Chapter 5, Exercise 9
> Prove the uniqueness of the universal cover, as stated in Proposition 5.13.

> [!info] Definition 5.12 and Proposition 5.13
> Let $G$ be a connected matrix Lie group with Lie algebra $\mathfrak g$. For $i=1,2$, let $H_i$ be a simply connected matrix Lie group and $\Phi_i:H_i\to G$ a Lie group homomorphism whose associated map $\phi_i:\mathfrak h_i\to\mathfrak g$ is a Lie algebra isomorphism. The pairs $(H_i,\Phi_i)$ are universal covers of $G$. Proposition 5.13 asserts that there exists a Lie group isomorphism $\Psi:H_1\to H_2$ satisfying
> $$
> \Phi_2\circ\Psi=\Phi_1.
> $$
> [S10, §5.8, printed p. 126, PDF p. 136]. Hall assigns the proof to this exercise.

> [!info] Integration of a Lie algebra homomorphism
> For matrix Lie groups $K,L$ with $K$ simply connected, Theorem 5.6 gives a unique Lie group homomorphism $F:K\to L$ for each Lie algebra homomorphism $\alpha:\mathfrak k\to\mathfrak l$ such that $F(e^X)=e^{\alpha(X)}$ for all $X\in\mathfrak k$ [S10, §5.7, printed p. 119, PDF p. 129].

## Hints

> [!hint]- Hint 1
> What must the differential $\psi:\mathfrak h_1\to\mathfrak h_2$ satisfy if the two projections to $G$ are to agree?

> [!hint]- Hint 2
> Integrate $\psi$ and $\psi^{-1}$ separately. Compare each composite with the identity by testing it on exponentials and invoking uniqueness in Theorem 5.6.

## Solution

> [!success]- Solution
> ### Approach
> The two projections identify both Lie algebras with $\mathfrak g$. Integrate the resulting identification in both directions and use uniqueness of integration to compare the projections.
>
> ### Proof
> Define inverse Lie algebra isomorphisms
> $$
> \psi=\phi_2^{-1}\circ\phi_1:\mathfrak h_1\longrightarrow\mathfrak h_2,
> \qquad
> \theta=\phi_1^{-1}\circ\phi_2:\mathfrak h_2\longrightarrow\mathfrak h_1.
> $$
> Both $H_1$ and $H_2$ are simply connected. Applying Theorem 5.6 first with source $H_1$ and then with source $H_2$ gives homomorphisms $\Psi:H_1\to H_2$ and $\Theta:H_2\to H_1$ satisfying
> $$
> \Psi(e^X)=e^{\psi(X)},\qquad
> \Theta(e^Y)=e^{\theta(Y)}
> \quad (X\in\mathfrak h_1,\ Y\in\mathfrak h_2).
> $$
> Hence
> $$
> (\Theta\circ\Psi)(e^X)=e^{\theta(\psi(X))}=e^X,\qquad
> (\Psi\circ\Theta)(e^Y)=e^{\psi(\theta(Y))}=e^Y.
> $$
> Each composite and the corresponding identity map integrate the same identity Lie algebra map. Uniqueness in Theorem 5.6 gives $\Theta\circ\Psi=\mathrm{id}_{H_1}$ and $\Psi\circ\Theta=\mathrm{id}_{H_2}$. Thus $\Psi$ is a Lie group isomorphism.
>
> For $X\in\mathfrak h_1$, Theorem 3.28, equation (3.11) [S10, §3.5, printed p. 60, PDF p. 72], gives
> $$
> (\Phi_2\circ\Psi)(e^X)
> =\Phi_2(e^{\psi(X)})
> =e^{\phi_2(\psi(X))}
> =e^{\phi_1(X)}
> =\Phi_1(e^X).
> $$
> Both maps from $H_1$ to $G$ integrate $\phi_1$. A further application of uniqueness gives $\Phi_2\circ\Psi=\Phi_1$, as required.
>
> **Uniqueness of the comparison map.** Suppose a Lie group homomorphism $F:H_1\to H_2$ satisfies $\Phi_2\circ F=\Phi_1$. Write $\eta$ for its associated Lie algebra map. Applying (3.11) along $e^{tX}$ gives
> $$
> e^{t\phi_2(\eta(X))}=e^{t\phi_1(X)}
> \qquad(t\in\mathbb R).
> $$
> Differentiation at $t=0$ yields $\phi_2\eta(X)=\phi_1(X)$. Thus $\eta=\psi$ and Theorem 5.6 forces $F=\Psi$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Homomorphisms|Lie group homomorphisms]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]]
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep171 - Lie Group Isomorphisms Induce Lie Algebra Isomorphisms|Rep171]] — Differentiating inverse group maps gives inverse Lie algebra maps, whereas simple connectedness here allows integration in the opposite direction.
- [[06 - Representation Theory/Exercises/Exercise Rep189 - Multiplicativity of the Path Extension|Rep189]] — The path construction supplies the multiplicativity step in Hall's proof of the integration theorem.
- [[06 - Representation Theory/Exercises/Exercise Rep190 - Surjectivity of the Universal Covering Map|Rep190]] — Each projection is surjective, but the inverse used to construct $\psi$ is the inverse of the Lie algebra map.

## Notes

- **Proof scope.** This independent proof of the exercise on printed p. 136 / PDF p. 146 follows the inverse-map method of Corollary 5.7 [S10, §5.7, printed p. 119, PDF p. 129]. The last paragraph also proves that the isomorphism over $G$ is unique, a strengthening of the printed existence statement.
- **Existence boundary.** The argument assumes both covers exist in the class of matrix Lie groups. It requires simple connectedness of both $H_i$ and only connectedness of the base $G$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 5|Hall Chapter 5]]
