---
title: Branch Points and Monodromy
aliases:
  - Branch Values
  - Ramification Index
  - Local Monodromy
  - Riemann-Hurwitz Formula
topic: arithmetic-geometry
tags:
  - concept
  - definition
  - arithmetic-geometry
  - function-fields
  - monodromy
created: 2026-08-10
source: "Michael Artin, Algebra, 2nd ed., Ch. 7, §7.5, printed p. 223, PDF p. 235; Ch. 11, §11.9, printed pp. 350-353, PDF pp. 362-365; Ch. 15, §15.9, printed pp. 464–471, 475, PDF pp. 476–483, 487; Serge Lang, Algebra, rev. 3rd ed., Ch. I, Exercise 38(c), printed p. 79, PDF p. 94; Ch. VI, §2, Example 9 and Exercises 8, 32, printed pp. 275–276, 322, 325–326, PDF pp. 290–291, 337, 340–341; Ch. XII, §§4, 6, printed pp. 484–486, 490–491, PDF pp. 499–501, 505–506; Neukirch, Algebraic Number Theory, I §9, printed pp. 54, 56–57, PDF pp. 73, 75–76; Diamond and Shurman, A First Course in Modular Forms, §§3.1, 7.5, printed pp. 65–68, 283–285, PDF pp. 79–82, 296–298; Milne, Lectures on Étale Cohomology v2.21, §§3, 21, printed pp. 27–28, 130–131, PDF pp. 27–28, 130–131; Vakil, The Rising Sea, 2024-09-08, §21.4, printed pp. 618–619, PDF pp. 618–619; Harris, Algebraic Geometry: A First Course, Lectures 10 and 20, printed pp. 119–120, 260–261, PDF pp. 136–137, 275–276; Hartshorne, Algebraic Geometry, II §6, printed p. 138, PDF p. 153; IV §2, printed pp. 299–301, 303, PDF pp. 314–316, 318"
status: not-started
source_status: partially-verified
---

# Branch Points and Monodromy

For $x^2=t$, following the positive square root of $1$ once around $t=0$ brings it back to $-1$. For $x^2=t^2$, the two roots also meet at $0$, yet each returns to itself. What distinguishes these collisions? And once we understand each collision separately, how do we know which sheets fit together?

> [!tip] Where to start
> - **Given an equation**, [[#How do we find the permutations from an equation?|find candidate values]], then [[#Which zeros of the discriminant are genuine branch values?|test the singular fibres]].
> - **Given permutations**, [[#Which permutations determine a connected cover?|check whether they define a connected cover]] and [[#Riemann–Hurwitz from the cycles|compute its genus]].
> - **Given a field extension**, [[#Infinity, Lang, and the Galois Boundary|distinguish monodromy from deck transformations]] and [[#Finite étale covers and inertia|recover the local cycles from inertia]].
> - **In positive characteristic**, [[#Ramification and the different in positive characteristic|compute the different]] before using the genus formula.

## Definition

> [!info] Ramification upstairs, branch values downstairs
> Let $\pi:X\to Y$ be a nonconstant holomorphic map of connected compact [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces|Riemann Surfaces]] of degree $n$. Choose local coordinates $s$ at $P$ and $v$ at $Q=\pi(P)$, both vanishing at their centers. The **ramification index** is
> $$
> e_P=\operatorname{ord}_P(\pi^*v),\qquad v\circ\pi=s^{e_P}u(s),\qquad u(0)\ne0.
> $$
> Taking a holomorphic $e_P$th root of the unit on a small disk gives the coordinate $z=s\,u(s)^{1/e_P}$ and the local map $v=z^{e_P}$. A **ramification point** is a point $P$ with $e_P>1$. A **branch value** (Artin's branch point) is its image $Q$. Several ramification points can have the same image.

A nearby regular value has $e_P$ preimages close to $P$. Compactness keeps all the preimages of sufficiently nearby values in these neighborhoods. Thus $\sum_{P\mapsto Q}e_P=n$ at every $Q$. The critical points are isolated zeros of the derivative, hence finite by compactness. For the set $B$ of branch values, the ordinary covering is
$$
Y^\circ=Y\setminus B,\qquad X^\circ=\pi^{-1}(Y^\circ)=X\setminus\pi^{-1}(B),\qquad
\pi:X^\circ\longrightarrow Y^\circ.
$$
Remove the **whole fibre** even if some of its points are unramified. For example, $x^3-3x+2=(x-1)^2(x+2)$, so the projection $t=3x-x^3$ loses both $x=1$ and $x=-2$ when we delete $t=2$.

> [!info] Monodromy
> Number the fibre at $b\in Y^\circ$. Lift a loop based at $b$ starting at each numbered point. The endpoints give a permutation, defining the **monodromy representation**
> $$
> \rho:\pi_1(Y^\circ,b)\longrightarrow S_n.
> $$
> Products act rightmost first, including for paths. For **local monodromy** $\sigma_Q$, follow a path from $b$ to a small circle about $Q$, go once counterclockwise in $v$, then return by the reverse path. Changing this path can conjugate $\sigma_Q$. Its cycle lengths are intrinsic. The image $H$ is the **monodromy group**.

## Intuition

In the opening example the parametrization $t=x^2$ gives a single disk upstairs. In $x^2=t^2$ the two graphs $x=t$ and $x=-t$ separate into two disks, each mapping with degree one. The second example is reducible, but the same distinction occurs on an irreducible curve.

Over a punctured disk the solutions of $z^e=v$ differ by $e$th roots of unity. Winding $v$ once multiplies a lift by $\exp(2\pi i/e)$. Each point above the center therefore contributes **one cycle of length $e_P$**, including a fixed point when $e_P=1$. Artin's cuts make the roots single-valued on separate sheets. Crossing a cut glues sheet $i$ to sheet $\sigma_Q(i)$.

## Key Properties

1. **Read the fibre from the permutation.** If $c(\sigma)$ counts all [[01 - Group Theory/Concepts/Symmetric Groups#Cycle Notation|cycles]], including fixed points, then
   $$
   c(\sigma_Q)=\#\pi^{-1}(Q),\qquad
   n-c(\sigma_Q)=\sum_{P\mapsto Q}(e_P-1),\qquad
   \operatorname{ord}(\sigma_Q)=\operatorname{lcm}_{P\mapsto Q}e_P.
   $$
2. **Use one numbering.** If $\tau$ sends new labels to old ones, every permutation changes to $\tau^{-1}\sigma\tau$. With fixed loops this is simultaneous conjugation. The covering is connected exactly when the full image $H=\operatorname{im}\rho$ acts [[01 - Group Theory/Concepts/Group Actions|transitively]]. On the punctured sphere the puncture loops generate. On a base of positive genus one must also account for the handle loops.
3. **Check infinity.** On the sphere, a positive loop at infinity is positive in $1/t$. The finite branch permutations alone need not multiply to the identity. For compatible based loops $\sigma_1\cdots\sigma_r\sigma_\infty=1$.

### How do we find the permutations from an equation?

**Find candidates.** For an [[02 - Ring Theory/Concepts/Irreducible Polynomials|irreducible]] equation $f(t,x)=0$ of positive $x$-degree, clear denominators, remove common factors of its coefficients and record all exceptional values. If $a_n(t)$ is the leading coefficient, check infinity and the finite zeros of
$$
a_n(t)\operatorname{Res}_x(f,f_x)(t).
$$
Away from these values the [[08 - Arithmetic Geometry/Concepts/Implicit Function Theorem for Complex Polynomials|implicit function theorem]] separates all $n$ roots. At full degree the [[04 - Linear Algebra and Modules/Concepts/Polynomial Resultants|resultant]] detects a repeated root. A zero of $a_n$ can send a root to the chart $1/x$. For instance $tx=1$ loses its affine root at $0$, although $1/x=t$ has local degree one there.

**Measure local degrees.** Work on the normalization, the smooth curve with the same [[03 - Field Theory/Concepts/Function Fields|function field]] on which distinct local branches have been separated. Count the order of $t-a$ over a finite value $a$ and of $1/t$ over infinity. For a reduced rational function $t=P(x)/Q(x)$, check the zeros of $P'Q-PQ'$ away from poles, the orders of all poles and the chart $1/x$ at infinity. Several critical points may have the same image.

**Identify the labels.** Choose $b$ and the paths of continuation away from **all** exceptional values of the plane model. For instance, at $t=1$ in the cubic of AG11(h) below, the normalized map is unramified but two roots coincide in the plane. Number all roots once at $b$, then follow them out along the chosen path, around a circle enclosing just the candidate under study and back. On a smooth part of that path where $f_x\ne0$, differentiating the equation gives
$$
\frac{dx}{d\theta}=-\frac{f_t}{f_x}\frac{dt}{d\theta}.
$$
In [[08 - Arithmetic Geometry/Exercises/Exercise AG14 - Computing Branch Points and Monodromy|AG14]], one can refine the steps near close roots and compare the resulting permutation with the expected cycle lengths and the loop relation. Agreement under refinement is numerical evidence. To prove a label match, use an exact argument such as the real ordering in Artin's first cubic below, or certify separation along the path.

### The Local Cycle Criterion

> [!abstract] Lemma 15.9.13 (Artin) — Local cycle criterion
> Let $f\in\mathbb C[t,x]$ define the projection to $t$. Suppose $x_0$ is a root of multiplicity $k$ of $f(t_0,x)$ and $f_t(t_0,x_0)\ne0$. Then local monodromy around $t_0$ contains a $k$-cycle on the sheets near $(t_0,x_0)$ [S1, printed p. 469, PDF p. 481].

**Proof.** Translate the point to $(0,0)$. Write
$$
f(t,x)=x^k u(x)-t v(t,x),\qquad u(0)v(0,0)\ne0.
$$
In a small neighborhood, the nonvanishing holomorphic function $u/v$ has a holomorphic $k$th root $w$. Put $y=xw(t,x)$. Since $w(0,0)\ne0$, the holomorphic inverse function theorem makes $(t,x)\mapsto(t,y)$ a local coordinate change. On the curve the equation becomes $y^k=t$, whose $k$ local roots are cyclically permuted around $0$. Other points over $t_0$ may contribute additional disjoint cycles.

This expands Artin's argument and names the local holomorphic root and inverse-function inputs. It cannot be applied when $f_t(t_0,x_0)=0$. Singular branches then require a separate calculation.

### Riemann–Hurwitz from the cycles

> [!abstract] Riemann–Hurwitz theorem (Diamond–Shurman, §3.1, unnumbered)
> Let $\pi:X\to Y$ be a nonconstant holomorphic map of degree $n$ between connected compact [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#Definition|Riemann surfaces]]. Let $B$ be its branch locus. If $c(\sigma_Q)$ counts all cycles of local monodromy at $Q$, then
> $$
> 2g_X-2=n(2g_Y-2)+\sum_{Q\in B}\bigl(n-c(\sigma_Q)\bigr).
> $$

**Proof.** Triangulate $Y$ with all branch values among the vertices. Every open edge and face lifts $n$ times. A vertex $Q$ lifts only $c(\sigma_Q)$ times. Subtract the missing vertices from $n\chi(Y)$ and use $\chi=2-2g$ to obtain the formula. This is the triangulation argument of Diamond–Shurman [S7, §3.1, printed pp. 65–66, PDF pp. 79–80] in permutation notation. It also checks a proposed list of branch cycles. A missing contribution can come from infinity.

## Examples

### Power maps and infinity

For $t=x^n$ with $n>1$, the $n$ roots over $t=1$ lie on the unit circle. Continuing the $j$th root along $t=\exp(2\pi i\theta)$ gives $x_j(\theta)=\exp(2\pi i(j+\theta)/n)$. After one turn each root has moved to its neighbor. The permutation is an $n$-cycle. In particular, the square root changes sign and the cube root acquires a factor $\exp(2\pi i/3)$.

Conversely, if a connected degree-$n$ branched cover of the affine line has only the origin as a true finite branch value, its monodromy is generated by one permutation. Transitivity forces it to be an $n$-cycle. All such cycles are conjugate, giving uniqueness up to isomorphism over the fixed base [S1, Example 15.9.12, printed p. 468, PDF p. 480]. On the sphere $1/t=(1/x)^n$. The second branch value is infinity, and its permutation is the inverse cycle.

For a double cover of the sphere, every branch permutation is the same transposition. If exactly five finite values are branched, their product is that transposition, so infinity must be the sixth. See the [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#A genus-two curve and its holomorphic differentials|genus-two example]], where the chart at infinity also gives a basis of holomorphic differentials.

### Artin's three examples, including the fibres at infinity

**Example 15.9.14(a) (Artin) — A double cover.** In $x^2=t^3-t$, the three simple zeros $-1,0,1$ give transpositions. At infinity put $u=1/t$ and $y=u^2x$. The equation becomes $y^2=u-u^3$. The simple zero at $u=0$ gives a fourth transposition. The compact curve has $2g-2=-4+4=0$. The same parity test works for any $x^2=h(t)$ over $\mathbb C(t)$, as in [[08 - Arithmetic Geometry/Exercises/Exercise AG13 - Riemann Existence for Quadratic Extensions|AG13]]. A zero or pole of odd order contributes a transposition. Even orders give two separate local branches after normalization.

**Example 15.9.14(b) (Artin) — A cubic with noncommuting permutations.** For $x^3-3x+t=0$ take $b=0$ and label the roots $-\sqrt3,0,\sqrt3$ by $1,2,3$. Use the real segments from $b$ to small circles around the two critical values. The real roots remain ordered until two meet. At $t=-2$ the smaller two meet at $-1$, and at $t=2$ the larger two meet at $1$, since
$$
x^3-3x-2=(x+1)^2(x-2),\qquad
x^3-3x+2=(x-1)^2(x+2).
$$
Here $f_t=1$. Thus $\sigma_{-2}=(12)$ and $\sigma_2=(23)$. Choose the compatible loop at infinity with $\sigma_{-2}\sigma_2\sigma_\infty=1$. Then $\sigma_\infty=(132)$, consistent with the triple pole of $t=3x-x^3$. The two transpositions generate $S_3$. The contribution $1+1+2=4$ gives genus zero, as it must for the $x$-sphere.

**Example 15.9.14(c) (Artin) — A singular cubic with commuting permutations.** For $x^3=t^2(t-1)$ the specializations at $0$ and $1$ both have a triple root. At $1$ the local criterion gives a three-cycle. Label it $(123)$. At $0$ the derivative $f_t$ vanishes. Artin determines this permutation indirectly. Set $u=1/t$ and $y=x/t$. Then $y^3=1-u$, with three distinct roots at $u=0$. Hence $\sigma_\infty=1$ and $\sigma_0=(132)$. There is also a direct check. The coordinate $y$ parametrizes the curve by
$$
t=\frac{1}{1-y^3},\qquad x=\frac{y}{1-y^3}.
$$
At $y=\infty$ the function $t$ has a zero of order three. This accounts for all three sheets over $t=0$. The group is cyclic of order three and the genus is zero, since the two three-cycles contribute $2+2=4$. See Source Issues for the two printed formula errors.

> [!note] Why does the first cubic give a unique cover?
> The subscript is $i$ in the condition that $\sigma_i$ at $p_i$ is a transposition [S1, printed pp. 469–470, PDF pp. 481–482]. This applies to **both** finite branch points, with their positions fixed. With $\sigma_1=(12)$, transitivity excludes $\sigma_2=(12)$. The remaining choices $(13)$ and $(23)$ are interchanged by conjugating both permutations by $(12)$. Artin's uniqueness assertion is correct.

**What changes if we drop the second transposition condition?** The connected map $t=x^3/(x-1)^2$ has
$$
\frac{dt}{dx}=\frac{x^2(x-3)}{(x-1)^3}.
$$
Over $27/4$ the point $x=3$ has index $2$, while over $0$ the point $x=0$ has index $3$. Over infinity the pole at $x=1$ is double and the pole at $x=\infty$ is simple. The total contribution is $1+2+1=4$ as required for a degree-three map of spheres. This mixed pair illustrates a weaker hypothesis and leaves the printed example intact.

## Theorems

### Which zeros of the discriminant are genuine branch values?

> [!abstract] Corollary 6.3 (Lang, XII §6) — Degree formula for places
> Let $K/F$ be a finite separable extension and $Q$ a discrete valuation of $F$. For each extension $P$ of $Q$ to $K$, write $e_P$ for its ramification index and $\kappa(P)$ for its residue field. Then
> $$
> [K:F]=\sum_{P\mid Q}e_P[\kappa(P):\kappa(Q)].
> $$
> If $K/F$ is Galois, the indices and residue degrees are constant, so $[K:F]=efr$ for $r$ extensions of $Q$.

**Proof in the separable case.** Write $F_Q$ and $K_P$ for the completions. The isomorphism $K\otimes_F F_Q\simeq\prod_{P\mid Q}K_P$ gives $[K:F]=\sum_{P\mid Q}[K_P:F_Q]$ by dimension. Apply Lang's Proposition 6.1 (XII §6) to obtain $[K_P:F_Q]=e_P[\kappa(P):\kappa(Q)]$ for each complete extension. Conjugacy of the extended valuations in the Galois case gives the last assertion. Lang's Corollary 6.3 also covers any finite extension for which the valuation is well behaved, meaning that the completed degrees sum to the field degree [S2, printed pp. 490–491, PDF pp. 505–506].

**Application to a plane equation.** Artin's local criterion settles a collision at a smooth point of the plane model. When $f_t=f_x=0$, one can still recover the fibre directly from the extension $K/\mathbb C(t)$. In the language of [[08 - Arithmetic Geometry/Concepts/Valuations and Places#Places|places]], take a parameter $v$ at $Q$ and the [[02 - Ring Theory/Concepts/Integral Ring Extensions and Integrally Closed Domains#Definition|integral closure]] of the [[02 - Ring Theory/Concepts/Local Rings|local ring]] at $Q$ in $K$. Localizing at each maximal ideal above $(v)$ separates the points $P$ and gives a uniformizer $s_P$ at each one. Then $e_P$ is the order of $v$ in $s_P$. Over $\mathbb C$ every residue degree at a closed point is one. See [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#Recovering a complete fibre|the construction of a complete fibre]] for details.

#### A node, a cusp and a misleading double root

Consider projection to $x$ over $\mathbb C$. A node has two transverse smooth branches, while a cusp can have just one [Harris, S14, Lecture 20, printed pp. 260–261, PDF pp. 275–276]. The local degrees below follow directly from the parametrizations.

| Plane model | Normalization parameter | Points over $x=0$ | Local permutation |
|---|---|---|---|
| $y^2=x^2(1+x)$ | $x=z^2-1$, $y=z(z^2-1)$ | $z=\pm1$, each with $e=1$ | identity |
| $y^2=x^3$ | $x=z^2$, $y=z^3$ | $z=0$ with $e=2$ | $(12)$ |

Both specializations give $y^2=0$. In the first row $dx/dz=2z$ is nonzero at both points, as in [[08 - Arithmetic Geometry/Exercises/Exercise AG111 - Normalization of a Nodal Cubic|AG111]]. In the second row changing the projection to $y$ changes the local degree to $3$. Ramification depends on the map.

#### Two zeros of the same order

Consider the cubic in [[08 - Arithmetic Geometry/Exercises/Exercise AG11 - Branch Points and Gluing Data|AG11]](h), which also tests the assertion in [[05 - Galois Theory/Exercises/Exercise Gal69 - A Cubic Function Field with Full S3 Group|Gal69]].
$$
f=x^3-3tx-t-t^2,\qquad \operatorname{Disc}_x(f)=-27t^2(t-1)^2.
$$
It is irreducible by [[02 - Ring Theory/Concepts/Irreducible Polynomials#Eisenstein's criterion|Eisenstein's criterion]] at $t$. Direct substitution and the inverse formula
$$
t=z^3,\qquad x=z+z^2,\qquad z=\frac{x+t}{1+x}
$$
identify its function field with $\mathbb C(z)$. The inverse only needs to hold generically. We can now read the entire map on the $z$-sphere.

- Over $0$ there is one point of index three. The local permutation is a three-cycle.
- Over $1$ the point $z=1$ gives $x=2$, while both primitive cube roots give $x=-1$. At all three points $3z^2\ne0$. The double root comes from two unramified branches, so the permutation is the identity.
- Over infinity $1/t=(1/z)^3$. Its cycle is inverse to the cycle at $0$. Multiplying $z$ by cube roots of unity gives all three conjugates of $x$, so the splitting field has degree three.

#### Where did the extra factor in the discriminant come from?

> [!abstract] Proposition — Discriminant of a plane model (independent derivation)
> Let $R=\mathbb C[\![v]\!]$, let $f\in R[x]$ be monic and separable over $\mathbb C((v))$, and set $A=R[x]/(f)$. Write $\widetilde A$ for its integral closure in $A\otimes_R\mathbb C((v))$. Let $e_P$ be the order of $v$ on each normalized branch over $Q=(v)$. The [[02 - Ring Theory/Concepts/Polynomial Discriminants|polynomial discriminant]] satisfies
> $$
> \operatorname{ord}_v\operatorname{Disc}_x(f)
> =\sum_{P\mid Q}(e_P-1)+2\operatorname{length}_R(\widetilde A/A).
> $$

**Proof.** Use the local normalization theorem to write $\widetilde A=\prod_{P\mid Q}\mathbb C[\![s_P]\!]$, choosing coordinates with $v=s_P^{e_P}$. In a factor of degree $e$, the power basis has discriminant equal to that of $T^e-v$, a unit times $v^{e-1}$ by the product of the derivatives at its roots. Products of basis elements supported on different factors vanish. The trace pairing is therefore block diagonal and the orders add.

The determinant of the trace matrix in the power basis is $\operatorname{Disc}_x(f)$, since over a splitting field that matrix is $V^{\mathsf T}V$ for the [[04 - Linear Algebra and Modules/Concepts/Vandermonde Matrices and Polynomial Interpolation#Definition|Vandermonde matrix]] $V$ on the roots. Let $M$ express the power basis of $A$ in an $R$-basis of $\widetilde A$. The trace matrix, whose entries are the traces of products of basis elements, changes from $G$ to $M^{\mathsf T}GM$. Its determinant picks up $(\det M)^2$, the change-of-basis rule in Lang VI, Exercise 32(a), [[05 - Galois Theory/Exercises/Exercise Gal116 - Discriminants of Basis and Polynomial Derivations|Gal116]] [S2, printed pp. 325–326, PDF pp. 340–341]. Diagonalizing the inclusion over the discrete valuation ring gives diagonal entries $v^{m_i}$ up to units. The quotient has length $\sum_i m_i=\operatorname{ord}_v\det M$, proving the formula.

**Return to the cubic.** The ring $\mathbb C[z]$ is integral over $\mathbb C[t]$ and integrally closed in $\mathbb C(z)$, so it gives the normalization on the affine line. Since $x^2=2t+tz+z^2$, the columns for $1,x,x^2$ in the basis $1,z,z^2$ give
$$
M=\begin{pmatrix}1&0&2t\\0&1&t\\0&1&1\end{pmatrix},\qquad \det M=1-t.
$$
At $0$ the entire order two comes from ramification. At $1$ the entire order two comes from a quotient of length one. In particular a **simple** discriminant zero in this monic complex model forces exactly one point of index two. A double zero needs further analysis.

A similar problem occurs in [[08 - Arithmetic Geometry/Concepts/Valuations and Places#Two repeated roots modulo two|the reduction of quadratic number fields at two]]. A repeated factor can come from the choice of an order inside the integral closure. The conductor test there explains when reduction detects the prime decomposition.

### Which permutations determine a connected cover?

> [!abstract] Theorem — Riemann existence in permutation form
> Fix a connected compact [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#Definition|Riemann surface]] $Y$ of genus $g$, distinct marked points $B=\{Q_1,\ldots,Q_r\}$ and standard based generators of $\pi_1(Y\setminus B)$. Connected degree-$n$ branched covers of $Y$ unramified outside $B$, up to isomorphism over $Y$, correspond to tuples $(a_1,b_1,\ldots,a_g,b_g,\sigma_1,\ldots,\sigma_r)$ in $S_n$ up to simultaneous conjugacy. The entries must generate a transitive group and satisfy
> $$
> \prod_{i=1}^{g}[a_i,b_i]\,\sigma_1\cdots\sigma_r=1,\qquad [a,b]=aba^{-1}b^{-1}.
> $$
> A marked point $Q_i$ is branched exactly when $\sigma_i\ne1$.

**Scope.** This formulation uses the classification of topological covers and completion across punctures. Artin's Theorem 15.9.4 below treats the function field of the sphere. The $a_i,b_i$ describe handle loops and the $\sigma_i$ describe positive puncture loops. On the sphere there are no handle generators. Mark infinity as well, allowing its permutation to be the identity. With $m$ finite marked values listed first, the last factor is $\sigma_\infty=(\sigma_1\cdots\sigma_m)^{-1}$. The positively oriented small circle at infinity is clockwise in $t$.

#### Simultaneous Conjugacy and Transitivity

> [!abstract] Lemmas 15.9.9–15.9.11 (Artin) — The cut-and-paste case
> Every finite branched cover of the complex $t$-plane admits a cut-and-paste description (15.9.9). For fixed marked points and cuts, two sets of gluing permutations give isomorphic covers exactly when one simultaneous conjugation relates them (15.9.10). The cover is path connected exactly when the generated group is transitive (15.9.11) [S1, printed p. 467, PDF p. 479].

**Proof of the orbit and conjugacy criteria.** Two labels belong to the same orbit exactly when a lifted loop joins them. Indeed a path connecting two points in the reference fibre projects to such a loop. Deleting finitely many points from a connected surface preserves path connectedness. Thus transitivity detects connectedness. Changing the numbering at the base point conjugates every generator by the same permutation. Conversely an intertwining bijection of fibres extends along paths, since the loop condition makes the extension independent of the path.

**Existence and completion.** For existence, use the classification of ordinary covering spaces on $Y\setminus B$, or glue the numbered cut sheets as in Artin. The complex charts lift there. Over a punctured disk each cycle of length $e$ gives a connected degree-$e$ punctured disk cover, isomorphic to $v=z^e$ by the classification for $\pi_1=\mathbb Z$. Fill in one center per cycle. The extension is unique up to isomorphism because the local identifications extend across the centers. Passing from this compact surface to a complex algebraic curve uses algebraization.

**Why handle generators matter.** The [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#A double cover without branch points|unramified double cover of a torus]] has no puncture cycles. The single handle gives two generators. Transitivity forces at least one to swap the sheets. Choose that loop as $A$. If the other loop $B$ also swaps the sheets, replace it by $A^{-1}B$. In this basis the images are $(12)$ and $1$, whose commutator is trivial. On the sphere the empty tuple is transitive only in degree one.

#### Why the Field Isomorphism Gives a Covering Isomorphism

> [!abstract] Theorem 15.9.4 (Artin) — Riemann existence
> For $F=\mathbb C(t)$, isomorphism classes of degree-$n$ [[03 - Field Theory/Concepts/Field Extensions|extensions]] of $F$ correspond bijectively to isomorphism classes of connected $n$-sheeted branched covers of the complex $t$-plane. The class of the field defined by an irreducible $f(t,x)$ corresponds to the surface of $f(t,x)=0$.

**Proof status.** Artin explicitly omits the general proof [S1, printed p. 465, PDF p. 477]. He allows deletion of finitely many exceptional fibres. For details on the compact models see [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#Smooth projective models and the direction of maps|the direction of maps]].

> [!abstract] Proposition 15.9.5 (Artin) — Isomorphic fields give isomorphic covers
> Let $f,g\in\mathbb C[t,x]$ be irreducible of positive $x$-degree, and write $K=F[x]/(f)$ and $L=F[x]/(g)$ for $F=\mathbb C(t)$. An $F$-isomorphism $K\simeq L$ induces an isomorphism of the corresponding branched covers over the $t$-plane in Artin's sense [S1, printed p. 465, PDF p. 477].

**Proof.** Let $K=F(\alpha)$ and $L=F(\beta)$ with primitive elements satisfying the irreducible equations $f(t,\alpha)=g(t,\beta)=0$. For an $F$-isomorphism $\varphi:K\to L$, write $\varphi^{-1}(\beta)=u(t,\alpha)$ and $\varphi(\alpha)=v(t,\beta)$. The polynomials $u,v\in F[x]$ give the inverse maps. In particular, the map
$$
(t,x)\longmapsto(t,u(t,x))
$$
takes the locus of $f$ to that of $g$ because $g(t,u(t,x))$ is divisible by the irreducible $f$ in $F[x]$. The two compositions are the identity modulo the corresponding defining polynomials. Clearing denominators excludes finitely many base values. This proves the stated direction on open models. Constructing an algebraic curve from prescribed topological gluing data requires the existence theorem.

### Can a connected cover have a small monodromy group?

> [!abstract] Proposition — Transpositions and connected covers (independent derivation)
> If $H\le S_n$ is transitive and generated by transpositions, then $H=S_n$. In particular, a connected degree-$n$ cover of the sphere has full symmetric monodromy if every branch fibre has exactly one point of index two and all other points of index one.

**Proof.** Draw an edge between the letters of each generating transposition. The connected components are the orbits. Along a path, $(ij)(jk)(ij)=(ik)$ produces the transpositions from its first vertex to every other vertex. These generate all transpositions. For the covering, the puncture loops generate and each acts by one transposition.

**What if just one branch fibre has that property?**

#### A four-sheeted cover built from two square roots

Consider
$$
t=(x^2-1)^2,\qquad u=x^2-1,\qquad t=u^2.
$$
The derivative $4x(x^2-1)$ vanishes at three points but gives only **two** finite branch values. Over $0$, both $1$ and $-1$ have index two. Over $1$, the point $0$ has index two and the points $\pm\sqrt2$ are unramified. At infinity the polynomial has a pole of order four.

Choose $0<b<1$ and set $A=\sqrt{1+\sqrt b}$ and $B=\sqrt{1-\sqrt b}$, taking positive square roots. Number the fibre $(A,B,-A,-B)$.

- Approach $0$ along the real segment. The two positive roots meet at $1$ and the two negative ones meet at $-1$. The small loop interchanges both pairs, so $\sigma_0=(12)(34)$.
- Approach $1$ along the real segment. Only $B$ and $-B$ meet, so $\sigma_1=(24)$.
- The product $r=\sigma_0\sigma_1=(1234)$ gives $\sigma_\infty=r^{-1}=(1432)$ for the compatible loop. The total contribution is $2+1+3=6$, giving genus zero.

Set $s=\sigma_1$. Since $srs=r^{-1}$, every group element has the form $r^i$ or $r^is$ for $0\le i<4$. The eight elements are distinct since $s\notin\langle r\rangle$. Thus $H$ is the [[01 - Group Theory/Concepts/Dihedral Groups|dihedral group]] of order eight. The vault uses Artin's $D_4$ for the symmetries of a square. Lang denotes the same group by $D_8$ in [[05 - Galois Theory/Exercises/Exercise Gal92 - Biquadratic Quartic Polynomials and Dihedral Galois Groups|Gal92]]. His exercise is over $\mathbb Q$. The argument that applies here is the preservation of opposite pairs of roots.

The partition $\{\{1,3\},\{2,4\}\}$ records the intermediate function $u$. Each pair consists of the two roots with the same $u$-value. Continuation permutes the pairs as a whole. In general a factorization through a nontrivial intermediate cover forces such a partition on a generic fibre.

Compare the [[03 - Field Theory/Concepts/Function Fields#Three intermediate fields of a four-sheeted cover|three quadratic intermediate fields]] for $s=(z+z^{-1})^2$. This tower also has two quadratic steps, but the fibre at infinity consists of two double poles. Its loop gives a double transposition. All three branch permutations preserve each of the three partitions into pairs, giving the Klein four group.

#### Do the local cycle types determine the group?

> [!abstract] Proposition — Local cycle types do not determine monodromy (independent example)
> For any four distinct marked points on the sphere, there are two connected degree-four covers of genus one with the same ordered local cycle types $(4),(4),(2,1,1),(2,1,1)$ there and no other branching. Their monodromy groups are the dihedral group of order eight and $S_4$.

**Proof.** Fix the same four distinct points of the sphere and the same based generators in both cases. Put $r=(1234)$. Consider the two ordered tuples
$$
\begin{aligned}
\mathcal A&=(r,r^{-1},(13),(13)),\\
\mathcal B&=(r,r^{-1},(12),(12)).
\end{aligned}
$$
Both have product one and act transitively because they contain $r$. Riemann existence realizes each tuple by a connected cover. Both have $2g_X-2=-8+3+3+1+1=0$. Even the cycle lengths agree at every specified point.

In $\mathcal A$, the transposition conjugates $r$ to $r^{-1}$. These generators preserve the opposite pairs of the square and give the dihedral group of order eight. In $\mathcal B$, conjugating $(12)$ by powers of $r$ gives $(23)$ and $(34)$. The adjacent transpositions generate $S_4$ by [[01 - Group Theory/Exercises/Exercise G208 - Adjacent Transpositions Generate the Symmetric Group|G208]]. Simultaneous conjugation preserves the order of the generated group, so these covers are inequivalent over the fixed base.

**What the computation determines.** Local degrees determine the genus once the base and degree are fixed. To identify a cover one needs the relative positions of the permutations in a common numbering. Even on the sphere the list of cycle types can lose that information.

### Infinity, Lang, and the Galois Boundary

> [!abstract] Proposition — Monodromy and deck transformations (independent derivation)
> Let $\pi:X\to Y=\mathbb P^1_{\mathbb C}$ be the connected cover associated with a degree-$n$ extension $K/F$, where $F=\mathbb C(t)$. Let $L$ be the [[03 - Field Theory/Concepts/Normal Extensions|normal closure]] of $K$, $G=\operatorname{Gal}(L/F)$ and $J=\operatorname{Gal}(L/K)$. Then the monodromy group $H$ is $G$ in its faithful action on $G/J$. The automorphisms over $Y$ form the deck group
> $$
> \operatorname{Deck}(X/Y)\simeq C_{S_n}(H)\simeq N_G(J)/J\simeq\operatorname{Aut}_F(K).
> $$
> The cover is regular if and only if $K/F$ is Galois.

**Proof.** Write $K=F(\alpha)$. Then $L$ is the [[03 - Field Theory/Concepts/Splitting Fields|splitting field]] of the minimal polynomial of $\alpha$. First work on the connected cover for $L$, deleting the branch fibres. Its degree is $|G|$. The $|G|$ automorphisms over the base act freely on a regular fibre by uniqueness of lifts, so they act regularly. Label that fibre by $G$ with these automorphisms acting by right translations.

Continuation commutes with every right translation. A commuting permutation $h$ satisfies $h(g)=h(1)g$, so it is a left translation. The continuation group is transitive by connectedness. It must therefore contain every left translation, since each possible image of $1$ occurs.

Passing to $K=L^J$ identifies the original sheets with the right $J$-orbits $gJ$, equivalently the embeddings of $K$ into $L$. The stabilizer of $gJ$ is $gJg^{-1}$. The kernel of the action is
$$
\bigcap_{g\in G}gJg^{-1}=1,
$$
since an element in the kernel fixes every conjugate of $K$ and these generate $L$. Thus continuation gives the entire [[05 - Galois Theory/Concepts/Galois Group|Galois group]] of the normal closure in its coset action.

A **deck transformation** is an automorphism over the base. It commutes with lifting every loop. Conversely, a commuting permutation extends by path lifting as in the classification argument. A $G$-equivariant permutation of $G/J$ is determined by the image of $J$, which must be fixed by $J$. Such points are exactly the cosets $gJ$ with $g\in N_G(J)$. Right multiplication by inverses gives the normalizer quotient. The commuting permutations form the [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|centralizer]] of $H$, and inverse pullback identifies the deck group with $\operatorname{Aut}_F(K)$. The deck group acts transitively exactly when $N_G(J)=G$. Thus the cover is **regular** precisely when $J$ is normal, hence trivial by the kernel calculation. In that case the deck and monodromy actions are the two commuting regular actions.

**Return to the examples.** For $t=3x-x^3$ the monodromy is $S_3$ in degree three. Its centralizer is trivial, so the cubic field has no nonidentity automorphism over $F$, although $[L:F]=6$. For $t=(x^2-1)^2$ a permutation commuting with the four-cycle $r$ must be a power of $r$, since its value on $1$ determines its values on all four letters. Commuting also with $s$ leaves only $1,r^2$, realized by $x\mapsto x$ and $x\mapsto -x$.

> [!abstract] Corollary — Realization over the complex function field
> Every finite group $G$ generated by $r$ elements occurs as the Galois group of a finite extension of $\mathbb C(t)$ branched over at most $r+1$ points of the sphere.

**Proof following Lang, VI §2, Example 9** [S2, printed p. 275, PDF p. 290]. The complex affine line punctured at $r$ points is the sphere punctured at those points and infinity. Its fundamental group is free on $r$ finite loops. Given a finite group generated by $g_1,\ldots,g_r$, let these loops act by left translation on the group itself and use $(g_1\cdots g_r)^{-1}$ at infinity. The tuple is transitive and regular. Riemann existence gives a [[05 - Galois Theory/Concepts/Galois Extensions#Definition|Galois extension]] of $\mathbb C(t)$ with the prescribed group. An identity entry marks an unramified value. Descent to $\mathbb Q(t)$ and the [[08 - Arithmetic Geometry/Concepts/Inverse Galois Problem#The Regular Inverse Galois Problem|regular inverse Galois problem]] over $\mathbb Q$ require additional arguments.

### Finite étale covers and inertia

How can one recover the branch cycles from the Galois closure? First restrict to the open base, where there is no ramification. Then examine the stabilizers of the points added back in the completion.

> [!abstract] Theorem 3.1 (Milne, §3) — Finite étale covers and group actions
> For a connected variety $U$ with geometric base point $\bar b$, the fibre functor identifies finite [[08 - Arithmetic Geometry/Concepts/Etale Cohomology#The Étale Topology|étale covers]] of $U$ with finite discrete sets carrying a continuous left action of $\pi_1^{\mathrm{\acute et}}(U,\bar b)$ [S8, printed and PDF p. 27].

> [!abstract] Theorem 3.4 (Milne, §3) — Riemann existence
> For a nonsingular complex algebraic variety $U$, taking complex points gives an equivalence between finite étale covers of $U$ and finite topological covers of $U(\mathbb C)$ [S8, printed and PDF p. 28].

**Proof status.** Both results are imported. Milne restates the comparison using analytification in Theorem 21.3 and sketches the proof [S8, printed and PDF pp. 130–131].

> [!abstract] Corollary (Milne, following Theorem 3.4, unnumbered)
> For a connected nonsingular complex algebraic variety $U$ and a complex base point $b$, the étale fundamental group is the profinite completion of the topological fundamental group.
> $$
> \pi_1^{\mathrm{\acute et}}(U,b)\simeq\widehat{\pi_1^{\mathrm{top}}(U(\mathbb C),b)}.
> $$

**Reason.** Every finite permutation representation factors through a finite quotient, so passing to the profinite completion retains precisely these finite actions. The two equivalences identify the fibre functors, so they give the same finite quotients. For $U=\mathbb P^1_{\mathbb C}\setminus B$ this comparison applies only off the branch locus. To recover a **branched** cover from a connected cover of $U$, normalize the entire projective line in its function field. This last extension across the deleted points is a separate curve construction.

> [!abstract] Proposition — Inertia on a nonregular cover (independent derivation)
> Let $\widetilde X\to Y$ be a connected Galois cover of compact [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#Definition|Riemann surfaces]] with group $G$ and branch locus $B$. Let $X=\widetilde X/J$ for $J\le G$. Choose a point above each $Q\in B$ and let $I_Q$ be its inertia group. Then $I_Q$ is cyclic of order equal to the local degree in the Galois cover. For a compatible identification of the sheets with $G/J$, the orbit of $gJ$ under $I_Q$ gives one point of $X$ above $Q$, of index $e(gJ)$. We have
> $$
> \begin{aligned}
> e(gJ)&=[I_Q:I_Q\cap gJg^{-1}],\\
> 2g_{\widetilde X}-2
> &=|G|\left(2g_Y-2+\sum_{Q\in B}\left(1-\frac1{|I_Q|}\right)\right).
> \end{aligned}
> $$

**Proof.** For a connected Galois cover of smooth complex curves, the [[05 - Galois Theory/Concepts/Decomposition and Inertia Groups#Definition|decomposition group]] at $P$ is its stabilizer. The inertia group is the kernel of the action on the residue field. Since the residue field is $\mathbb C$, the two groups coincide. The Galois group acts transitively on a fibre, so all indices there agree. Orbit–stabilizer and $\sum e_P=n$ now give $|I_P|=e_P$. In $v=z^{e_P}$ a deck transformation fixing $P$ acts by $z\mapsto\zeta z$ with $\zeta^{e_P}=1$. This action is faithful by analytic continuation, hence inertia is cyclic. A positive loop multiplies the local root by a primitive root of unity, hence gives a generator of inertia up to the choice of sheet and action convention. On the quotient cover it permutes $G/J$. The stabilizer of $gJ$ in $I_Q$ is $I_Q\cap gJg^{-1}$, so the [[01 - Group Theory/Concepts/Group Actions#Fundamental Theorem|orbit-stabilizer formula]] gives the first equality.

For the second equality apply Riemann–Hurwitz. The regular cover has $|G|/|I_Q|$ points over $Q$, each of index $|I_Q|$. In the faithful original action $|I_Q|$ is the order of $\sigma_Q$, the least common multiple of its cycle lengths. Compare Neukirch I §9, Definitions (9.2) and (9.5) and Proposition (9.6), for the corresponding statements about prime ideals [S4, printed pp. 54, 57, PDF pp. 73, 76].

**Check on the quartic.** Now let $u^2=t$, $A^2=1+u$ and $B^2=1-u$ be functions. The roots are $\pm A,\pm B$. Over $\mathbb C(u)$, the [[05 - Galois Theory/Concepts/Square Classes and Multiquadratic Extensions|square classes]] of $1+u$ and $1-u$ are independent by their orders at $-1$ and $1$. Thus the splitting field has degree $2\cdot4=8$ over $\mathbb C(t)$. The inertia orders at $0,1,\infty$ are $2,2,4$, so
$$
2g_{\widetilde X}-2=-16+4+4+6=-2.
$$
The closure has genus zero. Independently $A^2+B^2=2$ exhibits its function field as that of a smooth conic, rational by projection from $(1,1)$. The branch values $0$ and $1$ have the same inertia order and different cycle types on the original four sheets. One swaps two pairs, the other just one.

### The degree-six map from the lambda-line to the j-line

> [!abstract] Proposition — Ramification of modular curves (Diamond–Shurman, §3.1, unnumbered)
> Let $\Gamma'\subseteq\Gamma$ be congruence subgroups of $\mathrm{SL}_2(\mathbb Z)$. For the projection of compact [[07 - Modular Forms/Concepts/Modular Curves and Moduli|modular curves]] $X(\Gamma')\to X(\Gamma)$, the local index at an interior point is $h_\Gamma/h_{\Gamma'}$, where $h$ denotes the order of the effective stabilizer of a common lift. At a cusp the index is $w_{\Gamma'}/w_\Gamma$, where $w$ denotes the width at the same representative [S7, printed pp. 66–67, PDF pp. 80–81].

**Proof from the local coordinates.** The local coordinates are $u^{h_\Gamma}$ downstairs and $u^{h_{\Gamma'}}$ upstairs. At a cusp the index is $w_{\Gamma'}/w_\Gamma$ because the [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|cusp parameters]] satisfy $q_\Gamma=q_{\Gamma'}^{w_{\Gamma'}/w_\Gamma}$ in a common cusp chart.

> [!abstract] Proposition — The level-two covering (independent calculation)
> The degree-six map $X(2)\to X(1)$ is a regular cover with group $S_3$. In the classical $j$-coordinate the only branch values are $0,1728,\infty$. The local cycle types are $(3,3),(2,2,2),(2,2,2)$, respectively.

**Proof.** For $X(2)\to X(1)$ use the [[07 - Modular Forms/Concepts/j-Invariant#The Legendre parameter and level two|Legendre coordinate]] $\lambda$ upstairs and the classical modular invariant $j$ downstairs. The six generic values of $\lambda$ correspond to orderings of the three nonzero [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|points of order two]]. The field degree is computed in [[05 - Galois Theory/Exercises/Exercise Gal119 - Degree of Rational Functions and Automorphisms of Rational Function Fields|Gal119]], and [[08 - Arithmetic Geometry/Exercises/Exercise AG14 - Computing Branch Points and Monodromy|AG14]] uses this cover to test numerical continuation. Substituting the Legendre expression for $j$ and factoring gives
$$
\begin{aligned}
j&=\frac{256(1-\lambda+\lambda^2)^3}{\lambda^2(1-\lambda)^2},\\
j-1728&=\frac{64(\lambda+1)^2(2\lambda-1)^2(\lambda-2)^2}{\lambda^2(1-\lambda)^2}.
\end{aligned}
$$

| Branch value on $X(1)$ | Points on $X(2)$ | Cycle lengths | $6-c(\sigma_Q)$ |
|---|---|---|---|
| $j=0$ | the two roots of $\lambda^2-\lambda+1$ | $3,3$ | $4$ |
| $j=1728$ | $-1,1/2,2$ | $2,2,2$ | $3$ |
| $j=\infty$ | $0,1,\infty$ | $2,2,2$ | $3$ |

At $\lambda=\infty$ the numerator degree exceeds the denominator degree by two, giving the third double pole. Both curves are spheres, so $4+3+3=10=2\cdot6-2$ exhausts Riemann–Hurwitz. There are three branch values and eight ramification points. For the charts themselves see [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#How a modular curve acquires its charts|the quotient construction]].

**Compare a cyclic cover of the same degree.** In [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#Two identical specializations with different branches|Riemann Surfaces]], the normalization of $y^6=t^2(t-1)^3$ also gives cycle types $(3,3)$ and $(2,2,2)$ over its two finite branch values. At infinity it has one six-cycle, contributing five instead of three. The extra two units of ramification raise the genus from zero to one.

**Identifying the group.** In the cross-ratio description of four marked points $\{0,1,\infty,\lambda\}$, permuting the markings generates the transformations $\lambda\mapsto1-\lambda$ and $\lambda\mapsto1/\lambda$. Their actions on $\{0,1,\infty\}$ generate $S_3$, and each fixes the displayed rational function $j$. See Harris, Example 10.12 and Exercise 10.13 [S14, printed pp. 119–120, PDF pp. 136–137], for the cross-ratio action. There are six such automorphisms in degree six, so the cover is regular. Label the regular action so that the elements of orders three and two above $0$ and $1728$ act as $a$ and $b$ below. These elements generate $S_3$ and satisfy $bab=a^{-1}$. A representative for compatible loops in the order $0,1728,\infty$ is
$$
a=(123)(456),\qquad b=(14)(26)(35),\qquad c=(15)(24)(36).
$$
Indeed $ab=c=c^{-1}$, so $abc=1$. The cross-ratio transformations realize the deck group explicitly on the parameter line.

**Check from the full-level function field.** In the proof of Proposition 7.5.1 and the discussion following it, Diamond–Shurman identify the group over $\mathbb C(X(1))$ with $\mathrm{SL}_2(\mathbb Z/N\mathbb Z)/\{\pm I\}$. Equation (7.8) describes the action on nonzero row vectors modulo sign [S7, printed pp. 283–285, PDF pp. 296–298]. At $N=2$, the signs coincide, the first column has three choices and the second has two. This group of order six acts faithfully on the three nonzero vectors and hence is $S_3$.

> [!abstract] Theorem 3.1.1 (Diamond–Shurman) — Genus of a modular curve
> Let $\Gamma\le\mathrm{SL}_2(\mathbb Z)$ be a congruence subgroup and let $d$ be the degree of $X(\Gamma)\to X(1)$. If $\varepsilon_2,\varepsilon_3$ count elliptic points of periods two and three on $X(\Gamma)$ and $\varepsilon_\infty$ counts its cusps, then
> $$
> g(X(\Gamma))=1+\frac d{12}-\frac{\varepsilon_2}4-\frac{\varepsilon_3}3-\frac{\varepsilon_\infty}2.
> $$

**Proof.** Diamond–Shurman assign the proof to Exercise 3.1.3(b) [S7, printed p. 68, PDF p. 82]. Here is the calculation. Over the elliptic value of period $h=2,3$, exactly $\varepsilon_h$ sheets are fixed and the rest occur in $h$-cycles. The contribution is $(d-\varepsilon_h)(h-1)/h$. The cusps contribute $d-\varepsilon_\infty$. Adding these terms to $-2d$ in Riemann–Hurwitz and solving for $g$ gives the formula.

**Check at level two.** The table has no fixed points over either elliptic value and three cycles over the cusp. Thus $d=6$, $\varepsilon_2=\varepsilon_3=0$ and $\varepsilon_\infty=3$, giving $g=1+6/12-3/2=0$.

### Ramification and the different in positive characteristic

Which part of the genus calculation survives when there are no complex loops? The local order of a pulled-back parameter still counts sheets with multiplicities. The order of its derivative measures the contribution to the genus.

> [!abstract] Proposition 2.2 (Hartshorne, IV §2) — Local ramification
> Let $\pi:X\to Y$ be a finite [[03 - Field Theory/Concepts/Separable Extensions|separable]] map of degree $n$ between smooth projective connected curves over an algebraically closed field $k$. With uniformizers $s$ at $P$ and $v$ at $Q$, write the pullback in the completed local ring as $v=a(s)s^{e_P}$ with $a(0)\ne0$. The relative differentials are supported precisely at the finitely many ramification points. At each $P$,
> $$
> e_P=\operatorname{ord}_P(\pi^*v),\qquad
> d_P=\operatorname{length}_{\mathcal O_{X,P}}\Omega_{X/Y,P}
>     =\operatorname{ord}_s\left(\frac{dv}{ds}\right).
> $$
> In characteristic zero or in characteristic $p>0$ with $p\nmid e_P$, then $d_P=e_P-1$. In wild ramification $d_P>e_P-1$ [S15, printed pp. 300–301, PDF pp. 315–316].

**Proof.** By Proposition 2.1 (Hartshorne, IV §2), separability gives the exact sequence
$$
0\longrightarrow\pi^*\Omega^1_{Y/k}\longrightarrow\Omega^1_{X/k}
\longrightarrow\Omega^1_{X/Y}\longrightarrow0.
$$
Here $d_P$ is the [[02 - Ring Theory/Concepts/Different and Discriminant Ideals|different exponent]]. Locally the relative [[02 - Ring Theory/Concepts/Universal Derivations and Kahler Differentials|Kähler differentials]] are generated by $ds$ with relation $(dv/ds)\,ds=0$. The quotient by this one relation has length $\operatorname{ord}_s(dv/ds)$. Differentiating gives $dv/ds=s^{e_P-1}(e_Pa(s)+sa'(s))$. In characteristic zero or when the characteristic does not divide $e_P$, we get $d_P=e_P-1$. In wild ramification the leading term disappears and $d_P>e_P-1$. Thus the support is precisely where $e_P>1$. It is finite because the map of line bundles is nonzero at the generic point.

> [!abstract] Proposition 2.3 (Hartshorne, IV §2) — Canonical divisors
> For a finite separable morphism $\pi:X\to Y$ of smooth projective connected curves over an algebraically closed field, let $R=\sum_P d_P P$ be its ramification divisor, with $d_P$ the length of the relative differentials at $P$. Then $K_X\sim\pi^*K_Y+R$ [S15, printed p. 301, PDF p. 316].

**Proof.** Take a nonzero meromorphic differential $\omega=h(v)\,dv$ on $Y$. Separability ensures that its pullback is nonzero. Since $\pi^*\omega=h(v(s))(dv/ds)\,ds$, the local equality
$$
\operatorname{ord}_P(\pi^*\omega)=e_P\operatorname{ord}_Q(\omega)+d_P
$$
gives the [[08 - Arithmetic Geometry/Concepts/Divisors and Riemann-Roch on Compact Curves|canonical divisor]] formula.

> [!abstract] Corollary 2.4 (Hartshorne, IV §2) — Hurwitz
> Let $\pi:X\to Y$ be a finite separable morphism of degree $n$ between smooth projective connected curves over an algebraically closed field. Let $R$ be the ramification divisor with coefficients $d_P=\operatorname{length}_{\mathcal O_{X,P}}\Omega^1_{X/Y,P}$. Then
> $$
> 2g_X-2=n(2g_Y-2)+\deg R.
> $$
> If all ramification is tame, then $\deg R=\sum_P(e_P-1)$ [S15, printed p. 301, PDF p. 316].

**Proof.** Take degrees in Proposition 2.3. Use $\deg K_X=2g_X-2$ and $\deg(\pi^*D)=n\deg D$ (Hartshorne II, Proposition 6.9, printed p. 138, PDF p. 153). Proposition 2.2 gives the tame specialization.

> [!note] Two conventions for the index
> This page follows Hartshorne and uses $e_P$ for the order of a pulled-back parameter. Vakil's September 8, 2024 draft uses “ramification index” for $1+d_P$ in its differential discussion [S13, §21.4, printed pp. 618–619, PDF pp. 618–619]. The two numbers coincide in the tame case. Exercise 21.4.C deals with the tame fibre count. Vakil states Riemann–Hurwitz as Theorem 21.4.3, equation (21.4.3.1), and assigns its proof in Exercise 21.4.D [S13, printed and PDF p. 619].

> [!abstract] Corollary — Connected étale covers of lines
> Over an algebraically closed field, every connected finite étale cover of $\mathbb P^1$ has degree one. The same holds for $\mathbb A^1$ if the completed cover is tamely ramified over infinity, in particular in characteristic zero.

**Proof.** On the projective line an everywhere unramified connected separable cover would have $2g_X-2=-2n$, forcing $n=1$ in every characteristic. On the affine line a finite connected étale cover can acquire ramification at infinity when we complete it. If that fibre is tame and has $c\ge1$ points, then
$$
2g_X-2=-2n+(n-c)=-n-c.
$$
Again $n=1$. The projective case is Hartshorne IV, Example 2.5.3 [S15, printed p. 303, PDF p. 318], also Vakil Example 21.4.6. The affine calculation is an independent extension of the characteristic-zero problem in Vakil Exercise 21.4.F [S13, printed and PDF p. 619]. The same exercise points to the following wild counterexample.

**A wild example.** In characteristic $p>0$ the [[05 - Galois Theory/Concepts/Artin-Schreier Extensions|Artin–Schreier map]] $t=x^p-x$ has degree $p$ and derivative $-1$ on the affine line. At infinity put $s=1/x$, $v=1/t$. Direct calculation gives
$$
v=\frac{s^p}{1-s^{p-1}},\qquad
\frac{dv}{ds}=\frac{(p-1)s^{2p-2}}{(1-s^{p-1})^2}.
$$
Thus $e_\infty=p$ and $d_\infty=2p-2$. The formula reads $-2=-2p+(2p-2)$. Counting only $p-1$ would give the wrong genus.

**What detects wild ramification?** The $p$ translations $x\mapsto x+a$ for $a\in\mathbb F_p$ preserve $t$, so they give the whole Galois group $G$. At the unique point over infinity, a nonidentity translation satisfies
$$
\sigma_a(s)-s=\frac{s}{1+as}-s=\frac{-as^2}{1+as}.
$$
The difference has order exactly two. For any power series in $s$, the corresponding difference is divisible by $\sigma_a(s)-s$, and $s$ itself attains the bound. Thus the [[05 - Galois Theory/Concepts/Higher Ramification Groups and Herbrand Functions#Definition|lower ramification groups]] satisfy $G_0=G_1=G$ and $G_2=1$. The persistence of $G_1$ records information beyond the index $e_\infty$.

The map $t=x^p$ is [[03 - Field Theory/Concepts/Purely Inseparable Extensions|purely inseparable]] and lies outside this formula altogether. See Hartshorne IV, Example 2.5.1 [S15, printed p. 303, PDF p. 318], for the Frobenius case.

## Source Issues

> [!warning] Two formula errors in Artin 15.9.14
> In part (b), the printed point $(2,-1)$ is called a double-root point of $x^3-3x+t$, but substitution gives $4$. The double-root points are $(2,1)$ and $(-2,-1)$ [printed p. 470, PDF p. 482]. In part (c), for $f=x^3-t^3+t^2$, the printed derivative $f_t=-3t^2+t$ must be $-3t^2+2t$ on the same page. The subsequent change to $y^3-1+u$ with $u=1/t$, $y=ux$, is correct, and the stated monodromy conclusions in part (c) are unaffected.

> [!warning] Puncture indices in Lang VI §2 Example 9
> The text first uses $P_{n+1}$, then twice prints $P_{n-1}$ before returning to $P_{n+1}$ [S2, printed p. 275, PDF p. 290]. The free-group rank $n$ corresponds to a sphere with $n+1$ punctures. The construction above uses that count.

## Related Concepts

- [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces|Riemann Surfaces]] — How to pass from a plane equation to a smooth compact curve and recover every point above a branch value.
- **From an equation to a curve.** [[08 - Arithmetic Geometry/Concepts/Algebraic Varieties|Plane curves]], [[02 - Ring Theory/Concepts/Irreducible Polynomials|irreducibility]], the [[08 - Arithmetic Geometry/Concepts/Implicit Function Theorem for Complex Polynomials|implicit function theorem]] and [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#A node has two local branches|separation of branches]].
- [[03 - Field Theory/Concepts/Function Fields|Function Fields]] — Compare the chosen rational subfield, the degree of its projection and the intermediate fields detected by the permutations.
- [[08 - Arithmetic Geometry/Concepts/Valuations and Places|Valuations and Places]] — Compute the ramification index on each branch and distinguish it from the residue degree.
- **Separating branches.** [[02 - Ring Theory/Concepts/Local Rings|Local rings]], [[02 - Ring Theory/Concepts/Integral Ring Extensions and Integrally Closed Domains|integral closure]] and [[02 - Ring Theory/Concepts/Polynomial Discriminants|polynomial discriminants]].
- **Following sheets.** [[01 - Group Theory/Concepts/Symmetric Groups|Permutations]], [[01 - Group Theory/Concepts/Group Actions|group actions]], [[03 - Field Theory/Concepts/Field Extensions|field extensions]], [[08 - Arithmetic Geometry/Concepts/Etale Cohomology#The Étale Topology|finite étale covers]] and [[05 - Galois Theory/Concepts/Decomposition and Inertia Groups|inertia groups]].
- **Calculating the genus.** [[08 - Arithmetic Geometry/Concepts/Divisors and Riemann-Roch on Compact Curves|Canonical divisors]], [[02 - Ring Theory/Concepts/Universal Derivations and Kahler Differentials|Kähler differentials]], the [[02 - Ring Theory/Concepts/Different and Discriminant Ideals|different]] and [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|cusp widths on modular curves]].

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
SORT file.name ASC
```

## Source and Proof Status

### Sources for the calculations

- **Artin [S1].** The plane model and finite exceptional set are in §11.9, printed pp. 350–353, PDF pp. 362–365. The table below distinguishes the arguments actually given in §15.9. The cubic studied via its discriminant and the continuation problem are Exercises 9.2(h) and 9.5, printed p. 475, PDF p. 487. The generation exercise is §7.5, Ex. 5.1, printed p. 223, PDF p. 235.
- **Lang [S2].** XII §§4, 6, especially Cor. 6.3, printed pp. 484–486, 490–491, PDF pp. 499–501, 505–506, give the valuation and degree results. VI §2, Example 9, printed pp. 275–276, PDF pp. 290–291, uses the covering correspondence to realize finite groups. The group generators, even quartic and discriminant change of basis are exercise statements in I.38(c), VI.8(a) and VI.32(a), printed pp. 79, 322, 325–326, PDF pp. 94, 337, 340–341.
- **Harris [S14].** Lecture 20, printed pp. 260–261, PDF pp. 275–276, provides the local plane-curve context. Lecture 10, Example 10.12 and Exercise 10.13, printed pp. 119–120, PDF pp. 136–137, treat the cross-ratio and the six values obtained by reordering four points.
- **Diamond–Shurman [S7].** The local degree formula, triangulation argument and modular charts are unnumbered in §3.1, printed pp. 65–67, PDF pp. 79–81. Theorem 3.1.1 gives the modular genus formula (printed p. 68, PDF p. 82). The level-two group calculation specializes the proof of Proposition 7.5.1 and the discussion around (7.8), printed pp. 283–285, PDF pp. 296–298. The Legendre factorizations are independent calculations.
- **Milne [S8] and Neukirch [S4].** Milne, §3, Theorems 3.1 and 3.4, printed and PDF pp. 27–28, and §21, Theorem 21.3, printed and PDF pp. 130–131, give the finite-cover comparisons. Neukirch I §9, Definitions (9.2), (9.5) and Propositions (9.4), (9.6), printed pp. 54, 56–57, PDF pp. 73, 75–76, supplies the decomposition and inertia terminology.
- **Hartshorne [S15] and Vakil [S13].** Hartshorne II, Proposition 6.9, printed p. 138, PDF p. 153, gives the degree of a pullback. IV §2, Propositions 2.1–2.3 and Corollary 2.4, printed pp. 299–301, PDF pp. 314–316, prove the differential formula for separable maps. See also Examples 2.5.1–2.5.3, printed p. 303, PDF p. 318. Compare Vakil §21.4, printed and PDF pp. 618–619, for the index convention, Theorem 21.4.3, its proof exercise 21.4.D, Example 21.4.6 and Exercise 21.4.F.

### What is proved here?

- **Independent arguments.** The label choices, the failure of the double-root test, the discriminant and normalization calculation, both four-sheeted examples, the coset and centralizer arguments, the explicit modular permutations and the wild derivative and filtration calculations are worked out here. The quartic over $\mathbb C(t)$ adapts the pairing argument from Lang's exercise over $\mathbb Q$.
- **Inputs.** The local inverse function theorem, diagonal reduction over a discrete valuation ring, the decomposition of a separable extension after completion, the presentation of the punctured surface group, ordinary covering classification, normalization and its completed local rings, algebraization, the cover–field correspondence, finite étale comparison and the degree of a canonical divisor are used without full proofs. Artin omits the general proof of Riemann existence. [[08 - Arithmetic Geometry/Exercises/Exercise AG13 - Riemann Existence for Quadratic Extensions|AG13]] works out the quadratic case independently.
- **Checks.** Exact polynomial calculations check the discriminants and parametrizations. Permutation enumeration checks the products, transitivity, group orders and centralizers in the displayed tuples. These checks concern the examples only.

### Coverage of Artin's Function-Field Section

| Artin item | Content and proof boundary | Printed / PDF pages |
|---|---|---|
| §15.9 opening, (15.9.1) | $F=\mathbb C(t)$ and finite extensions. A primitive element yields an irreducible plane model after clearing denominators | 464 / 476 |
| (15.9.2)-(15.9.3) | Field isomorphisms fix $F$. Covering isomorphisms commute with projection after finite deletions | 464 / 476 |
| Thm. 15.9.4 | Riemann Existence correspondence. General proof explicitly omitted | 465 / 477 |
| Prop. 15.9.5 | An $F$-isomorphism of fields gives inverse rational maps of plane models away from finite sets (proved) | 465 / 477 |
| Lemma 15.9.7 | Cutting the base trivializes the covering into sheets. The simply connected covering input is referred to a Munkres exercise | 466 / 478 |
| Lemma 15.9.9 | Reconstruction by cut and paste. Stated as a consequence of the preceding discussion | 467 / 479 |
| Lemma 15.9.10 | Isomorphism is simultaneous conjugacy of gluing permutations, with branch points and cuts fixed (stated) | 467 / 479 |
| Lemma 15.9.11 | Connectedness is transitivity of the generated permutation group (proved) | 467 / 479 |
| Example 15.9.12 | One true finite branch point gives an $n$-cycle and the model $x^n=t$. Field uniqueness uses Thm. 15.9.4 | 468 / 480 |
| Computing the permutations | A common base point and root continuation fix consistent sheet labels. Numerical accuracy is not certified by this description | 468 / 480 |
| Lemma 15.9.13 | A $k$-fold fibre root with $f_t\ne0$ gives a $k$-cycle. Local argument given | 469 / 481 |
| Examples 15.9.14(a)-(c) | Quadratic and cubic branching, including a calculation at infinity. See Source Issues above | 469-471 / 481-483 |
