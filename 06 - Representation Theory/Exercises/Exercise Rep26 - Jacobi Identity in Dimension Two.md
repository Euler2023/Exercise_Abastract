---
title: "Exercise Rep26: Jacobi Identity in Dimension Two"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - alternating-maps
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 6, Ex. 6.2, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep26: Jacobi Identity in Dimension Two

## Problem Statement

> [!question] Exercise 6.2
> Let $V$ be a real vector space of dimension $2$, with a law of composition $[v,w]$ that is bilinear and skew-symmetric (see (9.6.7)). Prove that the Jacobi identity holds.

> [!info] Definition 9.6.7
> Artin requires a real Lie bracket to be linear in both variables and to satisfy $[v,w]=-[w,v]$ and $[u,[v,w]]+[v,[w,u]]+[w,[u,v]]=0$. This exercise assumes the first two conditions and asks for the third [S1, §9.6, printed p. 277, PDF p. 289].

## Hints

> [!hint]- Hint 1
> View the cyclic sum in Jacobi as a function of three vectors. How does bilinearity of the bracket affect that sum?

> [!hint]- Hint 2
> Evaluate it on triples drawn from a basis of two vectors. Every such triple has a repeated entry.

## Solution

> [!success]- Solution
> ### Approach
> Show that the Jacobi sum vanishes whenever two arguments agree, then use trilinearity and the dimension bound.
>
> ### Proof
> Write
> $$
> J(u,v,w)=[u,[v,w]]+[v,[w,u]]+[w,[u,v]].
> $$
> The two applications of bilinearity make $J$ trilinear. Over $\mathbb R$, skew-symmetry gives $[u,u]=0$. Thus
> $$
> J(u,u,w)=[u,[u,w]]+[u,-[u,w]]+[w,0]=0.
> $$
> Cyclic permutation leaves $J$ unchanged, so a repetition in any two positions gives zero. Choose a basis $e_1,e_2$ of $V$. Every triple of basis vectors contains a repetition. Expanding $J$ by trilinearity in this basis now shows that $J$ vanishes identically. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep28 - Lie Algebra of a Quadratic Diagonal Matrix Group|Rep28]] — Compute a nonzero bracket in dimension two.
- [[06 - Representation Theory/Exercises/Exercise Rep34 - Complex Lie Algebras of Dimension at Most Three|Rep34]] — Use the same argument over $\mathbb C$ at the start of the low-dimensional classification.
- [[06 - Representation Theory/Exercises/Exercise Rep169 - Real Lie Algebras in Dimensions One and Two|Rep169]] — Classify the resulting real Lie algebras up to isomorphism.

## Notes

- Consequently every skew-symmetric bilinear product on a real two-dimensional vector space is automatically a Lie bracket.
- **Source status.** Ex. 6.2 was visually checked at [S1, Ch. 9, §9.6, printed p. 286, PDF p. 298]. The alternating-map proof is independent.
