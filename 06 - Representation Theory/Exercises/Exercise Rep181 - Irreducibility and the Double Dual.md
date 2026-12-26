---
title: "Exercise Rep181: Irreducibility and the Double Dual"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 6, printed p. 105, PDF p. 116"
source_refs:
  - "S10/ch-4/sec-9/ex-6"
created: 2026-12-21
---

# Exercise Rep181: Irreducibility and the Double Dual

## Problem Statement

> [!question] Original Chapter 4, Exercise 6
> Prove Proposition 4.22.

> [!info] Proposition 4.22 and the dual actions
> For a finite-dimensional representation $\Pi$ of a matrix Lie group $G$ on $V$, prove both claims.
> 1. $\Pi^*$ is irreducible if and only if $\Pi$ is irreducible.
> 2. $(\Pi^*)^*$ is isomorphic to $\Pi$.
>
> Prove the same claims for a finite-dimensional Lie algebra representation $\pi$. With $V^*$ the linear dual over the scalar field of $V$, Hall's two actions are
> $$
> (\Pi^*(g)\phi)(v)=\phi(\Pi(g^{-1})v),\qquad
> (\pi^*(X)\phi)(v)=-\phi(\pi(X)v).
> $$
> [S10, Definition 4.21, (4.9)–(4.10), and Proposition 4.22, printed p. 90, PDF p. 101.]

> [!info] Appendix A.7 in the printed hint
> For a finite-dimensional complex vector space $V$, the linear dual $V^*$ has the same dimension as $V$. Evaluation defines the canonical isomorphism $V\to V^{**}$ by $v\mapsto(\phi\mapsto\phi(v))$. The annihilator of $W\subseteq V$ is denoted by $W^\wedge$ in Hall and by $W^\circ$ below. It satisfies
> $$
> W^\circ=\{\phi\in V^*:\phi|_W=0\},\qquad
> \dim W+\dim W^\circ=\dim V.
> $$
> Taking annihilators gives a bijection between the subspaces of $V$ and those of $V^*$ [S10, §A.7, printed p. 416, PDF p. 420]. The solution proves these facts over both scalar fields.

## Hints

> [!hint]- Printed hint
> There is a one-to-one correspondence between subspaces of $V$ and subspaces of $V^*$ as follows: For any subspace $W$ of $V$, the *annihilator* of $W$ is the subspace of all $\phi$ in $V^*$ such that $\phi$ is zero on $W$. See Sect. A.7.

> [!hint]- Hint 1
> Extend a basis of $W$ to a basis of $V$. Which members of the dual basis span the annihilator $W^\circ$?

> [!hint]- Hint 2
> Evaluate a transformed functional on $w\in W$. For the reverse implication, start from a subspace $U\subset V^*$ and take the common kernel of all its functionals.

> [!hint]- Hint 3
> The evaluation map sends $v$ to the functional on $V^*$ taking $\phi$ to $\phi(v)$. Apply the dual action twice before comparing the two sides of the intertwining identity.

## Solution

> [!success]- Solution
> ### Approach
> Transfer invariant subspaces by annihilators and check on functionals that evaluation intertwines the original and double-dual actions.
>
> ### Proof
> **The annihilator correspondence.** Work over the scalar field $F=\mathbb R$ or $\mathbb C$ of $V$. For $W\subseteq V$ and $U\subseteq V^*$ define
> $$
> \begin{aligned}
> W^\circ&=\{\phi\in V^*:\phi(w)=0\ \text{for all }w\in W\},\\
> U_\circ&=\{v\in V:\phi(v)=0\ \text{for all }\phi\in U\}.
> \end{aligned}
> $$
> If $\dim V=n$ and $\dim W=r$, extend a basis $v_1,\ldots,v_r$ of $W$ to a basis of $V$. A functional vanishes on $W$ exactly when its first $r$ dual-basis coefficients vanish. Thus $\dim W^\circ=n-r$.
>
> For the other dimension count, let $J:V\to V^{**}$ send $v$ to evaluation at $v$, so $J(v)(\phi)=\phi(v)$. This linear map sends any basis to the basis dual to its dual basis, since $J(v_j)(v^k)=\delta_{jk}$. Thus $J$ is an isomorphism of vector spaces. Under $J$, $U_\circ$ corresponds to the annihilator of $U$ in $V^{**}$, so $\dim U_\circ=n-\dim U$. The inclusions $W\subseteq(W^\circ)_\circ$ and $U\subseteq(U_\circ)^\circ$ are therefore equalities by dimension. In particular the correspondence takes nonzero proper subspaces to nonzero proper subspaces in both directions.
>
> **Invariance.** If $W$ is invariant, $\phi\in W^\circ$ and $w\in W$, then in the group and Lie algebra cases, respectively,
> $$
> (\Pi^*(g)\phi)(w)=\phi(\Pi(g^{-1})w)=0,\qquad
> (\pi^*(X)\phi)(w)=-\phi(\pi(X)w)=0.
> $$
> Hence $W^\circ$ is invariant. Conversely, let $U$ be invariant under the dual action and take $v\in U_\circ$. For every $\phi\in U$ we have, respectively,
> $$
> \phi(\Pi(g)v)=(\Pi^*(g^{-1})\phi)(v)=0,\qquad
> \phi(\pi(X)v)=-(\pi^*(X)\phi)(v)=0.
> $$
> Thus $U_\circ$ is invariant. A nonzero proper invariant subspace exists on one side exactly when it exists on the other. This proves (1).
>
> **Equivariance of evaluation.** In the group case the two inversions cancel. For all $\phi\in V^*$,
> $$
> \begin{aligned}
> ((\Pi^*)^*(g)J(v))(\phi)
> &=J(v)(\Pi^*(g^{-1})\phi)\\
> &=\phi(\Pi(g)v)=J(\Pi(g)v)(\phi).
> \end{aligned}
> $$
> In the Lie algebra case the two minus signs cancel.
> $$
> \begin{aligned}
> ((\pi^*)^*(X)J(v))(\phi)
> &=-J(v)(\pi^*(X)\phi)\\
> &=\phi(\pi(X)v)=J(\pi(X)v)(\phi).
> \end{aligned}
> $$
> Equality on every $\phi$ gives the required intertwining identities. Since $J$ is bijective, this proves (2) in both cases.

## Related Concepts

- [[06 - Representation Theory/Concepts/Representation Theory|Invariant Subspaces and Intertwiners]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Dual Lie Algebra Representations]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Dual Bases]]
- [[04 - Linear Algebra and Modules/Concepts/Hom Functor|Linear Duals]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep198 - Weights of a Dual sl3 Representation|Rep198]] — Evaluating the dual Lie algebra action on a weight basis negates each weight and preserves its multiplicity.
- [[06 - Representation Theory/Exercises/Exercise Rep233 - Highest Weights of Dual Representations|Rep233]] — The annihilator argument proves irreducibility of the dual before its highest weight is identified.

## Notes

- **Source status.** Hall assigns Proposition 4.22 to Exercise 6 and supplies the annihilator hint [S10, printed pp. 90, 105, PDF pp. 101, 116]. The proof above is an independent derivation, including the finite-dimensional annihilator correspondence.
- **Duality convention.** The dual uses linear functionals even over $\mathbb C$. No inner product or complex conjugation enters. The isomorphism $J$ is independent of the basis used to check its bijectivity.
- **Archive navigation.** [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]].
