---
title: "Exercise LA244: Fourier Modes on the Unit Circle"
topic: linear-algebra
difficulty: advanced
status: not-started
tags:
  - exercise
  - linear-algebra
  - fourier-basis
  - hermitian-operators
source: "Michael Artin, Algebra, 2nd ed., Ch. 8, Section 6, Ex. 6.8, printed p. 257, PDF p. 269"
created: 2026-08-24
---

# Exercise LA244: Fourier Modes on the Unit Circle

## Problem Statement

> [!question] Exercise 6.8
> Let $V$ be the space of differentiable complex-valued functions on the unit circle in the complex plane, and for $f,g\in V$, define
>
> $$
> (f,g)=\int_0^{2\pi}\overline{f(\theta)}g(\theta)\,d\theta.
> $$
>
> **(a)** Show that this form is Hermitian and positive definite.
>
> **(b)** Let $W$ be the subspace of $V$ of functions $f(e^{i\theta})$, where $f$ is a polynomial of degree at most $n$. Find an orthonormal basis for $W$.
>
> **(c)** Show that $T=i\frac d{d\theta}$ is a Hermitian operator on $V$, and determine its eigenvalues on $W$.

> [!warning] Source issue
> In part (c), differentiation can take a function outside the stated space $V$. For example, the periodic function $f(\theta)=|\sin\theta|^{3/2}$ is differentiable and $f'(0)=0$, but for small $\theta>0$,
> $$
> \frac{f'(\theta)-f'(0)}{\theta}
> =\frac{3\cos\theta}{2\sqrt{\theta}}\sqrt{\frac{\sin\theta}{\theta}}
> \longrightarrow +\infty.
> $$
> Hence $f'$ is not differentiable at $0$. For part (c), replace $V$ by the space of smooth complex-valued functions on the unit circle. This space is closed under differentiation and contains $W$.

## Hints

> [!hint]- Hint 1
> Use the functions $e^{ik\theta}$ and integrate exponentials over a full period.

> [!hint]- Hint 2
> For (c), integrate by parts on the smooth periodic domain and use periodicity at $0$ and $2\pi$.

## Solution

> [!success]- Solution
> ### Approach
> Evaluate inner products of Fourier modes by periodicity and integrate by parts to identify the adjoint on the smooth domain.
>
> ### Proof
> **(a)** Conjugate-linearity in the first variable and linearity in the second follow from the integral. Also
>
> $$
> (g,f)=\overline{(f,g)},
> \qquad
> (f,f)=\int_0^{2\pi}|f(\theta)|^2d\theta\ge0.
> $$
>
> If the last integral is zero, continuity forces $f$ to vanish everywhere, so the form is positive definite.
>
> **(b)** The functions $1,e^{i\theta},\ldots,e^{in\theta}$ span $W$, and
>
> $$
> \int_0^{2\pi}e^{-ij\theta}e^{ik\theta}d\theta=2\pi\delta_{jk}.
> $$
>
> Hence an orthonormal basis is
>
> $$
> \boxed{\left\{\frac{e^{ik\theta}}{\sqrt{2\pi}}:0\le k\le n\right\}}.
> $$
>
> **(c)** Work on the corrected domain $\widetilde V=C^\infty(S^1;\mathbb C)$ of smooth complex-valued functions on the unit circle. Differentiation is linear and preserves smoothness, so $T$ is an endomorphism of $\widetilde V$. For $f,g\in\widetilde V$, integration by parts gives
>
> $$
> \begin{aligned}
> (Tf,g)
> &= -i\int_0^{2\pi}\overline{f'(\theta)}g(\theta)\,d\theta\\
> &= -i\left.\overline{f(\theta)}g(\theta)\right|_0^{2\pi}
>    +i\int_0^{2\pi}\overline{f(\theta)}g'(\theta)\,d\theta\\
> &= (f,Tg).
> \end{aligned}
> $$
>
> Both functions are periodic, so the boundary term vanishes. Hence $T$ is Hermitian on $\widetilde V$ with respect to the given inner product. On $W$, the basis vectors from part (b) satisfy
>
> $$
> T\left(\frac{e^{ik\theta}}{\sqrt{2\pi}}\right)
> =-k\frac{e^{ik\theta}}{\sqrt{2\pi}},
> \qquad 0\le k\le n.
> $$
>
> Thus $T|_W$ has eigenvalues $0,-1,\ldots,-n$.
>
> $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|Normal Operators and the Spectral Theorem]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]]
- [[07 - Modular Forms/Concepts/Modular Forms Definition|Modular Forms Definition]]
- [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein Series]]

## Related Exercises

- [[07 - Modular Forms/Exercises/Exercise MF17 - Fourier Coefficients by Residues and Poisson Summation|MF17]] — The same coefficient integral on a horizontal line unfolds to an integral over the real axis.

## Notes

> [!example] Modular forms and Fourier coefficients on a circle
> Fix $y>0$ in the [[07 - Modular Forms/Concepts/Modular Forms Definition#Fourier Expansion|Fourier expansion]] $f(\tau)=\sum_{n\ge0}a_nq^n$ of a period-one modular form, where $q=e^{2\pi i\tau}$. As $\tau=x+iy$ runs through one period, $q$ traverses the circle of radius $e^{-2\pi y}$. With $\theta=2\pi x$, the [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|orthogonality]] in part (b) gives
> $$
> \int_0^1 f(x+iy)e^{-2\pi i m x}\,dx=a_m e^{-2\pi m y}\qquad(m\ge0).
> $$
> Uniform convergence on this circle justifies using the polynomial calculation term by term. This recovers the horizontal-line integral used for the [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein series]] calculation in [S7, Ex. 1.1.6(a), printed pp. 8–9, PDF pp. 23–24].

- The sign of the eigenvalue comes from the source's choice $T=i\,d/d\theta$ rather than $-i\,d/d\theta$.
- **Source status:** The printed statement, including the differentiability hypothesis and the claim in part (c), was visually verified at [S1, Ch. 8, §6, Ex. 6.8, printed p. 257, PDF p. 269]. The domain correction and solution are independent derivations.

