---
title: "Exercise Rep246: Covering Homomorphisms from Lie Algebra Isomorphisms"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
  - covering-spaces
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 8, printed p. 406, PDF p. 410"
source_refs:
  - "S10/ch-13/sec-9/ex-8"
created: 2026-12-26
---

# Exercise Rep246: Covering Homomorphisms from Lie Algebra Isomorphisms

## Problem Statement

> [!question] Original Chapter 13, Exercise 8
> Suppose $G_1$ and $G_2$ are connected matrix Lie groups with Lie algebras $\mathfrak g_1$ and $\mathfrak g_2$, respectively, and that $\Phi:G_1\to G_2$ is a Lie group homomorphism. Show that if the associated Lie algebra homomorphism $\phi:\mathfrak g_1\to\mathfrak g_2$ is an isomorphism, then $\Phi$ is a covering map (Definition 13.1).

> [!info] Covering maps and exponential coordinates
> In Definition 13.1 a continuous map $\pi:Y\to X$ of Hausdorff spaces is a covering map if it is onto and each $x\in X$ has a neighborhood $V$ such that $\pi^{-1}(V)$ is a disjoint union of open sets, each mapped homeomorphically onto $V$. The cover is universal if $Y$ is simply connected [S10, §13.1, printed p. 374, PDF p. 378].
>
> For a homomorphism of matrix Lie groups, Theorem 3.28 gives
> $$
> \Phi(\exp_1 X)=\exp_2(\phi X)\qquad(X\in\mathfrak g_1)
> $$
> [S10, §3.5, (3.11), printed p. 60, PDF p. 72]. Corollary 3.44 gives, for each $i$, a neighborhood of $0$ in $\mathfrak g_i$ mapped homeomorphically by $\exp_i$ onto a neighborhood of the identity in $G_i$ [S10, §3.8, printed p. 70, PDF p. 82].

## Hints

> [!hint]- Hint 1
> Shrink the exponential chart in $\mathfrak g_1$ so that $\phi$ maps its domain inside the chart in $\mathfrak g_2$. Show that the image of $\Phi$ contains an open neighborhood of the identity.

> [!hint]- Hint 2
> Suppose $\Phi$ maps $U$ homeomorphically onto $V$. Given $x\in\Phi^{-1}(V)$, find the unique $u\in U$ with $\Phi(x)=\Phi(u)$. Where does $xu^{-1}$ lie?

## Solution

> [!success]- Solution
> ### Approach
> First obtain a homeomorphism near the identity. Use the open subgroup argument for surjectivity, then describe every sheet over the same neighborhood by translating the local inverse by an element of the kernel.
>
> ### Proof
> Both groups are Hausdorff as subspaces of matrix spaces, and the Lie group homomorphism $\Phi$ is continuous. Write $e_i$ for the identity of $G_i$.
>
> **A homeomorphism at the identity.** Choose open neighborhoods $D_i$ of zero on which $\exp_i$ is a homeomorphism onto an open neighborhood of $e_i$, using Corollary 3.44. Since $\phi$ is an invertible linear map of finite-dimensional real vector spaces, both it and its inverse are continuous. Put
> $$
> D=D_1\cap\phi^{-1}(D_2),\qquad
> U=\exp_1(D),\qquad V=\exp_2(\phi(D)).
> $$
> Both $D$ and $\phi(D)$ are open in their respective chart domains. Thus $U,V$ are open identity neighborhoods. By (3.11),
> $$
> \Phi|_U=(\exp_2|_{\phi(D)})\circ(\phi|_D)\circ(\exp_1|_D)^{-1}:U\longrightarrow V
> $$
> is a homeomorphism. Denote its inverse by $\sigma:V\to U$.
>
> **Surjectivity.** The subgroup $H=\Phi(G_1)$ contains $V$. Each $h\in H$ belongs to the open set $hV\subset H$, so $H$ is open. Its complement is the union of the other left cosets of $H$, each open by translation. Thus $H$ is also closed. Connectedness of $G_2$ and $e_2\in H$ give $H=G_2$.
>
> **All sheets above $V$.** Let $N=\ker\Phi$. We claim that
> $$
> \Phi^{-1}(V)=\bigsqcup_{k\in N} kU.
> $$
> Each $kU$ is open and maps into $V$ because $\Phi(ku)=\Phi(u)$. Conversely, for $x\in\Phi^{-1}(V)$ put $u=\sigma(\Phi(x))$. Then $\Phi(xu^{-1})=e_2$, so $x=ku$ for $k=xu^{-1}\in N$. If $ku=k'u'$ with $k,k'\in N$ and $u,u'\in U$, applying $\Phi$ gives $\Phi(u)=\Phi(u')$. Injectivity on $U$ gives $u=u'$, hence $k=k'$. The restriction to each sheet $kU$ is a homeomorphism onto $V$, with inverse $v\mapsto k\sigma(v)$.
>
> **Translation to any point.** For $y\in G_2$, choose $a\in G_1$ with $\Phi(a)=y$. The equivalence $\Phi(x)\in yV\iff\Phi(a^{-1}x)\in V$ gives
> $$
> \Phi^{-1}(yV)=a\Phi^{-1}(V)=\bigsqcup_{k\in N} akU.
> $$
> On each open sheet $akU$ the inverse over $yV$ is $z\mapsto ak\sigma(y^{-1}z)$. Thus every point has an evenly covered neighborhood, proving the claim.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Homomorphisms|Lie Group Homomorphisms]]
- [[06 - Representation Theory/Concepts/Exponential Map#Local Diffeomorphism|Local Diffeomorphism of the Exponential Map]]
- [[01 - Group Theory/Concepts/Group Homomorphisms#Kernel and Image|Kernel and Image]]
- [[06 - Representation Theory/Concepts/Lie Groups#Fundamental Groups|Fundamental Groups]]
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep190 - Surjectivity of the Universal Covering Map|Rep190]] — Lifting a product of exponentials proves surjectivity directly for a universal covering homomorphism.
- [[06 - Representation Theory/Exercises/Exercise Rep191 - Uniqueness of the Universal Cover over a Matrix Lie Group|Rep191]] — Simple connectedness of both covering groups allows the Lie algebra isomorphism between them to be integrated over the base.
- [[06 - Representation Theory/Exercises/Exercise Rep244 - The Nontrivial Loop in SO(n)|Rep244]] — The two sheets of the spin cover distinguish the endpoints of a lifted rotation in dimension three.

## Notes

- **Source and proof.** The independent proof verifies both requirements of Definition 13.1. In particular, local invertibility alone would leave the description of the full preimage unproved.
- **Connectedness.** Only the target needs to be connected in the argument. Without that assumption the inclusion $\mathrm{SO}(2)\hookrightarrow\mathrm O(2)$ induces an isomorphism of Lie algebras but misses every reflection.
- **Universal covers.** Definition 5.12 uses a simply connected matrix Lie group as source and requires an isomorphism on Lie algebras [S10, §5.8, printed p. 126, PDF p. 136]. The exercise shows that such a homomorphism is a universal cover in the topological sense of Definition 13.1.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
