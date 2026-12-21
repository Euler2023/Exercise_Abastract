---
title: "Exercise Rep42: Elements of SL2R on One-Parameter Groups"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - one-parameter-groups
  - matrix-logarithms
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Miscellaneous Ex. M.2, printed p. 287, PDF p. 299"
created: 2026-08-24
---

# Exercise Rep42: Elements of SL2R on One-Parameter Groups

## Problem Statement

> [!question] Miscellaneous Exercise M.2
> Which elements of $SL_2(\mathbb R)$ lie on a one-parameter group?

> [!info] The Lie algebra and the exponential
> Artin's Proposition 9.5.10 identifies one-parameter groups in $SL_n(\mathbb R)$ with the maps $t\mapsto e^{tA}$ for real trace-zero matrices $A$ [S1, printed p. 275, PDF p. 287]. Thus $P$ lies on such a group exactly when $P=e^X$ for a real traceless $X$, by absorbing the time parameter into $X$.

## Hints

> [!hint]- Hint 1
> If $P=e^X$ with $X\in\mathfrak{sl}_2(\mathbb R)$, classify $X$ by the sign of its determinant.

> [!hint]- Hint 2
> Treat trace $-2$ separately from traces greater than $-2$.

## Solution

> [!success]- Solution
> ### Approach
> Use the quadratic identity for traceless matrices to bound the trace of an exponential and construct a logarithm in each admissible case.
>
> ### Proof
> For $P\in SL_2(\mathbb R)$ the criterion is
>
> $$
> P\in\exp(\mathfrak{sl}_2(\mathbb R))
> \quad\Longleftrightarrow\quad
> \operatorname{tr}P>-2\ \text{or}\ P=-I.
> $$
>
> **Necessity.** For any $2\times2$ matrix $M$, direct multiplication gives $M^2-(\operatorname{tr}M)M+(\det M)I=0$. If $\operatorname{tr}X=0$, then $X^2=-(\det X)I$. Separate the even and odd powers of $X$ in the exponential series to obtain
>
> $$
> e^X=\begin{cases}
> \cosh(s)I+\dfrac{\sinh s}{s}X,&\det X=-s^2<0,\\
> I+X,&\det X=0,\\
> \cos(\theta)I+\dfrac{\sin\theta}{\theta}X,&\det X=\theta^2>0.
> \end{cases}
> $$
>
> The traces are $2\cosh s$, $2$ and $2\cos\theta$, respectively. Trace $-2$ requires $\cos\theta=-1$, forcing $\sin\theta=0$ and $e^X=-I$.
>
> **Sufficiency.** Put $c=\operatorname{tr}P/2$ and $Y=P-cI$. The identity for $P$ gives $Y^2=(c^2-1)I$ and $\operatorname{tr}Y=0$. We construct a real traceless logarithm in the original coordinates.
>
> - If $c>1$, choose $s>0$ with $\cosh s=c$. Take $X=sY/\sinh s$. Then $X^2=s^2I$ and the first formula gives $e^X=cI+Y=P$.
> - If $c=1$, then $Y^2=0$, so $e^Y=I+Y=P$.
> - If $-1<c<1$, choose $0<\theta<\pi$ with $\cos\theta=c$. Take $X=\theta Y/\sin\theta$. Then $X^2=-\theta^2I$ and the last formula gives $e^X=cI+Y=P$.
> - If $P=-I$, use $X=\pi\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, whose square is $-\pi^2I$.
>
> For instance, $\begin{pmatrix}-1&1\\0&-1\end{pmatrix}$ has trace $-2$ but fails the criterion. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|Matrix Centralizers and Similarity]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA294 - Fixed-Trace Quadrics in SL2R|LA294]] — Identify the two noncentral classes of trace $-2$ that fail the exponential criterion.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA691 - Image of the Exponential Map for SL2R|LA691]] — Hall asks for the same exponential image via eigenvalues and Jordan forms.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA673 - A Trace Zero Formula for Two by Two Exponentials|LA673]] — The square of a traceless $2\times2$ matrix reduces its exponential to two terms.
- [[06 - Representation Theory/Exercises/Exercise Rep27 - Conjugacy Orbits of Traceless Two by Two Matrices|Rep27]] — The sign of the determinant distinguishes the types of traceless generators.

## Notes

- Every real logarithm $X$ of $P$ must have trace zero because $e^{\operatorname{tr}X}=\det P=1$ and $\operatorname{tr}X$ is real [S1, Lemma 9.5.9, printed p. 274, PDF p. 286]. Thus the test also decides whether $P$ has any real matrix logarithm.
- **Source status:** M.2 was visually checked at [S1, Ch. 9, Misc. Ex. M.2, printed p. 287, PDF p. 299]. The classification is independent.

