---
title: "Covering Maps and Fundamental Groups"
aliases:
  - "Covering Map"
  - "Universal Covers"
  - "Fundamental Group"
  - "Path Lifting"
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
created: 2026-12-26
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., corrected publication, GTM 222, Springer, 2015, §§5.8, 5.11 and 13.1, printed pp. 126–127, 136, 373–375, PDF pp. 136–137, 146, 377–379"
source_status: verified
status: not-started
---

# Covering Maps and Fundamental Groups

The loop $s\mapsto e^{2\pi i s}$ starts and ends at $1$. Its real argument, measured in turns and lifted to the real line, runs from $0$ to $1$. Can a deformation of the loop change that endpoint?

## Definition

For a [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|path-connected]] space $X$ and $x_0\in X$, the **fundamental group** $\pi_1(X,x_0)$ consists of loops at $x_0$ modulo homotopies fixing both endpoints. Multiply by traversing the first loop and then the second. The constant loop represents the identity and reversal represents the inverse. A path-connected space is **simply connected** if this group is trivial [S10, §13.1, unnumbered discussion, printed pp. 373–374, PDF pp. 377–378].

> [!info] Definition 13.1 (Hall, §13.1)
> For Hausdorff spaces, a **covering map** $p:Y\to X$ is a continuous surjection for which every point has an open neighborhood $V$ such that $p^{-1}(V)$ is a disjoint union of open sets, each mapped homeomorphically onto $V$. These sets are the sheets over $V$. A cover with simply connected $Y$ is **universal**. A lift of $f:Z\to X$ is a continuous $\widetilde f:Z\to Y$ with $p\circ\widetilde f=f$ [S10, printed p. 374, PDF p. 378].

> [!info] Definition 5.12 (Hall, §5.8)
> In the category of [[06 - Representation Theory/Concepts/Lie Groups#Matrix Lie Groups|matrix Lie groups]], a universal cover of a connected group $G$ is a simply connected matrix Lie group $\widetilde G$ with a homomorphism $p:\widetilde G\to G$ inducing an isomorphism on Lie algebras [S10, printed p. 126, PDF p. 136]. The sheet argument below proves the topological covering property.

## Intuition

A small arc on a circle has disjoint real intervals of arguments, each a translate by an integer when angles are measured in turns. A starting point specifies the interval. Continuing along the loop forces each later choice. The endpoint of the lift can move continuously in a homotopy, but it lies in a discrete fiber and must stay fixed.

## Key Properties

- A covering has discrete fibers. Over an evenly covered open set each sheet contributes exactly one point to each fiber. This is a [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations#Fiber bundle|local product]] with a discrete fiber. A general bundle can have many lifts with the same starting point.
- A local homeomorphism alone need not be a cover. The surjection $(0,2)\to S^1$, $t\mapsto e^{2\pi it}$, has one preimage over $1$ and two over every nearby point. An evenly covered neighborhood would have constant fiber size.
- For loops at the identity of a topological group, concatenation agrees up to based homotopy with pointwise multiplication. In $A(p(t))B(q(t))$ interpolate $p(t)=\min(2t,1)$ and $q(t)=\max(2t-1,0)$ linearly to $t$. Interchanging the schedules gives the opposite concatenation through the same pointwise product. Thus $\pi_1$ is abelian even when the group is noncommutative. See [[06 - Representation Theory/Exercises/Exercise Rep245 - Commutativity of the Fundamental Group of a Lie Group|Rep245]].

## Examples

### Winding and the spin cover

For $\mathbb R\to S^1$, $t\mapsto e^{2\pi it}$, the lift of $s\mapsto e^{2\pi ims}$ starting at $0$ is $s\mapsto ms$ for $m\in\mathbb Z$. The endpoint test below identifies $\pi_1(S^1,1)$ with $\mathbb Z$. With the two-sheeted cover $z\mapsto z^2$ the lift of the twice-wound loop closes even though its winding is $2$. Simple connectedness of the covering space is essential for detecting null homotopy by closure alone.

For the [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|spin double cover]] $\mathrm{SU}(2)\to\mathrm{SO}(3)$, the path $\operatorname{diag}(e^{i\pi s},e^{-i\pi s})$ lifts a full rotation from $s=0$ to $1$. Its endpoints are $I$ and $-I$. Going around twice makes it close. The cover is universal [S10, §1.4, (1.15)–(1.16), printed p. 23, PDF p. 35 and §5.8, Example 5.15, printed p. 126, PDF p. 136]. Its kernel therefore gives $\pi_1(\mathrm{SO}(3))\cong\mathbb Z/2$.

### A limitation of the matrix category

Every connected manifold admits a universal cover as a space, an external result cited after Definition 13.1. Hall's Proposition 5.16 shows that a connected **matrix** group mapping to $\mathrm{SL}(2,\mathbb R)$ by a homomorphism inducing a Lie algebra isomorphism must already map isomorphically. Consequently this group has no universal cover within the matrix category [S10, §5.8, printed p. 127, PDF p. 137 and §13.1, printed p. 374, PDF p. 378].

## Theorems

### What fixes the endpoint?

> [!abstract] Propositions 13.2–13.3 and Corollary 13.4 (Hall, §13.1)
> A path in $X$ lifts uniquely to a cover $Y$ once its initial lift is chosen. A based homotopy of loops lifts uniquely from a specified lifted path, keeping both endpoints fixed. For a universal cover, a loop is null homotopic exactly when its lift closes [S10, printed p. 375, PDF p. 379].

**Independent proof of lifting.** Subdivide the parameter interval into finitely many closed subintervals, each mapped into an evenly covered open set. Such a subdivision exists by the Lebesgue number lemma for the pullback cover of the compact interval. On each subinterval invert the sheet containing the lift of its left endpoint. This choice is forced because a continuous lift of a connected interval lies in one sheet there. The pieces agree at the endpoints, so they paste to a continuous lift.

For a homotopy, use the same lemma on the compact square to obtain a rectangular grid whose closed cells each map into one evenly covered set. With the bottom edge already lifted, extend across the bottom row from left to right, then across successive rows. On each cell the bottom edge and any already lifted side form a connected set. Their lift lies in a single sheet, whose inverse extends it uniquely across the cell. Pasting gives the lifted square. Each vertical boundary maps into one discrete fiber, so its lift is constant.

**Proof of the criterion.** A closed lift contracts in the simply connected total space and the contraction projects. Conversely, lift a based contraction. The final path takes values in one discrete fiber, hence is constant. Since both endpoints were fixed throughout, the initial lift was closed.

### When does a homomorphism give a covering?

> [!abstract] Proposition (independent derivation of Hall, Chapter 13, Exercise 8)
> Let $p:L\to G$ be a homomorphism of connected matrix Lie groups whose differential at the identity is invertible. Then $p$ is a covering with discrete central kernel $N$. If $L$ is simply connected, the endpoint of the lift starting at $1$ gives an isomorphism $\pi_1(G,1)\to N$ [S10, §13.9, printed p. 406, PDF p. 410, with the kernel and endpoint assertions added here].

**Proof.** In [[06 - Representation Theory/Concepts/Exponential Map#Local Diffeomorphism|exponential coordinates]] the map is its differential by (3.11). Restrict to neighborhoods $U,V$ on which $p:U\to V$ is a homeomorphism [S10, §3.5, Theorem 3.28, printed p. 60, PDF p. 72 and §3.8, Corollary 3.44, printed p. 70, PDF p. 82]. The image is an open subgroup. All other cosets are open, so connectedness gives surjectivity. Local injectivity makes $N$ discrete. The map $x\mapsto xnx^{-1}$ from $L$ into $N$ is constant for each $n\in N$, proving centrality.

Each $x\in p^{-1}(V)$ has a unique factorization $x=nu$ with $u=(p|_U)^{-1}(p(x))$ and $n=xu^{-1}$. Thus the open sets $nU$ are disjoint sheets, and translation gives such a decomposition over every point.

Now suppose $L$ simply connected. The lifting result makes the endpoint well defined on classes, and the criterion makes its kernel trivial. If the first lift ends at $n$, translating the second lift on the left by $n$ lifts the second leg, so endpoints multiply in the correct order. Every $n\in N$ can be joined to $1$ in $L$, and projecting that path gives a loop. This proves surjectivity.

### Uniqueness over the base

> [!abstract] Proposition 5.13 (Hall, §5.8)
> If $p_i:H_i\to G$ are universal covers of a connected matrix Lie group in the sense of Definition 5.12, there is a Lie group isomorphism $\Psi:H_1\to H_2$ satisfying $p_2\Psi=p_1$ [S10, printed p. 126, PDF p. 136].

**Independent proof.** By [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms#When does the infinitesimal map integrate?|integration on a simply connected group]], the Lie algebra isomorphism $(dp_2)^{-1}dp_1$ integrates to $\Psi$, and its inverse integrates to a map in the other direction. Both composites have identity differential, hence are identities by connectedness. Comparing differentials also gives $p_2\Psi=p_1$ and proves uniqueness among group homomorphisms over $G$. Hall assigns the proof to [[06 - Representation Theory/Exercises/Exercise Rep191 - Uniqueness of the Universal Cover over a Matrix Lie Group|Rep191]] [S10, §5.11, printed p. 136, PDF p. 146].

## Related Concepts

- [[01 - Group Theory/Concepts/Discrete and Dense Subgroups|Discrete and Dense Subgroups]] compares the discrete kernel of a covering with a dense irrational winding.
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]] explains how a Lie algebra map integrates on a simply connected source.
- [[06 - Representation Theory/Concepts/Lie Groups#Periods and Fundamental Groups|Lie Groups]] computes the quotient of torus periods by the coroot lattice.
- [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations|Fiber Bundles and Fibrations]] compares discrete sheets with positive-dimensional fibers.
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]] gives explicit rotations and kernel elements.
- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|Path Connectedness and Path Components]] explains the role of paths in a connected Lie group.

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Hall quotes path and homotopy lifting from topology and proves the endpoint criterion. The grid arguments above prove the lifting statements independently using the Lebesgue number lemma. The proof of Proposition 5.13 uses Hall's integration theorem. The matrix obstruction uses Proposition 5.16 as an input. The sheet proof, the group law on endpoints, the two circle tests and the loop reparametrization are independent arguments. The statement about existence on manifolds is imported.
