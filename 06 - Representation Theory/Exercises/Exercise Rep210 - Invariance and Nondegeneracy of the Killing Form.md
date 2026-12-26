---
title: "Exercise Rep210: Invariance and Nondegeneracy of the Killing Form"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - killing-form
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 6, printed p. 194, PDF p. 201"
source_refs:
  - "S10/ch-7/sec-8/ex-6"
created: 2026-12-26
---

# Exercise Rep210: Invariance and Nondegeneracy of the Killing Form

## Problem Statement

> [!question] Original Chapter 7, Exercise 6
> For any Lie algebra $\mathfrak g$, let the **Killing form** be the symmetric bilinear form $B$ on $\mathfrak g$ defined by
> $$
> B(X,Y)=\operatorname{trace}(\operatorname{ad}_X\operatorname{ad}_Y).
> $$
>
> (a) Show that for any $X\in\mathfrak g$, the operator $\operatorname{ad}_X:\mathfrak g\to\mathfrak g$ is skew-symmetric with respect to $B$, meaning that
> $$
> B(\operatorname{ad}_X(Y),Z)=-B(Y,\operatorname{ad}_X(Z))
> $$
> for all $Y,Z\in\mathfrak g$.
>
> (b) Suppose $\mathfrak g=\mathfrak k_{\mathbb C}$ is semisimple. Show that $B$ is nondegenerate, meaning that for all nonzero $X\in\mathfrak g$, there is some $Y\in\mathfrak g$ for which $B(X,Y)\ne 0$.

> [!info] The adjoint representation and Hall's semisimplicity hypothesis
> Part (a) uses a finite-dimensional real or complex Lie algebra. The map $\operatorname{ad}_X(Y)=[X,Y]$ has $\operatorname{ad}_{[X,Y]}=[\operatorname{ad}_X,\operatorname{ad}_Y]$ by Jacobi [S10, §3.1, Definitions 3.1 and 3.7 and Proposition 3.8, printed pp. 49, 51, PDF pp. 61, 63].
>
> In Definition 7.1 a complex Lie algebra is **reductive** if it is isomorphic to the complexification of the Lie algebra of a compact matrix Lie group. It is **semisimple** if in addition its center is zero. In (b) Hall fixes such a compact real form $\mathfrak k$, so each $X\in\mathfrak g$ has a unique expression $X=A+iC$ with $A,C\in\mathfrak k$ [S10, §7.1, Definitions 7.1–7.2 and discussion, printed pp. 169–170, PDF pp. 176–177].
>
> Proposition 7.4 gives a Hermitian inner product on $\mathfrak k_{\mathbb C}$, real on $\mathfrak k$, for which $\operatorname{ad}_A$ is skew-adjoint for $A\in\mathfrak k$. Writing $\dagger$ for the adjoint of an operator in this inner product, (7.2)–(7.3) give
> $$
> X^*=-A+iC,\qquad (\operatorname{ad}_X)^\dagger=\operatorname{ad}_{X^*}.
> $$
> [S10, §7.1, Proposition 7.4, printed p. 171, PDF p. 178]

> [!warning] Source issue in Proposition 7.4
> After (7.1), the book prints “for all $X\in\mathfrak k$ and all $X,Y\in\mathfrak g$.” The second pair should be $Y,Z\in\mathfrak g$ in $\langle [X,Y],Z\rangle=-\langle Y,[X,Z]\rangle$. Equation (7.3) quantifies all three variables correctly.

## Hints

> [!hint]- Hint 1
> Write $D_X=\operatorname{ad}_X$. Expand $[D_X,D_Y]D_Z+D_Y[D_X,D_Z]$ before taking its trace.

> [!hint]- Printed hint for (b)
> Use Proposition 7.4.

> [!hint]- Hint 2
> Which $Y$ makes $D_Y$ the Hermitian adjoint of $D_X$? Compute the trace of their product in an orthonormal basis, and determine when $D_X$ is zero.

## Solution

> [!success]- Solution
> ### Approach
> The invariance equation reduces to the trace of a commutator. To detect a nonzero $X$, choose the second input so that the Killing form becomes a sum of squared norms.
>
> ### Proof
> **(a) Invariance.** Write $D_X=\operatorname{ad}_X$. The assignment $X\mapsto D_X$ is linear, so $B$ is bilinear. For endomorphisms $S,T$ of a finite-dimensional space, $\operatorname{tr}(ST)=\sum_{i,j}S_{ij}T_{ji}=\operatorname{tr}(TS)$. Hence $B$ is symmetric.
>
> Jacobi gives $D_{[X,Y]}(W)=\bigl[X,[Y,W]\bigr]-\bigl[Y,[X,W]\bigr]$, so $D_{[X,Y]}=[D_X,D_Y]$. Consequently
> $$
> \begin{aligned}
> B([X,Y],Z)+B(Y,[X,Z])
> &=\operatorname{tr}\big([D_X,D_Y]D_Z+D_Y[D_X,D_Z]\big)\\
> &=\operatorname{tr}(D_XD_YD_Z-D_YD_ZD_X)\\
> &=0.
> \end{aligned}
> $$
> This is the required skew-symmetry, even for a degenerate Killing form.
>
> **(b) A partner for each nonzero element.** Work in the inner product of Proposition 7.4. For $X=A+iC$ as above, conjugate linearity of the operator adjoint and skew-adjointness on $\mathfrak k$ give
> $$
> D_X^\dagger=D_A^\dagger-iD_C^\dagger=-D_A+iD_C=D_{X^*}.
> $$
> Choose $Y=X^*$. For an orthonormal basis $e_1,\ldots,e_d$ of $\mathfrak g$, trace cyclicity gives
> $$
> \begin{aligned}
> B(X,X^*)
> &=\operatorname{tr}(D_XD_X^\dagger)
> =\operatorname{tr}(D_X^\dagger D_X)\\
> &=\sum_{j=1}^d\langle e_j,D_X^\dagger D_Xe_j\rangle
> =\sum_{j=1}^d\|D_Xe_j\|^2.
> \end{aligned}
> $$
> This sum vanishes precisely when $D_X=0$, equivalently when $[X,W]=0$ for every $W\in\mathfrak g$. By the zero-center hypothesis this forces $X=0$. Thus every nonzero $X$ pairs positively with $X^*$, proving nondegeneracy.

## Related Concepts

- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms#Two Different Invariant Forms|Two Different Invariant Forms]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#The Killing Form|The Killing Form]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Complexification and Real Forms|Complexification and Real Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Hilbert-Schmidt Norm|Hilbert-Schmidt Norm]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep118 - Inner Derivations and the Adjoint Lie Map|Rep118]] — Part (c) derives the commutator identity for the adjoint map from Jacobi over a commutative ring.
- [[06 - Representation Theory/Exercises/Exercise Rep45 - Adjoint Representation and the Invariant Trace Form|Rep45]] — The trace in Artin's exercise pairs the original matrices, whereas Hall takes the trace on the Lie algebra itself.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA701 - A Real Form and Trace Inner Product for Adjoint-Stable Matrix Lie Algebras|LA701]] — The matrix model verifies the adjoint identity that supplies $Y=X^*$.
- [[06 - Representation Theory/Exercises/Exercise Rep173 - Distinct Real Forms of sl2|Rep173]] — The sign of $\operatorname{tr}(\operatorname{ad}_X^2)$ distinguishes the compact and split real forms in dimension three.
- [[06 - Representation Theory/Exercises/Exercise Rep211 - Vanishing of the Killing Form for Nilpotent Lie Algebras|Rep211]] — The same trace vanishes on every pair in a nilpotent Lie algebra.

## Notes

- **Source and proof.** Hall supplies the exercise and the hint for (b) on printed p. 194 / PDF p. 201. The trace calculations are independent. The implication proved here starts from Definition 7.1 and does not assume Cartan's criterion.
- **The role of the center.** For any reductive algebra in Hall's sense, the same sum of squares shows that the radical of $B$ lies in the center. Every central element pairs to zero by definition, so the two subspaces coincide.
- **Sign on the real form.** For $A\in\mathfrak k$, $A^*=-A$, so $B(A,A)=-\sum_j\|[A,e_j]\|^2$. This is strictly negative for nonzero $A$ in the semisimple case. The complex Killing form remains bilinear in both inputs.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
