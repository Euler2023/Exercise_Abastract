---
title: "Exercise Rep242: Recovering a Vector from a Matrix Coefficient"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - compact-groups
  - irreducibility
  - matrix-coefficients
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 12, Section 12.7, Exercise 8, printed p. 372, PDF p. 376"
source_refs:
  - "S10/ch-12/sec-7/ex-8"
created: 2026-12-26
---

# Exercise Rep242: Recovering a Vector from a Matrix Coefficient

## Problem Statement

> [!question] Original Chapter 12, Exercise 8
> Let $(\Pi,V)$ be an irreducible representation of $K$ and let $v_0$ be a nonzero element of $V$. For each $v\in V$, let $f_v$ be the function given in (12.24). Show that if $f_v$ is the zero function, then $v=0$.

> [!info] The coefficient map and right translations
> Hall fixes a connected compact matrix Lie group $K$ and finite-dimensional continuous complex representations [S10, Chapter 12 opening and §12.1, printed p. 345, PDF p. 349]. For a fixed nonzero $v_0$, set
> $$
> f_v(x)=\langle v_0,\Pi(x)v\rangle,\qquad x\in K.
> \tag{12.24}
> $$
> The inner product is linear in the second variable [S10, §A.6, Definition A.9, printed p. 415, PDF p. 419]. This is a matrix entry in the linear-combination sense of Definition 12.19, (12.9)–(12.10) [S10, §12.3, printed p. 357, PDF p. 361].
>
> On the continuous functions $\mathcal C(K)$, Hall uses $(R_x f)(y)=f(yx)$. He computes $R_x f_v=f_{\Pi(x)v}$ and leaves injectivity to this exercise. Conclusion 12.28 identifies the image with a copy of $V$ under right translations [S10, §12.5, printed pp. 367–368, PDF pp. 371–372].

> [!warning] Source issue — the function space in Conclusion 12.28
> After introducing $\mathcal C(K)$, the text on printed p. 367 and Conclusion 12.28 on printed p. 368 also use $\mathcal C(X)$ [S10, PDF pp. 371–372]. Here the domain of (12.24) is $K$, so the ambient space is $\mathcal C(K)$.

## Hints

> [!hint]- Hint 1
> What does $f_v=0$ say about the entire orbit of $v$ relative to the hyperplane perpendicular to $v_0$?

> [!hint]- Hint 2
> The linear span of an orbit is invariant. If $v\ne0$, how large is that span in an irreducible representation?

## Solution

> [!success]- Solution
> ### Approach
> Irreducibility lets a single nonzero vector generate all of $V$ by taking linear combinations of translates. A nonzero linear functional cannot kill this whole orbit.
>
> ### Proof
> Put $\ell(w)=\langle v_0,w\rangle$. It is a nonzero complex-linear functional because $\ell(v_0)=\|v_0\|^2>0$. Suppose $f_v(x)=0$ for every $x\in K$. Then
> $$
> U=\operatorname{span}_{\mathbb C}\{\Pi(x)v:x\in K\}\subseteq\ker\ell.
> $$
> For every $y\in K$, applying $\Pi(y)$ to a generator gives $\Pi(yx)v$, another generator. Thus $U$ is invariant. It is proper since $\ker\ell$ is proper. Irreducibility forces $U=0$. The identity element contributes $v=\Pi(e)v$ to $U$, proving $v=0$.
>
> **Equivalent kernel argument.** The map $F:V\to\mathcal C(K)$, $F(v)=f_v$, is linear. For any $x,y\in K$,
> $$
> (R_xF(v))(y)=\ell(\Pi(yx)v)=\ell(\Pi(y)\Pi(x)v)=F(\Pi(x)v)(y).
> $$
> Hence $\ker F$ is invariant. It cannot equal $V$, because $F(v_0)(e)>0$. Thus $\ker F=0$, and the displayed identity makes $F$ an intertwining isomorphism onto its image. Only the domain needs to be irreducible.

## Related Concepts

- [[06 - Representation Theory/Concepts/Representation Theory#Irreducibility|Irreducibility]]
- [[06 - Representation Theory/Concepts/Representation Theory#Morphisms|Intertwining Operators]]
- [[06 - Representation Theory/Concepts/Characters#Compact Groups and Matrix Entries|Matrix Entries of Compact Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep1 - Schurs Lemma|Rep1]] — The invariant-kernel step proves injectivity here even though the target need not be irreducible.
- [[06 - Representation Theory/Exercises/Exercise Rep185 - Subrepresentations of Two Copies of an Irreducible|Rep185]] — Projecting to a summand gives another test for when an equivariant map has trivial kernel.
- [[06 - Representation Theory/Exercises/Exercise Rep3 - Regular Representation|Rep3]] — The finite group algebra carries left translations, while the present embedding uses right translations of functions.

## Notes

- **Source and proof.** Hall gives (12.24) and the translation identity. The orbit-span and kernel arguments independently prove the step requested in Exercise 8. Neither argument requires an invariant inner product or integration. They work algebraically with any nonzero linear functional in place of $\ell$.
- **Failure without irreducibility.** For the trivial action on $\mathbb C^2$ with the usual inner product, take $v_0=e_1$ and $v=e_2$. Then $f_v$ vanishes identically although $v\ne0$.
- **A two-sample example.** In the defining representation of $\mathrm{SU}(2)$ with $v_0=e_1$, evaluating $f_v$ at the identity and at the matrix with rows $(0,1)$ and $(-1,0)$ recovers the first and second coordinates of $v$, respectively.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 12|Hall Chapter 12]]
