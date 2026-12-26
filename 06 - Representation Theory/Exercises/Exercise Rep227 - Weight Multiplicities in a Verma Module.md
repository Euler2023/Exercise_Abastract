---
title: "Exercise Rep227: Weight Multiplicities in a Verma Module"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - weights
  - verma-modules
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 9, Section 9.8, Exercise 7, printed p. 265, PDF p. 272"
source_refs:
  - "S10/ch-9/sec-8/ex-7"
created: 2026-12-26
---

# Exercise Rep227: Weight Multiplicities in a Verma Module

## Problem Statement

> [!question] Original Chapter 9, Exercise 7
> Let $\mu$ be any element of $\mathfrak h$ and let $W_\mu$ be the associated Verma module. Suppose $\lambda\in\mathfrak h$ can be expressed in the form
> $$
> \lambda=\mu-n_1\alpha_1-\cdots-n_k\alpha_k\tag{9.27}
> $$
> where $\alpha_1,\ldots,\alpha_k$ are the positive roots and $n_1,\ldots,n_k$ are non-negative integers. Show that the multiplicity of $\lambda$ in $W_\mu$ is equal to the number of ways that $\mu-\lambda$ can be expressed as a linear combination of positive roots with non-negative integer coefficients. That is to say, the multiplicity of $\lambda$ is the number of $k$-tuples of non-negative integers $(n_1,\ldots,n_k)$ for which (9.27) holds.

> [!info] A basis indexed by all positive roots
> Fix a complex semisimple Lie algebra $\mathfrak g=\mathfrak k_{\mathbb C}$, a Cartan subalgebra $\mathfrak h=\mathfrak t_{\mathbb C}$ and a base $\Delta$ of the root system. The list $\alpha_1,\ldots,\alpha_k$ runs through **all** of $R^+$. Each positive root has nonnegative integer coordinates in the simple roots $\Delta$ [S10, §9.1, printed p. 242, PDF p. 249 and §8.4, Definition 8.12, printed p. 206, PDF p. 213].
>
> The multiplicity of $\lambda$ is the dimension of the space $W_\mu[\lambda]$ of vectors satisfying $\pi_\mu(H)v=\langle\lambda,H\rangle v$ for every $H\in\mathfrak h$. This includes infinite-dimensional modules [S10, §9.1, Definition 9.1 and (9.1), printed p. 242, PDF p. 249]. Hall's inner product is conjugate-linear in the first argument and linear in the second [S10, §A.6, Definition A.9, printed p. 415, PDF p. 419].
>
> The negative root spaces form a direct sum $\mathfrak n^-=\bigoplus_{j=1}^k\mathfrak g_{-\alpha_j}$. Each summand is one-dimensional, and $[H,Y]=-\langle\alpha_j,H\rangle Y$ for $Y\in\mathfrak g_{-\alpha_j}$ [S10, §7.3, Definition 7.15, Proposition 7.16 and Theorem 7.23(2), printed pp. 177, 180, PDF pp. 184, 187].
>
> On $W_\mu=U(\mathfrak g)/I_\mu$, the action $\pi_\mu$ is left multiplication and $v_0=[1]$ is a nonzero highest weight vector of weight $\mu$. For any ordered basis $Y_1,\ldots,Y_k$ of $\mathfrak n^-$, Theorem 9.14 gives a basis of $W_\mu$ consisting of
> $$
> \pi_\mu(Y_1)^{n_1}\pi_\mu(Y_2)^{n_2}\cdots\pi_\mu(Y_k)^{n_k}v_0,
> \qquad (n_1,\ldots,n_k)\in\mathbb Z_{\ge0}^k.
> \tag{9.21}
> $$
> See [S10, §9.5, (9.20), Definition 9.12 and Theorems 9.13–9.14, printed p. 256, PDF p. 263]. The independent solution to [[06 - Representation Theory/Exercises/Exercise Rep226 - Weight Space Decomposition of a Verma Module|Exercise 6]] establishes the algebraic direct sum of the weight spaces [S10, §9.8, printed p. 265, PDF p. 272].

## Hints

> [!hint]- Hint 1
> Theorem 9.14 allows a choice of basis. How can you arrange for each $Y_j$ to lower weights by exactly $\alpha_j$?

> [!hint]- Hint 2
> Compute the weight of the vector in (9.21). Why can two different exponent tuples give the same weight without giving the same vector?

> [!hint]- Hint 3
> Expand a vector of weight $\lambda$ in the full basis, then group the terms by weight. For finiteness, sum the simple root coordinates of $\mu-\lambda$ to bound each exponent.

## Solution

> [!success]- Solution
> ### Approach
> Choose one lowering operator for each positive root. The ordered monomials in these operators form a basis, and their weight drops add. Selecting the basis vectors with the prescribed total drop turns the dimension into a count of exponent tuples.
>
> ### Proof
> For each $j$ choose $0\ne Y_j\in\mathfrak g_{-\alpha_j}$. The root spaces are one-dimensional and their sum is direct, so these $Y_j$ form a basis of $\mathfrak n^-$. Set $F_j=\pi_\mu(Y_j)$ and
> $$
> v_{\mathbf n}=F_1^{n_1}\cdots F_k^{n_k}v_0
> \qquad(\mathbf n\in\mathbb Z_{\ge0}^k).
> $$
> By (9.21) the vectors $v_{\mathbf n}$ are nonzero, linearly independent and span $W_\mu$.
>
> **Compute the weight.** For $v\in W_\mu[\nu]$ and $H\in\mathfrak h$, the representation identity gives
> $$
> \begin{aligned}
> \pi_\mu(H)F_jv
> &=F_j\pi_\mu(H)v+\pi_\mu([H,Y_j])v\\
> &=(\langle\nu,H\rangle-\langle\alpha_j,H\rangle)F_jv
> =\langle\nu-\alpha_j,H\rangle F_jv.
> \end{aligned}
> $$
> Thus $F_j$ sends $W_\mu[\nu]$ into $W_\mu[\nu-\alpha_j]$. Starting at $v_0$ and applying the factors from right to left shows that $v_{\mathbf n}$ has weight
> $$
> \nu(\mathbf n)=\mu-\sum_{j=1}^k n_j\alpha_j.
> $$
>
> **Select a basis of the weight space.** The vectors with $\nu(\mathbf n)=\lambda$ are independent as a subset of the full basis. Conversely, expand $v\in W_\mu[\lambda]$ in that basis and group the finitely many terms by $\nu(\mathbf n)$. Each group belongs to its own weight space. By directness from Exercise 6, the groups of weights other than $\lambda$ vanish, and the $\lambda$ group equals $v$. Hence
> $$
> \dim W_\mu[\lambda]
> =\#\left\{\mathbf n\in\mathbb Z_{\ge0}^k:
> \sum_{j=1}^k n_j\alpha_j=\mu-\lambda\right\}.
> $$
> The order of factors is fixed once in (9.21), so rearranging the same factors contributes no additional tuples.
>
> **Finiteness.** On the real span of the simple roots define the height of a vector as the sum of its simple root coordinates. Every positive root has height at least one. By (9.27) the difference $\mu-\lambda$ belongs to this span even for arbitrary complex $\mu$. Every contributing tuple satisfies
> $$
> \sum_j n_j\le\sum_j n_j\operatorname{ht}(\alpha_j)
> =\operatorname{ht}(\mu-\lambda).
> $$
> This bounds all $k$ nonnegative exponents. In particular $\lambda=\mu$ admits only the zero tuple, giving the line $\mathbb C v_0$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Verma Modules|Verma Modules]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Multiplicity|Weight Multiplicity]]
- [[06 - Representation Theory/Concepts/Root Systems#Simple Roots and Positive Roots|Simple Roots and Positive Roots]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Universal Enveloping Algebra|Universal Enveloping Algebra]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Universal Enveloping Algebra|Universal Enveloping Algebra and PBW Bases]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA706 - Unique PBW Expansion over a Borel Subalgebra|LA706]] — The unique expansion in (9.22) underlies Hall's proof of independence of the ordered monomials in (9.21).
- [[06 - Representation Theory/Exercises/Exercise Rep226 - Weight Space Decomposition of a Verma Module|Rep226]] — Directness ensures that a vector of weight $\lambda$ is spanned by the basis vectors of that weight alone.
- [[06 - Representation Theory/Exercises/Exercise Rep205 - Two Lowering Paths for an sl3 Weight|Rep205]] — In a finite-dimensional irreducible module the same drop $\alpha_1+\alpha_2$ gives a spanning family of size two.
- [[06 - Representation Theory/Exercises/Exercise Rep206 - Gram Matrix of Two sl3 Lowering Paths|Rep206]] — The Gram determinant detects when the two lowering paths become dependent in the irreducible quotient.

## Notes

- **Source and proof.** Hall poses the counting problem without a hint. The independent solution uses his basis theorem, whose proof relies on the ordered expansion (9.22) [S10, §9.5, proof of Theorems 9.13–9.14, printed pp. 257–258, PDF pp. 264–265]. No dominance or integrality condition on $\mu$ enters the count.
- **Example in type $A_2$.** Order the positive roots as $\alpha_1,\alpha_2,\alpha_3=\alpha_1+\alpha_2$ [S10, §6.2, (6.3)–(6.4) and following discussion, printed p. 145, PDF p. 153]. For $\lambda=\mu-\alpha_1-\alpha_2$, the equations are $n_1+n_3=n_2+n_3=1$. The only solutions are $(1,1,0)$ and $(0,0,1)$, giving the basis $F_1F_2v_0,F_3v_0$ and multiplicity two for every $\mu$. Counting only simple roots would miss the second vector.
- **General $A_2$ count.** For a drop $a\alpha_1+b\alpha_2$ with $a,b\in\mathbb Z_{\ge0}$, the tuples are exactly $(a-t,b-t,t)$ with $0\le t\le\min(a,b)$ integral. Thus the multiplicity is $1+\min(a,b)$. Direct enumeration of triples confirmed this formula for all $100$ pairs with $0\le a,b\le9$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 9|Hall Chapter 9]]
