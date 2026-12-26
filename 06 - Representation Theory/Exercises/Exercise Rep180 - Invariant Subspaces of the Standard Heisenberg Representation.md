---
title: "Exercise Rep180: Invariant Subspaces of the Standard Heisenberg Representation"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 5, printed p. 105, PDF p. 116"
source_refs:
  - "S10/ch-4/sec-9/ex-5"
created: 2026-12-21
---

# Exercise Rep180: Invariant Subspaces of the Standard Heisenberg Representation

## Problem Statement

> [!question] Original Chapter 4, Exercise 5
> Consider the standard representation of the Heisenberg group, acting on $\mathbb C^3$. Determine all subspaces of $\mathbb C^3$ which are invariant under the action of the Heisenberg group. Is this representation completely reducible?

> [!info] The action
> Hall's Heisenberg group consists of the real matrices
> $$
> h(a,b,c)=\begin{pmatrix}1&a&b\\0&1&c\\0&0&1\end{pmatrix},
> \qquad a,b,c\in\mathbb R.
> $$
> Each acts on complex column vectors by left multiplication. We seek **complex** subspaces [S10, §1.2.6, (1.13), printed pp. 11–12, PDF pp. 23–24, and §§4.1–4.2, printed pp. 78, 81, PDF pp. 89, 92].
>
> A finite-dimensional representation is completely reducible if it is isomorphic to a finite direct sum of irreducible representations [S10, Definition 4.23, printed p. 90, PDF p. 101].

## Hints

> [!hint]- Hint 1
> If $v$ lies in an invariant subspace $W$, so does $hv-v$. Vary one of $a,b,c$ at a time.

> [!hint]- Hint 2
> Choose a vector in $W$ whose last nonzero coordinate occurs as far to the right as possible. Which earlier basis vectors must also lie in $W$?

> [!hint]- Hint 3
> A decomposition into irreducibles would give invariant summands with zero pairwise intersections. Compare this with the list of invariant subspaces.

## Solution

> [!success]- Solution
> ### Approach
> Use elementary shears to recover a coordinate flag from any invariant subspace and test whether its nonzero members can be complementary.
>
> ### Proof
> Write $e_1,e_2,e_3$ for the standard basis. For $v=(x,y,z)^t\in W$, invariance and linearity give
> $$
> h(a,b,c)v-v=(ay+bz)e_1+cz e_2\in W.
> $$
> Setting one parameter equal to $1$ and the other two to $0$ yields $ye_1,ze_1,ze_2\in W$ separately.
>
> - If some $v\in W$ has $z\ne0$, then $e_1,e_2\in W$ by complex linearity. Hence $e_3=(v-xe_1-ye_2)/z\in W$, so $W=\mathbb C^3$.
> - Otherwise $W\subseteq\mathbb Ce_1+\mathbb Ce_2$. If some $v\in W$ has $y\ne0$, then $e_1\in W$ and $e_2=(v-xe_1)/y\in W$, giving the entire plane.
> - If $y=z=0$ for every vector in $W$, then $W$ is zero or the line $\mathbb Ce_1$.
>
> Conversely, the action fixes $e_1$ and sends $e_2$ to $e_2+ae_1$. Thus all four members of the following chain are invariant, and the cases above exhaust the possibilities.
> $$
> 0\subsetneq\mathbb Ce_1
> \subsetneq\operatorname{span}_{\mathbb C}\{e_1,e_2\}
> \subsetneq\mathbb C^3.
> $$
> In particular the representation is reducible. If it were completely reducible, an isomorphism from a direct sum of irreducibles would carry at least two nonzero summands to invariant subspaces with zero intersection. Every nonzero invariant subspace contains $e_1$, which rules this out. The representation is **not completely reducible**.

## Related Concepts

- [[01 - Group Theory/Concepts/Heisenberg Group|Heisenberg Group]]
- [[06 - Representation Theory/Concepts/Representation Theory|Subrepresentations and Irreducibility]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Standard Basis and Coordinates]]
- [[04 - Linear Algebra and Modules/Concepts/Subspaces|Subspaces]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep228 - A Reductive Lie Algebra with a Nonsemisimple Representation|Rep228]] — A single nilpotent operator likewise forces every nonzero invariant subspace to contain the first coordinate line, precluding an invariant complement.

## Notes

- **Source status.** Hall states Exercise 5 on printed p. 105 / PDF p. 116. The subspace classification and proof are independent.
- **Why the flag does not split.** The group acts trivially on each successive one-dimensional quotient, since $he_j-e_j$ is a combination of earlier basis vectors. An invariant complement to the first line would have to be an invariant plane, and the only such plane already contains the line.
- **Archive navigation.** [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]].
