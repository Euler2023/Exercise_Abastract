---
title: "Exercise Rep239: Fourier Completeness of the Characters of SU(2)"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
  - characters
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 12, Section 12.7, Exercise 2, printed p. 371, PDF p. 375"
source_refs:
  - "S10/ch-12/sec-7/ex-2"
created: 2026-12-26
---

# Exercise Rep239: Fourier Completeness of the Characters of SU(2)

## Problem Statement

> [!question] Original Chapter 12, Exercise 2
> This exercise asks you to use the theory of Fourier series to give a direct proof of the completeness result for characters (Theorem 12.18), in the case $K=\mathrm{SU}(2)$. To this end, suppose $f$ is a continuous class function on $\mathrm{SU}(2)$ that $f$ is orthogonal to the character of every representation.
>
> (a) Using the explicit form of the Weyl integral formula for $\mathrm{SU}(2)$ (Example 11.33) and the explicit form of the characters for $\mathrm{SU}(2)$ (Example 12.23), show that
> $$
> \int_{-\pi}^{\pi}\overline{f(\operatorname{diag}(e^{i\theta},e^{-i\theta}))(\sin\theta)}\sin((m+1)\theta)\,d\theta=0
> $$
> for every non-negative integer $m$.
>
> (b) Show that the function $\theta\mapsto f(\operatorname{diag}(e^{i\theta},e^{-i\theta}))(\sin\theta)$ is an odd function of $\theta$.
>
> (c) Using standard results from the theory of Fourier series, conclude that $f$ must be identically zero.

> [!warning] Source issue — wording of the hypothesis
> The printed phrase “on $\mathrm{SU}(2)$ that $f$ is orthogonal” joins two assumptions [S10, §12.7, printed p. 371, PDF p. 375]. Read it as “on $\mathrm{SU}(2)$ and that $f$ is orthogonal.” The bar in (a) covers the product of the value of $f$ and $\sin\theta$.

> [!info] The completeness statement and the two formulas
> Chapter 12 takes representations to be finite-dimensional and complex unless stated otherwise. Their characters $\chi_\Pi(x)=\operatorname{tr}\Pi(x)$ are continuous class functions [S10, §12.1 opening, printed p. 345, PDF p. 349 and §12.3, Definition 12.14, printed p. 353, PDF p. 357]. Theorem 12.18 states that a continuous class function on a connected compact matrix Lie group $K$ vanishes identically if
> $$
> \int_K\overline{f(x)}\chi_\Pi(x)\,dx=0
> $$
> for every irreducible $\Pi$, with normalized invariant measure $dx$ [S10, §12.3, printed p. 356, PDF p. 360]. We prove this version, which requires testing only irreducibles.
>
> Set $D_\theta=\operatorname{diag}(e^{i\theta},e^{-i\theta})$. For a continuous class function $F$ on $\mathrm{SU}(2)$, Example 11.33 gives
> $$
> \int_{\mathrm{SU}(2)} F(x)\,dx
> =\frac12\int_{-\pi}^{\pi} F(D_\theta)\,4\sin^2\theta\,\frac{d\theta}{2\pi}
> $$
> [S10, §11.6, (11.16), printed p. 334, PDF p. 339]. Example 12.23 gives the character of the irreducible representation with largest eigenvalue $m$ for the complexified generator $\operatorname{diag}(1,-1)$,
> $$
> \chi_m(D_\theta)=\frac{\sin((m+1)\theta)}{\sin\theta}
> \qquad(\sin\theta\ne0)
> $$
> [S10, §12.4, printed p. 360, PDF p. 364]. The diagonal circle itself has generator $\operatorname{diag}(i,-i)$.

## Hints

> [!hint]- Hint 1
> Apply (11.16) to $\overline f\,\chi_m$. How many factors of $\sin\theta$ remain after you substitute the character formula?

> [!hint]- Hint 2
> Find a determinant-one unitary matrix interchanging the two coordinate lines. What does it tell you about the restrictions of class functions to the diagonal circle?

> [!hint]- Hint 3
> An odd periodic function has vanishing cosine coefficients and mean. Use the sine integrals to show all Fourier coefficients vanish. After applying Fourier uniqueness, treat the zeros of $\sin\theta$ separately.

## Solution

> [!success]- Solution
> ### Approach
> One factor of $\sin\theta$ in the Weyl density cancels the character denominator. Multiply the restriction of $f$ by the remaining sine to get a continuous odd function. Orthogonality then gives every missing Fourier coefficient.
>
> ### Proof
> **(a) The test characters.** For each $m\ge0$, let $\mathrm{SU}(2)$ act on $\operatorname{Sym}^m(\mathbb C^2)$ by applying the defining action to each factor. The monomials $v_j=e_1^{m-j}e_2^j$ for $0\le j\le m$ form a basis. On this basis $D_\theta$ acts by $e^{i(m-2j)\theta}$.
>
> To check irreducibility directly, any invariant complex subspace is stable under the differentiated action by taking derivatives of the group action along one-parameter subgroups. It is then stable under the complex span of $\mathfrak{su}(2)$, which contains $H=\operatorname{diag}(1,-1)$ and $E_{12},E_{21}$ since it contains $iH,E_{12}-E_{21},i(E_{12}+E_{21})$. Differentiating each factor gives
> $$
> Hv_j=(m-2j)v_j,\qquad E_{12}v_j=jv_{j-1},\qquad E_{21}v_j=(m-j)v_{j+1},
> $$
> with the zero endpoint terms omitted. The $H$-eigenvalues are distinct, so a polynomial in $H$ that is $1$ at one eigenvalue and $0$ at the others isolates any chosen nonzero component of a vector. A nonzero invariant subspace therefore contains some $v_j$, and the two off-diagonal operators then produce all basis vectors.
>
> This supplies an irreducible test representation for every $m$. Its character is the finite sum $\sum_{j=0}^m e^{i(m-2j)\theta}$. Multiplying the sum by $e^{i\theta}-e^{-i\theta}$ telescopes, giving the identity from Example 12.23 in the form
> $$
> \sin\theta\,\chi_m(D_\theta)=\sin((m+1)\theta).
> $$
> This identity holds even at $\theta\in\pi\mathbb Z$.
>
> Set $g(\theta)=f(D_\theta)\sin\theta$. The product $\overline f\,\chi_m$ is a continuous class function, so orthogonality and Example 11.33 give
> $$
> \begin{aligned}
> 0&=\int_{\mathrm{SU}(2)}\overline{f(x)}\chi_m(x)\,dx\\
> &=\frac1\pi\int_{-\pi}^{\pi}\overline{f(D_\theta)}\,\chi_m(D_\theta)\sin^2\theta\,d\theta\\
> &=\frac1\pi\int_{-\pi}^{\pi}\overline{g(\theta)}\sin((m+1)\theta)\,d\theta.
> \end{aligned}
> $$
> Multiplying by $\pi$ proves (a).
>
> **(b) Parity.** The matrix $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ is unitary of determinant one and satisfies $JD_\theta J^{-1}=D_{-\theta}$. Since $f$ is a class function, $f(D_{-\theta})=f(D_\theta)$. Thus $g$ is odd. It is also continuous and $2\pi$-periodic.
>
> **(c) Fourier uniqueness.** Conjugating the result of (a) gives $\int_{-\pi}^{\pi}g(\theta)\sin(n\theta)\,d\theta=0$ for every $n\ge1$. Oddness gives zero mean and zero cosine integrals. Expanding $e^{-in\theta}$ into sine and cosine now yields
> $$
> \widehat g(n)=\frac1{2\pi}\int_{-\pi}^{\pi}g(\theta)e^{-in\theta}\,d\theta=0
> \qquad(n\in\mathbb Z).
> $$
> Here is the Fourier uniqueness argument using the Fejér kernel. For $N\ge1$ define
> $$
> K_N(t)=\frac1N\left|\sum_{j=0}^{N-1}e^{ijt}\right|^2
> =\sum_{|n|<N}\left(1-\frac{|n|}{N}\right)e^{int}.
> $$
> The expansion follows by counting pairs of indices of difference $n$. Thus $K_N\ge0$ and its integral against $dt/(2\pi)$ on $[-\pi,\pi]$ is $1$. Expanding the finite sum and changing variables gives
> $$
> \int_{-\pi}^{\pi}g(\theta-t)K_N(t)\,\frac{dt}{2\pi}
> =\sum_{|n|<N}\left(1-\frac{|n|}{N}\right)\widehat g(n)e^{in\theta}=0.
> $$
> Given $\varepsilon>0$, uniform continuity gives $0<\delta<\pi$ such that $|g(\theta-t)-g(\theta)|<\varepsilon$ whenever $|t|<\delta$. For $\delta\le |t|\le\pi$, the geometric sum gives $K_N(t)\le 1/(N\sin^2(\delta/2))$. Subtracting the zero integral from $g(\theta)$ and splitting the integral at $|t|=\delta$ gives
> $$
> |g(\theta)|\le\varepsilon+\frac{2\|g\|_\infty}{N\sin^2(\delta/2)}.
> $$
> Letting $N\to\infty$ and then $\varepsilon\to0$ proves $g=0$.
>
> Hence $f(D_\theta)=0$ off $\pi\mathbb Z$, and continuity gives the same conclusion at $D_\theta=\pm I$. Finally, any $x\in\mathrm{SU}(2)$ has a unit eigenvector $(a,b)$ with eigenvalue $e^{i\theta}$. Its orthogonal complement is invariant by unitarity. The matrix with columns $(a,b)$ and $(-\overline b,\overline a)$ lies in $\mathrm{SU}(2)$ and diagonalizes $x$ to $D_\theta$ because $\det x=1$. Therefore $f(x)=f(D_\theta)=0$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Characters#Definition|Characters]]
- [[06 - Representation Theory/Concepts/Weyl Character Formula#Character Formula|The Rank-One Character Formula]]
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover#Conjugacy Classes|Conjugacy Classes in SU(2)]]
- [[06 - Representation Theory/Concepts/sl2 Representations#Weight Space Decomposition|Weight Space Decomposition]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]
- [[06 - Representation Theory/Concepts/Characters#Weyl Integration on a Maximal Torus|Weyl Integration on a Maximal Torus]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep99 - Representations of the Circle Group|Rep99]] — The characters of the circle are the exponential modes used in the Fourier uniqueness argument.
- [[06 - Representation Theory/Exercises/Exercise Rep188 - Reversing the Weights of sl2|Rep188]] — The same matrix $J$ reverses the diagonal generator and interchanges opposite weights.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA712 - Polar Angles and Conjugacy in SU(2)|LA712]] — A polar angle in $[0,\pi]$ determines the conjugacy class, explaining why the torus restriction determines $f$.

## Notes

- **Source and proof.** Hall supplies the question and both rank-one formulas. This independent proof includes the Fejér kernel argument and needs no assumption that the ordinary Fourier partial sums of a continuous function converge pointwise.
- **Logical dependence.** Hall's proof of the existence assertion in Theorem 12.6(4) invokes Theorem 12.18 [S10, §12.1, printed p. 347, PDF p. 351 and §12.5, printed p. 367, PDF p. 371]. The symmetric powers above supply the test characters independently of that argument.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 12|Hall Chapter 12]]
