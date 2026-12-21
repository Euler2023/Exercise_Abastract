---
title: "Exercise LA255: Diagonalization of the Cyclic Shift"
topic: linear-algebra
difficulty: advanced
status: not-started
tags:
  - exercise
  - linear-algebra
  - cyclic-shift
  - fourier-matrix
source: "Michael Artin, Algebra, 2nd ed., Ch. 8, Section 6, Ex. 6.19, printed pp. 257–258, PDF pp. 269–270"
created: 2026-08-24
---

# Exercise LA255: Diagonalization of the Cyclic Shift

## Problem Statement

> [!question] Exercise 6.19
> Prove that the cyclic shift operator
>
> $$
> S=\begin{pmatrix}
> 0&1& & &0\\
>  &0&1& & \\
>  & &\ddots&\ddots& \\
> 0& & &0&1\\
> 1&0& & &0
> \end{pmatrix}
> $$
>
> is unitary, and determine its diagonalization.

## Hints

> [!hint]- Hint 1
> The matrix permutes the standard basis, so its columns are orthonormal.

> [!hint]- Hint 2
> Use Fourier vectors $(1,\zeta^k,\ldots,\zeta^{(n-1)k})^{\mathsf T}$.

## Solution

> [!success]- Solution
> ### Approach
> Use roots of unity to build an eigenbasis whose coordinates change by a fixed factor under the shift.
>
> ### Proof
> The columns of $S$ are a permutation of the standard basis, so $S^*S=I$ and $S$ is unitary.
>
> Let $\zeta=e^{2\pi i/n}$ and, for $0\le k<n$, define
>
> $$
> f_k=\frac1{\sqrt n}(1,\zeta^k,\zeta^{2k},\ldots,\zeta^{(n-1)k})^{\mathsf T}.
> $$
>
> The Fourier calculation shows that the $f_k$ form an orthonormal basis. Since $S$ shifts coordinates left,
>
> $$
> Sf_k=\zeta^k f_k.
> $$
>
> Let $F=(f_0\ \cdots\ f_{n-1})$. Then $F$ is unitary and
>
> $$
> \boxed{F^*SF=\operatorname{diag}(1,\zeta,\zeta^2,\ldots,\zeta^{n-1})}.
> $$
>
> $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|Normal Operators and the Spectral Theorem]]
- [[07 - Modular Forms/Concepts/Cusp Forms|Cusp Forms]]
- [[07 - Modular Forms/Concepts/Congruence Subgroups|Congruence Subgroups]]
- [[07 - Modular Forms/Concepts/Modular Forms Definition|Modular Forms Definition]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA252 - Unitarity of the Fourier Matrix|LA252]] — The normalized Fourier columns give an orthonormal eigenbasis for the shift.
- [[07 - Modular Forms/Exercises/Exercise MF60 - Translation Averaging Selects Fourier Indices|MF60]] — Averaging the shift eigenvalues gives precisely the projection onto Fourier indices divisible by $d$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA256 - Normality of Circulant Matrices|LA256]] — The Fourier basis diagonalizes every polynomial in the shift, including every circulant matrix.

## Notes

> [!example] Modular forms and projection by translation
> Take $d\mid N$ positive and a [[07 - Modular Forms/Concepts/Cusp Forms|cusp form]] $f$ on [[07 - Modular Forms/Concepts/Congruence Subgroups|the principal congruence subgroup]] $\Gamma(N)$, with [[07 - Modular Forms/Concepts/Modular Forms Definition#Fourier Expansion|Fourier expansion]] $\sum_{n\ge1}a_nq_N^n$, $q_N=e^{2\pi i\tau/N}$. Translation by $N/d$ acts on $(f(\tau+jN/d))_{j=0}^{d-1}$ by this cyclic shift because $f$ has period $N$. The $n$th mode gives the shift [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|eigenvalue]] $e^{2\pi i n/d}$.
>
> Averaging the $d$ translates therefore projects onto eigenvalue $1$ and retains exactly the indices $d\mid n$. This is a diagonalization proof of the projection formula in [S7, §5.7 and Ex. 5.7.3, printed pp. 192, 195, PDF pp. 206, 209].

- The eigenvalue powers reverse if the opposite cyclic-shift convention is chosen; the formula here matches the displayed superdiagonal matrix.
- **Source status:** The entire problem appears on [S1, Ch. 8, §6, Ex. 6.19, printed p. 257, PDF p. 269]. The broader range in the source field includes the next exercise. The diagonalization is independent.

