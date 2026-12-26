---
title: "Exercise Rep267: When the Adjoint Representation Is Restricted"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - kac-moody-algebras
  - adjoint-representation
  - restricted-modules
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 2, Section 2.10, Exercise 2.6, printed p. 27, PDF p. 50"
source_refs:
  - "S9/ch-2/sec-10/ex-6"
created: 2026-12-26
---

# Exercise Rep267: When the Adjoint Representation Is Restricted

## Problem Statement

> [!question] Original Exercise 2.6
> Show that the adjoint representation of $\mathfrak g(A)$ is restricted if and only if $\dim\mathfrak g(A)<\infty$.

> [!info] Restrictedness in §2.5
> For a complex matrix $A$, a $\mathfrak g(A)$-module $V$ is **restricted** if, for each $v\in V$, $\mathfrak g_\alpha v=0$ for all but finitely many positive roots $\alpha$ [S9, §2.5, printed p. 22, PDF p. 45]. In the adjoint module this means $[\mathfrak g_\alpha,v]=0$. This definition precedes the symmetrizability hypothesis used to construct the Casimir operator.
>
> In a realization, the $\alpha_i\in\mathfrak h^*$ are independent. A positive root has the form $\alpha=\sum_i k_i\alpha_i$ with $k_i\in\mathbb Z_{\ge0}$ and height $\sum_i k_i>0$ [S9, §1.1, printed pp. 1, 3, PDF pp. 24, 26]. The zero space is the finite-dimensional Cartan space. Each nonzero root space has dimension at most $n^{|\operatorname{ht}\alpha|}$, and the Chevalley involution identifies the spaces at $\alpha$ and $-\alpha$ [S9, §1.3, (1.3.1)–(1.3.5), printed pp. 6–7, PDF pp. 29–30].

## Hints

> [!hint]- Hint 1
> Find a single $h\in\mathfrak h$ on which every simple root takes the value $1$.

> [!hint]- Hint 2
> For $x\in\mathfrak g_\alpha$ compute $[x,h]$. Use the involution to count negative roots as well.

## Solution

> [!success]- Solution
> ### Approach
> Apply restrictedness to a grading element. Its bracket detects every positive root space at once.
>
> ### Proof
> If $\mathfrak g(A)$ is finite-dimensional, its root space direct sum has only finitely many nonzero summands. In particular the set of positive roots is finite, so every vector satisfies the required finiteness condition.
>
> Conversely, suppose the adjoint representation is restricted. The map $h\mapsto(\alpha_1(h),\ldots,\alpha_n(h))$ has rank $n$ by independence of the simple roots. Choose $h$ mapping to $(1,\ldots,1)$. For a positive root $\alpha$ and $0\ne x\in\mathfrak g_\alpha$,
> $$
> [x,h]=-\alpha(h)x=-(\operatorname{ht}\alpha)x\ne0.
> $$
> Here the height is a positive integer and the field has characteristic zero. Thus every positive root lies in the finite exceptional set for this one vector $h$. The Chevalley involution shows that there are finitely many negative roots as well. Each summand is finite-dimensional by the multiplicity bound, and the zero space is finite-dimensional, so
> $$
> \dim\mathfrak g(A)=\dim\mathfrak h+2\sum_{\alpha\in\Delta_+}\dim\mathfrak g_\alpha<\infty.
> $$

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Restricted modules and the generalized Casimir|Restricted Modules and the Generalized Casimir]]
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Triangular Decomposition|Triangular Decomposition]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Rank and Nullity|Rank and Nullity]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA724 - The Minimum Dimension of a Matrix Realization|LA724]] — The evaluation map of the realization supplies a Cartan element with any prescribed simple-root values.
- [[06 - Representation Theory/Exercises/Exercise Rep258 - Derivations Preserving Root Spaces up to Inner Derivations|Rep258]] — Both proofs use finite support, but here a single element detects every positive root.
- [[06 - Representation Theory/Exercises/Exercise Rep269 - The Irreducible Restricted Quotient of the Tensor Module|Rep269]] — On a highest-weight quotient the exceptional roots instead have heights bounded by the length of each input word.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA728 - Dual Bases and Infinite Casimir Sums|LA728]] — Restrictedness makes the ordered Casimir sum finite on each input.

## Notes

- **Proof status.** Independent proof for finite-size $A$. The grading element is chosen in the full $\mathfrak h$. When $A$ is singular, its coroot span need not realize the prescribed values.
- The argument uses the root-space definition of a restricted module over $\mathbb C$. It does not involve a power operation in positive characteristic.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 2|Kac Chapter 2]]
