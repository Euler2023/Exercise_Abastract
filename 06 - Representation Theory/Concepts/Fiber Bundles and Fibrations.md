---
title: Fiber Bundles and Fibrations
aliases:
  - Fiber Bundle
  - Fiber Bundles
  - Fibre Bundle
  - Fibre Bundles
  - Fibration
  - Fibrations
  - Homotopy Lifting Property
  - Hurewicz Fibration
  - Serre Fibration
  - Local Trivialization
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - fiber-bundles
  - homotopy
created: 2026-12-22
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., §13.2, printed pp. 376–377, PDF pp. 380–381. Allen Hatcher, Algebraic Topology, §§4.2–4.3, printed pp. 375–380, 405 and 419, double-page PDF pp. 192–195, 207 and 214."
source_status: verified
status: not-started
---

# Fiber Bundles and Fibrations

Project a square onto its bottom edge. Now cut away the part above the diagonal and project the remaining triangle onto the same edge. At one end a vertical interval has shrunk to a point. **Can a continuously moving point on the edge still be lifted to the triangle from any prescribed starting position?**

The [[#The triangle projection|triangle]] separates two questions. A **fiber bundle** must admit local product coordinates. A **fibration** must lift continuously varying families of paths. For the [[#Two circle bundles over the sphere|Hopf map and the first-column map]], both tests succeed.

## Definition

Throughout, $p:E\to B$ is continuous, $I=[0,1]$, and the [[09 - Set Theory and Foundations/Concepts/Fibers of a Map#What topology does the fiber carry?|fiber]] $F_b=p^{-1}(\{b\})$ carries the subspace topology.

### Fiber bundle

> [!info] Definition 13.6 (Hall, §13.2) — Local triviality
> Let $E,B,F$ be Hausdorff spaces. A **fiber bundle** with total space $E$, base $B$ and typical fiber $F$ has each $F_b$ homeomorphic to $F$. Each $b$ admits a neighborhood $U$ and a homeomorphism
>
> $$
> \Phi_U:p^{-1}(U)\longrightarrow U\times F,\qquad
> \operatorname{pr}_1\circ\Phi_U=p|_{p^{-1}(U)}.
> $$
>
> Such a chart is a **local trivialization** [S10, printed p. 376, PDF p. 380].

One chart identifies **all** the fibers over $U$ with copies of $F$ at once. In particular its restriction to $F_b$ already gives a homeomorphism onto $\{b\}\times F$. Hatcher states the local product condition directly [§4.2, unnumbered definition, printed pp. 376–377, PDF p. 193]. A bundle is **trivial** if a single such chart works over all of $B$.

### Fibration and homotopy lifting

> [!info] Homotopy lifting property (Hatcher, §4.2, unnumbered definition)
> Fix a parameter space $X$. Suppose a homotopy $H:X\times I\to B$ and a continuous initial lift $f:X\to E$ satisfy $p(f(x))=H(x,0)$. The **homotopy lifting property** for $X$ requires that for every such choice there is a continuous map
>
> $$
> \widetilde H:X\times I\longrightarrow E,\qquad
> \widetilde H(x,0)=f(x),\qquad p\circ\widetilde H=H.
> $$
>
> Hatcher calls $p$ a **fibration** if this holds for every space $X$ [printed p. 375, PDF p. 192]. This is the **Hurewicz fibration** convention.

For a one-point $X$ this is path lifting. For general $X$ the lifts must vary continuously with $x$. The definition asks for existence and allows more than one lift. A [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|covering map]] is locally a product with a discrete fiber. For two lifts of the same path, equality and inequality both persist locally in these charts. Connectedness of the interval thus forces equality everywhere if their initial points agree.

### Serre fibration

A **Serre fibration** satisfies the same lifting test for every disk $X=D^k$, $k\ge0$, including the one-point disk $D^0$. Equivalently it has the relative lifting property for all CW pairs $(X,A)$, where $A$ is a subcomplex. In the relative problem one must also respect a prescribed lift on $A\times I$ agreeing with $f$ at time zero [Hatcher, §4.2, discussion following Theorem 4.41, printed p. 376, PDF p. 193].

## Intuition

Imagine moving a unit vector $v$ on the sphere, starting from a rotation with first column $v$. A local trivialization gives coordinates for every possible completion of every nearby vector to an oriented frame. A lifted homotopy supplies one continuous motion of the frame from each prescribed initial frame. It can depend on the motion in the base.

A **section** $s:B\to E$ makes a different choice. It selects a point of every fiber continuously, with $p\circ s=\operatorname{id}_B$. Lifting a motion starts with a given lift. It does not provide a global section. The [[06 - Representation Theory/Concepts/Hopf Fibration#Why there is no global section|Hopf bundle]] illustrates this distinction.

## Key Properties

| Question | Fiber bundle | Hurewicz fibration |
|---|---|---|
| What must be constructed? | Local homeomorphisms over the base | A lift extending each given initial lift |
| What can be said about two fibers? | Both are homeomorphic to the typical fiber | Over one path component they are homotopy equivalent |
| Does it force a global section? | No, as the Hopf bundle shows. | No, the same example works. |
| Can an interval fiber shrink to a point along a path? | No, a chart preserves the fiber up to homeomorphism. | Yes, both spaces are contractible. |

Every bundle is a Serre fibration. Over a paracompact Hausdorff base, such as $S^2$, the stronger chain holds.

$$
\text{fiber bundle}\Longrightarrow\text{Hurewicz fibration}
\Longrightarrow\text{Serre fibration}.
$$

The [[#When a bundle lifts homotopies|two lifting results]] use different hypotheses. The triangle shows that even over the compact interval the converse from Hurewicz fibration to bundle fails.

## Examples

### The square and the product projection

For $p:B\times F\to B$, suppose $f(x)=(H(x,0),u(x))$. Keeping the second coordinate fixed gives the lift

$$
\widetilde H(x,t)=(H(x,t),u(x)).
$$

This proves homotopy lifting for every $X$ [Hatcher, §4.2, unnumbered product example, printed p. 375, PDF p. 192]. Taking $B=F=I$ gives the square.

### The triangle projection

> [!example] Exercise 9 (Hatcher, §4.3) — A fibration with different fibers
> Hatcher asks about a linear projection of a triangle onto an edge [printed p. 419, PDF p. 214, also introduced on printed p. 405, PDF p. 207]. Use the concrete model
>
> $$
> E=\{(b,u):0\le u\le b\le1\},\qquad p(b,u)=b.
> $$

**Independent solution for this projection.** The product lift might leave the triangle when $H(x,t)<u(x)$. Keep the height whenever possible and otherwise lower it to the diagonal. For any space $X$ and initial lift $f(x)=(H(x,0),u(x))$, set

$$
\widetilde H(x,t)=\bigl(H(x,t),\min\{u(x),H(x,t)\}\bigr).
$$

The minimum is continuous, lies between $0$ and $H(x,t)$, and equals $u(x)$ at $t=0$. Projection returns $H$, so $p$ is a Hurewicz fibration. For instance the path $b(t)=t$ starting at $(0,0)$ admits both $(t,0)$ and $(t,t)$ as lifts.

The fiber at $0$ is a point. For $b>0$ the fiber is a nondegenerate interval $[0,b]$. Every neighborhood of $0$ contains both types, which rules out a product chart there. All these fibers are contractible, so they do have the same homotopy type. The section $b\mapsto(b,0)$ also shows that having a section does not imply local triviality.

### Two circle bundles over the sphere

For [[04 - Linear Algebra and Modules/Exercises/Exercise LA284 - Hopf Map from Unit Vectors to Complex Lines|LA284]], a unit vector $y=(\alpha,\beta)$ determines a complex line. On $\alpha\ne0$ the coordinates $(\beta/\alpha,\alpha/|\alpha|)$ give the slope and a free phase. Exchanging the coordinates covers the missing line. These are the [[06 - Representation Theory/Concepts/Hopf Fibration#Local product coordinates|Hopf bundle charts]] [Hatcher, §4.2, Examples 4.44–4.45, printed pp. 377–378, PDF pp. 193–194].

For [[04 - Linear Algebra and Modules/Exercises/Exercise LA289 - Fibres of the First-Column Map on SO3|LA289]], $c(R)=Re_1$. Hall's Proposition 13.9 takes the last column in $SO(n)$. At $n=3$ the cyclic permutation $Q=(e_2\;\;e_3\;\;e_1)$ satisfies $(RQ)e_3=Re_1$ [S10, §13.2, (13.2), printed p. 377, PDF p. 381].

**A direct local chart.** Fix a unit vector $a$ and let $U=S^2\setminus\{a,-a\}$. For $v\in U$ set

$$
u(v)=\frac{a-(a\cdot v)v}{\|a-(a\cdot v)v\|},\qquad
R_v=(v\;\;u(v)\;\;v\times u(v)).
$$

The denominator is nonzero, and these columns form a positively oriented orthonormal frame. The map $(v,A)\mapsto R_v\operatorname{diag}(1,A)$ from $U\times SO_2$ to $c^{-1}(U)$ is a homeomorphism. Its inverse reads $v=Re_1$ and takes the lower $2\times2$ block of $R_v^{\mathsf T}R$, which fixes $e_1$. Varying $a$ covers the sphere. Both projections are circle bundles and both are Hurewicz fibrations since $S^2$ is compact Hausdorff. Their [[06 - Representation Theory/Concepts/Hopf Fibration#The two circle bundles over the sphere|total spaces and transition functions]] differ.

## Theorems

### When a bundle lifts homotopies

> [!abstract] Proposition 4.48 (Hatcher, §4.2) — Lifting for CW pairs
> Let $p:E\to B$ be a fiber bundle. For every CW pair $(X,A)$, a homotopy $H:X\times I\to B$ with a compatible lift already specified on $(X\times\{0\})\cup(A\times I)$ admits a lift on all of $X\times I$ extending those data [printed p. 379, PDF p. 194].

**Proof sketch following Hatcher** [printed pp. 379–380, PDF pp. 194–195]. Reduce to disks by extending one cell at a time. For a disk, the cylinder with its bottom and sides distinguished is homeomorphic as a pair to the cylinder with only its bottom distinguished. Thus the disk lifting test also handles the relative cell problem.

Use a cube $I^k$ for the disk. By compactness, a sufficiently fine cubical subdivision in space and time puts each small prism inside the inverse image under $H$ of a trivializing neighborhood. Proceed in time order and extend from lower-dimensional faces. On one prism the base coordinate is prescribed by $H$. The fiber coordinate is already defined on the bottom and sides. Composing it with a retraction of the prism onto those faces extends it continuously. The extensions agree on shared faces. In particular every bundle is a Serre fibration.

> [!abstract] Huebsch–Hurewicz theorem (unnumbered reference after Proposition 4.48)
> A fiber bundle over a paracompact base has the homotopy lifting property for every parameter space [Hatcher, §4.2, printed p. 379, PDF p. 194]. We use this in Hall's Hausdorff setting.

**Proof status.** Hatcher refers to Spanier (1966), §2.7, for this stronger result. It is imported here. A space is paracompact if every open cover has a locally finite open refinement. In particular, on a compact Hausdorff base a finite subcover suffices. The compactness argument for the test cube above does not apply to arbitrary $X\times I$.

### What is preserved along a path

> [!abstract] Proposition 4.61 (Hatcher, §4.3) — Homotopy type of the fibers
> For a Hurewicz fibration $p:E\to B$, if a path in $B$ joins $b_0$ to $b_1$, then $F_{b_0}$ and $F_{b_1}$ are homotopy equivalent [printed p. 405, PDF p. 207].

**Proof following Hatcher.** Let $\gamma:I\to B$ be such a path. Lift $H(x,t)=\gamma(t)$ with parameter space $F_{b_0}$ and initial lift $x\mapsto x$. At time one this gives a continuous map $L_\gamma:F_{b_0}\to F_{b_1}$.

To see that its homotopy class is well defined, take a homotopy of paths fixing the endpoints and prescribe the two chosen lifts along the sides of its parameter square. Prescribe the initial inclusion along the bottom. The square with these three edges distinguished is homeomorphic as a pair to the square with just its bottom distinguished. After taking the product with $F_{b_0}$, the lifting property therefore extends these data over the square. The top edge gives the desired homotopy of endpoint maps. This also compares two lifts of a single path.

Concatenating lifts gives the composite of their endpoint maps. Following $\gamma$ by its reverse gives a path homotopic relative to its endpoints to a constant path, which admits a stationary lift. Thus $L_{\bar\gamma}L_\gamma$ is homotopic to the identity, and the same holds in the opposite order. These two maps are homotopy inverses.

Return to the triangle. Along a path from $0$ to $1$ the minimum formula sends the sole starting point to height $0$. The reverse path collapses the entire interval to the point. The composite on $[0,1]$ is constant at $0$, homotopic to the identity by $(u,s)\mapsto(1-s)u$. This is precisely what survives when a product chart fails.

### Which lifting property does the exact sequence need?

> [!abstract] Theorem 4.41 (Hatcher, §4.2) — Long exact sequence, selected terms
> Suppose $p:E\to B$ has the homotopy lifting property for all disks $D^k$, $k\ge0$, and $B$ is path-connected. Choose $b_0\in B$ and $e_0\in F=p^{-1}(b_0)$. The long exact sequence of homotopy groups includes the following segment, with basepoints suppressed [printed p. 376, PDF p. 193].
>
> $$
> \pi_2(B)\longrightarrow\pi_1(F)\longrightarrow\pi_1(E)
> \longrightarrow\pi_1(B).
> $$

**Application of the sequence, used without proof.** Hall uses this segment in the proof of Theorem 13.7 [S10, §13.2, (13.1), printed p. 376, PDF p. 380]. If the two outside groups vanish, exactness makes the middle arrow an isomorphism. For example, $SO(n-1)\to SO(n)\to S^{n-1}$ induces $\pi_1(SO(n-1))\cong\pi_1(SO(n))$ for $n\ge4$, using $\pi_1(S^k)=\pi_2(S^k)=0$ for $k\ge3$. At $n=3$ the first outside group is $\mathbb Z$, and the inclusion sends a full turn in $SO(2)$ to the nontrivial class of order two, as seen by lifting to the [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|spin cover]]. In the [[06 - Representation Theory/Concepts/Hopf Fibration#What the Hopf map generates|Hopf calculation]], $\pi_2(S^2)\cong\mathbb Z$. The connecting map to $\pi_1(S^1)$ is an isomorphism [Hatcher, §4.2, Example 4.51, printed p. 380, PDF p. 195]. Dropping the first term would lose precisely this information.

## Related Concepts

- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]] explains the special role of discrete fibers and unique path lifting.
- [[06 - Representation Theory/Concepts/Lie Groups#Quotient Manifolds|Lie Groups]] constructs the homogeneous spaces underlying the column maps.
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]] computes the lifted endpoint of a full turn.
- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]] gives an individual fiber its subspace topology. Local triviality compares a whole neighborhood of fibers.
- [[06 - Representation Theory/Concepts/Hopf Fibration|Hopf Fibration]] compares two nontrivial circle bundles over the same sphere, both of which lift homotopies.

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

- **S10.** Brian C. Hall, *Lie Groups, Lie Algebras, and Representations*, 2nd ed., §13.2. Definition 13.6, Theorem 13.7 and (13.1) are on printed p. 376, PDF p. 380. Proposition 13.9 and (13.2) are on printed p. 377, PDF p. 381. The change of column, local frame chart and lifting comparison are independent calculations. The homotopy groups of spheres used in the stabilization argument are imported.
- **Hatcher.** Allen Hatcher, *Algebraic Topology*, [local double-page PDF](file:///E:/project/math/ant/input/Algebraic%20Topology%20-%20Allen%20Hatcher%20%282002%2C%20double-page%29.pdf) and [online copy](https://math.uchicago.edu/~farb/algtop2023/Hatcher.pdf#page=192). The definitions and product example are in §4.2, printed pp. 375–377, PDF pp. 192–193. Theorem 4.41 is used without proof. The sketch of Proposition 4.48 follows printed pp. 379–380, PDF pp. 194–195. The stronger theorem for paracompact bases is cited by Hatcher without proof. Spanier was not checked independently.
- **Fibers along paths.** The argument for [Proposition 4.61](https://math.uchicago.edu/~farb/algtop2023/Hatcher.pdf#page=207) follows §4.3, printed p. 405, PDF p. 207. Hatcher poses the triangle example as [Exercise 9](https://math.uchicago.edu/~farb/algtop2023/Hatcher.pdf#page=214), printed p. 419, PDF p. 214. The minimum formula and explicit return map are independent derivations.
