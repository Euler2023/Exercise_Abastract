---
title: "Exercise LA695: The Baker-Campbell-Hausdorff Formula through Third Order"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - matrix-exponential
  - commutators
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 5, Section 5.11, Exercise 3, printed p. 136, PDF p. 146"
source_refs:
  - "S10/ch-5/sec-11/ex-3"
created: 2026-12-26
---

# Exercise LA695: The Baker-Campbell-Hausdorff Formula through Third Order

## Problem Statement

> [!question] Original Chapter 5, Exercise 3
> Compute $\log(e^X e^Y)$ through third order in $X$ and $Y$ by calculating directly with the power series for the exponential and the logarithm. Show this gives the same answer as the Baker–Campbell–Hausdorff formula.

> [!info] The series to compare
> Hall takes $\log(I+P)=\sum_{m\ge1}(-1)^{m+1}P^m/m$ whenever it converges [S10, §2.3, Definition 2.7, (2.9), printed p. 37, PDF p. 49]. For sufficiently small complex square matrices $X,Y$ of the same size, the Baker–Campbell–Hausdorff (BCH) expansion begins
> $$
> X+Y+\tfrac12[X,Y]+\tfrac1{12}[X,[X,Y]]-\tfrac1{12}[Y,[X,Y]]+\cdots,
> $$
> where $[A,B]=AB-BA$. Hall states this expansion in §5.2, (5.3), printed p. 110, PDF p. 120, and obtains these terms from the integral formula in §5.6, printed pp. 118–119, PDF pp. 128–129 [S10].

## Hints

> [!hint]- Hint 1
> Replace $(X,Y)$ by $(tX,tY)$ to track total degree with one variable. In the product of the exponentials, all copies of $X$ precede all copies of $Y$.

> [!hint]- Hint 2
> If $P=tA+t^2B+t^3C+\cdots$, then the coefficient of $t^3$ in $P^2$ is $AB+BA$. Keep the two products separate until you collect the coefficients of individual words.

## Solution

> [!success]- Solution
> ### Approach
> Compute the logarithm through degree three in ordered products and only then identify the commutators.
>
> ### Proof
> For fixed $X,Y\in M_n(\mathbb C)$, let $P(t)=e^{tX}e^{tY}-I$. In a submultiplicative operator norm, $P(t)=O(t)$ as $t\to0$. Consequently $\|P(t)\|<1$ for sufficiently small $t$, and the part of the logarithm series from the fourth power onward has norm at most $\|P(t)\|^4/(1-\|P(t)\|)=O(t^4)$.
>
> Multiplication of the absolutely convergent exponential series gives
> $$
> \begin{aligned}
> P(t)&=tA+t^2B+t^3C+O(t^4),\\
> A&=X+Y,\\
> B&=\tfrac12X^2+XY+\tfrac12Y^2,\\
> C&=\tfrac16X^3+\tfrac12X^2Y+\tfrac12XY^2+\tfrac16Y^3.
> \end{aligned}
> $$
> Substituting into $P-P^2/2+P^3/3$ yields
> $$
> \log(I+P(t))=tA+t^2(B-A^2/2)
> +t^3\left(C-\tfrac12(AB+BA)+\tfrac13 A^3\right)+O(t^4).
> $$
> In degree two the squares cancel and $B-A^2/2=(XY-YX)/2$. For degree three,
> $$
> \begin{aligned}
> AB+BA&=X^3+Y^3+\tfrac32(X^2Y+XY^2)\\
> &\quad+\tfrac12(YX^2+Y^2X)+XYX+YXY.
> \end{aligned}
> $$
> Each of the eight ordered words occurs once in $A^3$. Thus $X^3$ and $Y^3$ have coefficient $1/6-1/2+1/3=0$. The coefficients of $X^2Y,XY^2$ are $1/2-3/4+1/3=1/12$, those of $YX^2,Y^2X$ are $-1/4+1/3=1/12$, and those of $XYX,YXY$ are $-1/2+1/3=-1/6$. The cubic term without $t^3$ is therefore
> $$
> \begin{aligned}
> &\tfrac1{12}(X^2Y-2XYX+YX^2+Y^2X-2YXY+XY^2)\\
> &\qquad=\tfrac1{12}\bigl([X,[X,Y]]-[Y,[X,Y]]\bigr).
> \end{aligned}
> $$
> Reading off the homogeneous terms gives
> $$
> \log(e^Xe^Y)=X+Y+\tfrac12[X,Y]
> +\tfrac1{12}[X,[X,Y]]-\tfrac1{12}[Y,[X,Y]]
> +O\bigl((\|X\|+\|Y\|)^4\bigr),
> $$
> in agreement with (5.3). For the joint remainder bound, put $t=\|X\|+\|Y\|$ and apply the calculation to $X/t,Y/t$ when $t>0$. Their norms are at most one, so the exponential tails are bounded uniformly by the scalar exponential tails and $\|P(t)\|\le e^{2t}-1$. At the origin the identity holds directly.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms|Matrix Logarithms]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA27 - Noncommutative Binomial Expansions|LA27]] — Expanding $(X+Y)^3$ without reordering gives the eight words used here.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA696 - Termination of the BCH Series for Strictly Upper Triangular Matrices|LA696]] — Strict upper triangularity makes the cubic approximation exact in sizes at most four.

## Notes

- **Source and proof.** The question appears on printed p. 136 / PDF p. 146. The direct multiplication is an independent derivation. It also works formally by comparing coefficients, without any claim of global analytic convergence.
- **Check.** Exact rational arithmetic on the fourteen nonempty words of lengths one through three reproduced all the coefficients above.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 5|Hall Chapter 5]]
