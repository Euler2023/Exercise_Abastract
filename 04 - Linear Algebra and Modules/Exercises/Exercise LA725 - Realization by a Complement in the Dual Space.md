---
title: "Exercise LA725: Realization by a Complement in the Dual Space"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - kac-moody-algebras
  - dual-spaces
  - direct-sums
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 1, Section 1.8, Exercise 1.15, printed p. 14, PDF p. 37"
source_refs:
  - "S9/ch-1/sec-8/ex-15"
created: 2026-12-26
---

# Exercise LA725: Realization by a Complement in the Dual Space

## Problem Statement

> [!question] Original Exercise 1.15
> Let $\mathfrak h'$ and $V$ be two $n$-dimensional complex vector spaces with bases $\Pi^\vee=\{\alpha_1^\vee,\ldots,\alpha_n^\vee\}$ and $\{v_1,\ldots,v_n\}$ respectively. Define a map $\varphi:\mathfrak h'\to V^*$ by $\langle\varphi(\alpha_i^\vee),v_j\rangle=a_{ij}$. Choose a subspace $\mathfrak h_0$ of $V^*$ complementary to $\varphi(\mathfrak h')$, and let $\mathfrak h=\mathfrak h_0\oplus\mathfrak h'$. Define $\alpha_i\in\mathfrak h^*$ by $\langle\alpha_i,h_0+\sum_j c_j\alpha_j^\vee\rangle=\langle\alpha_i,h_0\rangle+\sum_j a_{ji}c_j$, and let $\Pi=\{\alpha_1,\ldots,\alpha_n\}$. Show that $(\mathfrak h,\Pi,\Pi^\vee)$ is a realization of $A=(a_{ij})$.

> [!warning] Source issue — the first summand
> The defining formula uses $\langle\alpha_i,h_0\rangle$ on its own right-hand side [S9, §1.8, Exercise 1.15, printed p. 14, PDF p. 37]. It prescribes the restriction to $\mathfrak h'$ but leaves the restriction to $\mathfrak h_0$ unspecified. Use the natural evaluation $\langle\alpha_i,h_0\rangle=h_0(v_i)$ for $h_0\in\mathfrak h_0\subseteq V^*$. The printed index order $a_{ji}$ in the sum is correct.

> [!info] The three tests
> For a complex $n\times n$ matrix of rank $\ell$, a realization requires independence of the roots and of the coroots, the identities $\alpha_j(\alpha_i^\vee)=a_{ij}$, and $\dim\mathfrak h=2n-\ell$ [S9, §1.1, (1.1.1)–(1.1.3), printed p. 1, PDF p. 24].

## Hints

> [!hint]- Hint 1
> Which part of $V^*$ is missing from the image of $\varphi$? Use the chosen complement to make a surjection onto $V^*$.

> [!hint]- Hint 2
> The evaluations at $v_1,\ldots,v_n$ are a basis of $(V^*)^*$. Pull them back under the surjection.

## Solution

> [!success]- Solution
> ### Approach
> Combine $\mathfrak h_0$ and $\mathfrak h'$ into one evaluation map. Surjectivity gives independence of its coordinate functionals, and its kernel accounts for the rank defect.
>
> ### Proof
> Let $h_i=\alpha_i^\vee$. Relative to the given basis of $\mathfrak h'$ and the dual basis of $V^*$, column $i$ of $\varphi$ consists of the entries of row $i$ of $A$. Hence $\operatorname{rank}\varphi=\operatorname{rank}A^{\mathsf T}=\ell$. The complement has dimension $n-\ell$, giving
> $$
> \dim\mathfrak h=(n-\ell)+n=2n-\ell.
> $$
> The $h_i$ remain independent in the direct summand $\mathfrak h'$. Define
> $$
> T:\mathfrak h_0\oplus\mathfrak h'\longrightarrow V^*,
> \qquad T(h_0+x)=h_0+\varphi(x).
> $$
> This is a surjection by the choice of complement, with kernel $\{0\}\oplus\ker\varphi$. For each $i$ use $\alpha_i(h)=T(h)(v_i)$. Then
> $$
> \alpha_i\left(h_0+\sum_j c_j h_j\right)
> =h_0(v_i)+\sum_j c_j a_{ji},\qquad
> \alpha_j(h_i)=\varphi(h_i)(v_j)=a_{ij}.
> $$
> If $\sum_i b_i\alpha_i=0$, then every $T(h)$ vanishes on $\sum_i b_i v_i$. Since $T$ is onto, this holds for every functional in $V^*$, in particular for each dual basis vector. Thus every $b_i=0$. All three conditions hold.
>
> **Why the added prescription matters.** For $n=1$ and $A=(0)$, one has $\varphi=0$ and $\mathfrak h_0=V^*$. The zero functional $\alpha_1$ satisfies the literal recursive formula but violates independence. Evaluation at $v_1$ on $\mathfrak h_0$ instead gives a nonzero functional as required.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Dual Basis|Dual Basis]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Kernel and Image|Kernel and Image]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Independence|Linear Independence]]
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Definition of Kac-Moody Algebras|Matrix Realizations and Kac–Moody Algebras]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA724 - The Minimum Dimension of a Matrix Realization|LA724]] — This construction attains the dimension bound for a realization.
- [[06 - Representation Theory/Exercises/Exercise Rep252 - The Lie Subalgebra of a Principal Submatrix|Rep252]] — The corresponding construction for a principal submatrix lifts only the missing evaluation directions.
- [[01 - Group Theory/Exercises/Exercise G387 - Extending Diagram Automorphisms to the Full Lie Algebra|G387]] — An invariant choice of this complement lets one extend all matrix symmetries simultaneously.

## Notes

- Independent derivation under the explicit evaluation convention. The ambient direct sum is external, so no injection of $\mathfrak h'$ into $V^*$ is needed even when $A$ is singular.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 1|Kac Chapter 1]]
