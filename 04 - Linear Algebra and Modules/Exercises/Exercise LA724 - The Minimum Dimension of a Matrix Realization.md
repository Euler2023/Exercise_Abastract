---
title: "Exercise LA724: The Minimum Dimension of a Matrix Realization"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - kac-moody-algebras
  - rank-nullity
  - dual-spaces
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 1, Section 1.8, Exercise 1.3, printed p. 12, PDF p. 35"
source_refs:
  - "S9/ch-1/sec-8/ex-3"
created: 2026-12-26
---

# Exercise LA724: The Minimum Dimension of a Matrix Realization

## Problem Statement

> [!question] Original Exercise 1.3
> Show that if $(\mathfrak h,\Pi,\Pi^\vee)$ satisfy (1.1.1 and 2), then $\dim\mathfrak h\ge 2n-\ell$.

> [!info] The first two realization conditions
> For a complex $n\times n$ matrix $A=(a_{ij})$ of rank $\ell$, (1.1.1) requires linear independence of each of the two families $\Pi=\{\alpha_1,\ldots,\alpha_n\}\subset\mathfrak h^*$ and $\Pi^\vee=\{\alpha_1^\vee,\ldots,\alpha_n^\vee\}\subset\mathfrak h$. Equation (1.1.2) prescribes $\alpha_j(\alpha_i^\vee)=a_{ij}$. Equation (1.1.3) requires equality in the proposed bound for a realization, but is not assumed here [S9, §1.1, printed p. 1, PDF p. 24].

## Hints

> [!hint]- Hint 1
> Collect the $n$ functionals into a single map to $\mathbb C^n$. What does their independence say about its image?

> [!hint]- Hint 2
> Restrict that map to the span of the coroots. Compare the kernel of the restriction with the kernel on the whole space.

## Solution

> [!success]- Solution
> ### Approach
> The evaluations must supply $n$ independent coordinates, while the coroot span already contributes $n-\ell$ independent vectors invisible to every coordinate.
>
> ### Proof
> Set
> $$
> T:\mathfrak h\longrightarrow\mathbb C^n,\qquad
> T(h)=(\alpha_1(h),\ldots,\alpha_n(h))^{\mathsf T}.
> $$
> If its image were proper, a nonzero linear functional on $\mathbb C^n$ would vanish on it, by extending a basis of the image to a basis of $\mathbb C^n$. Its coefficients would give a nontrivial relation among the $\alpha_j$. Thus $T$ is onto.
>
> Let $U$ be the span of the $\alpha_i^\vee$. These form a basis of $U$, so $\dim U=n$. Column $i$ of the matrix of $T|_U$ is $(a_{i1},\ldots,a_{in})^{\mathsf T}$. This matrix is $A^{\mathsf T}$ and has rank $\ell$. By rank–nullity,
> $$
> \dim(U\cap\ker T)=n-\ell.
> $$
> Choose a basis of this intersection and adjoin any $n$ lifts under $T$ of the standard basis of $\mathbb C^n$. Applying $T$ to a relation first kills all coefficients of the lifts, then independence in the kernel kills the others. Thus $\mathfrak h$ contains $2n-\ell$ independent vectors, as required.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Kernel and Image|Kernel and Image]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Independence|Linear Independence]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Dual Basis|Dual Basis]]
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Definition of Kac-Moody Algebras|Matrix Realizations and Kac–Moody Algebras]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA1 - Rank-Nullity|LA1]] — Rank–nullity on the finite-dimensional coroot span counts the invisible directions.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA725 - Realization by a Complement in the Dual Space|LA725]] — A complement to the space of evaluation rows realizes the lower bound for every complex matrix.
- [[06 - Representation Theory/Exercises/Exercise Rep252 - The Lie Subalgebra of a Principal Submatrix|Rep252]] — Restricting to a principal submatrix requires exactly the corresponding minimum number of Cartan directions.

## Notes

- Independent proof. The ambient space need not be assumed finite-dimensional. At full rank the lower bound is $n$, while for $A=0$ the entire $n$-dimensional coroot span lies in the common kernel and the bound is $2n$.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 1|Kac Chapter 1]]
