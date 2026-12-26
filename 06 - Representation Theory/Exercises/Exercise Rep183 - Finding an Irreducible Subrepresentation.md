---
title: "Exercise Rep183: Finding an Irreducible Subrepresentation"
topic: representation-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - representation-theory
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 9, printed p. 106, PDF p. 117"
source_refs:
  - "S10/ch-4/sec-9/ex-9"
created: 2026-12-21
---

# Exercise Rep183: Finding an Irreducible Subrepresentation

## Problem Statement

> [!question] Original Chapter 4, Exercise 9
> Suppose $V$ is a finite-dimensional representation of a group or Lie algebra and that $W$ is a nonzero invariant subspace of $V$. Show that there exists a nonzero *irreducible* invariant subspace for $V$ that is contained in $W$.

> [!info] Invariance and irreducibility in Definition 4.2
> A subspace $U$ is invariant if every operator in the representation sends $U$ into $U$. The action then restricts to $U$. For this restricted action to be irreducible, the only invariant subspaces inside $U$ must be $0$ and $U$ itself [S10, §4.1, printed p. 78, PDF p. 89].

## Hints

> [!hint]- Hint 1
> The subspace $W$ itself is a candidate if it is irreducible. If it is reducible, what smaller candidate does that give you?

> [!hint]- Hint 2
> Among the nonzero invariant subspaces contained in $W$, minimize the dimension. Check what an invariant subspace for the restricted action would mean for the original action.

## Solution

> [!success]- Solution
> ### Approach
> Choose a nonzero invariant subspace of least dimension in $W$ and show that any nonzero invariant subspace of the restriction has the same dimension.
>
> ### Proof
> Let $\mathcal S$ consist of all nonzero invariant subspaces $U$ of $V$ satisfying $U\subseteq W$. We have $W\in\mathcal S$, so the set of dimensions
> $$
> \{\dim U\mid U\in\mathcal S\}\subseteq\{1,2,\ldots,\dim W\}
> $$
> is nonempty. Choose $U\in\mathcal S$ of least dimension.
>
> Suppose $T\subseteq U$ is nonzero and invariant under the action restricted to $U$. For each group or Lie algebra element $a$ and $t\in T$, the restricted action on $t$ is exactly the original vector $a\cdot t$. Thus $a\cdot t\in T$ for the original action as well. Since $T\subseteq W$, it follows that $T\in\mathcal S$.
>
> Minimality gives $\dim T\geq\dim U$. The inclusion $T\subseteq U$ and finite dimensionality now give $T=U$. Hence $U$ is irreducible and lies in $W$, as required.

## Related Concepts

- [[06 - Representation Theory/Concepts/Representation Theory|Subrepresentations and irreducibility]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Invariant subspaces for Lie algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Basis and dimension]]
- [[04 - Linear Algebra and Modules/Concepts/Subspaces|Subspaces]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep184 - Direct Sum of Two Nonisomorphic Irreducibles|Rep184]] — Apply the minimal-submodule argument inside a direct sum of two irreducibles.

## Notes

- **Source and proof.** The question is from [S10, §4.9, printed p. 106, PDF p. 117]. The minimum-dimension argument is an independent derivation using the definition of irreducibility [S10, Definition 4.2, printed p. 78, PDF p. 89].
- **Scope.** The proof allows $U=W$. It yields no invariant complement to $U$. For example, let the generator of $\mathbb Z$ act on $\mathbb C^2$ by $\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Every invariant line must be an eigenline, and solving the eigenvector equation gives just $\mathbb C(1,0)$. Thus that line has no invariant complement.
- **Archive navigation.** [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]]
