---
title: "Exercise LA693: Invertibility Criterion for the Exponential Differential"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - matrix-exponential
  - eigenvalues
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 5, Section 5.11, Exercise 1, printed p. 135, PDF p. 145"
source_refs:
  - "S10/ch-5/sec-11/ex-1"
created: 2026-12-26
---

# Exercise LA693: Invertibility Criterion for the Exponential Differential

## Problem Statement

> [!question] Original Chapter 5, Exercise 1
> Let $X$ be a linear transformation on a finite-dimensional real or complex vector space. Show that
> $$
> \frac{I-e^{-X}}{X}
> $$
> is invertible if and only if none of the eigenvalues of $X$ (over $\mathbb C$) is of the form $2\pi in$, with $n$ an nonzero integer.
>
> *Remark.* This exercise, combined with the formula in Theorem 5.4, gives the following result (in the language of differentiable manifolds): The exponential map $\exp:\mathfrak g\to G$ is a local diffeomorphism near $X\in\mathfrak g$ if and only if $\operatorname{ad}_X:\mathfrak g\to\mathfrak g$ has no eigenvalue of the form $2\pi in$, with $n$ a nonzero integer.

> [!info] The quotient and the differential
> Hall evaluates the entire function
> $$
> f(z)=\sum_{k=0}^\infty\frac{(-1)^k z^k}{(k+1)!},
> \qquad f(0)=1,\qquad f(z)=\frac{1-e^{-z}}{z}\quad(z\ne0)
> $$
> at an operator by the same power series. Thus the quotient means $f(X)$ even for singular $X$. For complex square matrices $X,Y$ of the same size, Theorem 5.4 gives
> $$
> (d\exp)_X(Y)=e^X f(\operatorname{ad}_X)(Y),
> \qquad \operatorname{ad}_X(Y)=[X,Y]=XY-YX.
> $$
> [S10, §5.4, series on printed p. 114, PDF p. 124, and Theorem 5.4, (5.10), printed p. 115, PDF p. 125.]

## Hints

> [!hint]- Hint 1
> Locate all scalar zeros of $f$. What does $f(X)$ do to an eigenvector of $X$?

> [!hint]- Hint 2
> If $f(X)$ is singular, use commutation with $X$ to find an eigenvector of $X$ inside its kernel. Work over $\mathbb C$ for this step.

## Solution

> [!success]- Solution
> ### Approach
> Restrict $X$ to the kernel of its own power series. This finds an eigenvalue responsible for singularity even when $X$ has no eigenbasis.
>
> ### Proof
> If the space is real, extend scalars to $\mathbb C$. The real coefficients and absolute convergence of the series imply that $f(X_{\mathbb C})$ is the complexification of $f(X)$. Its kernel consists of $u+iv$ with both $u$ and $v$ in the real kernel. Thus invertibility is unchanged, since an endomorphism of a finite-dimensional space is invertible exactly when its kernel is zero.
>
> Work now over $\mathbb C$. For $z\ne0$, the condition $f(z)=0$ means $e^{-z}=1$. Comparing absolute values forces $\operatorname{Re}z=0$, and comparing arguments gives $\operatorname{Im}z\in2\pi\mathbb Z$. Since $f(0)=1$, the zero set is precisely $2\pi i(\mathbb Z\setminus\{0\})$.
>
> If $Xv=\lambda v$ with $v\ne0$, then $X^kv=\lambda^kv$ for all $k\ge0$, so $f(X)v=f(\lambda)v$. Every eigenvalue in the zero set therefore makes $f(X)$ singular.
>
> Conversely, suppose $W=\ker f(X)$ is nonzero. Every partial sum commutes with $X$, and continuity of multiplication gives $Xf(X)=f(X)X$ in the limit. Hence $XW\subseteq W$. The fundamental theorem of algebra gives a root $\lambda$ of the characteristic polynomial of $X|_W$, with an eigenvector $v\in W\setminus\{0\}$. Then $0=f(X)v=f(\lambda)v$, so $\lambda$ is one of the excluded numbers. This proves both implications.
>
> **The printed remark.** A matrix Lie group $G$ is a smooth manifold with $T_I G=\mathfrak g$ [S10, §3.8, Corollaries 3.45–3.46, printed pp. 70–71, PDF pp. 82–83]. Left translation by $e^{-X}$ identifies $T_{e^X}G$ with $\mathfrak g$. Theorem 5.4 then identifies the translated differential with $f(\operatorname{ad}_X)$ on $\mathfrak g$, which is stable under $\operatorname{ad}_X$. Applying the criterion with $\operatorname{ad}_X$ in place of $X$ gives exactly the spectral condition in the remark. An invertible differential gives a local diffeomorphism by the inverse function theorem, and a smooth local inverse forces an invertible differential by the chain rule.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA170 - Rank and Spectrum of the Commutator Operator|LA170]] — For the full complex matrix algebra, the eigenvalues tested in the remark are the differences of eigenvalues of $X$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA698 - A Product with No Traceless Logarithm in Dimension Two|LA698]] — The commutator has eigenvalue $2\pi i$ in a concrete example where the differential loses a direction.

## Notes

- **Source and proof.** The question and remark are on printed p. 135 / PDF p. 145. The phrase “an nonzero integer” is retained as printed. The kernel argument is independent. The discussion of the remark uses Hall's derivative formula and the manifold inverse function theorem.
- **Check at zero.** For $X^2=0$, the series gives $f(X)=I-X/2$ with inverse $I+X/2$, even if $X$ is a nonzero nilpotent matrix.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 5|Hall Chapter 5]]
