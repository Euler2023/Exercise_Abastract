---
title: "Exercise Rep247: Failure of the Regular Fiber Formula at Singular Elements"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - compact-groups
  - weyl-group
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 9, printed p. 406, PDF p. 410"
source_refs:
  - "S10/ch-13/sec-9/ex-9"
created: 2026-12-26
---

# Exercise Rep247: Failure of the Regular Fiber Formula at Singular Elements

## Problem Statement

> [!question] Original Chapter 13, Exercise 9
> Show that Proposition 13.26 fails if we do not assume that $H'$ and $H$ are in $\mathfrak t_{\mathrm{reg}}$.

> [!info] Background — The map and its regular fibers
> Let $K$ be a connected compact matrix Lie group, $T$ a maximal torus, $\mathfrak t$ its Lie algebra and $W=N(T)/T$ its Weyl group [S10, Chapter 12 introduction, printed p. 345, PDF p. 349]. Write $[x]=xT$ and $\Gamma=\{H\in\mathfrak t:e^{2\pi H}=I\}$ for the kernel of the scaled exponential [S10, §13.4, printed p. 380, PDF p. 384]. Hall considers
> $$
> \Psi:\mathfrak t\times(K/T)\longrightarrow K,\qquad
> \Psi(H,[x])=xe^{2\pi H}x^{-1}.
> \tag{13.5}
> $$
> An element of $K$ is regular if it lies in exactly one maximal torus. An element $H\in\mathfrak t$ is regular if $\langle\alpha,H\rangle\notin\mathbb Z$ for every real root $\alpha$. Proposition 13.24 says that $\Psi(H,[x])$ is singular precisely when $H$ is singular [S10, §13.5, (13.5), Definitions 13.22 and 13.25 and Proposition 13.24, printed pp. 385–386, PDF pp. 389–390].
>
> Proposition 13.26 states that for $H,H'\in\mathfrak t_{\mathrm{reg}}$, the two points $(H,[x])$ and $(H',[x'])$ have equal images precisely when there exist $w=[z]\in W$ and $\gamma\in\Gamma$ such that
> $$
> H'=w\cdot H+\gamma,\qquad [x']=[xz^{-1}].
> \tag{13.6}
> $$
> Here $w\cdot H=zHz^{-1}$. If (13.6) fixes the point, then $w$ is the identity and $\gamma=0$ [S10, §13.5, printed p. 387, PDF p. 391].

## Hints

> [!hint]- Hint 1
> Evaluate $\Psi$ at $H=0$. How much information about the coset survives?

> [!hint]- Hint 2
> Take the diagonal torus in $\mathrm{SU}(2)$ and set $x=I$. The second equation of (13.6) forces $x'$ to normalize this torus. Find a special unitary matrix that conjugates a diagonal matrix to a nondiagonal one.

## Solution

> [!success]- Solution
> ### Approach
> Over the identity, every choice of the conjugating coset works. Choose two cosets that the normalizer cannot relate.
>
> ### Proof
> **The group and its torus.** Take $K=\mathrm{SU}(2)$ and
> $$
> T=\{\operatorname{diag}(u,\bar u):|u|=1\}.
> $$
> The group is compact and connected. Indeed, its unit first column $(a,b)$ forces the second to be $(-\bar b,\bar a)$ by orthogonality and determinant one, giving a homeomorphism with $S^3$. The circle $T$ is maximal because any torus containing it commutes with $D=\operatorname{diag}(i,-i)$ and therefore preserves both coordinate eigenlines of $D$. Every diagonal member of $K$ already lies in $T$.
>
> **A singular fiber.** Set
> $$
> H=H'=0,\qquad x=I,\qquad
> x'=\frac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}.
> $$
> The columns of $x'$ are orthonormal and $\det x'=1$, while
> $$
> x'D(x')^{-1}=\begin{pmatrix}0&i\\i&0\end{pmatrix}\notin T.
> $$
> Thus $x'\notin N(T)$. In particular $T$ and $x'T(x')^{-1}$ are distinct maximal tori containing $I$. This makes $I$ singular, and hence $0$ is singular by Proposition 13.24.
>
> We have $\Psi(0,[I])=I=\Psi(0,[x'])$. If (13.6) held, the first equation would give $\gamma=0$ and the second would give $x'\in z^{-1}T\subseteq N(T)$, a contradiction. Equal images therefore need not imply (13.6).
>
> **What survives.** Conversely, (13.6) always implies equality of images. Since $w\cdot H$ and $\gamma$ commute, $e^{2\pi H'}=ze^{2\pi H}z^{-1}$, and conjugating by $xz^{-1}$ gives $\Psi(H,[x])$. Also, $[xz^{-1}]=[x]$ forces $z\in T$, so a fixed point of (13.6) still requires $w=1$ and then $\gamma=0$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA655 - The Two Complex Coordinate Description of SU2|LA655]] — The unit first column identifies $\mathrm{SU}(2)$ with the three-sphere.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA709 - The Normalizer of the Diagonal Torus in SU(n)|LA709]] — Normalizing the diagonal torus requires permuting the coordinate lines, which the chosen $x'$ fails to do.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA712 - Polar Angles and Conjugacy in SU(2)|LA712]] — The polar angle zero gives the singleton conjugacy class of $I$, even though its fiber under $\Psi$ contains every conjugating coset at $H=0$.

## Notes

- **Source and proof.** Hall's proof of Proposition 13.26 uses uniqueness of the maximal torus containing $e^{2\pi H}$ to put $(x')^{-1}x$ in $N(T)$ [S10, §13.5, proof following (13.7), printed p. 387, PDF p. 391]. The counterexample independently exhibits the failure of that step.
- **Scope.** If two images coincide and one input is regular, Proposition 13.24 makes both inputs regular. The example therefore uses two singular inputs.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
