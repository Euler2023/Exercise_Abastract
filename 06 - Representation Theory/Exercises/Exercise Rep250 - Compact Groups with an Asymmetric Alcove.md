---
title: "Exercise Rep250: Compact Groups with an Asymmetric Alcove"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - compact-groups
  - fundamental-groups
  - weyl-groups
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 14, printed p. 407, PDF p. 411"
source_refs:
  - "S10/ch-13/sec-9/ex-14"
created: 2026-12-26
---

# Exercise Rep250: Compact Groups with an Asymmetric Alcove

## Problem Statement

> [!question] Original Chapter 13, Exercise 14
> Let $K$ be a connected compact matrix Lie group with Lie algebra $\mathfrak k$ and let $\mathfrak t$ be a maximal commutative subalgebra of $\mathfrak k$. Let $A\subset\mathfrak t$ be an alcove and suppose $A$ has no nontrivial symmetries. (That is to say, suppose there is no nontrivial element of the Euclidean group of $\mathfrak t$ mapping $A$ onto $A$.)
>
> (a) Show that $K$ is simply connected.
>
> (b) Show that if $K'$ is any connected matrix Lie group whose Lie algebra is isomorphic to $\mathfrak k$, then $K'$ is isomorphic to $K$.

> [!note] Printed note
> It is known that there exists a connected compact group $K$ of rank $2$ whose root system is $G_2$. Since each alcove for $G_2$ is a triangle with $3$ distinct edge lengths, Part (b) of the problem shows that any such group $K$ must be simply connected. (Compare Example 13.45.)

> [!info] Three groups of translations
> Write $R$ for the real roots and $W$ for the Weyl group. The coroot lattice $I$ is the integer span of $2\alpha/\langle\alpha,\alpha\rangle$ for $\alpha\in R$. Let $\Gamma=\{H\in\mathfrak t:e^{2\pi H}=1\}$. Hall's Definition 13.16 and Corollary 13.18 give $I\subseteq\Gamma$ and $\pi_1(K)\cong\Gamma/I$ [S10, §13.4, printed pp. 380–381, PDF pp. 384–385].
>
> Put $\Lambda^*=\{\lambda\in\mathfrak t:\langle\alpha,\lambda\rangle\in\mathbb Z\text{ for every }\alpha\in R\}$. Propositions 13.40 and 13.42 give $\Gamma\subseteq\Lambda^*$ and $Z(K)\cong\Lambda^*/\Gamma$ via the scaled exponential [S10, §13.8, printed p. 401, PDF p. 405]. This definition of $\Lambda^*$ makes sense even if the roots do not span $\mathfrak t$.
>
> The alcoves are the components left after deleting all hyperplanes $\langle\alpha,H\rangle=n$ for $\alpha\in R$, $n\in\mathbb Z$. The reflections in these hyperplanes generate $I\rtimes W$, which acts freely and transitively on the alcoves [S10, §13.6, Definitions 13.30 and 13.33, Proposition 13.34(1)–(2), printed pp. 391, 394, PDF pp. 395, 398]. Example 13.45 concludes that $\pi_1(K)$ and $Z(K)$ are both trivial in type $G_2$ [S10, §13.8, printed p. 404, PDF p. 408].

> [!warning] Source issues — the center criterion
> On printed p. 401 / PDF p. 405, the proof of Proposition 13.40 prints $e^{2\pi\langle\alpha,H\rangle}X$. With real roots this is $e^{2\pi i\langle\alpha,H\rangle}X$, as in the proof of Proposition 13.31 [S10, printed p. 393, PDF p. 397]. The factor $i$ is essential for the integer test. Definition 13.41 prints $\gamma\in H$ where the ambient space is $\mathfrak t$.

## Hints

> [!hint]- Hint 1
> Which translations preserve every family of integral root hyperplanes? Apply one to $A$, then return its image to $A$ by reflections.

> [!hint]- Hint 2
> The composite is a symmetry of $A$. Compare its linear and translation parts with those of the identity. For (b), integrate the Lie algebra isomorphism from the simply connected side and locate the kernel.

## Solution

> [!success]- Solution
> ### Approach
> Use the absence of symmetries to force even the largest of the three translation groups to equal $I$. This simultaneously controls the fundamental group and the possible kernels of maps out of $K$.
>
> ### Proof
> **(a)** Fix $\lambda\in\Lambda^*$ and put $\tau_\lambda(H)=H+\lambda$. Translation sends the hyperplane at level $n$ for $\alpha$ onto the hyperplane at level $n+\langle\alpha,\lambda\rangle$ for the same root. The shift is integral and the inverse shift is integral too. Thus $\tau_\lambda$ permutes the alcoves.
>
> By Proposition 13.34 there is an isometry $g(H)=wH+\eta$, with $w\in W$ and $\eta\in I$, sending $\tau_\lambda A$ to $A$. The hypothesis makes $g\tau_\lambda$ the identity on $\mathfrak t$. Comparing linear parts gives $w=1$, and evaluating at $0$ gives $\lambda=-\eta\in I$. Consequently
> $$
> I\subseteq\Gamma\subseteq\Lambda^*\subseteq I.
> $$
> Corollary 13.18 now gives $\pi_1(K)=0$. A connected Lie group is path connected by local path connectedness, so $K$ is simply connected. Proposition 13.42 also gives $Z(K)=\{1\}$.
>
> **(b)** Choose a Lie algebra isomorphism $f:\mathfrak k\to\mathfrak k'$. Since $K$ is simply connected, Hall's Theorem 5.6 integrates $f$ to a homomorphism $F:K\to K'$ satisfying $F(e^X)=e^{f(X)}$ [S10, §5.7, printed p. 119, PDF p. 129]. Corollary 3.44 and its proof give local exponential charts with inverse the matrix logarithm [S10, §3.8, printed p. 70, PDF p. 82]. Shrink the chart at $0$ in $\mathfrak k$ so that $f$ sends it into the chart at $0$ in $\mathfrak k'$. On the corresponding identity neighborhoods the formulas for $F$ and its local inverse are
> $$
> F=\exp_{K'}\circ f\circ\log_K,\qquad
> F_{\mathrm{loc}}^{-1}=\exp_K\circ f^{-1}\circ\log_{K'}.
> $$
> The neighborhoods are open because $f$ is a linear isomorphism. Both maps are smooth by the power series for the matrix exponential and the logarithm near the identity. Translations now make $F$ a local diffeomorphism everywhere.
>
> Its image is an open subgroup. Every other coset is also open, so connectedness of $K'$ implies surjectivity. The kernel is discrete by local injectivity. For any $x$ in that kernel the continuous map $k\mapsto kxk^{-1}$ takes connected $K$ into the discrete kernel, hence is constant with value $x$. Thus $x\in Z(K)=\{1\}$. This proves injectivity. The local smooth inverses of the bijection $F$ form a global smooth inverse, proving the isomorphism.
>
> **The printed example.** The shaded $G_2$ triangle in Figure 13.5 has inward normals $a,b,-\beta$ as computed in [[06 - Representation Theory/Exercises/Exercise Rep249 - Extended Dynkin Diagrams in Rank Two|Rep249]]. The angles between the normals are $150^\circ,120^\circ,90^\circ$, so the interior angles are $30^\circ,60^\circ,90^\circ$. They are distinct. A symmetry must fix each vertex of the closure, hence is the identity. All alcoves are isometric by Proposition 13.34. Part (a) therefore gives simple connectivity directly, and (b) transfers it to every connected matrix group with the same Lie algebra.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Periods and Fundamental Groups|Periods and fundamental groups]]
- [[06 - Representation Theory/Concepts/Root Systems#Alcoves and Affine Reflections|Alcoves and affine reflections]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[01 - Group Theory/Concepts/Group Actions|Group Actions]]
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]
- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep249 - Extended Dynkin Diagrams in Rank Two|Rep249]] — The angles of the three inward normals detect the asymmetry in type $G_2$.
- [[06 - Representation Theory/Exercises/Exercise Rep246 - Covering Homomorphisms from Lie Algebra Isomorphisms|Rep246]] — The same exponential charts split the preimage of an identity neighborhood into sheets indexed by the kernel.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA660 - Discrete Normal Subgroups of Connected Matrix Groups|LA660]] — Conjugating a kernel element gives a continuous map from the connected source to a discrete normal subgroup, forcing the kernel to be central.
- [[06 - Representation Theory/Exercises/Exercise Rep190 - Surjectivity of the Universal Covering Map|Rep190]] — Products of exponentials give another proof of surjectivity onto a connected group.
- [[06 - Representation Theory/Exercises/Exercise Rep171 - Lie Group Isomorphisms Induce Lie Algebra Isomorphisms|Rep171]] — Differentiation gives the reverse implication without an alcove hypothesis.

## Notes

- This independent argument uses the cited compact-group formulas, Lie integration and local exponential charts. It requires no compactness assumption on $K'$. Existence of the compact group of type $G_2$ is an input in the printed note and is unnecessary for (a) and (b).
- Freeness of $I\rtimes W$ on alcoves alone would say nothing about a translation by $\lambda$ outside $I$. The hypothesis concerns the full Euclidean group.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
