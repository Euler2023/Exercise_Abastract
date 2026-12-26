---
title: "Exercise Rep185: Subrepresentations of Two Copies of an Irreducible"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 11, printed p. 106, PDF p. 117"
source_refs:
  - "S10/ch-4/sec-9/ex-11"
created: 2026-12-21
---

# Exercise Rep185: Subrepresentations of Two Copies of an Irreducible

## Problem Statement

> [!question] Original Chapter 4, Exercise 11
> Suppose that $V$ is an irreducible finite-dimensional representation of a group or Lie algebra over $\mathbb C$, and consider the associated representation $V\oplus V$. Show that every nontrivial invariant subspace $U$ of $V\oplus V$ is isomorphic to $V$ and is of the form
> $$
> U=\{(\lambda_1v,\lambda_2v)\mid v\in V\}
> $$
> for some constants $\lambda_1$ and $\lambda_2$, not both zero.

> [!info] The direct sum in Definition 4.12
> The same group or Lie algebra element $a$ acts on both coordinates by $a\cdot(v,w)=(a\cdot v,a\cdot w)$ [S10, §4.3.1, printed pp. 84–85, PDF pp. 95–96]. Here a *nontrivial* invariant subspace means $0\ne U\subsetneq V\oplus V$ [S10, Definition 4.2, printed p. 78, PDF p. 89].

## Hints

> [!hint]- Hint 1
> Project $U$ onto the first copy of $V$. Its image is invariant. Treat the case of zero image first.

> [!hint]- Hint 2
> If the first projection is onto, its kernel lies in the second copy of $V$. What would happen if the entire second copy lay in $U$?

> [!hint]- Hint 3
> Once the first projection is an isomorphism, write $U$ as the graph of an intertwiner $T:V\to V$. Consider an eigenspace of $T$ over $\mathbb C$.

## Solution

> [!success]- Solution
> ### Approach
> Separate the vertical copy from graphs of intertwiners and use a complex eigenvalue to show that each graph map is scalar.
>
> ### Proof
> Take $V\ne0$ throughout. Definition 4.1 explicitly requires $\dim V\ge1$ for a complex representation of a matrix Lie group [S10, §4.1, printed p. 77, PDF p. 88]. We use the same convention for irreducible Lie algebra representations. If one also allowed $V=0$, the requested implication would be vacuous and the parametrization below would fail, since every pair would give the zero subspace.
>
> Let $0\neq U\subsetneq V\oplus V$ be invariant. Write $p_i:U\to V$ for the restricted coordinate projections. The componentwise action gives $p_i(a\cdot u)=a\cdot p_i(u)$ for every group or Lie algebra element $a$. In particular, $p_1(U)$ is invariant, so it is either zero or all of $V$.
>
> If $p_1(U)=0$, then $U$ is a nonzero invariant subspace of $0\oplus V$. Irreducibility gives $U=0\oplus V$, corresponding to $(\lambda_1,\lambda_2)=(0,1)$.
>
> Suppose $p_1(U)=V$. The kernel $U\cap(0\oplus V)$ is invariant in $0\oplus V$. If it were nonzero, $U$ would contain $0\oplus V$. Then for each $v\in V$ we could choose $(v,w)\in U$ by surjectivity and subtract $(0,w)$ to obtain $(v,0)\in U$. This would give $U=V\oplus V$, contrary to properness. Thus $p_1$ is bijective.
>
> The inverse of $p_1$ intertwines the actions because applying $p_1$ to either $a\cdot p_1^{-1}(v)$ or $p_1^{-1}(a\cdot v)$ gives $a\cdot v$. Therefore $T=p_2p_1^{-1}$ intertwines $V$ with itself, and
> $$
> U=\{(v,Tv)\mid v\in V\}.
> $$
> Since $V$ is nonzero, finite-dimensional and complex, the fundamental theorem of algebra gives a root $\lambda$ of the characteristic polynomial of $T$. The nonzero eigenspace $\ker(T-\lambda I)$ is invariant because $T(a\cdot v)=a\cdot Tv$. Irreducibility makes that eigenspace all of $V$, so $T=\lambda I$. This gives the pair $(1,\lambda)$.
>
> Conversely, for any pair $(\lambda_1,\lambda_2)\neq(0,0)$, the map
> $$
> v\longmapsto(\lambda_1v,\lambda_2v)
> $$
> intertwines by linearity and is injective because one coefficient is nonzero. Its image is invariant and has dimension $\dim V$ strictly between $0$ and $2\dim V$. Thus every displayed subspace is isomorphic to $V$ as a representation.

## Related Concepts

- [[06 - Representation Theory/Concepts/Representation Theory|Schur's lemma and intertwining operators]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Lie algebra subrepresentations]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct sums]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|Matrix Centralizers and Similarity]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep184 - Direct Sum of Two Nonisomorphic Irreducibles|Rep184]] — For nonisomorphic irreducible summands, the off-diagonal intertwiners vanish.

## Notes

- **Source and proof.** The original exercise is from [S10, §4.9, printed p. 106, PDF p. 117]. The independent graph argument uses the fundamental theorem of algebra as an external input and proves the scalar conclusion of Schur's lemma [S10, Theorem 4.29, Point 2, printed p. 94, PDF p. 105].
- **Parameters.** Scaling both coefficients by the same nonzero scalar leaves the image unchanged. If $\lambda_1\neq0$, the subspace determines its graph map and hence the ratio $\lambda_2/\lambda_1$. The remaining subspace is the second summand. Thus the parameter space is the complex projective line $\mathbb P^1(\mathbb C)$.
- **Archive navigation.** [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]]
