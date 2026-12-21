---
title: "Exercise Rep188: Reversing the Weights of sl2"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 14, printed p. 107, PDF p. 118"
source_refs:
  - "S10/ch-4/sec-9/ex-14"
created: 2026-12-21
---

# Exercise Rep188: Reversing the Weights of sl2

## Problem Statement

> [!question] Original Chapter 4, Exercise 14
> Let $(\Pi,V)$ be a finite-dimensional representation of $\mathrm{SU}(2)$ with associated representation $\pi$ of $\mathfrak{su}(2)$, which extends by complex linearity to $\mathfrak{sl}(2;\mathbb C)$. If $X$, $Y$, and $H$ are the usual basis element for $\mathfrak{sl}(2;\mathbb C)$, compute $e^Xe^{-Y}e^X$ and show that
> $$
> e^Xe^{-Y}e^X H(e^Xe^{-Y}e^X)^{-1}=-H.
> $$
> Use this result to give a different proof of Point 3 of Theorem 4.34.

> [!info] Basis and target identity
> Hall uses the basis [S10, §4.6, printed p. 96, PDF p. 107]
> $$
> X=\begin{pmatrix}0&1\\0&0\end{pmatrix},\qquad
> Y=\begin{pmatrix}0&0\\1&0\end{pmatrix},\qquad
> H=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
> $$
> For every finite-dimensional complex representation of $\mathfrak{sl}(2;\mathbb C)$, Theorem 4.34(3) asserts that $S=e^{\pi(X)}e^{-\pi(Y)}e^{\pi(X)}$ satisfies $S\pi(H)S^{-1}=-\pi(H)$ [S10, printed p. 99, PDF p. 110].

## Hints

> [!hint]- Hint 1
> Use $X^2=Y^2=0$ in the two-dimensional matrix calculation. Check which coordinate lines the resulting product exchanges.

> [!hint]- Hint 2
> The factors $e^X$ and $e^{-Y}$ lie outside $\mathrm{SU}(2)$. To transport conjugation through $\pi$, differentiate $\pi(e^{tA}Be^{-tA})$ and use preservation of brackets.

## Solution

> [!success]- Solution
> ### Approach
> Compute a conjugation reversing $H$ in dimension two and transport it using the differential equation for conjugation by an exponential.
>
> ### Proof
> **Compute the product in dimension two.** The exponential series terminate after their linear terms. Thus
> $$
> w=(I+X)(I-Y)(I+X)
> =\begin{pmatrix}1&1\\0&1\end{pmatrix}
> \begin{pmatrix}1&0\\-1&1\end{pmatrix}
> \begin{pmatrix}1&1\\0&1\end{pmatrix}
> =\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
> $$
> Direct multiplication gives $wH=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}=-Hw$. Since $w^{-1}=-w$, it follows that $wHw^{-1}=-H$.
>
> **Transport the calculation to $V$.** For $A,B\in\mathfrak{sl}(2;\mathbb C)$ let $C(t)=e^{tA}Be^{-tA}$. It has trace zero by invariance of trace under conjugation. Differentiating the exponential series gives $C'(t)=[A,C(t)]$. Set $D(t)=\pi(C(t))$ and $P=\pi(A)$. Linearity and the Lie bracket identity give $D'(t)=[P,D(t)]$. Consequently
> $$
> \frac{d}{dt}\bigl(e^{-tP}D(t)e^{tP}\bigr)
> =e^{-tP}\bigl(-PD(t)+[P,D(t)]+D(t)P\bigr)e^{tP}=0.
> $$
> At $t=0$ this constant is $\pi(B)$. Evaluating at $t=1$ and rearranging proves
> $$
> \pi(e^ABe^{-A})=e^{\pi(A)}\pi(B)e^{-\pi(A)}.
> $$
> Starting with $B=H$, apply the identity successively with $A=X,-Y,X$, each time using the preceding conjugate as the new $B$. Since $\pi(-Y)=-\pi(Y)$, this yields
> $$
> S\pi(H)S^{-1}=\pi(wHw^{-1})=\pi(-H)=-\pi(H).
> $$
> This works for any finite-dimensional complex Lie algebra representation. In particular, if $\pi(H)v=\lambda v$, then $\pi(H)Sv=-\lambda Sv$. The invertible map $S$ identifies the weight spaces of weights $\lambda$ and $-\lambda$.

## Related Concepts

- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep187 - Integral Weights from a Circle in SU2|Rep187]] — The circle subgroup explains the integrality of the weights paired by conjugation.

## Notes

- **Source and proof.** The question appears on printed p. 107 / PDF p. 118. Hall's proof on printed p. 100 / PDF p. 111 expands the adjoint actions in the representation. The independent argument above first computes $w$ and transfers the resulting matrix identity using differentiation.
- **Domain check.** Although $w$ is unitary of determinant one, the second column of $I+X$ and the first column of $I-Y$ each have norm $\sqrt{2}$. Thus neither factor can be passed to $\Pi$. The Lie algebra argument also avoids assuming that $\pi(X)^2$ and $\pi(Y)^2$ vanish in every representation.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]]
