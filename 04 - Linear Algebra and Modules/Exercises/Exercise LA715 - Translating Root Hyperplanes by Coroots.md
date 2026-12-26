---
title: "Exercise LA715: Translating Root Hyperplanes by Coroots"
topic: linear-algebra
difficulty: beginner
status: not-started
tags:
  - exercise
  - linear-algebra
  - hyperplanes
  - root-systems
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 12, Section 12.7, Exercise 6, printed p. 372, PDF p. 376"
source_refs:
  - "S10/ch-12/sec-7/ex-6"
created: 2026-12-26
---

# Exercise LA715: Translating Root Hyperplanes by Coroots

## Problem Statement

> [!question] Original Chapter 12, Exercise 6
> Let $\{V_{\alpha,n}\}$ denote the collection of hyperplanes in (12.20). If $H_\alpha=2\alpha/\langle\alpha,\alpha\rangle$ is the real coroot associated to a real root $\alpha$, show that
> $$
> V_{\alpha,n}+\pi mH_\alpha=V_{\alpha,n+m}.
> $$

> [!info] Background — The levels in (12.20)
> Let $K$ be a connected compact matrix Lie group, $T$ a maximal torus, and $\mathfrak t$ its Lie algebra, with the inner product induced by an $\operatorname{Ad}(K)$-invariant one on $\mathfrak k$. Write $R\subset\mathfrak t$ for the real roots [S10, Chapter 12 introduction, printed p. 345, PDF p. 349]. Each $\alpha\in R$ is nonzero and its real coroot lies in $\mathfrak t$ [S10, §11.7, Definition 11.34, printed p. 335, PDF p. 340].
>
> In preparation for the proof of Lemma 12.26, Hall defines
> $$
> V_{\alpha,n}=\{H\in\mathfrak t:\langle\alpha,H\rangle=2\pi n\},
> \qquad \alpha\in R,\quad n\in\mathbb Z.
> \tag{12.20}
> $$
> For positive roots these are the zero hyperplanes of the sine factors in the Weyl denominator [S10, §12.5, printed p. 364, PDF p. 368].

> [!warning] Source issue — Range of the shift
> The exercise leaves $m$ unspecified. Take $m\in\mathbb Z$ so that $n+m$ is again an index in (12.20). If the same level-set definition is extended to real indices, the calculation works for all real $n,m$.

## Hints

> [!hint]- Hint 1
> Pair the real coroot with its own root. How far does the value of $\langle\alpha,H\rangle$ move under translation by $\pi H_\alpha$?

> [!hint]- Hint 2
> Test an arbitrary point $B$ for membership in the translated set by subtracting the translation vector from $B$.

## Solution

> [!success]- Solution
> ### Approach
> Measure the displacement by the linear functional defining the hyperplanes. Testing membership after the inverse translation proves both inclusions at once.
>
> ### Proof
> By the normalization of $H_\alpha$,
> $$
> \langle\alpha,H_\alpha\rangle
> =\frac{2\langle\alpha,\alpha\rangle}{\langle\alpha,\alpha\rangle}=2.
> $$
> Therefore, for every $B\in\mathfrak t$,
> $$
> \begin{aligned}
> B\in V_{\alpha,n}+\pi mH_\alpha
> &\iff B-\pi mH_\alpha\in V_{\alpha,n}\\
> &\iff \langle\alpha,B\rangle-2\pi m=2\pi n\\
> &\iff \langle\alpha,B\rangle=2\pi(n+m)\\
> &\iff B\in V_{\alpha,n+m}.
> \end{aligned}
> $$
> Thus the two sets agree for all integers $n,m$, including negative shifts. In particular $V_{\alpha,n}=\alpha^\perp+\pi nH_\alpha$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]]
- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA211 - Projection onto an Orthogonal Hyperplane|LA211]] — Subtracting the component along the normal sends $H\in V_{\alpha,n}$ to $H-\pi nH_\alpha\in\alpha^\perp$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA713 - A Matrix Exponential Realizing the sl2 Reflection|LA713]] — The root reflection fixes $\alpha^\perp$ and negates the real coroot, interchanging levels $n$ and $-n$.
- [[02 - Ring Theory/Exercises/Exercise R474 - Division of a Global Power Series by an Affine Function|R474]] — Once the Weyl numerator vanishes on these translates, its affine factors can be removed successively.

## Notes

- **Source and proof.** The level-set argument is independent. Hall refers to this exercise in the proof of Lemma 12.26 [S10, §12.5, printed pp. 364–365, PDF pp. 368–369].
- **One level versus a period.** On $V_{\alpha,n}$ the reflection satisfies $s_\alpha H=H-\langle\alpha,H\rangle H_\alpha=H-2\pi nH_\alpha$. This is the shift $m=-2n$. If $\langle\lambda,H_\alpha\rangle\in\mathbb Z$, the exponential $e^{i\langle\lambda,H\rangle}$ is invariant under translation by $2\pi H_\alpha$. A single step $\pi H_\alpha$ multiplies it by $(-1)^{\langle\lambda,H_\alpha\rangle}$, which can be $-1$. Thus for the alternating numerator $\psi_\mu$ in (12.19) Hall obtains $\psi_\mu(H)=-\psi_\mu(s_\alpha H)=-\psi_\mu(H)$ on $V_{\alpha,n}$ using the full period.
- **Integrality in that application.** Hall takes $\mu$ dominant and analytically integral and assumes the half-sum $\delta$ of positive roots is analytically integral [S10, §12.4, Assumption 12.21, printed p. 359, PDF p. 363 and §12.5, Lemma 12.26, printed p. 364, PDF p. 368]. Analytic integrality means integer pairings with all $B\in\mathfrak t$ satisfying $e^{2\pi B}=I$. Proposition 12.7(1)–(2) then gives integer coroot pairings for every $\lambda=w\cdot(\mu+\delta)$ [S10, §12.1, Definitions 12.3–12.4, printed p. 346, PDF p. 350 and §12.2, printed p. 348, PDF p. 352]. The translation identity itself requires no weight hypothesis.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 12|Hall Chapter 12]]
