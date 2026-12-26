---
title: "Exercise LA694: Differentiating the Trace of a Matrix Exponential"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - matrix-exponential
  - trace
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 5, Section 5.11, Exercise 2, printed p. 136, PDF p. 146"
source_refs:
  - "S10/ch-5/sec-11/ex-2"
created: 2026-12-26
---

# Exercise LA694: Differentiating the Trace of a Matrix Exponential

## Problem Statement

> [!question] Original Chapter 5, Exercise 2
> Show that for any $X$ and $Y$ in $M_n(\mathbb C)$, *even if $X$ and $Y$ do not commute*,
> $$
> \left.\frac{d}{dt}\operatorname{trace}(e^{X+tY})\right|_{t=0}
> =\operatorname{trace}(e^X Y).
> $$

## Hints

> [!hint]- Hint 1
> For a single power $(X+tY)^m$, find the terms containing exactly one $Y$. Keep the order of the factors.

> [!hint]- Hint 2
> Inside the trace, compare $X^jYX^{m-1-j}$ with $X^{m-1}Y$. Bound the differentiated series uniformly for $|t|\le1$.

## Solution

> [!success]- Solution
> ### Approach
> Each of the $m$ possible positions of the differentiated factor contributes the same trace, cancelling a factor of $m$ in the factorial.
>
> ### Proof
> Set $A(t)=X+tY$. For $m\ge1$, the product rule gives
> $$
> \frac{d}{dt}A(t)^m=\sum_{j=0}^{m-1} A(t)^j Y A(t)^{m-1-j}.
> $$
> In the operator norm, put $R=1+\|X\|+\|Y\|$. For $|t|\le1$, the derivative of $A(t)^m/m!$ has norm at most
> $$
> \frac{mR^{m-1}\|Y\|}{m!}
> =\frac{R^{m-1}\|Y\|}{(m-1)!}.
> $$
> These bounds sum to $\|Y\|e^R$. Thus the derivative series converges uniformly by the Weierstrass M-test. The original series converges at $0$, so the termwise differentiation theorem applies entry by entry. The trace is a finite sum of entries.
>
> For any two square matrices of the same size,
> $$
> \operatorname{tr}(BC)=\sum_{i,j}B_{ij}C_{ji}=\operatorname{tr}(CB).
> $$
> Taking $B=X^jY$ and $C=X^{m-1-j}$ gives
> $$
> \operatorname{tr}(X^jYX^{m-1-j})=\operatorname{tr}(X^{m-1}Y).
> $$
> Evaluate the derivative at zero and sum over all positions to get
> $$
> \begin{aligned}
> \left.\frac{d}{dt}\operatorname{tr}(e^{X+tY})\right|_{t=0}
> &=\sum_{m=1}^\infty\frac{m}{m!}\operatorname{tr}(X^{m-1}Y)\\
> &=\operatorname{tr}\left(\sum_{k=0}^\infty\frac{X^k}{k!}Y\right)
> =\operatorname{tr}(e^XY).
> \end{aligned}
> $$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity#Trace|Matrix Trace]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA58 - Trace Identities|LA58]] — The cyclic identity moves a whole block of factors across the trace.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA670 - The Ordered Product Rule for Matrix Curves|LA670]] — Iterating the ordered product rule gives the sum over positions of $Y$.

## Notes

- **Source and proof.** Hall poses the question on printed p. 136 / PDF p. 146. This independent proof differentiates the series directly.
- **Why the trace matters.** Take $X=E_{12}$ and $Y=E_{21}$ in dimension two. Since $X^2=0$, the matrix derivative at zero is $Y+(XY+YX)/2+XYX/6=Y+I/2+X/6$, whereas $e^XY=Y+E_{11}$. Both have trace $1$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 5|Hall Chapter 5]]
