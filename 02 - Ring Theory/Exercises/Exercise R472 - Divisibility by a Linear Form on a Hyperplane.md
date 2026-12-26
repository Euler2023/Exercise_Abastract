---
title: "Exercise R472: Divisibility by a Linear Form on a Hyperplane"
topic: ring-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - ring-theory
  - polynomial-rings
  - hyperplanes
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 10, Section 10.9, Exercise 4, printed p. 305, PDF p. 311"
source_refs:
  - "S10/ch-10/sec-9/ex-4"
created: 2026-12-26
---

# Exercise R472: Divisibility by a Linear Form on a Hyperplane

## Problem Statement

> [!question] Original Chapter 10, Exercise 4
> Suppose that $f:\mathfrak h\to\mathbb C$ is a polynomial and that $f(H)=0$ whenever $\langle\alpha,H\rangle=0$. Show that $f$ is divisible in the space of polynomial functions by $\langle\alpha,H\rangle$.

> [!info] The linear function defining the hyperplane
> Here $\mathfrak h$ is the complex Cartan subalgebra. A polynomial function is a polynomial in the coordinates of a basis of $\mathfrak h$. A linear change of coordinates preserves this property [S10, Chapter 10 opening, printed p. 267, PDF p. 273 and §10.5, unnumbered discussion before Definition 10.19, printed p. 284, PDF p. 290].
>
> In the proof of Proposition 10.21(2), Hall applies this exercise to a positive root $\alpha$ and the hyperplane $V_\alpha=\{H:\langle\alpha,H\rangle=0\}$ [S10, §10.5, printed pp. 285–286, PDF pp. 291–292]. Since the Hermitian inner product is linear in the second argument, $L(H)=\langle\alpha,H\rangle$ is a complex-linear form [S10, §A.6, Definition A.9, printed p. 415, PDF p. 419]. The argument works for every nonzero $\alpha\in\mathfrak h$.

## Hints

> [!hint]- Hint 1
> Choose $u$ with $L(u)=1$. How can a basis of $\ker L$ be extended to a basis of $\mathfrak h$ using $u$?

> [!hint]- Printed hint
> Choose coordinates $z_1,\ldots,z_r$ on $\mathfrak h$ for which $\langle\alpha,H\rangle=z_1$.

> [!hint]- Hint 2
> View $f$ as a polynomial in $z_1$ with coefficients in $\mathbb C[z_2,\ldots,z_r]$. Which coefficient survives restriction to the hyperplane?

## Solution

> [!success]- Solution
> ### Approach
> Make the linear form the first coordinate. The restriction to the hyperplane then gives exactly the constant term in that coordinate.
>
> ### Proof
> Write $r=\dim_{\mathbb C}\mathfrak h$. Since $\alpha\ne0$, positive definiteness gives $\langle\alpha,\alpha\rangle>0$. Set
> $$
> u=\frac{\alpha}{\langle\alpha,\alpha\rangle}.
> $$
> Then $L(u)=1$. Every $H$ can be written as $L(H)u+(H-L(H)u)$, where the second summand lies in $\ker L$. Also $\mathbb C u\cap\ker L=0$ since $L(cu)=c$. Thus adjoining $u$ as the first vector to a basis of $\ker L$ gives a basis of $\mathfrak h$ with first coordinate $z_1=L(H)$.
>
> In these coordinates write
> $$
> f(H)=\sum_{j=0}^{d} z_1^j a_j(z_2,\ldots,z_r).
> $$
> Setting $z_1=0$ shows that $a_0$ vanishes at every point of $\mathbb C^{r-1}$. Hence $a_0$ is the zero polynomial. Indeed, for zero variables this says a constant is zero. In positive dimension, fix all but the last variable. A nonzero univariate polynomial has at most its degree many roots, by successively factoring out each distinct linear root factor. Since $\mathbb C$ is infinite, all coefficients in the last variable vanish for each choice of the others. Induction on the number of variables gives the assertion.
>
> Define the polynomial function
> $$
> g(H)=\sum_{j=1}^{d} z_1^{j-1}a_j(z_2,\ldots,z_r),
> $$
> taking an empty sum to be zero. Then $f(H)=z_1g(H)=\langle\alpha,H\rangle g(H)$ for every $H$, as required.

## Related Concepts

- [[02 - Ring Theory/Concepts/Polynomial Rings#Multivariate Polynomials|Multivariate Polynomials]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Ordered Bases and Coordinates|Ordered Bases and Coordinates]]
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[06 - Representation Theory/Concepts/Weyl Character Formula|Weyl Character Formula]]

## Related Exercises

- [[02 - Ring Theory/Exercises/Exercise R96 - A Line Meets a Degree d Curve at Most d Times|R96]] — In the exceptional case of Artin's plane-curve problem the same factorization applies after translating the line through the origin.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA9 - Vandermonde Determinant|LA9]] — Coinciding rows force the determinant to vanish on each hyperplane $u_i=u_j$, giving the factors $u_i-u_j$.
- [[06 - Representation Theory/Exercises/Exercise Rep222 - The Alternating Product of Positive Roots|Rep222]] — Each positive root contributes one linear factor to the alternating product in Hall's application.

## Notes

- **Source and proof.** Hall gives the coordinate hint and uses the result in the proof of Proposition 10.21(2). The independent proof above obtains the factor without assuming that proposition.
- **Why the vanishing occurs.** A root reflection fixes its hyperplane pointwise and has determinant $-1$. On that hyperplane a Weyl-alternating polynomial therefore satisfies $f(H)=-f(H)$, so $f(H)=0$ over $\mathbb C$ [S10, §10.5, Definition 10.20 and proof of Proposition 10.21(2), printed pp. 285–286, PDF pp. 291–292].
- **Degenerate case.** The question leaves $\alpha$ implicit. If $\alpha=0$, the hypothesis forces $f=0$ everywhere. The factorization $f=Lg$ still holds with $g=0$, although $L$ cannot serve as a coordinate.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 10|Hall Chapter 10]]
