---
title: "Exercise LA698: A Product with No Traceless Logarithm in Dimension Two"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - matrix-exponential
  - matrix-logarithm
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 5, Section 5.11, Exercise 6, printed p. 136, PDF p. 146"
source_refs:
  - "S10/ch-5/sec-11/ex-6"
created: 2026-12-26
---

# Exercise LA698: A Product with No Traceless Logarithm in Dimension Two

## Problem Statement

> [!question] Original Chapter 5, Exercise 6
> Give an example of matrices $X$ and $Y$ in $\mathfrak{sl}(2;\mathbb C)$ such that $[X,Y]=2\pi iY$ but such that there does not exist any $Z$ in $\mathfrak{sl}(2;\mathbb C)$ with $e^X e^Y=e^Z$. Use Example 3.41 and compare Exercise 5.

> [!info] The two comparisons
> Hall's Example 3.41 proves that
> $$
> J=\begin{pmatrix}-1&1\\0&-1\end{pmatrix}\in\mathrm{SL}(2;\mathbb C)
> $$
> has no logarithm in $\mathfrak{sl}(2;\mathbb C)$, the space of traceless complex $2\times2$ matrices [S10, §3.7, Example 3.41, (3.18), printed p. 67, PDF p. 79].
>
> For complex square matrices satisfying $[X,Y]=\alpha Y$, Exercise 5 asks for $e^Xe^Y=\exp(X+cY)$ when $\alpha\notin2\pi i(\mathbb Z\setminus\{0\})$, with $c=\alpha/(1-e^{-\alpha})$ and removable value $c=1$ at zero [S10, §5.11, Exercise 5, printed p. 136, PDF p. 146].

## Hints

> [!hint]- Hint 1
> If $X=\operatorname{diag}(a,-a)$, compute its commutator with the matrix unit $E_{12}$.

> [!hint]- Hint 2
> Choose $a$ to make $e^X=-I$. Which sign of $E_{12}$ gives the upper-right entry $+1$ in the product?

## Solution

> [!success]- Solution
> ### Approach
> Use the difference of two diagonal entries to obtain $2\pi i$ in the bracket, then choose a square-zero matrix to recover the precise Jordan block from Example 3.41.
>
> ### Proof
> Let $E=E_{12}$ and take
> $$
> X=\begin{pmatrix}\pi i&0\\0&-\pi i\end{pmatrix},
> \qquad Y=-E=\begin{pmatrix}0&-1\\0&0\end{pmatrix}.
> $$
> Both matrices have trace zero. Since $XY=\pi iY$ and $YX=-\pi iY$, we have $[X,Y]=2\pi iY$. Moreover, $e^{\pi i}=e^{-\pi i}=-1$ and $Y^2=0$, so
> $$
> e^X e^Y=(-I)(I-E)=-I+E=J.
> $$
> This is exactly the matrix excluded by Example 3.41.
>
> To verify the obstruction directly, any $Z$ with $e^Z=J$ commutes with $J$ because it commutes with every partial sum of its exponential series. Thus it commutes with $E=J+I$. Writing $Z=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ gives
> $$
> ZE=\begin{pmatrix}0&a\\0&c\end{pmatrix}
> =EZ=\begin{pmatrix}c&d\\0&0\end{pmatrix}.
> $$
> Hence $c=0$ and $a=d$. If $\operatorname{tr}Z=0$, then $2a=0$, so $Z=bE$ and $e^Z=I+bE$ has diagonal entries $1$. This contradicts $e^Z=J$.
>
> Exercise 5 would produce a traceless exponent $X+cY$ whenever its coefficient is defined. Here $\alpha=2\pi i$ makes $1-e^{-\alpha}=0$ with nonzero numerator. The example rules out every traceless exponent, including those outside the span of $X,Y$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|Matrix Centralizers and Similarity]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms|Matrix Logarithms]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA697 - A Product of Exponentials for a Commutator Eigenvector|LA697]] — The construction tests exactly one of the excluded nonzero multiples of $2\pi i$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA691 - Image of the Exponential Map for SL2R|LA691]] — The same nonscalar matrix of trace $-2$ is also excluded in the real problem, where the full exponential image is classified.

## Notes

- **Source and proof.** The question appears on printed p. 136 / PDF p. 146. Hall proves Example 3.41 by considering eigenvalue multiplicities. The choice of factors and the centralizer proof here are independent.
- **A logarithm in the larger space.** In $M_2(\mathbb C)$ the matrix $\pi iI-E$ exponentiates to $J$, since its commuting summands give $e^{\pi i}(I-E)=J$. Its trace is $2\pi i$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 5|Hall Chapter 5]]
