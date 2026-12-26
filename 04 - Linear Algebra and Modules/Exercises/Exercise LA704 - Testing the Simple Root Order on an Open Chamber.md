---
title: "Exercise LA704: Testing the Simple Root Order on an Open Chamber"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - dual-bases
  - root-systems
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 8, Section 8.12, Exercise 8, printed p. 239, PDF p. 246"
source_refs:
  - "S10/ch-8/sec-12/ex-8"
created: 2026-12-26
---

# Exercise LA704: Testing the Simple Root Order on an Open Chamber

## Problem Statement

> [!question] Original Chapter 8, Exercise 8
> Using the outline below, prove the following result: For all $\mu,\lambda\in E$, we have $\mu\succeq\lambda$ if and only if $\langle\mu-\lambda,H\rangle\ge0$ for all $H\in C$.
>
> (a) Show that if $\mu\succeq\lambda$, then $\langle\mu-\lambda,H\rangle\ge0$ for all $H\in C$.
>
> (b) Let $\{\alpha_1^*,\ldots,\alpha_r^*\}$ be the dual basis to $\Delta$, satisfying $\langle\alpha_j^*,\alpha_k\rangle=\delta_{jk}$ for all $j$ and $k$. Show that if $\langle\gamma,H\rangle\ge0$ for all $H\in C$, then $\langle\gamma,\alpha_j^*\rangle\ge0$ for all $j$.
>
> (c) Show that if $\langle\mu-\lambda,H\rangle\ge0$ for all $H\in C$, then $\mu\succeq\lambda$.

> [!info] The order and the open chamber
> In the common notation for §8.12, $(E,R)$ is a root system with Weyl group $W$, $\Delta=\{\alpha_1,\ldots,\alpha_r\}$ is a fixed base, $R^+$ is the associated set of positive roots, and $C$ is the open fundamental chamber [S10, printed p. 238, PDF p. 245]. The simple roots in $\Delta$ form a basis of the real inner product space $E$ [S10, §8.4, Definition 8.12, printed p. 206, PDF p. 213].
>
> By Definition 8.20 [S10, §8.4, printed p. 210, PDF p. 217], the open chamber is
> $$
> C=\{H\in E:\langle\alpha_k,H\rangle>0\text{ for every }k\}.
> $$
> Definition 8.39 [S10, §8.8, printed p. 222, PDF p. 229] orders all of $E$ by nonnegative **real** coefficients.
> $$
> \mu\succeq\lambda\quad\Longleftrightarrow\quad
> \mu-\lambda=\sum_{k=1}^r c_k\alpha_k
> \quad\text{with }c_k\in\mathbb R_{\ge0}.
> $$

## Hints

> [!hint]- Hint 1
> Write the difference in the basis $\Delta$. Which coordinates of $H$ are positive by the definition of $C$?

> [!hint]- Hint 2
> If $r>1$, a dual vector $\alpha_j^*$ has zero pairing with some simple roots. Find a vector whose pairing with every simple root is one.

> [!hint]- Hint 3
> Add a small positive multiple of $\sum_k\alpha_k^*$ to $\alpha_j^*$. Take the limit in the inequality for this perturbed vector and recover the $j$th coefficient of $\mu-\lambda$.

## Solution

> [!success]- Solution
> ### Approach
> The chamber consists of vectors with positive coordinates in the dual basis. Approach each dual basis vector from inside the chamber to test a single simple root coefficient.
>
> ### Proof
> **(a) Pair a nonnegative combination with the chamber.** Suppose $\mu-\lambda=\sum_k c_k\alpha_k$ with every $c_k\ge0$. For any $H\in C$,
> $$
> \langle\mu-\lambda,H\rangle
> =\sum_k c_k\langle\alpha_k,H\rangle\ge0.
> $$
> Each term is nonnegative and the sum is positive if any coefficient is positive. The case $\mu=\lambda$ gives zero.
>
> **(b) Test a boundary direction by a limit.** Let $\gamma\in E$ satisfy the hypothesis. Set $H_0=\sum_{k=1}^r\alpha_k^*$. For each $j$ and each $t>0$ define $H_j(t)=\alpha_j^*+tH_0$. Symmetry of the real inner product and the duality relations give
> $$
> \langle\alpha_\ell,H_j(t)\rangle
> =\delta_{j\ell}+t>0
> \qquad(1\le\ell\le r).
> $$
> Thus $H_j(t)\in C$ and
> $$
> 0\le\langle\gamma,H_j(t)\rangle
> =\langle\gamma,\alpha_j^*\rangle+t\langle\gamma,H_0\rangle.
> $$
> As $t$ decreases to zero the right side tends to $\langle\gamma,\alpha_j^*\rangle$, which must therefore be nonnegative. This argument works even when $\alpha_j^*$ itself lies outside the open chamber.
>
> **(c) Recover the coefficients.** Apply (b) to $\gamma=\mu-\lambda$. Write $\gamma=\sum_k c_k\alpha_k$ using the basis property. Then
> $$
> c_j=\sum_k c_k\delta_{jk}
> =\Big\langle\alpha_j^*,\sum_k c_k\alpha_k\Big\rangle
> =\langle\gamma,\alpha_j^*\rangle\ge0.
> $$
> Definition 8.39 gives $\mu\succeq\lambda$. Together with (a) this proves both directions.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Dual Basis|Dual Basis]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]]
- [[06 - Representation Theory/Concepts/Root Systems#Simple Roots and Positive Roots|Simple Roots and Positive Roots]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Dominant Weights|Dominant Weights]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA703 - Gram Matrices of Dual Bases|LA703]] — The expansion in the printed hint reads off coefficients by pairing with dual vectors, as in (c).
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA470 - Positive Chambers and Trace Dual Cones|LA470]] — Lang's trace-zero diagonal model describes the open and closed chambers by positive and nonnegative dual-basis coordinates.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA471 - Integral Expansion of Fundamental Weights|LA471]] — In type $A$, multiplying the fundamental weights by $n$ gives integral simple root coefficients, a stronger condition than the real inequalities here.
- [[06 - Representation Theory/Exercises/Exercise Rep204 - Dominant Representatives and Negation of sl3 Weights|Rep204]] — Sorting the diagonal entries gives a point in the closed chamber, while the present test pairs a difference with every point of the open chamber.

## Notes

- **Source and proof.** Hall provides the three-part outline on printed p. 239 / PDF p. 246. The perturbation and coefficient argument is an independent solution. It works for any basis in a finite-dimensional real inner product space.
- **Two cones.** The condition on $H$ uses the dual basis because $H=\sum_k\langle\alpha_k,H\rangle\alpha_k^*$. The condition on $\mu-\lambda$ uses the original basis. For example, $\alpha_1/2\succeq0$ in positive rank even though its first simple root coefficient is not an integer.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 8|Hall Chapter 8]]
