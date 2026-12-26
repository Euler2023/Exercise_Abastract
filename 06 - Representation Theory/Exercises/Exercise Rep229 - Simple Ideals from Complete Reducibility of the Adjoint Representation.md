---
title: "Exercise Rep229: Simple Ideals from Complete Reducibility of the Adjoint Representation"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - complete-reducibility
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 10, Section 10.9, Exercise 2, printed p. 305, PDF p. 311"
source_refs:
  - "S10/ch-10/sec-9/ex-2"
created: 2026-12-26
---

# Exercise Rep229: Simple Ideals from Complete Reducibility of the Adjoint Representation

## Problem Statement

> [!question] Original Chapter 10, Exercise 2
> Suppose $\mathfrak g$ is a complex semisimple Lie algebra with the property that every finite-dimensional representation of $\mathfrak g$ is completely reducible. Show that $\mathfrak g$ decomposes as a direct sum of simple algebras.

> [!info] The two kinds of direct sum
> The adjoint action $\operatorname{ad}_X(Y)=[X,Y]$ is a Lie algebra representation. A Lie algebra direct sum requires both a vector space direct sum and vanishing brackets between distinct summands [S10, §3.1, Proposition 3.8 and Definition 3.9, printed pp. 51–52, PDF pp. 63–64]. Complete reducibility gives a representation isomorphic to a finite direct sum of irreducibles [S10, §4.4, Definition 4.23, printed p. 90, PDF p. 101].
>
> Hall calls a Lie algebra simple if its only ideals are zero and itself and its dimension is at least two [S10, §3.2, Definition 3.11, printed p. 53, PDF p. 65]. A complex semisimple Lie algebra in Hall's sense is reductive with zero center [S10, §7.1, Definition 7.1, printed pp. 169–170, PDF pp. 176–177].

## Hints

> [!hint]- Printed hint
> Consider the adjoint representation of $\mathfrak g$.

> [!hint]- Hint 1
> Translate invariance under every $\operatorname{ad}_X$ into a bracket inclusion. Where must the bracket of vectors from two different summands lie?

> [!hint]- Hint 2
> Given an ideal of one summand, check its invariance under the other summands. Where would a one-dimensional summand lie?

## Solution

> [!success]- Solution
> ### Approach
> Decompose the adjoint module using the given hypothesis. Once distinct summands commute, each ideal of a summand is invariant under the entire algebra. The zero center then excludes one-dimensional summands.
>
> ### Proof
> The zero algebra is the empty direct sum. Otherwise, $\mathfrak g$ is finite dimensional by Definition 7.1, so the hypothesis applies to its adjoint representation. Transporting the irreducible summands through a representation isomorphism gives a vector space direct sum
> $$
> \mathfrak g=I_1\oplus\cdots\oplus I_r
> $$
> of nonzero irreducible $\mathfrak g$-submodules. For each $j$, invariance means $[\mathfrak g,I_j]\subseteq I_j$, exactly the condition for $I_j$ to be an ideal.
>
> If $j\ne k$, the ideal property in each argument and skew symmetry give
> $$
> [I_j,I_k]\subseteq I_j\cap I_k=\{0\}.
> $$
> Thus the bracket of two sums is the sum of the brackets of matching components. This proves that the displayed decomposition is a Lie algebra direct sum.
>
> Fix $j$ and let $J$ be any ideal of the Lie algebra $I_j$. We have $[I_j,J]\subseteq J$, and $[I_k,J]=0$ for $k\ne j$. Adding these inclusions gives $[\mathfrak g,J]\subseteq J$. Irreducibility of $I_j$ as a $\mathfrak g$-module forces $J=0$ or $J=I_j$.
>
> If $\dim I_j=1$, then $[I_j,I_j]=0$ by skew symmetry. As $I_j$ already commutes with the other summands, this would put $I_j$ in $Z(\mathfrak g)=0$. Each $I_j$ therefore has dimension at least two and is simple by Definition 3.11.

## Related Concepts

- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms#Definition|Adjoint Representation]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Subalgebras and Ideals|Subalgebras and Ideals]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Semisimple and Simple|Semisimple and Simple Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Irreducibility and Complete Reducibility|Irreducibility and Complete Reducibility]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep209 - The Real and Complex Decompositions of so4|Rep209]] — Two commuting ideals give an explicit Lie algebra direct sum in dimension six.
- [[06 - Representation Theory/Exercises/Exercise Rep213 - Simplicity of Complex so5|Rep213]] — The ideal test for simplicity shows that the adjoint module of $\mathfrak{so}(5,\mathbb C)$ has just one irreducible summand.
- [[06 - Representation Theory/Exercises/Exercise Rep228 - A Reductive Lie Algebra with a Nonsemisimple Representation|Rep228]] — A nonzero center in the reductive case produces a two-dimensional representation that fails complete reducibility.

## Notes

- **Source and proof.** Hall supplies the question and hint. The independent derivation needs complete reducibility only for the adjoint module and uses semisimplicity only for finite dimension and the zero center.
- **Logical dependence.** Hall already proves the decomposition in Theorem 7.8 [S10, §7.1, printed p. 173, PDF p. 180]. His proof of Proposition 10.8 invokes that decomposition, and the proof of Theorem 10.9 uses Proposition 10.8 [S10, §10.3, printed pp. 275–277, PDF pp. 281–283]. Taking complete reducibility directly from the exercise hypothesis avoids this dependency.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 10|Hall Chapter 10]]
