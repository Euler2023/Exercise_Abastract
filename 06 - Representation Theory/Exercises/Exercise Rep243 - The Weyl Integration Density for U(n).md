---
title: "Exercise Rep243: The Weyl Integration Density for U(n)"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - compact-groups
  - weyl-formula
  - vandermonde-determinant
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 12, Section 12.7, Exercise 9, printed p. 372, PDF p. 376"
source_refs:
  - "S10/ch-12/sec-7/ex-9"
created: 2026-12-26
---

# Exercise Rep243: The Weyl Integration Density for U(n)

## Problem Statement

> [!question] Original Chapter 12, Exercise 9
> Let $K=\mathrm U(n)$ and let $T$ be the diagonal subgroup of $K$. Show that the density $\rho(\cdot)$ in the Weyl integral formula (Theorem 11.30) can be computed explicitly as
> $$
> \rho(\operatorname{diag}(e^{i\theta_1},\ldots,e^{i\theta_n}))
> =\prod_{1\le j\le k\le n}|e^{i\theta_j}-e^{i\theta_k}|^2.
> $$

> [!warning] Source issue — the diagonal factors
> The printed index $j\le k$ includes $j=k$ and makes the right side zero for every $n\ge1$ [S10, §12.7, printed p. 372, PDF p. 376]. This contradicts the integral formula with constant integrand $1$. The intended product is over $1\le j<k\le n$. In particular, the correct empty product for $\mathrm U(1)$ is $1$.

> [!info] Density and normalization in Theorem 11.30
> Let $K$ be a connected compact matrix Lie group with maximal torus $T$, Weyl group $W=N(T)/T$ and $\mathfrak f=\mathfrak t^\perp$ in $\mathfrak k$ for an invariant inner product. The prime restricts the adjoint action to $\mathfrak f$. With all three invariant measures normalized to total mass one, (11.12)–(11.13) give
> $$
> \begin{aligned}
> \rho(t)&=\det(\operatorname{Ad}'_{t^{-1}}-I),\\
> \int_K f(x)\,dx
> &=\frac1{|W|}\int_T\rho(t)
> \int_{K/T} f(yty^{-1})\,d[y]\,dt
> \end{aligned}
> $$
> for continuous $f$ [S10, §11.6, printed p. 332, PDF p. 337]. The factor $1/|W|$ is outside $\rho$.

> [!info] What descends to the torus
> Hall's real roots satisfy $[H,X_\alpha]=i\langle\alpha,H\rangle X_\alpha$ for $H\in\mathfrak t$ [S10, §11.7, Definition 11.34, printed p. 335, PDF p. 340]. Write $\delta$ for the half-sum of the positive roots. Analytic integrality means pairing integrally with every $B$ such that $e^{2\pi B}=I$ [S10, §12.1, Definitions 12.3–12.4, printed p. 346, PDF p. 350].
>
> With $\delta$ analytically integral, Assumption 12.21 and (12.12)–(12.13) give $Q(e^H)=q(H)$, where
> $$
> q(H)=\sum_{w\in W}\det(w)e^{i\langle w\cdot\delta,H\rangle}.
> $$
> Proposition 12.24 replaces $\rho(t)$ in the integral by $|Q(t)|^2$. Its proof pairs each root with its negative to obtain
> $$
> \rho(e^H)=|q(H)|^2
> =\prod_{\alpha\in R^+}
> \left|e^{i\langle\alpha,H\rangle/2}-e^{-i\langle\alpha,H\rangle/2}\right|^2.
> $$
> Even when $q$ does not descend, $e^H\mapsto |q(H)|^2$ is well defined [S10, §12.4, printed pp. 359–361, PDF pp. 363–365, and §12.6, unnumbered discussion after Proposition 12.31, printed p. 370, PDF p. 374].

> [!warning] Source issue — restriction of the determinant
> In the last determinant display in the proof of Proposition 12.24, the prime on $\operatorname{Ad}'_{e^{-H}}$ drops out [S10, printed p. 361, PDF p. 365]. The preceding display and (11.12) use the restriction. On the full Lie algebra the toral directions are fixed, so subtracting $I$ would force a zero determinant for $\mathrm U(n)$.

## Hints

> [!hint]- Hint 1
> Compute the commutator of $H=i\operatorname{diag}(\theta_1,\ldots,\theta_n)$ with the matrix unit $E_{jk}$. Which pairs give positive roots?

> [!hint]- Printed hint
> Use Proposition 12.24, as interpreted in Sect. 12.6 in the case where $\delta$ is not necessarily analytically integral.

> [!hint]- Hint 2
> Multiply the difference of half-angle exponentials by $e^{i(\theta_j+\theta_k)/2}$. This leaves its modulus unchanged.

## Solution

> [!success]- Solution
> ### Approach
> Each off-diagonal pair of matrix units gives a pair of opposite roots. After taking absolute squares each pair contributes one squared chord length between two eigenvalues on the unit circle.
>
> ### Proof
> **The torus and its roots.** Put $z_j=e^{i\theta_j}$ and $t=\operatorname{diag}(z_1,\ldots,z_n)=e^H$ with $H=i\operatorname{diag}(\theta_1,\ldots,\theta_n)$. The diagonal torus contains matrices with distinct entries. Commuting with one such matrix forces preservation of each coordinate line, so $T$ is its own centralizer and is maximal. A normalizer permutes these eigenlines, and all permutations occur via permutation matrices. The kernel consists of the diagonal unitaries, giving $W\simeq S_n$.
>
> Identify $\mathfrak t$ with $\mathbb R^n$ using the angles and the inner product $-\operatorname{tr}(AB)$ on skew-Hermitian matrices. The complexification of $\mathfrak u(n)$ is $\mathfrak{gl}_n(\mathbb C)$ since every complex matrix is a sum of a skew-Hermitian matrix and $i$ times another. Here
> $$
> [H,E_{jk}]=i(\theta_j-\theta_k)E_{jk}.
> $$
> The diagonal units span the zero eigenspace for the joint action. The remaining units give all the roots $e_j-e_k$, $j\ne k$. Choose the positive system $j<k$, obtained by evaluating on any strictly decreasing angle vector.
>
> **The half-sum.** Coordinate $j$ occurs positively $n-j$ times and negatively $j-1$ times. Thus
> $$
> \delta_j=\frac{n+1-2j}{2}.
> $$
> In these coordinates $e^{2\pi B}=I$ means that the corresponding real vector has integer entries. For odd $n$ all $\delta_j$ are integers. For even $n$ they are half-integers, and shifting any one angle by $2\pi$ changes every term of $q(H)$ by the same sign $-1$. The absolute square is unchanged. This is precisely where §12.6 is needed.
>
> **The density.** In the product from Proposition 12.24 the factor for $j<k$ is
> $$
> \left|e^{i(\theta_j-\theta_k)/2}-e^{-i(\theta_j-\theta_k)/2}\right|^2
> =\left|e^{-i(\theta_j+\theta_k)/2}(z_j-z_k)\right|^2
> =|z_j-z_k|^2.
> $$
> Hence the corrected formula is
> $$
> \boxed{\rho(t)=\prod_{1\le j<k\le n}|z_j-z_k|^2.}
> $$
> It holds also for repeated eigenvalues, since the product involved no division.
>
> **Direct determinant verification.** The real space $\mathfrak f$ is the direct sum, over $j<k$, of the planes $uE_{jk}-\overline uE_{kj}$ with $u\in\mathbb C$. Conjugation by $t^{-1}$ acts on the parameter $u$ by $z_k/z_j$. Subtracting the identity gives multiplication by $z_k/z_j-1$. The real determinant of multiplication by $a+ib$ is $a^2+b^2$, so this plane contributes $|z_k/z_j-1|^2=|z_k-z_j|^2$. Multiplying the block determinants proves the same formula directly from (11.12).

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]
- [[06 - Representation Theory/Concepts/Characters#Weyl Integration on a Maximal Torus|Weyl Integration on a Maximal Torus]]
- [[06 - Representation Theory/Concepts/Weyl Character Formula#The Weyl Denominator Formula|The Weyl Denominator Formula]]
- [[06 - Representation Theory/Concepts/Root Systems#Classical Root Systems|Classical Root Systems]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA707 - The Type A Weyl Denominator as a Vandermonde Determinant|LA707]] — The descending-power determinant there gives the product whose absolute square occurs here.
- [[06 - Representation Theory/Exercises/Exercise Rep230 - Alternation of the Weyl Denominator|Rep230]] — The determinant sign in the alternating sum disappears after taking the absolute square.
- [[06 - Representation Theory/Exercises/Exercise Rep234 - Continuous Characters of a Torus|Rep234]] — Its integer exponent criterion explains why the individual half-integral exponentials fail to descend.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA244 - Fourier Modes on the Unit Circle|LA244]] — Orthogonality of circle monomials in each variable gives the normalization check below.

## Notes

- **Source and proof.** Hall provides the general integral formula, the denominator computation and the half-integral interpretation. The specialization, the real-plane calculation and the normalization check are independent derivations.
- **Normalization.** By the Vandermonde identity in [[04 - Linear Algebra and Modules/Exercises/Exercise LA707 - The Type A Weyl Denominator as a Vandermonde Determinant|LA707]], $\rho(t)=|\det(z_j^{n-k})_{j,k=1}^n|^2$. The determinant has $n!$ signed monomials with distinct exponent vectors. With normalized angular measure the integral of each cross term is zero, since one coordinate has nonzero frequency. Every diagonal term integrates to one. Thus $\int_T\rho(t)\,dt=n!=|W|$, as required by (11.13).
- **Computational check.** For $1\le n\le5$, exact arithmetic at the distinct phases $z_j=(1+i(j-1))/(1-i(j-1))$ gave equal values for the real block determinant, squared Vandermonde determinant and strict product. Repeating an eigenvalue gave zero for $n\ge2$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 12|Hall Chapter 12]]
