---
title: "Exercise LA722: Alcoves as Intersections of Open Strips"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - root-systems
  - alcoves
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 11, printed p. 406, PDF p. 410"
source_refs:
  - "S10/ch-13/sec-9/ex-11"
created: 2026-12-26
---

# Exercise LA722: Alcoves as Intersections of Open Strips

## Problem Statement

> [!question] Original Chapter 13, Exercise 11
> Let $R^+$ be the set of positive roots associated to a particular base $\Delta$, and let $\alpha_1,\ldots,\alpha_N$ be the positive roots.
>
> (a) Show that for each alcove $A$, there are integers $n_1,\ldots,n_N$ such that
> $$
> A=\{H\in\mathfrak t\mid n_j<\langle\alpha_j,H\rangle<n_j+1,\ j=1,\ldots,N\}.
> \tag{13.15}
> $$
>
> (b) If $n_1,\ldots,n_N$ is any sequence of integers, show that *if* the set $A$ in (13.15) is nonempty, then this set is an alcove.

> [!info] Background — The Stiefel diagram
> For a connected compact matrix Lie group, $\mathfrak t$ is the Lie algebra of a maximal torus and $R\subset\mathfrak t$ is its set of real roots. These form a root system in their span, which can be smaller than $\mathfrak t$ [S10, §11.7, printed pp. 335–336, PDF pp. 340–341 and Chapter 12 introduction, printed p. 345, PDF p. 349]. A base $\Delta$ determines $R^+$ by nonnegative integral coefficients in $\Delta$. The remaining roots are $-R^+$ [S10, §8.4, Definition 8.12, printed p. 206, PDF p. 213].
>
> The **Stiefel diagram** is the union of
> $$
> L_{\alpha,k}=\{H\in\mathfrak t:\langle\alpha,H\rangle=k\},
> \qquad \alpha\in R,\quad k\in\mathbb Z.
> $$
> Its complement is $\mathfrak t_{\mathrm{reg}}$. An **alcove** is a connected component of this complement [S10, §13.5, Definition 13.25, printed p. 386, PDF p. 390 and §13.6, Definition 13.30, printed p. 391, PDF p. 395]. The levels are integers because the torus coordinates use $e^{2\pi H}$ [S10, §13.4, printed p. 380, PDF p. 384].

## Hints

> [!hint]- Hint 1
> Why do the positive roots already detect every wall? Compare $L_{-\alpha,k}$ and $L_{\alpha,-k}$.

> [!hint]- Hint 2
> At a point $H$ of the complement record $\lfloor\langle\alpha_j,H\rangle\rfloor$ for each $j$. Can this integer change on a connected subset of the complement?

> [!hint]- Hint 3
> Join two points with the same list of integers by a straight segment. Check every inequality along the segment.

## Solution

> [!success]- Solution
> ### Approach
> Label each regular point by the integer parts of its positive-root pairings. The labels are constant on components, and each nonempty set with a fixed label is convex.
>
> ### Proof
> Write $f_j(H)=\langle\alpha_j,H\rangle$. Since $L_{-\alpha,k}=L_{\alpha,-k}$, a point belongs to $\mathfrak t_{\mathrm{reg}}$ exactly when all its $f_j$ values are nonintegral.
>
> **(a)** Choose $H_0\in A$ and set $n_j=\lfloor f_j(H_0)\rfloor$. Each $f_j$ is continuous. If some point in $A$ had its $f_j$ value outside $(n_j,n_j+1)$, an endpoint of this interval would separate two values of $f_j$ on $A$. The inverse images in $A$ of the two open half-lines at that endpoint would be disjoint nonempty open sets covering $A$, since $f_j$ never takes the endpoint value there. This contradicts connectedness.
>
> Thus $A$ lies in the set $S$ on the right of (13.15). For $P,Q\in S$ and $0\le t\le1$,
> $$
> f_j((1-t)P+tQ)=(1-t)f_j(P)+tf_j(Q)\in(n_j,n_j+1)
> $$
> for every $j$. Hence $S$ is convex and therefore connected by line segments. Since $S\subseteq\mathfrak t_{\mathrm{reg}}$ and contains $H_0$, it is contained in the connected component $A$ of $H_0$. This gives equality.
>
> **(b)** Given arbitrary integers $n_j$ with $S\ne\varnothing$, choose $H_0\in S$. The strict inequalities ensure regularity and force $\lfloor f_j(H_0)\rfloor=n_j$ for every $j$. By (a) the connected component containing $H_0$ is exactly $S$. This proves the claim.

## Related Concepts

- [[08 - Arithmetic Geometry/Concepts/Connectedness and Connected Components|Connectedness and Connected Components]]
- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|Path Connectedness and Path Components]]
- [[06 - Representation Theory/Concepts/Root Systems#Simple Roots and Positive Roots|Simple Roots and Positive Roots]]
- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA715 - Translating Root Hyperplanes by Coroots|LA715]] — Replacing the argument there by $2\pi H$ turns its levels $2\pi k$ into the integer levels used here.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA721 - Reflection in a Translated Hyperplane|LA721]] — The reflection formula applies to either boundary hyperplane of each strip.
- [[06 - Representation Theory/Exercises/Exercise Rep248 - The Fundamental Alcove and the Highest Root|Rep248]] — Setting all $n_j=0$ gives the alcove at the bottom of the fundamental chamber.

## Notes

- **Source and proof.** Hall poses both directions. The component argument is independent and also proves uniqueness of the integers for each alcove.
- **Nonemptiness.** If $\alpha,\eta,\alpha+\eta$ are positive roots, levels zero for $\alpha,\eta$ put $\langle\alpha+\eta,H\rangle$ strictly between zero and two. A simultaneous level two for $\alpha+\eta$ is impossible.
- **Empty root system.** If $N=0$, (13.15) has no constraints and the single alcove is $\mathfrak t$. In general the proof requires no boundedness assumption.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
