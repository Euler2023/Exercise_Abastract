---
title: "Exercise LA697: A Product of Exponentials for a Commutator Eigenvector"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - matrix-exponential
  - commutators
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 5, Section 5.11, Exercise 5, printed p. 136, PDF p. 146"
source_refs:
  - "S10/ch-5/sec-11/ex-5"
created: 2026-12-26
---

# Exercise LA697: A Product of Exponentials for a Commutator Eigenvector

## Problem Statement

> [!question] Original Chapter 5, Exercise 5
> Suppose $X$ and $Y$ are $n\times n$ complex matrices satisfying $[X,Y]=\alpha Y$ for some complex number $\alpha$. Suppose further that there is no nonzero integer $n$ such that $\alpha=2\pi in$. Show that
> $$
> e^Xe^Y=\exp\left\{X+\frac{\alpha}{1-e^{-\alpha}}Y\right\}.
> $$

> [!warning] Source issue at zero
> The printed hypotheses allow $\alpha=0$. The quotient in both the question and the hint then has the form $0/0$. Use the removable value $1$, since $1-e^{-\alpha}=\alpha+O(\alpha^2)$ near zero. The printed $n$ in $2\pi in$ ranges over all nonzero integers independently of the matrix size.

> [!info] The derivative used in the hint
> For a smooth curve $Z(t)$ of complex square matrices, Hall's Theorem 5.4 gives
> $$
> \frac{d}{dt}e^{Z(t)}=e^{Z(t)} f(\operatorname{ad}_{Z(t)})(Z'(t)),
> \qquad \operatorname{ad}_Z(W)=[Z,W].
> $$
> Here $f(z)=(1-e^{-z})/z$ for $z\ne0$, and its entire series $\sum_{k\ge0}(-1)^kz^k/(k+1)!$ gives $f(0)=1$ [S10, §5.4, printed p. 114, PDF p. 124, and Theorem 5.4, (5.11), printed p. 115, PDF p. 125].

## Hints

> [!hint]- Printed hint
> Let $A(t)=e^Xe^{tY}$ and let
> $$
> B(t)=\exp\left\{X+\frac{\alpha}{1-e^{-\alpha}}tY\right\}.
> $$
> Using Theorem 5.4, show that $A(t)$ and $B(t)$ satisfy the same differential equation with the same value at $t=0$.

> [!hint]- Hint 1
> Write the exponent in $B(t)$ as $Z(t)=X+ctY$. What is $[Z(t),Y]$?

> [!hint]- Hint 2
> Apply the entire series to $Y$ one power of $\operatorname{ad}_{Z(t)}$ at a time. Once you have $B'=BY$, differentiate $B(t)e^{-tY}$.

## Solution

> [!success]- Solution
> ### Approach
> On the span of $Y$, the commutator with $X+ctY$ acts by the same scalar for every $t$. Choose $c$ to cancel the scalar in the derivative formula.
>
> ### Proof
> The only zeros of $f$ occur at $2\pi ik$ for nonzero integers $k$, since $e^{-\alpha}=1$ precisely for $\alpha\in2\pi i\mathbb Z$ and $f(0)=1$. Thus we may set
> $$
> c=\frac1{f(\alpha)}=
> \begin{cases}
> \alpha/(1-e^{-\alpha}) & \alpha\ne0,\\
> 1 & \alpha=0.
> \end{cases}
> $$
> Let $Z(t)=X+ctY$ and $B(t)=e^{Z(t)}$. Since $[Y,Y]=0$,
> $$
> [Z(t),Y]=[X,Y]+ct[Y,Y]=\alpha Y.
> $$
> Induction gives $(\operatorname{ad}_{Z(t)})^k(Y)=\alpha^kY$ for all $k\ge0$, with the zeroth power acting as the identity. Applying the series term by term yields
> $$
> f(\operatorname{ad}_{Z(t)})(cY)=c f(\alpha)Y=Y.
> $$
> Theorem 5.4 and $Z'(t)=cY$ now give $B'(t)=B(t)Y$. Differentiating the exponential series in the single matrix $Y$ gives $A'(t)=A(t)Y$ as well, and $A(0)=B(0)=e^X$.
>
> For any solution $D$ of this equation,
> $$
> \frac{d}{dt}\bigl(D(t)e^{-tY}\bigr)
> =D(t)Ye^{-tY}-D(t)Ye^{-tY}=0.
> $$
> Thus $D(t)=D(0)e^{tY}$, so $A(t)=B(t)$ for every real $t$. Taking $t=1$ proves the asserted identity. The argument includes $Y=0$ and the commuting case $\alpha=0$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA672 - The Exponential of a Two by Two Triangular Matrix|LA672]] — For $X=\operatorname{diag}(a,d)$ and $Y=E_{12}$, the divided difference in the exponential gives the same factor with $\alpha=a-d$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA693 - Invertibility Criterion for the Exponential Differential|LA693]] — The scalar zeros used here control invertibility of the full operator in that exercise.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA698 - A Product with No Traceless Logarithm in Dimension Two|LA698]] — At $\alpha=2\pi i$ the desired product can lie outside the exponential image of $\mathfrak{sl}(2;\mathbb C)$.

## Notes

- **Source and proof.** The problem and printed hint appear on printed p. 136 / PDF p. 146. The derivation follows the hint independently, using Hall's Theorem 5.4, proved on printed p. 116 / PDF p. 126.
- **Scope.** Only $f(\alpha)$ needs to be invertible as a scalar. Other eigenvalues of $\operatorname{ad}_{Z(t)}$ can be zeros of $f$. The proof uses no convergence assumption on the Baker–Campbell–Hausdorff series.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 5|Hall Chapter 5]]
