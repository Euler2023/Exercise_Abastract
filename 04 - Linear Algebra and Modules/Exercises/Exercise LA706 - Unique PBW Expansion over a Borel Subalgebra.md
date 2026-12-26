---
title: "Exercise LA706: Unique PBW Expansion over a Borel Subalgebra"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - lie-algebras
  - universal-enveloping-algebras
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 9, Section 9.8, Exercise 4, printed p. 265, PDF p. 272"
source_refs:
  - "S10/ch-9/sec-8/ex-4"
created: 2026-12-26
---

# Exercise LA706: Unique PBW Expansion over a Borel Subalgebra

## Problem Statement

> [!question] Original Chapter 9, Exercise 4
> Using the PBW theorem for $\mathfrak b$ (applied to the basis $Z_1,\ldots,Z_l$) and for $\mathfrak g$ (applied to the basis $Y_1,\ldots,Y_k,Z_1,\ldots,Z_l$), establish first the existence and then the uniqueness of the expansion in (9.22).

> [!info] The ordered basis in (9.22)
> Hall fixes a complex semisimple Lie algebra $\mathfrak g$, a Cartan subalgebra $\mathfrak h$ and a base of the root system, with positive and negative roots $R^+$ and $R^-$ [S10, §9.1, printed p. 242, PDF p. 249]. Write
> $$
> \mathfrak n^\pm=\bigoplus_{\gamma\in R^\pm}\mathfrak g_\gamma,\qquad
> \mathfrak b=\mathfrak n^+\oplus\mathfrak h,\qquad
> \mathfrak g=\mathfrak n^-\oplus\mathfrak b
> $$
> as vector space decompositions. Choose a basis $Y_1,\ldots,Y_k$ of $\mathfrak n^-$ and a basis $Z_1,\ldots,Z_l$ of the Borel subalgebra $\mathfrak b$. The $Y$'s come first. For $\alpha\in U(\mathfrak g)$ the expansion to be proved is
> $$
> \alpha=\sum_{n_1,\ldots,n_k=0}^{\infty}
> Y_1^{n_1}Y_2^{n_2}\cdots Y_k^{n_k}\,a_{n_1,\ldots,n_k}.
> \tag{9.22}
> $$
> The coefficients $a_{n_1,\ldots,n_k}\in U(\mathfrak b)$ occur on the **right** and only finitely many are nonzero [S10, §9.5, discussion before Theorem 9.14 and proof of Theorems 9.13 and 9.14, printed pp. 256–257, PDF pp. 263–264].

> [!info] PBW and the coefficient algebra
> For a finite-dimensional Lie algebra with ordered basis $X_1,\ldots,X_d$, the ordered monomials $X_1^{r_1}\cdots X_d^{r_d}$ with all $r_j\ge0$ integral form a vector space basis of its enveloping algebra. The all-zero tuple gives $1$. The inclusion $\mathfrak b\hookrightarrow\mathfrak g$ induces an injection $U(\mathfrak b)\hookrightarrow U(\mathfrak g)$ preserving products [S10, §9.3, Theorem 9.10 (PBW Theorem), (9.8)–(9.9), and Corollary 9.11, printed p. 250, PDF p. 257].

> [!warning] Source indices
> Theorem 9.10 prints “each $n_k$” for a basis of size $k$. The exponents vary independently over the nonnegative integers, as the discussion after (9.8) indicates. The printed hint below omits the last comma in $a_{n_1,\ldots n_k}$ [S10, §9.8, printed p. 265, PDF p. 272]. It denotes the coefficient $a_{n_1,\ldots,n_k}$ in (9.22).

## Hints

> [!hint]- Printed hint
> For the uniqueness result, first prove that if $\alpha$ is a nonzero element of $U(\mathfrak b)$, then $Y_1^{n_1}\cdots Y_k^{n_k}\alpha$ is a nonzero element of $U(\mathfrak g)$, for any sequence $n_1,\ldots,n_k$ of non-negative integers. Then prove that a linear combination as in (9.22) cannot be zero unless each of the elements $a_{n_1,\ldots n_k}$ in $U(\mathfrak b)$ is zero.

> [!hint]- Hint 1
> Split every PBW exponent tuple for $\mathfrak g$ after its first $k$ entries. Group the monomials with the same first tuple.

> [!hint]- Hint 2
> Expand each proposed right coefficient in the PBW basis for $\mathfrak b$. Which ordered monomials can occur for two different first tuples?

## Solution

> [!success]- Solution
> ### Approach
> A PBW monomial for $\mathfrak g$ is indexed by a pair of tuples. Group by the first tuple for existence. For uniqueness, recover all the scalar coordinates by expanding the second tuple again.
>
> ### Proof
> For $n\in\mathbb Z_{\ge0}^k$ and $m\in\mathbb Z_{\ge0}^l$ put
> $$
> Y^n=Y_1^{n_1}\cdots Y_k^{n_k},\qquad
> Z^m=Z_1^{m_1}\cdots Z_l^{m_l}.
> $$
> By PBW for $\mathfrak b$, the $Z^m$ form a basis of $U(\mathfrak b)$. Inside $U(\mathfrak g)$ they are the same products by Corollary 9.11. PBW for the concatenated basis of $\mathfrak g$ gives the basis $\{Y^nZ^m\}_{n,m}$.
>
> **Existence.** Write $\alpha$ as a finite linear combination of these basis elements, with scalar coefficients $c_{n,m}\in\mathbb C$. Grouping terms gives
> $$
> \alpha=\sum_{n,m}c_{n,m}Y^nZ^m
> =\sum_n Y^n a_n,\qquad
> a_n=\sum_m c_{n,m}Z^m\in U(\mathfrak b).
> $$
> Only finitely many $n$ occur because only finitely many pairs $(n,m)$ occur. No factors have been commuted.
>
> **One nonzero coefficient.** Fix $n$ and let $0\ne a\in U(\mathfrak b)$. In $a=\sum_m d_mZ^m$ some $d_m$ is nonzero. Then $Y^na=\sum_m d_mY^nZ^m$ is nonzero because distinct $m$ give distinct basis elements of $U(\mathfrak g)$. This proves the first assertion in the hint.
>
> **Uniqueness.** Subtract two finite expansions and write the difference as $\sum_n Y^n b_n=0$. Express each $b_n$ in the form $\sum_m d_{n,m}Z^m$. Now
> $$
> 0=\sum_{n,m}d_{n,m}Y^nZ^m.
> $$
> Even when two coefficients use the same $Z^m$, their products with different $Y^n$ have different first $k$ exponents. Thus distinct $n$ give disjoint sets of basis elements. Linear independence forces $d_{n,m}=0$ for every pair, hence $b_n=0$ for each $n$. Thus all the original right coefficients agree.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Ordered Bases and Coordinates|Ordered Bases and Coordinates]]
- [[04 - Linear Algebra and Modules/Concepts/Free Modules|Free Modules]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Universal Enveloping Algebra|Universal Enveloping Algebra]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Root Space Decomposition|Root Space Decomposition]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Verma Modules|Verma Modules]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA705 - Injectivity for Enveloping Algebras of Lie Subalgebras|LA705]] — The PBW embedding for $\mathfrak b\subseteq\mathfrak g$ identifies the right coefficients with elements of the larger enveloping algebra.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA375 - A Free Basis over the Symmetric Polynomial Ring|LA375]] — Two successive unique expansions also give a product basis over a smaller coefficient ring in the commutative polynomial setting.
- [[06 - Representation Theory/Exercises/Exercise Rep227 - Weight Multiplicities in a Verma Module|Rep227]] — The negative root monomials acting on the highest weight vector give the exponent tuples counted in each weight space.

## Notes

- **Source and proof.** Hall assigns (9.22) to Exercise 4 in the proof of Theorems 9.13 and 9.14 and then uses uniqueness to control the coefficients of elements in the defining left ideal of the Verma module [S10, §9.5, printed pp. 257–258, PDF pp. 264–265]. The proof above follows the hint independently and uses neither theorem as an input.
- **Module interpretation.** The expansion exhibits $U(\mathfrak g)$ as a free right $U(\mathfrak b)$-module with basis $\{Y^n\}_n$. Indeed, right multiplication by $b\in U(\mathfrak b)$ replaces each coefficient $a_n$ by $a_nb$. Moving coefficients across the $Y$'s would in general introduce commutators.
- **Example.** In $\mathfrak{sl}(2;\mathbb C)$ set $X=E_{12}$, $Y=E_{21}$ and $H=E_{11}-E_{22}$. Matrix commutators give $[H,X]=2X$, $[H,Y]=-2Y$ and $[X,Y]=H$. Choose the positive root space $\mathbb C X$, so $\mathfrak b=\mathbb C H\oplus\mathbb C X$. In the enveloping algebra $XY=H+YX$ has right coefficients $a_0=H$ and $a_1=X$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 9|Hall Chapter 9]]
