---
title: "Exercise Rep234: Continuous Characters of a Torus"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
  - characters
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 11, Section 11.8, Exercise 2, printed p. 341, PDF p. 346"
source_refs:
  - "S10/ch-11/sec-8/ex-2"
created: 2026-12-26
---

# Exercise Rep234: Continuous Characters of a Torus

## Problem Statement

> [!question] Original Chapter 11, Exercise 2
> (a) Show that every continuous homomorphism from $S^1$ to $S^1$ is of the form $u\mapsto u^m$ for some $m\in\mathbb Z$.
>
> (b) Show that every continuous homomorphism from $(S^1)^k\to S^1$ is of the form
> $$
> (u_1,\ldots,u_k)\mapsto u_1^{m_1}\cdots u_k^{m_k}
> $$
> for some integers $m_1,\ldots,m_k$.

> [!info] Circle characters and the exponential map
> A torus is a matrix Lie group isomorphic to a finite product of copies of $S^1\cong\mathrm U(1)$ [S10, §11.1, Definition 11.1, printed p. 310, PDF p. 315]. A continuous character here means a continuous homomorphism into the multiplicative group $S^1$.
>
> Hall's Definition 1.18 requires a Lie group homomorphism between matrix Lie groups to be a continuous group homomorphism [S10, §1.4, printed p. 22, PDF p. 34]. For such a map $\Phi:G\to H$, Theorem 3.28 gives a unique real-linear map $\phi:\mathfrak g\to\mathfrak h$ satisfying
> $$
> \Phi(e^X)=e^{\phi(X)}\qquad (X\in\mathfrak g)
> $$
> [S10, §3.5, (3.11), printed p. 60, PDF p. 72]. Thus the printed hint applies under the given continuity hypothesis.

> [!warning] Source issue — circle coordinates in Proposition 11.4
> The statement uses $e^{2\pi\theta_j}$ instead of $e^{2\pi i\theta_j}$ [S10, §11.1, printed p. 312, PDF p. 317]. For real $\theta_j\ne0$ the printed expression does not have modulus one. The proof uses the corrected circle coordinates when applying this exercise in (11.1) [S10, printed p. 314, PDF p. 319].

## Hints

> [!hint]- Printed hint for (a)
> Use Theorem 3.28.

> [!hint]- Hint 1
> Find the real line in $\mathbb C$ consisting of the $X$ for which $|e^{tX}|=1$ for every real $t$. What can a real-linear endomorphism of this line do to $i$?

> [!hint]- Hint 2
> The parameters $0$ and $2\pi$ give the same element of the circle. Compare their images, then restrict a character of the product to each coordinate circle.

## Solution

> [!success]- Solution
> ### Approach
> A circle homomorphism acts on its one-dimensional Lie algebra by a real scalar. The period $2\pi$ forces the scalar to be an integer. Each coordinate circle of the torus contributes one such integer.
>
> ### Proof
> **(a)** View $S^1$ as a group of $1\times 1$ complex matrices. Its Lie algebra is $i\mathbb R$ because $|e^{tX}|=e^{t\operatorname{Re}X}$ equals $1$ for every real $t$ exactly when $\operatorname{Re}X=0$.
>
> For a continuous homomorphism $\Phi:S^1\to S^1$, write $\phi(i)=ia$ with $a\in\mathbb R$ for the map in Theorem 3.28. Real linearity and (3.11) give
> $$
> \Phi(e^{it})=e^{\phi(it)}=e^{iat}\qquad(t\in\mathbb R).
> $$
> Taking $t=2\pi$ yields $e^{2\pi ia}=\Phi(1)=1$, so $a=m\in\mathbb Z$. Every $u\in S^1$ can be written as $e^{it}$, and therefore $\Phi(u)=e^{imt}=u^m$. The integer is unique since differentiating $e^{imt}$ at $t=0$ recovers $im$.
>
> **(b)** Let $\chi:(S^1)^k\to S^1$ be a continuous homomorphism. For $1\le j\le k$, let $\iota_j(u)$ have entry $u$ in position $j$ and $1$ elsewhere. Each $\chi\circ\iota_j$ is a continuous circle homomorphism, so (a) supplies a unique $m_j\in\mathbb Z$ with $\chi(\iota_j(u))=u^{m_j}$. Since $(u_1,\ldots,u_k)=\prod_{j=1}^k\iota_j(u_j)$, we obtain
> $$
> \chi(u_1,\ldots,u_k)
> =\prod_{j=1}^k\chi(\iota_j(u_j))
> =\prod_{j=1}^k u_j^{m_j}.
> $$
> Conversely, every integer power is continuous and multiplicative on $S^1$, including negative powers since $u^{-1}=\overline u$. Thus every displayed product defines a continuous character, and restricting to the coordinate circles recovers the entire exponent vector.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Tori and Maximal Tori]]
- [[06 - Representation Theory/Concepts/Lie Groups#Homomorphisms|Lie Group Homomorphisms]]
- [[06 - Representation Theory/Concepts/Exponential Map#The Lie Group-Lie Algebra Connection|The Exponential Map and Homomorphisms]]
- [[01 - Group Theory/Concepts/Group Homomorphisms#Kernel and Image|Kernel and Image]]
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]
- [[06 - Representation Theory/Concepts/Characters|Characters]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Weight Lattice|Weight Lattice]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA667 - Continuous Characters of the Real Line|LA667]] — The character $t\mapsto e^{iat}$ of the additive real line descends to the circle exactly when $a$ is an integer.
- [[06 - Representation Theory/Exercises/Exercise Rep24 - Differentiable Homomorphisms from the Circle Group|Rep24]] — Artin's matrix-valued version imposes the same period condition on every eigenvalue of the generator.
- [[06 - Representation Theory/Exercises/Exercise Rep187 - Integral Weights from a Circle in SU2|Rep187]] — Restriction to a diagonal circle forces integral weights in a representation of $\mathrm{SU}(2)$.

## Notes

- **Source and proof.** Hall supplies the question and the hint for (a). The independent proof also gives uniqueness and the converse. Under pointwise multiplication of characters, exponent vectors add, identifying the character group with $\mathbb Z^k$.
- **Logical dependence.** The proof of Proposition 11.4 explicitly uses this exercise to obtain (11.1) for every continuous character [S10, §11.1, printed p. 314, PDF p. 319]. The derivation here uses only Theorem 3.28 and the product decomposition of the torus.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 11|Hall Chapter 11]]
