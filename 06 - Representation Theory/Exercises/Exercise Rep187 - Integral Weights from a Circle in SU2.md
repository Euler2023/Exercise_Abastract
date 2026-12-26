---
title: "Exercise Rep187: Integral Weights from a Circle in SU2"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 13, printed p. 106, PDF p. 117"
source_refs:
  - "S10/ch-4/sec-9/ex-13"
created: 2026-12-21
---

# Exercise Rep187: Integral Weights from a Circle in SU2

## Problem Statement

> [!question] Original Chapter 4, Exercise 13
> Let $(\Pi,V)$ be a finite-dimensional representation of $\mathrm{SU}(2)$ with associated representation $\pi$ of $\mathfrak{su}(2)$, which extends by complex linearity to $\mathfrak{sl}(2;\mathbb C)$. (Since $\mathrm{SU}(2)$ is simply connected, Theorem 5.6 will show that every representation $\pi$ of $\mathfrak{sl}(2;\mathbb C)$ arise in this way.) If $H$ is the diagonal matrix with diagonal entries $(1,-1)$, show that $e^{2\pi iH}=I$ and use this to prove (independently of Theorem 4.34) that every eigenvalue of $\pi(H)$ is an integer.

> [!info] Theorem 5.6 and the parenthetical remark
> Let $G,K$ be matrix Lie groups with Lie algebras $\mathfrak g,\mathfrak k$. If $G$ is simply connected, each Lie algebra homomorphism $\phi:\mathfrak g\to\mathfrak k$ determines a unique Lie group homomorphism $\Phi:G\to K$ satisfying $\Phi(e^A)=e^{\phi(A)}$ for every $A\in\mathfrak g$ [S10, §5.7, printed p. 119, PDF p. 129]. Here $G=\mathrm{SU}(2)$, $K=\mathrm{GL}(V)$ and $\phi$ is the restriction of $\pi$ to $\mathfrak{su}(2)$.

> [!info] Theorem 4.34 and the claim to prove independently
> For a finite-dimensional complex representation of $\mathfrak{sl}(2;\mathbb C)$, possibly reducible, put $D=\pi(H)$, $E=\pi(X)$ and $F=\pi(Y)$, where $X=E_{12}$ and $Y=E_{21}$ are the two off-diagonal matrix units. Hall states the following [S10, §4.6, printed pp. 96, 99, PDF pp. 107, 110].
>
> 1. Every eigenvalue of $D$ is an integer. If $Dv=\lambda v$ with $v\ne0$ and $Ev=0$, then $\lambda\ge0$.
> 2. Both $E$ and $F$ are nilpotent.
> 3. The operator $S=e^Ee^{-F}e^E$ satisfies $SDS^{-1}=-D$.
> 4. If $k\in\mathbb Z$ is an eigenvalue of $D$, then so is $-|k|+2j$ for every integer $0\le j\le |k|$.
>
> This exercise asks for the first sentence of Point 1 without using any part of this theorem. [[06 - Representation Theory/Exercises/Exercise Rep188 - Reversing the Weights of sl2|Exercise 14]] addresses Point 3.

## Hints

> [!hint]- Hint 1
> Which of $H$ and $iH$ generates a one-parameter subgroup of $\mathrm{SU}(2)$? Write out the two diagonal entries of its exponential.

> [!hint]- Hint 2
> Work on a single eigenvector of $\pi(H)$. What does the period of the group action say about the modulus and argument of the scalar acting on this vector?

## Solution

> [!success]- Solution
> ### Approach
> Transport the period of the diagonal circle through the representation and apply the resulting exponential identity to one eigenvector at a time.
>
> ### Proof
> Write $\rho$ for the complex-linear extension denoted by $\pi$ in the question, reserving $\pi$ for the circle constant. Since $iH$ is skew-Hermitian and traceless, it lies in $\mathfrak{su}(2)$. For real $t$,
> $$
> g(t)=e^{tiH}=\begin{pmatrix}e^{it}&0\\0&e^{-it}\end{pmatrix}\in\mathrm{SU}(2),
> \qquad g(2\pi)=I_2.
> $$
> Hall's Theorem 3.28, equation (3.11), gives $\Pi(e^A)=e^{\rho(A)}$ for $A\in\mathfrak{su}(2)$ [S10, §3.5, printed p. 60, PDF p. 72]. Apply this to $A=tiH$. Complex linearity of the extension gives $\rho(iH)=i\rho(H)$, so
> $$
> \Pi(g(t))=e^{it\rho(H)},\qquad e^{2\pi i\rho(H)}=I_V.
> $$
> Take any eigenvector $v\ne0$ with $\rho(H)v=\lambda v$. Since $\rho(H)^k v=\lambda^k v$ for all $k\ge0$, the exponential series gives
> $$
> v=e^{2\pi i\rho(H)}v=e^{2\pi i\lambda}v.
> $$
> Thus $e^{2\pi i\lambda}=1$. Write $\lambda=a+ib$ with $a,b\in\mathbb R$. Taking absolute values gives $e^{-2\pi b}=1$, hence $b=0$. The real angle $2\pi a$ must be an integer multiple of $2\pi$, so $\lambda=a\in\mathbb Z$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]
- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]]
- [[06 - Representation Theory/Concepts/Lie Groups#Periods and Fundamental Groups|Periods and Fundamental Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep188 - Reversing the Weights of sl2|Rep188]] — Conjugation reverses the weights whose integrality follows from the circle subgroup.

## Notes

- **Source and proof.** Hall poses this exercise on printed p. 106 / PDF p. 117. The independent argument proves the integrality assertion of Theorem 4.34(1) [S10, printed p. 99, PDF p. 110] without assuming diagonalizability, irreducibility, or that theorem.
- **Scope of the integration theorem.** The problem supplies $\Pi$. To start with an arbitrary finite-dimensional complex $\mathfrak{sl}(2;\mathbb C)$-module, restrict it to $\mathfrak{su}(2)$. Hall's Theorem 5.6 [S10, §5.7, printed p. 119, PDF p. 129] integrates this homomorphism uniquely to $\mathrm{GL}(V)$ because $\mathrm{SU}(2)$ is simply connected, as given in the exercise. Extending the differential recovers the original action since $\mathfrak{su}(2)$ spans $\mathfrak{sl}(2;\mathbb C)$ over $\mathbb C$ [S10, §4.6, printed p. 96, PDF p. 107].
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]]
