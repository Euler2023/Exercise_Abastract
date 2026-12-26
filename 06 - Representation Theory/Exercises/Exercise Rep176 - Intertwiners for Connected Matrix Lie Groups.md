---
title: "Exercise Rep176: Intertwiners for Connected Matrix Lie Groups"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-theory
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 1, printed p. 105, PDF p. 116"
source_refs:
  - "S10/ch-4/sec-9/ex-1"
created: 2026-12-21
---

# Exercise Rep176: Intertwiners for Connected Matrix Lie Groups

## Problem Statement

> [!question] Original Chapter 4, Exercise 1
> Prove Point 2 of Proposition 4.5.

> [!info] Proposition 4.5, Point 2
> Let $G$ be a connected matrix Lie group, let $\Pi_1$ and $\Pi_2$ be representations of $G$, and let $\pi_1$ and $\pi_2$ be the associated Lie algebra representations. Then $\pi_1$ and $\pi_2$ are isomorphic if and only if $\Pi_1$ and $\Pi_2$ are isomorphic.
>
> [S10, §4.1, printed p. 79, PDF p. 90]. Work with finite-dimensional representations on $V_1$ and $V_2$ over the same field, $\mathbb R$ or $\mathbb C$.

## Hints

> [!hint]- Hint 1
> Keep a single linear map $T:V_1\to V_2$ fixed. Which identity does it satisfy if it intertwines the group actions? Evaluate that identity on $e^{tX}$.

> [!hint]- Hint 2
> In the reverse direction, pass from $T\pi_1(X)=\pi_2(X)T$ to powers, then to the exponential series. Connectedness enters when you pass from exponentials to arbitrary elements of $G$.

## Solution

> [!success]- Solution
> ### Approach
> Differentiate an intertwiner along one-parameter subgroups and reverse the argument by expressing each element of the connected group as a product of exponentials.
>
> ### Proof
> We prove that the same maps intertwine the two group actions and the two Lie algebra actions. Write $\mathfrak g$ for the Lie algebra of $G$. By Hall's Proposition 4.4 [S10, §4.1, printed p. 79, PDF p. 90], the associated representations satisfy
> $$
> \Pi_j(e^{tX})=e^{t\pi_j(X)}
> \qquad (X\in\mathfrak g,\ t\in\mathbb R,\ j=1,2).
> $$
>
> Suppose $T\Pi_1(A)=\Pi_2(A)T$ for every $A\in G$. Taking $A=e^{tX}$ gives
> $$
> T e^{t\pi_1(X)}=e^{t\pi_2(X)}T.
> $$
> Differentiating at $t=0$ gives $T\pi_1(X)=\pi_2(X)T$ for every $X\in\mathfrak g$.
>
> Conversely, assume this last identity. For every $r\geq 0$ we have $T\pi_1(X)^r=\pi_2(X)^rT$. This holds for $r=0$, and multiplication on the right by $\pi_1(X)$ followed by the intertwining identity proves the next case. Summing the absolutely convergent exponential series gives
> $$
> T\Pi_1(e^X)=Te^{\pi_1(X)}=e^{\pi_2(X)}T=\Pi_2(e^X)T.
> $$
> Since $G$ is connected, Hall's Corollary 3.47 [S10, §3.8, printed pp. 71–72, PDF pp. 83–84] gives $A=e^{X_1}\cdots e^{X_m}$ for each $A\in G$, with $X_j\in\mathfrak g$. Moving $T$ through these factors in order yields
> $$
> T\Pi_1(A)=\Pi_2(e^{X_1})\cdots\Pi_2(e^{X_m})T=\Pi_2(A)T.
> $$
> In particular, an invertible $T$ intertwines one pair exactly when it intertwines the other. This proves both directions by Definition 4.3 [S10, §4.1, printed pp. 78–79, PDF pp. 89–90].

## Related Concepts

- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep190 - Surjectivity of the Universal Covering Map|Rep190]] — Factoring each target element into exponentials lets one lift it through a Lie algebra isomorphism.
- [[06 - Representation Theory/Exercises/Exercise Rep240 - Intertwiners as Fixed Points in Hom|Rep240]] — The intertwiners form the fixed subspace of the induced action on $\operatorname{Hom}(V_1,V_2)$.

## Notes

- Hall proves Point 1 and leaves Point 2 to Exercise 1 [S10, printed p. 80, PDF p. 91]. The argument above is an independent derivation using Proposition 4.4 and Corollary 3.47.
- Connectedness is essential for the converse. On the discrete matrix group $\{1,-1\}$, the trivial and sign representations on $\mathbb R$ have identical differentials because the Lie algebra is zero. At $-1$ a group intertwiner would satisfy $T=-T$, forcing $T=0$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]]
