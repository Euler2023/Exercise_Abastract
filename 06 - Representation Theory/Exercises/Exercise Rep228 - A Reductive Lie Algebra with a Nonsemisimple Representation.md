---
title: "Exercise Rep228: A Reductive Lie Algebra with a Nonsemisimple Representation"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - complete-reducibility
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 10, Section 10.9, Exercise 1, printed p. 305, PDF p. 311"
source_refs:
  - "S10/ch-10/sec-9/ex-1"
created: 2026-12-26
---

# Exercise Rep228: A Reductive Lie Algebra with a Nonsemisimple Representation

## Problem Statement

> [!question] Original Chapter 10, Exercise 1
> Suppose $\mathfrak g$ is a complex Lie algebra that is reductive (Definition 7.1) but not semisimple. Show that there exists a finite-dimensional representation of $\mathfrak g$ that is not completely reducible. (Compare Theorem 10.9 in the semisimple case.)

> [!info] The central summand
> Hall calls $\mathfrak g$ reductive if $\mathfrak g\cong\mathfrak k_{\mathbb C}$ for the Lie algebra $\mathfrak k$ of a compact matrix Lie group. A reductive algebra is semisimple exactly when its center is zero [S10, §7.1, Definition 7.1, printed pp. 169–170, PDF pp. 176–177]. Proposition 7.6 gives a Lie algebra direct sum
> $$
> \mathfrak g=\mathfrak g_1\oplus\mathfrak z,
> \qquad \mathfrak g_1\text{ semisimple},\quad \mathfrak z=Z(\mathfrak g)
> $$
> [S10, §7.1, printed p. 172, PDF p. 179].
>
> A finite-dimensional representation is completely reducible if it is isomorphic to a finite direct sum of irreducibles [S10, §4.4, Definition 4.23, printed p. 90, PDF p. 101]. Theorem 10.9 gives this property for every finite-dimensional representation of a complex semisimple Lie algebra [S10, §10.3, printed p. 275, PDF p. 281].

## Hints

> [!hint]- Hint 1
> Project onto the center. Which brackets must a representation of this abelian summand preserve?

> [!hint]- Hint 2
> On a two-dimensional space let one central element send $e_2$ to $e_1$ and kill $e_1$. Count the invariant lines.

## Solution

> [!success]- Solution
> ### Approach
> Map the nonzero central summand onto the span of one nilpotent Jordan block. Its kernel in the representation space is the only invariant line.
>
> ### Proof
> Definition 7.1 gives $\mathfrak z\ne 0$. Choose $0\ne Z_0\in\mathfrak z$ and extend it to a basis of $\mathfrak z$. Let $\ell$ be the coordinate functional for $Z_0$, so $\ell(Z_0)=1$. On $V=\mathbb C^2$ define
> $$
> N=\begin{pmatrix}0&1\\0&0\end{pmatrix},
> \qquad
> \pi(S+Z)=\ell(Z)N
> \quad(S\in\mathfrak g_1,\ Z\in\mathfrak z).
> $$
> The direct sum in Proposition 7.6 makes $\pi$ well defined and complex linear. For $X=S+Z$ and $X'=S'+Z'$ we have $[X,X']=[S,S']\in\mathfrak g_1$, so $\pi([X,X'])=0$. Also $[\pi(X),\pi(X')]=0$ because both operators are multiples of $N$. Thus $\pi$ is a representation.
>
> The line $L=\mathbb C e_1$ is invariant. If an invariant subspace $U$ contains $v=ae_1+be_2$ with $b\ne0$, it also contains
> $$
> \pi(Z_0)v=Nv=be_1.
> $$
> Then $e_1,v$ span $V$, so $U=V$. Hence $L$ is the unique nonzero proper invariant subspace. The representation is reducible, and a decomposition into irreducibles in dimension two would give two distinct invariant lines. This proves the required failure of complete reducibility.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras#Important Ideals|Important Ideals]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Semisimple and Simple|Semisimple and Simple Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Irreducibility and Complete Reducibility|Irreducibility and Complete Reducibility]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep180 - Invariant Subspaces of the Standard Heisenberg Representation|Rep180]] — The shear operators in the Heisenberg action likewise force every nonzero invariant subspace to contain the first coordinate line.
- [[06 - Representation Theory/Exercises/Exercise Rep229 - Simple Ideals from Complete Reducibility of the Adjoint Representation|Rep229]] — A zero center rules out the one-dimensional summands that could otherwise occur in a completely reducible adjoint representation.

## Notes

- **Source and proof.** Hall supplies the question. The construction is an independent derivation using Proposition 7.6. The invariant line calculation parallels Hall's shear group in Example 4.25 [S10, §4.4, printed p. 91, PDF p. 102].
- **Scope.** The same two-dimensional construction works for every complex Lie algebra with a nonzero linear functional vanishing on all brackets. Here the projection onto $\mathfrak z$ supplies such a functional.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 10|Hall Chapter 10]]
