---
title: "Exercise Rep230: Alternation of the Weyl Denominator"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - root-systems
  - weyl-group
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 10, Section 10.9, Exercise 3, printed p. 305, PDF p. 311"
source_refs:
  - "S10/ch-10/sec-9/ex-3"
created: 2026-12-26
---

# Exercise Rep230: Alternation of the Weyl Denominator

## Problem Statement

> [!question] Original Chapter 10, Exercise 3
> Using Proposition 10.16, show that the Weyl denominator is a Weyl-alternating function.

> [!info] The denominator and the action on exponentials
> Fix a complex semisimple Lie algebra $\mathfrak g=\mathfrak k_{\mathbb C}$ with Cartan subalgebra $\mathfrak h=\mathfrak t_{\mathbb C}$, Weyl group $W$ and positive roots $R^+$ [S10, Ch. 10, opening notation, printed p. 267, PDF p. 273]. Put $\delta=\frac12\sum_{\alpha\in R^+}\alpha$ [S10, §8.7, Definition 8.37, printed p. 220, PDF p. 227]. The action on $i\mathfrak t$ is orthogonal, with determinant $\pm1$. Hall defines the Weyl denominator by
> $$
> q(H)=\sum_{v\in W}\det(v)e^{\langle v\cdot\delta,H\rangle},
> \qquad H\in\mathfrak h
> $$
> [S10, §10.4, discussion before Theorem 10.14 and Definition 10.15, printed p. 279, PDF p. 285].
>
> Proposition 10.16 states that the functions $E_\lambda(H)=e^{\langle\lambda,H\rangle}$ for distinct $\lambda\in\mathfrak h$ are linearly independent in $C^\infty(\mathfrak h)$. Thus finite expansions have unique coefficients [S10, §10.4, statement on printed p. 281, PDF p. 287, explanation and proof on printed pp. 282–283, PDF pp. 288–289].
>
> A function $f:\mathfrak h\to\mathbb C$ is Weyl alternating when $f(w\cdot H)=\det(w)f(H)$ for every $w\in W$ and $H\in\mathfrak h$ [S10, §10.5, Definition 10.20, printed p. 285, PDF p. 291].

## Hints

> [!hint]- Hint 1
> Expand $f$ in exponentials indexed by the finite orbit $W\cdot\delta$. Which coefficient of $f$ becomes the coefficient of $E_\eta$ in $H\mapsto f(w\cdot H)$?

> [!hint]- Hint 2
> In the sum for $q$, collect all terms with $v\cdot\delta=\eta$. Left multiplication by $w$ carries their indexing set bijectively to the one for $w\cdot\eta$. What happens to the determinant?

## Solution

> [!success]- Solution
> ### Approach
> Use Proposition 10.16 to translate alternation into a condition on the unique coefficients of an exponential expansion. Verify that condition by multiplying the Weyl group indices on the left.
>
> ### Proof
> **The coefficient criterion.** Let $\Omega=W\cdot\delta$ and write $f=\sum_{\lambda\in\Omega}c_\lambda E_\lambda$, allowing zero coefficients. Each $w$ extends complex linearly from the real space $i\mathfrak t$ to $\mathfrak h$. Its matrix in an orthonormal basis of $i\mathfrak t$ is real orthogonal, hence unitary on the complexification. Thus
> $$
> \langle\lambda,w\cdot H\rangle
> =\langle w^{-1}\cdot\lambda,H\rangle.
> $$
> Since $w$ permutes $\Omega$, we obtain
> $$
> f(w\cdot H)-\det(w)f(H)
> =\sum_{\eta\in\Omega}
> \big(c_{w\cdot\eta}-\det(w)c_\eta\big)E_\eta(H).
> $$
> Proposition 10.16 shows that this difference vanishes identically if and only if $c_{w\cdot\eta}=\det(w)c_\eta$ for every $\eta\in\Omega$.
>
> **Apply the criterion to $q$.** For $\eta\in\Omega$ set $S_\eta=\{v\in W:v\cdot\delta=\eta\}$. By Definition 10.15, $c_\eta=\sum_{v\in S_\eta}\det(v)$. Left multiplication by $w$ gives a bijection $S_\eta\to S_{w\cdot\eta}$, with inverse given by left multiplication by $w^{-1}$. Consequently
> $$
> c_{w\cdot\eta}=\sum_{v\in S_\eta}\det(wv)
> =\det(w)\sum_{v\in S_\eta}\det(v)
> =\det(w)c_\eta.
> $$
> This proves $q(w\cdot H)=\det(w)q(H)$ for every $w$ and $H$.
>
> **Alternative proof by reindexing.** Directly put $v=wu$ in the defining sum. The inner product identity gives
> $$
> \begin{aligned}
> q(w\cdot H)
> &=\sum_{u\in W}\det(wu)e^{\langle wu\cdot\delta,w\cdot H\rangle}\\
> &=\det(w)\sum_{u\in W}\det(u)e^{\langle u\cdot\delta,H\rangle}
> =\det(w)q(H).
> \end{aligned}
> $$
> This also works with any fixed $\lambda\in\mathfrak h$ in place of $\delta$, even if different group elements have the same image of $\lambda$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Weyl Character Formula#The Weyl Denominator Formula|The Weyl Denominator Formula]]
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Independence|Linear Independence]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants#Key Properties|Multiplicativity of the Determinant]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep222 - The Alternating Product of Positive Roots|Rep222]] — A product of linear root factors transforms by the same determinant character.
- [[06 - Representation Theory/Exercises/Exercise Rep8 - Weyl Denominator for sl2|Rep8]] — The rank-one denominator $z-z^{-1}$ changes sign when the nonidentity reflection replaces $z$ by $z^{-1}$.
- [[02 - Ring Theory/Exercises/Exercise R473 - Homogeneous Components of Weyl-Alternating Functions|R473]] — Uniqueness of homogeneous components transfers the same transformation law to each degree of a power series.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA707 - The Type A Weyl Denominator as a Vandermonde Determinant|LA707]] — In type $A$ the signed orbit sum becomes a determinant whose rows are permuted by $W$.

## Notes

- **Source and proof.** Hall refers to Exercise 3 immediately after Definition 10.20. Both proofs here are independent derivations. Corollary 10.17 assumes alternation and deduces the coefficient rule for finite sums with integral exponents [S10, §10.4, (10.16)–(10.17), printed p. 283, PDF p. 289]. The first proof establishes both directions on the orbit directly.
- **Zeros.** If a reflection fixes $H$, its determinant is $-1$, so $q(H)=-q(H)$ and $q(H)=0$. Neither proof divides by the denominator.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 10|Hall Chapter 10]]
