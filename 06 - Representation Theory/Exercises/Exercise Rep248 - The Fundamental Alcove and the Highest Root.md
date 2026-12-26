---
title: "Exercise Rep248: The Fundamental Alcove and the Highest Root"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - highest-weights
  - alcoves
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 12, printed pp. 406–407, PDF pp. 410–411"
source_refs:
  - "S10/ch-13/sec-9/ex-12"
created: 2026-12-26
---

# Exercise Rep248: The Fundamental Alcove and the Highest Root

## Problem Statement

> [!question] Original Chapter 13, Exercise 12
> In this exercise, we assume $\mathfrak g:=\mathfrak k_{\mathbb C}$ is simple. Let $R^+$ be the positive roots associated to a particular base $\Delta$, and let $C$ be the fundamental Weyl chamber associated to $R^+$. Let $A$ be the alcove containing the “bottom” of $C$, that is, such that all very small elements of $C$ are in $A$. Let $\beta$ be the highest root, that is, the highest weight for the adjoint representation of $\mathfrak g$, which is irreducible by assumption.
>
> (a) Show that $A$ may be described as
> $$
> A=\{H\in\mathfrak t\mid 0<\langle\alpha,H\rangle<1,\ \forall\alpha\in R^+\}.
> $$
> (Compare Exercise 11.)
>
> (b) Show that $A$ may also be described as
> $$
> A=\{H\in\mathfrak t\mid\langle\beta,H\rangle<1,\ \langle\alpha,H\rangle>0,\ \forall\alpha\in\Delta\}.
> $$

> [!info] Background — Chambers, alcoves and the highest weight
> The real roots lie in the Lie algebra $\mathfrak t$ of a maximal torus. Under the simplicity hypothesis they span $\mathfrak t$ [S10, §11.7, printed pp. 335–336, PDF pp. 340–341 and §13.6, discussion before Proposition 13.31, printed p. 393, PDF p. 397]. The base $\Delta$ is a basis of this space. Every positive root is a nonzero nonnegative integer combination of simple roots. The **open** fundamental chamber is
> $$
> C=\{H\in\mathfrak t:\langle\alpha,H\rangle>0\text{ for all }\alpha\in\Delta\}
> $$
> [S10, §8.4, Definitions 8.12 and 8.20, printed pp. 206 and 210, PDF pp. 213 and 217].
>
> An alcove is a connected component of the complement of the hyperplanes $\langle\alpha,H\rangle=k$ for roots $\alpha$ and integers $k$ [S10, §13.6, Definition 13.30, printed p. 391, PDF p. 395]. Chapter 13, Exercise 11 asks one to prove that the alcoves are exactly the nonempty intersections obtained by choosing a strip $n_\alpha<\langle\alpha,H\rangle<n_\alpha+1$ for each positive root, with $n_\alpha\in\mathbb Z$ [S10, §13.9, (13.15), printed p. 406, PDF p. 410].
>
> In the real-root convention a nonzero adjoint weight $\lambda$ satisfies $[H,X]=i\langle\lambda,H\rangle X$ for some fixed $X\ne0$ and all $H\in\mathfrak t$, exactly the real-root condition. The order $\mu\succeq\lambda$ means that $\mu-\lambda$ is a nonnegative real combination of simple roots [S10, §11.7, Definition 11.34, printed p. 335, PDF p. 340 and §12.1, Definitions 12.1 and 12.4, printed pp. 346–347, PDF pp. 350–351]. A highest weight is above every weight in this order.

## Hints

> [!hint]- Hint 1
> For $H\in C$, expand a positive root in the simple roots. To bound all its pairings from above near the origin, use the largest norm among the finitely many positive roots.

> [!hint]- Hint 2
> In (13.15) identify the strip that contains the small positive values of each root functional. Check that the intersection really is one connected component.

> [!hint]- Hint 3
> Each positive root $\alpha$ is a weight of the adjoint representation. Pair $\beta-\alpha$ with a point of $C$.

## Solution

> [!success]- Solution
> ### Approach
> Near the origin in $C$, every positive-root pairing lies between zero and one. The highest weight order then makes the upper bound for $\beta$ imply every other upper bound.
>
> ### Proof
> **(a) Identify the component.** Let $S$ be the set in (a). A point $H$ lies in $C$ precisely when every positive root pairs positively with it. Indeed, the simple roots are positive, and each positive root is a nonnegative combination of simple roots with at least one coefficient positive.
>
> The chamber contains points arbitrarily close to zero. Since $\Delta$ is a basis, the sum $H_0$ of its inner-product dual basis vectors satisfies $\langle\alpha,H_0\rangle=1$ for every simple root $\alpha$. Thus $tH_0\in C$ for every $t>0$. Set $M=\max_{\alpha\in R^+}\|\alpha\|$. The root system is nonempty and finite, so $0<M<\infty$. For $H\in C$ with $\|H\|<1/M$, Cauchy–Schwarz gives
> $$
> 0<\langle\alpha,H\rangle\le\|\alpha\|\|H\|\le M\|H\|<1
> \qquad(\alpha\in R^+).
> $$
> Consequently $S$ is nonempty and contains every sufficiently small point of $C$.
>
> To check the case of (13.15) needed here, $S$ is convex as an intersection of open strips, and it misses all the integer hyperplanes, including those for negative roots. On the connected component containing $S$, each root pairing has connected image avoiding the integers. For a positive root this image meets $(0,1)$, so it stays in $(0,1)$. The component is therefore contained in $S$. Thus $S$ is precisely the alcove $A$.
>
> **(b) Reduce the inequalities.** Subspaces invariant under the adjoint action of $\mathfrak g$ are exactly its ideals, so simplicity implies irreducibility. Each positive root $\alpha$ is an adjoint weight. Since $\beta$ is the highest weight specified in the question,
> $$
> \beta-\alpha=\sum_{\sigma\in\Delta}c_\sigma\sigma,\qquad c_\sigma\ge0.
> $$
> In particular, for every $H\in C$ we have
> $$
> \langle\beta,H\rangle-\langle\alpha,H\rangle
> =\sum_{\sigma\in\Delta}c_\sigma\langle\sigma,H\rangle\ge0.
> $$
> Thus $\langle\beta,H\rangle>0$ on $C$, so $\beta$ is a nonzero adjoint weight and hence a root. A negative root pairs negatively on $C$, which proves $\beta\in R^+$.
>
> If $H\in A$, part (a) supplies the upper bound for $\beta$ and the lower bounds for all simple roots. Conversely, the lower bounds in (b) put $H$ in $C$. For every $\alpha\in R^+$ the comparison just proved yields
> $$
> 0<\langle\alpha,H\rangle\le\langle\beta,H\rangle<1.
> $$
> Part (a) now gives $H\in A$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Root Systems#Simple Roots and Positive Roots|Simple Roots and Positive Roots]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Highest Weight Theory|Highest Weight Theory]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA722 - Alcoves as Intersections of Open Strips|LA722]] — Part (a) is the special case of (13.15) where all strip indices vanish.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA704 - Testing the Simple Root Order on an Open Chamber|LA704]] — The comparison in (b) uses the implication from the simple-root order to inequalities on the open chamber.
- [[06 - Representation Theory/Exercises/Exercise Rep229 - Simple Ideals from Complete Reducibility of the Adjoint Representation|Rep229]] — The correspondence between ideals and adjoint submodules explains the role of simplicity.
- [[06 - Representation Theory/Exercises/Exercise Rep249 - Extended Dynkin Diagrams in Rank Two|Rep249]] — The extra vertex represents $-\beta$, the inward normal to the upper wall in part (b).

## Notes

- **Source and proof.** Hall supplies the highest root and refers to Exercise 11. The proof independently verifies the required component description and uses the defining order property of the highest weight.
- **Boundary.** The origin lies in the closure of $A$ because $tH_0\in A$ for sufficiently small $t>0$. It lies on the level-zero hyperplanes and is excluded from $A$. The upper wall $\langle\beta,H\rangle=1$ is also excluded.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
