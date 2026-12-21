---
title: "Exercise LA416: Isotropic Powers Span Harmonic Polynomials"
topic: linear-algebra
difficulty: advanced
status: not-started
tags:
  - exercise
  - linear-algebra
  - harmonic-polynomials
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. XIII, Exercises, Exercise 34, printed p. 551, PDF p. 566"
created: 2026-09-26
---

# Exercise LA416: Isotropic Powers Span Harmonic Polynomials

## Problem Statement

> [!question] Lang, Chapter XIII, Exercise 34 (continuation of Exercise 33)
> Let $k$ be algebraically closed of characteristic $0$, and let $n\ge3$. Prove that $\operatorname{Har}(n,d)$ is spanned over $k$ by the polynomials
>
> $$
> H_c^d(X)=(c_1X_1+\cdots+c_nX_n)^d,
> \qquad c\in k^n,\quad \sum_i c_i^2=0.
> $$
>
> **Printed hint (summary).** Take $Q\in\operatorname{Har}(n,d)$ orthogonal to all $H_c^d$ with $c\in k^n$. By Exercise 33(h), it suffices to show that $r^2\mid Q$. For $\sum_i c_i^2=0$, Exercise 33(j) gives $Q(c)=0$. The Hilbert Nullstellensatz gives $Q^s=r^2F$ for some $s>0$. Since $n\ge3$, $r^2$ is irreducible, so $r^2\mid Q$.

> [!info] Facts from Exercise 33
> Write $\operatorname{Pol}(n,d)$ for the homogeneous polynomials of degree $d$, with negative degrees zero. Let $\Delta=\sum_i\partial_{X_i}^2$, $\operatorname{Har}(n,d)=\ker\Delta$ in degree $d$, and $r^2=\sum_i X_i^2$. The Fischer pairing $\langle P,Q\rangle=(P(\partial)Q)(0)$ is symmetric and nondegenerate. Part (h) gives the orthogonal direct sum
> $$
> \operatorname{Pol}(n,d)=\operatorname{Har}(n,d)\oplus r^2\operatorname{Pol}(n,d-2).
> $$
> Part (i) makes $H_c^d$ harmonic when $r^2(c)=0$. Part (j) with $m=d>0$ gives $\langle Q,H_c^d\rangle=d!Q(c)$ [S2, Ch. XIII, Ex. 33(b), (d)–(j), printed pp. 550–551, PDF pp. 565–566].

> [!warning] Scope of the printed hint
> The opening line of the hint writes $c\in k^n$ without repeating $r^2(c)=0$. Read $H_c^d$ there with the restriction from Exercise 33(i). Assuming orthogonality for every $c$ without that restriction would test a potentially larger span. Part (h) explains why divisibility suffices. The Nullstellensatz supplies the divisibility step together with irreducibility.

## Hints

> [!hint]- Hint 1
> Let $W$ be the span of the indicated powers. Exercise 33(i) puts $W$ inside $\operatorname{Har}(n,d)$. Test the orthogonal complement of $W$ within that space.

> [!hint]- Hint 2
> For $Q$ of degree $d$, the Fischer pairing gives $\langle Q,H_c^d\rangle=d!Q(c)$. Thus an orthogonal $Q$ vanishes on the isotropic quadric.

> [!hint]- Hint 3
> The quadratic polynomial $r^2=\sum_iX_i^2$ is irreducible for $n\ge3$. Apply the Nullstellensatz, then the direct sum from Exercise 33(h).

## Solution

> [!success]- Solution
> ### Approach
> Handle constants separately, then use the Nullstellensatz to turn orthogonality into divisibility by $r^2$ and apply the harmonic decomposition.
>
> ### Proof
> **Proof scope:** Independently expanded solution of the printed proof route
>
> For $d=0$, every zeroth power is the polynomial $1$, which spans the constants. This handles the case excluded by the positive-$m$ hypothesis in Exercise 33(j).
>
> Let $d\ge1$ and put $W=\operatorname{span}_k\{H_c^d:r^2(c)=0\}$. By Exercise 33(i), $W\subseteq\operatorname{Har}(n,d)$.
>
> Let $Q\in\operatorname{Har}(n,d)$ be orthogonal to $W$ for the Fischer pairing. For any isotropic $c$, Exercise 33(j) with $m=d$ gives
>
> $$
> 0=\langle Q,H_c^d\rangle
> =Q(D)H_c^d(0)=d!Q(c).
> $$
>
> Characteristic $0$ makes $d!\ne0$, so $Q(c)=0$ whenever $r^2(c)=0$. By the Hilbert Nullstellensatz, $Q\in\sqrt{(r^2)}$: there are $s\ge1$ and $F\in k[X_1,\ldots,X_n]$ with $Q^s=r^2F$.
>
> A nontrivial factorization of $r^2$ would have two degree-one factors. Comparing their highest-degree parts gives $r^2=(u^{\mathsf T}X)(v^{\mathsf T}X)$. The symmetric matrix of this product is $(uv^{\mathsf T}+vu^{\mathsf T})/2$, whose image lies in $\operatorname{span}\{u,v\}$. The symmetric matrix of $r^2$ is the identity of rank $n\ge3$, a contradiction. Thus $r^2$ is irreducible. By unique factorization in polynomial rings over a field, it is prime. From $r^2\mid Q^s$ it follows that $r^2\mid Q$.
>
> As $Q$ is homogeneous, the quotient has degree $d-2$ when $d\ge2$. If $d<2$, the divisibility forces $Q=0$. In either case $Q\in\operatorname{Har}(n,d)\cap r^2\operatorname{Pol}(n,d-2)$, which is zero by the direct decomposition in Exercise 33(h). Therefore the orthogonal complement of $W$ inside $\operatorname{Har}(n,d)$ is zero.
>
> Consequently $Q\mapsto\langle Q,\cdot\rangle|_W$ defines an injection $\operatorname{Har}(n,d)\to W^\vee$. Thus $\dim\operatorname{Har}(n,d)\le\dim W$, and the reverse inequality follows from inclusion. This proves equality of the spaces without assuming positivity of the pairing.

## Related Concepts

- [[02 - Ring Theory/Concepts/Hilbert Nullstellensatz|Hilbert Nullstellensatz]]
- [[02 - Ring Theory/Concepts/Polynomial Rings|Polynomial Rings]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA415 - Fischer Pairing and Harmonic Decomposition|LA415]] — Proves the Fischer decomposition and the evaluation formula used in the divisibility argument.
- [[06 - Representation Theory/Exercises/Exercise Rep120 - Irreducibility of Spherical Harmonics|Rep120]] — Uses the orthogonal group to prove irreducibility of the complex harmonic space.

## Notes

- **Source and proof status:** The theorem and full hint were checked on [S2, Ch. XIII, Ex. 34, printed p. 551, PDF p. 566]. The source states the Nullstellensatz route; the divisibility and orthogonal-complement steps are expanded independently here. The Hilbert Nullstellensatz is a named external standard input, not proved in this note.
- The printed bound $n\ge3$ ensures irreducibility of $r^2$. For $n=2$ the spanning claim still holds over this field. Choose $i^2=-1$. For $d\ge1$ the two harmonic powers $(X_1\pm iX_2)^d$ are independent by their coefficients of $X_1^d$ and $X_1^{d-1}X_2$, and Exercise 33(e) gives dimension two. For $n=1$ the spanning claim fails at $d=1$, since only $c=0$ is isotropic and $X_1$ is harmonic.
