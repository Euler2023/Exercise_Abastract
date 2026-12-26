---
title: "Exercise Rep237: The Smooth Left Action and Quotient Differential on G Mod H"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
  - group-actions
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 11, Section 11.8, Exercise 8, printed p. 342, PDF p. 347"
source_refs:
  - "S10/ch-11/sec-8/ex-8"
created: 2026-12-26
---

# Exercise Rep237: The Smooth Left Action and Quotient Differential on G Mod H

## Problem Statement

> [!question] Original Chapter 11, Exercise 8
> (a) Show that the left action of $G$ on $G/H$ is smooth with respect to the collection of coordinate patches on $G/H$ described in the proof of Theorem 11.22.
>
> (b) Show that the kernel of the differential of the quotient map $Q:G\to G/H$ at the identity is precisely $\mathfrak h$.

> [!info] The coordinate patches in Theorem 11.22
> Let $G$ be a matrix Lie group and $H$ a closed subgroup, with Lie algebras $\mathfrak g$ and $\mathfrak h$. Hall writes $[g]=gH$ for a left coset and $Q(g)=[g]$ [S10, §11.4, opening discussion, printed p. 323, PDF p. 328]. Matrix Lie groups have smooth multiplication and their tangent spaces at the identity are their Lie algebras [S10, §3.8, Corollaries 3.45 and 3.46, printed pp. 70–71, PDF pp. 82–83].
>
> Choose a vector space complement $\mathfrak f$ with $\mathfrak g=\mathfrak h\oplus\mathfrak f$. By Lemma 11.21 (Slice Lemma) and left translation in $G$, there is an open neighborhood $U$ of $0$ in $\mathfrak f$ such that for every $g\in G$ the map
> $$
> \Lambda_g:U\times H\longrightarrow W_g,\qquad (X,h)\longmapsto ge^Xh
> $$
> is a diffeomorphism onto an open subset $W_g$ of $G$ [S10, §11.4, printed pp. 324–325, PDF pp. 329–330]. The proof of Theorem 11.22 sets $V_g=Q(W_g)$, with $Q^{-1}(V_g)=W_g$, and uses the parametrization
> $$
> \psi_g:U\longrightarrow V_g,\qquad \psi_g(X)=[ge^X].
> $$
> Hall constructs the smooth manifold of dimension $\dim G-\dim H$ and proves that $Q$ is smooth. He leaves the differential at the identity and the smoothness of the left action, points (2) and (3), to this exercise [S10, §11.4, Theorem 11.22 and its proof, printed p. 326, PDF p. 331].

## Hints

> [!hint]- Hint 1
> Given $[ge^X]\in V_g$, choose a representative depending smoothly on $X$. How can you compute the coordinates of a coset whose representative lies in $W_b$?

> [!hint]- Hint 2
> Near $(a_0,[g])$, try the target chart centered at $[a_0g]$. Express the coordinates of $[age^X]$ by applying $\Lambda_{a_0g}^{-1}$ and keeping the first component.

> [!hint]- Hint 3
> For $X\in\mathfrak f$ and $Y\in\mathfrak h$, use the curve $e^{tX}e^{tY}$. Calculate its velocity at zero and the coordinate curve of its image under $Q$.

## Solution

> [!success]- Solution
> ### Approach
> In Hall's local product coordinates, taking the quotient discards the $H$ coordinate. Use the representative with $H$ coordinate $I$ to compute the action in two variables, then differentiate the coordinate projection at the identity.
>
> ### Proof
> **(a) Joint smoothness.** Define $A(a,[x])=[ax]$. If $x'=xh$ with $h\in H$, then $ax'=axh$, so the formula is independent of the representative. The action identities follow from multiplication in $G$.
>
> Let $\kappa_g=\psi_g^{-1}$ and let $\operatorname{pr}_1$ denote projection onto $U$. For $x=ge^Xh\in W_g$,
> $$
> \kappa_g(Q(x))=X=\operatorname{pr}_1\Lambda_g^{-1}(x).
> $$
> Also $s_g(\psi_g(X))=ge^X=\Lambda_g(X,I)$ defines a smooth local section of $Q$ on $V_g$. Its smoothness follows from this formula in the given chart, and $Q\circ s_g$ is the identity on $V_g$.
>
> Fix $(a_0,[g])\in G\times G/H$ and set $b=a_0g$. The map
> $$
> F:G\times U\longrightarrow G,\qquad F(a,X)=a\Lambda_g(X,I)=age^X
> $$
> is smooth by multiplication in $G$. Since $F(a_0,0)=b\in W_b$, the set $F^{-1}(W_b)$ is an open neighborhood of $(a_0,0)$. On that neighborhood the action has the coordinate expression
> $$
> \kappa_b\bigl(A(a,\psi_g(X))\bigr)
> =\kappa_b\bigl(Q(F(a,X))\bigr)
> =\operatorname{pr}_1\Lambda_b^{-1}\bigl(F(a,X)\bigr).
> $$
> The right side is smooth jointly in $a$ and $X$. This works at every pair and proves (a).
>
> **(b) Differential at the identity.** Write an arbitrary vector of $T_I G=\mathfrak g$ uniquely as $X+Y$ with $X\in\mathfrak f$ and $Y\in\mathfrak h$. For small $t$, $tX\in U$ and $e^{tY}\in H$, so
> $$
> \gamma(t)=e^{tX}e^{tY}=\Lambda_I(tX,e^{tY}),
> \qquad
> \gamma(0)=I,\qquad \gamma'(0)=X+Y.
> $$
> Since $\kappa_I(Q(\gamma(t)))=tX$, the chain rule gives
> $$
> (d\kappa_I)_{[I]}\bigl((dQ)_I(X+Y)\bigr)=X.
> $$
> The differential of the chart is an isomorphism onto $\mathfrak f$. Thus $(dQ)_I(X+Y)=0$ exactly when $X=0$, so $\ker(dQ)_I=\mathfrak h$. Every $X\in\mathfrak f$ occurs, which also proves surjectivity of $(dQ)_I$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Quotient Manifolds|Quotient Manifolds]]
- [[06 - Representation Theory/Concepts/Lie Groups#The Lie Algebra|The Lie Algebra as a Tangent Space]]
- [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations#Fiber bundle|Local Product Coordinates]]
- [[01 - Group Theory/Concepts/Group Actions#Stabilizers|Stabilizers]]
- [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|Cosets and Lagrange Theorem]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA289 - Fibres of the First-Column Map on SO3|LA289]] — The first-column map realizes the left cosets of the stabilizer of $e_1$ as the fibers of a concrete orbit map.
- [[06 - Representation Theory/Exercises/Exercise Rep190 - Surjectivity of the Universal Covering Map|Rep190]] — A covering homomorphism in Hall's definition has an isomorphism as its differential at the identity, whereas the quotient map kills the tangent directions of $H$.

## Notes

- **Source and proof.** The independent derivation completes the two claims assigned in the proof of Theorem 11.22. The only left translations used to construct the patches are those on $G$ itself, so the argument assumes no smoothness of the action on $G/H$.
- **Scope.** No normality or connectedness of $H$ is required. The complement $\mathfrak f$ provides coordinates, while $(dQ)_I$ induces a canonical vector space isomorphism $\mathfrak g/\mathfrak h\cong T_{[I]}(G/H)$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 11|Hall Chapter 11]]
