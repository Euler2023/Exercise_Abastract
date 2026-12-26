---
title: "Exercise Rep238: Algebraic and Analytic Integrality for SU(2)"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
  - weights
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 12, Section 12.7, Exercise 1, printed p. 371, PDF p. 375"
source_refs:
  - "S10/ch-12/sec-7/ex-1"
created: 2026-12-26
---

# Exercise Rep238: Algebraic and Analytic Integrality for SU(2)

## Problem Statement

> [!question] Original Chapter 12, Exercise 1
> Let $K=\mathrm{SU}(2)$ and let $\mathfrak t$ be the diagonal subalgebra of $\mathfrak{su}(2)$. Prove directly that every algebraically integral element is analytically integral.

> [!note] Printed note
> Since $\mathrm{SU}(2)$ is simply connected, this claim also follows from the general result in Corollary 13.20.

> [!info] Real roots and the two integrality tests
> Hall fixes an invariant inner product on the Lie algebra $\mathfrak k$ of a connected compact matrix Lie group $K$. Write $\mathfrak t$ for the Lie algebra of a maximal torus. A real root is a nonzero $\alpha\in\mathfrak t$ for which some nonzero $X\in\mathfrak k_{\mathbb C}$ satisfies
> $$
> [H,X]=i\langle\alpha,H\rangle X\qquad(H\in\mathfrak t).
> $$
> Its real coroot is $H_\alpha=2\alpha/\langle\alpha,\alpha\rangle$ [S10, §11.7, Definition 11.34, printed p. 335, PDF p. 340 and Ch. 12 opening, printed p. 345, PDF p. 349].
>
> For $\lambda\in\mathfrak t$, **algebraic integrality** requires $\langle\lambda,H_\alpha\rangle\in\mathbb Z$ for every real root. **Analytic integrality** requires $\langle\lambda,H\rangle\in\mathbb Z$ for every $H$ in the scaled exponential kernel
> $$
> \Gamma=\{H\in\mathfrak t:e^{2\pi H}=I\}
> $$
> [S10, §12.1, Definitions 12.3 and 12.4, printed p. 346, PDF p. 350].
>
> Corollary 13.20 states that for simply connected $K$ every algebraically integral element is analytically integral [S10, §13.4, printed p. 383, PDF p. 387]. Proposition 1.15 gives simple connectedness of $\mathrm{SU}(2)$ [S10, §1.3.3, printed p. 19, PDF p. 31]. These explain the printed note. The direct computation below uses neither result.

> [!warning] Source issue — direction of the general implication
> The paragraph before Proposition 12.5 reverses the general implication [S10, §12.1, printed p. 347, PDF p. 351]. Proposition 12.7(2) proves that **analytic integrality implies algebraic integrality** because every real coroot lies in $\Gamma$ by Lemma 12.8 [S10, §12.2, printed p. 348, PDF p. 352]. The converse can fail. In Hall's $\mathrm{SO}(3)$ example, half the positive root is algebraically integral but fails the analytic test [S10, §12.2, Example 12.11, printed p. 350, PDF p. 354].

## Hints

> [!hint]- Hint 1
> Write $\mathfrak t=\mathbb R A$ with $A=\operatorname{diag}(i,-i)$. For which real numbers $s$ is $e^{2\pi sA}=I$?

> [!hint]- Hint 2
> Compute $[A,E_{12}]$ and $[A,E_{21}]$. Compare the pairing of a positive real root with $A$ to its pairing with its own coroot.

## Solution

> [!success]- Solution
> ### Approach
> Compute a generator of the scaled exponential kernel. Show that this very generator is a coroot by checking one pairing on the one-dimensional space $\mathfrak t$.
>
> ### Proof
> Set $A=\operatorname{diag}(i,-i)$. Every diagonal traceless skew-Hermitian matrix is $sA$ for some $s\in\mathbb R$. Since
> $$
> e^{2\pi sA}=\operatorname{diag}(e^{2\pi is},e^{-2\pi is}),
> $$
> we have $\Gamma=\mathbb Z A$.
>
> In the complexification, $A,E_{12},E_{21}$ form a basis. Indeed, $A,E_{12}-E_{21},i(E_{12}+E_{21})$ are a real basis of $\mathfrak{su}(2)$. The brackets are
> $$
> [A,A]=0,\qquad [A,E_{12}]=2iE_{12},\qquad [A,E_{21}]=-2iE_{21}.
> $$
> Thus the two real roots are $\alpha$ and $-\alpha$, where $\langle\alpha,A\rangle=2$. The coroot formula gives $\langle\alpha,H_\alpha\rangle=2$ as well. Because $\mathfrak t$ is one-dimensional and $\alpha\ne0$, the functional $\langle\alpha,\cdot\rangle$ is injective on $\mathfrak t$. Hence $H_\alpha=A$ and $H_{-\alpha}=-A$.
>
> If $\lambda$ is algebraically integral, then $\langle\lambda,A\rangle\in\mathbb Z$. For every $H=nA\in\Gamma$,
> $$
> \langle\lambda,H\rangle=n\langle\lambda,A\rangle\in\mathbb Z.
> $$
> This is analytic integrality. In fact, the two tests coincide here. Writing $\lambda=c\alpha$ shows that both require $2c\in\mathbb Z$, so the common lattice is $\mathbb Z(\alpha/2)$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]
- [[06 - Representation Theory/Concepts/Root Systems#Root Space Decomposition|Root Space Decomposition]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Weight Lattice|Weight Lattice]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]]
- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[06 - Representation Theory/Concepts/Lie Groups#Periods and Fundamental Groups|Periods and Fundamental Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep187 - Integral Weights from a Circle in SU2|Rep187]] — For $H=-iA=\operatorname{diag}(1,-1)$, the period $e^{2\pi A}=I$ forces the eigenvalues of the complexified differential $\rho(H)$ to lie in $\mathbb Z$ and those of $\rho(A)$ in $i\mathbb Z$.
- [[06 - Representation Theory/Exercises/Exercise Rep234 - Continuous Characters of a Torus|Rep234]] — The integer $\langle\lambda,A\rangle$ is the exponent of the corresponding character of the diagonal circle.

## Notes

- **Source and proof.** Hall supplies the question and the comparison with Corollary 13.20. The independent proof computes the full period lattice and the two coroots without a topological classification.
- **Normalization.** The unscaled kernel of $\exp:\mathfrak t\to T$ is $2\pi\mathbb Z A$. Hall absorbs $2\pi$ into the exponential in Definition 12.3. The equality $H_\alpha=A$ holds for any invariant inner product in the stated convention.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 12|Hall Chapter 12]]
