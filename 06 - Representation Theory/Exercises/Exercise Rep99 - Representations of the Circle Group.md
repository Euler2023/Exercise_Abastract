---
title: "Exercise Rep99: Representations of the Circle Group"
topic: representation-theory
difficulty: advanced
status: not-started
tags: [exercise, representation-theory]
source: "Michael Artin, Algebra, 2nd ed., Ch. 10, Section 8, Ex. 8.6, printed p. 320, PDF p. 332"
created: 2026-08-27
---

# Exercise Rep99: Representations of the Circle Group

## Problem Statement

> [!question] Exercise 8.6
> *(representations of the circle group)* All representations here are assumed to be differentiable functions of $\theta$. Let $G$ be the circle group $\{e^{i\theta}\}$.
>
> (a) Let $\rho$ be a representation of $G$ on a vector space $V$. Show that there exists a positive definite $G$-invariant Hermitian form on $V$.
>
> (b) Prove Maschke's Theorem for $G$.
>
> (c) Describe the representations of $G$ in terms of one-parameter groups, and use that description to prove that the irreducible representations are one-dimensional.
>
> (d) Verify the orthogonality relations, using an analogue of the Hermitian product (10.9.6).

> [!info] Artin's conventions and the two references
> Artin works with finite-dimensional nonzero complex representation spaces [S1, §10.1, printed p. 293, PDF p. 305]. Maschke's theorem for finite groups asserts decomposition as a direct sum of irreducibles [S1, Corollary 10.3.8(a), printed p. 298, PDF p. 310]. Part (b) asks for this conclusion for the circle.
>
> In (10.9.6) Artin pairs two characters of $SU_2$ by integrating the conjugate of the first times the second against volume normalized to mass one [S1, printed p. 313, PDF p. 325]. The circle analogue uses normalized arc length. Complex conjugation matters here because circle characters need not be real-valued.

## Hints

> [!hint]- Hint 1
> Replace the finite average by $(2\pi)^{-1}\int_0^{2\pi}\cdots d\theta$.

> [!hint]- Hint 2
> Differentiate the unitary identity at the identity element, diagonalize the skew-Hermitian generator, and apply the period $2\pi$ to each eigenvalue.

## Solution

> [!success]- Solution
> ### Approach
> Average a positive definite Hermitian form to split off invariant complements, then classify the circle weights and integrate their character products.
>
> ### Proof
> **(a)** Choose a **positive definite** Hermitian form $h$ on $V$ and write $U(\theta)=\rho(e^{i\theta})$. Define
>
> $$
> h_G(v,w)=\frac1{2\pi}\int_0^{2\pi}h(U(\theta)v,U(\theta)w)\,d\theta.
> $$
>
> Integration preserves sesquilinearity and Hermitian symmetry. For $v\ne0$ the continuous integrand in $h_G(v,v)$ is positive everywhere since every $U(\theta)$ is invertible. Replacing the arguments by $U(\phi)v,U(\phi)w$ translates the variable by $\phi$. Periodicity leaves the integral unchanged.
>
> **(b)** For an invariant subspace $W$, take $v\in W^\perp$ and $w\in W$. Invariance gives
>
> $$
> h_G(U(\theta)v,w)=h_G(v,U(-\theta)w)=0.
> $$
>
> Thus $W^\perp$ is invariant and $V=W\oplus W^\perp$. Whenever a nonzero proper invariant subspace exists, apply this splitting and induct on dimension to obtain a direct sum of irreducibles.
>
> **(c)** In an $h_G$-orthonormal basis, each $U(\theta)$ is unitary. This differentiable homomorphism from $(\mathbb R,+)$ satisfies $U(\theta)=e^{\theta A}$ with $A=U'(0)$ by Theorem 9.5.2 [S1, printed pp. 272–273, PDF pp. 284–285]. Differentiating $U(\theta)^*U(\theta)=I$ at zero gives $A^*=-A$. The Hermitian matrix $-iA$ has an orthonormal eigenbasis and real eigenvalues $k_j$ by Corollary 8.6.7 [S1, printed p. 244, PDF p. 256]. Each eigenvector transforms by $e^{ik_j\theta}$ and $U(2\pi)=I$ forces $k_j\in\mathbb Z$.
>
> Thus every representation splits into invariant lines, so an irreducible representation has dimension one. Conversely, each character $\chi_k(e^{i\theta})=e^{ik\theta}$ for $k\in\mathbb Z$ defines a differentiable one-dimensional representation, which is necessarily irreducible.
>
> **(d)** With the convention of (10.9.6),
>
> $$
> \langle\chi_k,\chi_\ell\rangle
> =\frac1{2\pi}\int_0^{2\pi}\overline{e^{ik\theta}}e^{i\ell\theta}\,d\theta
> =\frac1{2\pi}\int_0^{2\pi}e^{i(\ell-k)\theta}\,d\theta
> =\delta_{k\ell}.
> $$
>
> For $k=\ell$ the integrand is one. Otherwise the primitive $e^{i(\ell-k)\theta}/(i(\ell-k))$ has equal endpoint values. This also distinguishes all the irreducible characters. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Characters|Characters]]
- [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|Normal Operators and the Spectral Theorem]]
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory Definition]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep24 - Differentiable Homomorphisms from the Circle Group|Rep24]] — A real rotation of frequency $m$ gives two complex weights $m$ and $-m$.
- [[06 - Representation Theory/Exercises/Exercise Rep100 - Irreducible Representations of O2|Rep100]] — A reflection exchanges the two opposite circle weights.
- [[06 - Representation Theory/Exercises/Exercise Rep187 - Integral Weights from a Circle in SU2|Rep187]] — The same period argument forces integral weights in representations of $SU_2$.

## Notes

- **Source status:** Artin labels this exercise 8.6 in the exercise section on representations of $SU_2$ [S1, Ch. 10, printed p. 320, PDF p. 332]. The corresponding text is §10.9. All four parts are independently derived.

