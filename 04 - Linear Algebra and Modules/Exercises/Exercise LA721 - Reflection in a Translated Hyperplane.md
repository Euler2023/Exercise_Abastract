---
title: "Exercise LA721: Reflection in a Translated Hyperplane"
topic: linear-algebra
difficulty: beginner
status: not-started
tags:
  - exercise
  - linear-algebra
  - hyperplanes
  - reflections
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 10, printed p. 406, PDF p. 410"
source_refs:
  - "S10/ch-13/sec-9/ex-10"
created: 2026-12-26
---

# Exercise LA721: Reflection in a Translated Hyperplane

## Problem Statement

> [!question] Original Chapter 13, Exercise 10
> Let $E$ be a real Euclidean space. Suppose $V\subset E$ is the hyperplane through the origin orthogonal to a nonzero vector $\alpha$. Now suppose $L$ is the hyperplane (not necessarily through the origin) obtained by translating $V$ by $c\alpha$. Let $s:V\to V$ be the affine transformation given by
> $$
> s(v)=v-2\frac{\langle\alpha,v\rangle}{\langle\alpha,\alpha\rangle}\alpha+2c\alpha.
> $$
> Show that if $v\in L$ and $d\in\mathbb R$, then
> $$
> s(v+d\alpha)=v-d\alpha.
> $$
> That is to say, $s$ is the reflection about $L$.

> [!warning] Source issue — Domain and codomain
> Hall prints $s:V\to V$ [S10, §13.9, printed p. 406, PDF p. 410]. If $c\ne0$, the formula sends $0$ to $2c\alpha\notin V$. Even for $c=0$, the input $v+d\alpha$ lies outside $V$ when $d\ne0$. Read the map as $s:E\to E$.

> [!info] Background — The reflection criterion
> Hall characterizes reflection in an affine hyperplane as the unique affine map of the ambient space fixing each point on the hyperplane and reversing the displacement normal to it [S10, §13.6, unnumbered discussion before Definition 13.33, printed p. 394, PDF p. 398]. The proof of Proposition 13.34(1) uses this criterion for the hyperplanes of the Stiefel diagram [S10, §13.6, (13.9), printed pp. 394–395, PDF pp. 398–399].

## Hints

> [!hint]- Hint 1
> Write $v=u+c\alpha$ with $u\in V$. What is the coefficient of $\alpha$ in the orthogonal decomposition of $v+d\alpha$?

> [!hint]- Hint 2
> After evaluating the formula, start with an arbitrary point $x\in E$ and solve $\langle\alpha,x-d\alpha\rangle=c\langle\alpha,\alpha\rangle$ for $d$.

## Solution

> [!success]- Solution
> ### Approach
> Measure the normal coordinate relative to $L$. The given formula changes the sign of this coordinate and keeps the foot of the perpendicular fixed.
>
> ### Proof
> Since $V=\alpha^\perp$, a point $v$ belongs to $L$ precisely when $v-c\alpha\in V$, or equivalently when $\langle\alpha,v\rangle=c\langle\alpha,\alpha\rangle$. For such a $v$,
> $$
> \frac{\langle\alpha,v+d\alpha\rangle}{\langle\alpha,\alpha\rangle}=c+d.
> $$
> Substituting into the corrected map gives
> $$
> s(v+d\alpha)=v+d\alpha-2(c+d)\alpha+2c\alpha=v-d\alpha.
> $$
> Every $x\in E$ admits exactly one such decomposition. Indeed, the condition $x-d\alpha\in L$ determines
> $$
> d=\frac{\langle\alpha,x\rangle}{\langle\alpha,\alpha\rangle}-c,
> \qquad v=x-d\alpha.
> $$
> The denominator is positive because $\alpha\ne0$. Thus $s$ is defined on the whole space and reverses every normal displacement from $L$. Its fixed set is exactly $L$ and applying it twice returns $x$.
>
> Equivalently, let $\tau_a(x)=x+a$ and let $r$ be the linear reflection $u+t\alpha\mapsto u-t\alpha$ for $u\in V$. The decomposition gives $s=\tau_{c\alpha}\circ r\circ\tau_{-c\alpha}$. Orthogonality of $V$ and $\mathbb R\alpha$ shows that $r$ preserves norms and distances, so $s$ is an affine isometry.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces#Orthogonal Projection|Orthogonal Projection]]
- [[01 - Group Theory/Concepts/Rotations Reflections and Glide Reflections|Rotations, Reflections and Glide Reflections]]
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA233 - Householder Reflections|LA233]] — Setting $c=0$ gives the Householder reflection with unit normal $\alpha/\|\alpha\|$.
- [[01 - Group Theory/Exercises/Exercise G22 - Rotations and Reflections by Conjugation|G22]] — Conjugating a linear reflection by an isometry moves its fixed hyperplane.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA715 - Translating Root Hyperplanes by Coroots|LA715]] — For the level $2\pi n$ used there, the normal displacement from level zero is $\pi nH_\alpha$, half the translation term in the reflection.

## Notes

- **Source and proof.** The computation independently establishes the identity on the corrected domain.
- **Application to (13.9).** For $L_{\alpha,n}=\{H:\langle\alpha,H\rangle=n\}$ take $c=n/\langle\alpha,\alpha\rangle$. The shift of the hyperplane is $c\alpha=nH_\alpha/2$, while the translation term in $s_{\alpha,n}$ is $2c\alpha=nH_\alpha$ with $H_\alpha=2\alpha/\langle\alpha,\alpha\rangle$ [S10, §13.6, Definition 13.30, printed p. 391, PDF p. 395 and proof of Proposition 13.34(1), printed pp. 394–395, PDF pp. 398–399].
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
