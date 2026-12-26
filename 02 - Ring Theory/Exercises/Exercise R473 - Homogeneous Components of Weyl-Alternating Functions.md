---
title: "Exercise R473: Homogeneous Components of Weyl-Alternating Functions"
topic: ring-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - ring-theory
  - graded-rings
  - power-series
  - weyl-group
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 10, Section 10.9, Exercise 5, printed p. 305, PDF p. 311"
source_refs:
  - "S10/ch-10/sec-9/ex-5"
created: 2026-12-26
---

# Exercise R473: Homogeneous Components of Weyl-Alternating Functions

## Problem Statement

> [!question] Original Chapter 10, Exercise 5
> Suppose $f$ is an analytic function on $\mathfrak h$, meaning that $f$ can be expressed in coordinates in a globally convergent power series. Collect together all the terms in this power series that are homogeneous of degree $k$, so that $f$ is the sum of homogeneous polynomials $p_k$ of degree $k$. Show that if $f$ is alternating with respect to the action of $W$, so is each of the polynomials $p_k$.

> [!info] Two transformation laws
> The Weyl group $W$ acts linearly on the complex Cartan subalgebra $\mathfrak h$ [S10, §9.1, printed p. 242, PDF p. 249 and Chapter 10 opening, printed p. 267, PDF p. 273]. A polynomial $p$ is homogeneous of degree $k$ if $p(cH)=c^k p(H)$ for all scalars $c$ and all $H$. A function $f:\mathfrak h\to\mathbb C$ is Weyl alternating if
> $$
> f(w\cdot H)=\det(w)f(H)\qquad(w\in W,\ H\in\mathfrak h).
> $$
> See [S10, §10.5, unnumbered discussion before Definition 10.19 and Definition 10.20, printed pp. 284–285, PDF pp. 290–291].

## Hints

> [!hint]- Hint 1
> Replace $H$ by $tH$ in the alternating identity. How does a monomial of total degree $k$ depend on $t$?

> [!hint]- Printed hint
> Show that the composition of a homogeneous polynomial with a linear transformation is again a homogeneous polynomial.

> [!hint]- Hint 2
> Fix $w$ and $H$. In the power series for $f(w\cdot(tH))-\det(w)f(tH)$, identify the coefficient of $t^k$. What would happen if there were a first nonzero coefficient?

## Solution

> [!success]- Solution
> ### Approach
> Scaling by one parameter records total degree as a power of that parameter. Because the Weyl action commutes with scaling, comparison of coefficients separates the alternating identity into one identity for each degree.
>
> ### Proof
> Choose coordinates $z_1,\ldots,z_r$ on $\mathfrak h$. If $c_{\mathbf n}$ is the coefficient of the monomial $z_1^{n_1}\cdots z_r^{n_r}$, then
> $$
> p_k(H)=\sum_{n_1+\cdots+n_r=k}
> c_{\mathbf n}\,z_1(H)^{n_1}\cdots z_r(H)^{n_r}.
> $$
> Each sum is finite because $0\le n_j\le k$. Each term scales by $t^k$ upon replacing $H$ by $tH$. For any linear map $T:\mathfrak h\to\mathfrak h$, the coordinates of $TH$ are linear forms in those of $H$. Thus $p_k\circ T$ is a polynomial and
> $$
> p_k(T(tH))=p_k(tTH)=t^k p_k(TH).
> $$
> This also covers a composition that vanishes identically.
>
> Fix $H\in\mathfrak h$ and $w\in W$. The given expansion $f=\sum_{k\ge0}p_k$ converges at both $tH$ and $t(w\cdot H)$. Substituting into the alternating identity gives, for every real $t$,
> $$
> \begin{aligned}
> 0&=f(w\cdot(tH))-\det(w)f(tH)\\
> &=\sum_{k\ge0} b_k t^k,\qquad
> b_k=p_k(w\cdot H)-\det(w)p_k(H).
> \end{aligned}
> $$
> To see that all coefficients vanish, suppose $m$ is the least index with $b_m\ne0$. Convergence at $t=1$ implies $b_k\to0$, so $|b_k|\le M$ for some $M$. For $0<|t|<1$, division by $t^m$ and a geometric-series bound give
> $$
> |b_m|=\left|\sum_{j\ge1}b_{m+j}t^j\right|
> \le \frac{M|t|}{1-|t|}.
> $$
> Letting $t\to0$ contradicts $b_m\ne0$. Thus $p_k(w\cdot H)=\det(w)p_k(H)$ for every $k$, and $w,H$ were arbitrary.

## Related Concepts

- [[02 - Ring Theory/Concepts/Filtered and Graded Algebras#Definitions|Graded Algebras]]
- [[02 - Ring Theory/Concepts/Polynomial Rings#Multivariate Polynomials|Multivariate Polynomials]]
- [[02 - Ring Theory/Concepts/Formal Power Series#Definition|Formal Power Series]] — Formal equality is coefficientwise by definition. Here the proof starts from equality of function values.
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]
- [[06 - Representation Theory/Concepts/Weyl Character Formula|Weyl Character Formula]]

## Related Exercises

- [[02 - Ring Theory/Exercises/Exercise R267 - Homogeneous Decomposition in Graded Integral Closures|R267]] — Lang's exercise isolates homogeneous terms with a scaling parameter in a polynomial identity.
- [[06 - Representation Theory/Exercises/Exercise Rep230 - Alternation of the Weyl Denominator|Rep230]] — The Weyl denominator gives an analytic alternating function to which the coefficient argument applies.
- [[02 - Ring Theory/Exercises/Exercise R472 - Divisibility by a Linear Form on a Hyperplane|R472]] — Each alternating component vanishes on every reflection hyperplane, so its defining linear form divides the component.

## Notes

- **Source and proof.** In the proof of Lemma 10.22 Hall assigns the alternation of the homogeneous pieces of an exponential sum to this exercise [S10, §10.5, printed pp. 286–287, PDF pp. 292–293]. The independent argument above proves coefficient uniqueness directly. Restricting the scalar parameter to real values suffices.
- **Rank-one check.** For the reflection $z\mapsto-z$, alternation is oddness. The degree-$k$ identity becomes $(-1)^k p_k(z)=-p_k(z)$, forcing every even component, including the constant term, to vanish.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 10|Hall Chapter 10]]
