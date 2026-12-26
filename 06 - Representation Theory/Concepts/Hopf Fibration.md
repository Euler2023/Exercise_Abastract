---
title: Hopf Fibration
aliases:
  - Hopf Map
  - Hopf Bundle
  - Complex Hopf Fibration
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
  - hopf-map
  - fiber-bundles
created: 2026-12-22
source: "Allen Hatcher, Algebraic Topology, §4.2, printed pp. 375–380, two-page PDF pp. 192–195. Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., §13.2, printed pp. 376–377, PDF pp. 380–381. Michael Artin, Algebra, 2nd ed., §§9.2–9.4, printed pp. 263, 266–270, 272 and 284, PDF pp. 275, 278–282, 284 and 296."
source_status: verified
status: not-started
---

# Hopf Fibration

The unit vectors $(1,0)$ and $(i,0)$ span the same complex line. So does every $(e^{it},0)$. Can we choose **one unit vector on every line continuously**? We can do this near any given line. The obstruction to doing it everywhere is visible in a single turn around the equator.

Start with [[#From a slope to a point on the sphere|complex slopes]] for [[04 - Linear Algebra and Modules/Exercises/Exercise LA284 - Hopf Map from Unit Vectors to Complex Lines|LA284]], or with [[#From a unit vector to a rotation|rotations]] for [[04 - Linear Algebra and Modules/Exercises/Exercise LA289 - Fibres of the First-Column Map on SO3|LA289]]. The [[#Why there is no global section|two-chart argument]] answers the opening question without homotopy groups.

## Definition

> [!info] The complex Hopf fibration
> Let $S^3=\{(\alpha,\beta)\in\mathbb C^2:|\alpha|^2+|\beta|^2=1\}$. The [[08 - Arithmetic Geometry/Concepts/Affine and Projective Varieties#Projective Space|complex projective line]] $\mathbb{CP}^1$ consists of the complex lines through $0$ in $\mathbb C^2$. Give it the quotient topology from the unit sphere. The **Hopf map** is
>
> $$
> p:S^3\longrightarrow\mathbb{CP}^1\cong S^2,\qquad
> y=(\alpha,\beta)\longmapsto \mathbb C y=[\alpha:\beta].
> $$
>
> The notation $S^1\hookrightarrow S^3\xrightarrow{p}S^2$ displays the inclusion of one fiber and the projection. Hatcher calls this the **Hopf bundle** [Hatcher, §4.2, Examples 4.44–4.45, printed pp. 377–378, PDF pp. 193–194].

> [!info] Definition 13.6 (Hall, §13.2) — Fiber bundle
> Let $X,B,F$ be Hausdorff spaces. A continuous projection $q:X\to B$ makes $X$ a [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations#Fiber bundle|fiber bundle]] over $B$ with fiber $F$ if each [[09 - Set Theory and Foundations/Concepts/Fibers of a Map#Definition|fiber]] is homeomorphic to $F$ and every $b\in B$ has a neighborhood $U$ with a homeomorphism $q^{-1}(U)\to U\times F$ whose first coordinate is $q$. Such a map is a **local trivialization** [S10, printed p. 376, PDF p. 380].

A **section** over $U$ is a continuous map $s:U\to X$ with $q(s(b))=b$ for every $b\in U$. For $p$ this means choosing a unit representative of each line in $U$.

**Why both names apply.** The [[#Local product coordinates|charts below]] prove local triviality. Since $S^2$ is compact Hausdorff, the [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations#When a bundle lifts homotopies|Huebsch–Hurewicz theorem]] gives the homotopy lifting property for every parameter space. Thus the Hopf bundle is a [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations#Fibration and homotopy lifting|fibration]] in Hatcher's sense. The [[#What the Hopf map generates|homotopy calculation below]] only needs lifting for disks, which follows already from Proposition 4.48 [Hatcher, §4.2, printed pp. 375–376 and 379, PDF pp. 192–194. The stronger theorem is cited after Proposition 4.48].

## Intuition

A nonzero vector on a line has a length and a phase relative to a chosen unit vector. Normalizing fixes the length. The phase remains free. On the chart $\alpha\ne0$, make $\alpha$ positive real by multiplying both coordinates by $\overline\alpha/|\alpha|$. At $[0:1]$ this rule fails. There we can use the phase of $\beta$ instead.

Each rule works on an open set. To decide whether one rule can work globally, we must compare the two choices where both are defined.

## Key Properties

- **The fibers are great circles.** Every line contains a unit vector. If $p(y')=p(y)$, then $y'=zy$ with $|z|=1$, and every such multiple works. The fiber is $S^3\cap\operatorname{span}_{\mathbb R}\{y,iy\}$. The vectors $y,iy$ are orthonormal for the real inner product $\operatorname{Re}(y^*y')$.
- **The circle acts freely and transitively on each fiber.** The action is $y\cdot z=zy$. If $zy=y$, then $z=1$. In the [[#Local product coordinates|product charts]] this action multiplies the circle coordinate, making $p$ a principal $S^1$-bundle.
- **A single fiber does not determine the bundle.** Both the Hopf bundle and the product $S^2\times S^1\to S^2$ have circle fibers. The product has the section $v\mapsto(v,1)$. The Hopf bundle [[#Why there is no global section|has none]].

## Examples

### From a slope to a point on the sphere

In Artin's Exercise 2.3 the slope is $\lambda=\beta/\alpha$, with $\lambda=\infty$ at $[0:1]$. Using inverse stereographic projection from the pole $(1,0,0)$ gives

$$
\begin{aligned}
\sigma(\lambda)
 &=\frac{1}{1+|\lambda|^2}
   \bigl(|\lambda|^2-1,\ 2\operatorname{Re}\lambda,\ 2\operatorname{Im}\lambda\bigr),\\
\sigma(\beta/\alpha)
 &=\bigl(|\beta|^2-|\alpha|^2,\ 2\operatorname{Re}w,\ 2\operatorname{Im}w\bigr),
\qquad w=\beta\overline\alpha.
\end{aligned}
$$

For $\alpha\ne0$ the second equality follows by multiplying numerator and denominator by $|\alpha|^2$. At $\alpha=0$ the second row still gives $\sigma(\infty)=(1,0,0)$. The formula is continuous on the unit sphere and constant on each phase circle. The inverse slope away from the pole is $(u_1+iu_2)/(1-u_0)$, so the induced map $\mathbb{CP}^1\to S^2$ is bijective. It is a homeomorphism since the domain is compact and the target Hausdorff [S1, §9.2, (9.2.2), printed p. 263, PDF p. 275, and Exercise 2.3, printed p. 284, PDF p. 296. Independent calculation].

> [!note] Two coordinate conventions
> Hatcher uses $z_0/z_1$ in Example 4.45. Setting $(z_0,z_1)=(\alpha,\beta)$ gives $1/\lambda$ with $0$ and $\infty$ exchanged. The two slopes label exactly the same phase circles [Hatcher, printed p. 377, PDF p. 193].

### How the circles sit in the three-sphere

Write $(\alpha,\beta)=(r_0e^{it_0},r_1e^{it_1})$ with $r_0^2+r_1^2=1$. Fixing $0<r_0/r_1<\infty$ fixes both radii and leaves a torus of angle pairs. Fixing the line also fixes $t_0-t_1$ modulo $2\pi$. A fiber winds once around each angular direction. At the two limiting ratios only the coordinate circles remain [Hatcher, §4.2, Example 4.45, printed pp. 377–378, PDF pp. 193–194].

**Why are two different fibers linked?** Project from $(0,1)$ using

$$
(\alpha,\beta)\longmapsto
\frac{(\operatorname{Re}\alpha,\operatorname{Im}\alpha,\operatorname{Im}\beta)}
     {1-\operatorname{Re}\beta}.
$$

The first coordinate circle becomes the unit circle in the horizontal plane. The second, with the pole removed, becomes the vertical axis since $\sin t/(1-\cos t)=\cot(t/2)$. The axis crosses the spanning disk once. Restoring the point at infinity gives the **Hopf link** in $S^3$.

For any two distinct complex lines choose an invertible complex matrix $A$ taking them to the two coordinate lines. The homeomorphism $y\mapsto Ay/\|Ay\|$ takes the given fibers to those coordinate circles. Its inverse is obtained using $A^{-1}$. Thus every pair has the same link type as an unoriented pair. This reduction is an independent extension of Hatcher's coordinate picture.

### From a unit vector to a rotation

Use the [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover#Definition|quaternion basis of Artin]] and regard $y$ as a column. The unique matrix in $SU_2$ with first column $y$ is

$$
P(y)=\begin{pmatrix}\alpha&-\overline\beta\\ \beta&\overline\alpha\end{pmatrix}.
$$

Under the [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover#The Spin Homomorphism|spin homomorphism]] $\gamma_P(X)=PXP^*$, the first column of the real rotation matrix is the image of $e_1=\mathbf i=\operatorname{diag}(i,-i)$. Write $c(R)=Re_1$. Then

$$
h(P(y))=(c\circ\gamma)(P(y))=P(y)\mathbf iP(y)^*
=i(2yy^*-I).
$$

Indeed, the first column contributes $i\,yy^*$ and the second contributes $-i(I-yy^*)$. The $i$-eigenspace of the result recovers $\mathbb C y$. In Artin's basis $(\mathbf i,\mathbf j,\mathbf k)$ this gives

$$
h(P(y))=\bigl(|\alpha|^2-|\beta|^2,\ 2\operatorname{Im}w,\ 2\operatorname{Re}w\bigr).
$$

Thus if LA284 gives $(u_0,u_1,u_2)$, the first column in LA289 is $(-u_0,u_2,u_1)$, a fixed rotation of the sphere. For $y=(1,i)^{\mathsf T}/\sqrt2$ the two answers are $(0,0,1)$ and $\mathbf j=(0,1,0)$. This identifies $h$ with $p$ after a change of coordinates on the base [S1, §9.3, (9.3.1)–(9.3.3) and (9.3.7), printed pp. 266–267, PDF pp. 278–279. Independent comparison].

## Theorems

### Local product coordinates

> [!abstract] Examples 4.44–4.45 (Hatcher, §4.2) — The projective circle bundle
> For $n\ge1$, projection from the unit sphere in $\mathbb C^{n+1}$ to the line spanned by a vector gives a circle bundle over $\mathbb{CP}^n$. For $n=1$ the total space is $S^3$ and the base is $S^2$ [Hatcher, printed pp. 377–378, PDF pp. 193–194].

**Proof for $n=1$, expanding Hatcher's charts.** On the two [[08 - Arithmetic Geometry/Concepts/Affine and Projective Varieties#Affine Patches|affine patches]] with coordinates $[1:\lambda]$ and $[\mu:1]$, take the unit representatives

$$
s_0(\lambda)=\frac{(1,\lambda)^{\mathsf T}}{\sqrt{1+|\lambda|^2}},
\qquad
s_\infty(\mu)=\frac{(\mu,1)^{\mathsf T}}{\sqrt{1+|\mu|^2}}.
$$

On the first patch the following two maps are inverses of each other.

$$
y\longmapsto\left(\frac{\beta}{\alpha},\frac{\alpha}{|\alpha|}\right),
\qquad
(\lambda,z)\longmapsto z\,s_0(\lambda).
$$

Both are continuous and the first coordinate is the base coordinate. Interchanging $\alpha$ and $\beta$ gives the other chart. On the overlap $\mu=1/\lambda$ and direct substitution gives

$$
s_\infty(1/\lambda)=g(\lambda)s_0(\lambda),
\qquad g(\lambda)=\frac{|\lambda|}{\lambda}.
$$

This formula compares **sections**. For the same vector written $y=z_0s_0=z_\infty s_\infty$, the phase coordinates satisfy $z_\infty=g^{-1}z_0$. Keeping track of this inverse fixes the sign of the winding.

### The two circle bundles over the sphere

> [!abstract] Proposition 13.8 (Hall, §13.2) — Projection onto cosets
> For a [[06 - Representation Theory/Concepts/Lie Groups#Matrix Lie Groups|matrix Lie group]] $G$ and a closed subgroup $H$, the map $G\to G/H$, $x\mapsto xH$, is a fiber bundle with fiber $H$ [S10, printed p. 377, PDF p. 381].

**Application.** Hall proves local triviality by constructing local coordinates for the quotient. We use the general result without reproducing that construction. For $G=SU_2$ the diagonal subgroup $T=\{D_t=\operatorname{diag}(e^{it},e^{-it})\}$ is closed, and

$$
P(y)D_t=P(e^{it}y).
$$

Thus the fibers are the left cosets $P_0T$, and the induced continuous bijection $SU_2/T\to\mathbb{CP}^1$ is a homeomorphism by compactness. The preceding charts prove local triviality directly in this case.

> [!abstract] Proposition 13.9 (Hall, §13.2) — The last column
> For $n\ge2$ the projection $SO(n)\to S^{n-1}$, $R\mapsto Re_n$, is a fiber bundle with fiber $SO(n-1)$ [S10, (13.2), printed p. 377, PDF p. 381].

**Proof sketch following Hall.** Complete a given unit vector to a positively oriented orthonormal basis with that vector last. This proves transitivity. The [[01 - Group Theory/Concepts/Group Actions#Stabilizers|stabilizer]] of $e_n$ consists of the block matrices $\operatorname{diag}(B,1)$ with $B\in SO(n-1)$. The induced map from the compact coset space onto the Hausdorff sphere is a continuous bijection. Apply Proposition 13.8. For LA289 take $n=3$ and $Q=(e_2\;\;e_3\;\;e_1)\in SO_3$. Then $(RQ)e_3=Re_1$, so right multiplication by $Q$ converts Hall's projection to the first-column map.

> [!abstract] Proposition (independent derivation) — Dividing each Hopf circle by its antipodes
> With $h(P)=P\mathbf iP^*$ and $c(R)=Re_1$, the spin cover $\gamma:SU_2\to SO_3$ gives $h=c\circ\gamma$. For each $v\in S^2$ it restricts to a double covering $h^{-1}(v)\to c^{-1}(v)$ given in circle coordinates by $z\mapsto z^2$. The total space of $c$ is the unit tangent bundle of $S^2$.

**Proof.** Choose $P_0$ with $h(P_0)=v$ using the projective description. Artin's Theorem 9.4.1(a) gives surjectivity and $\ker\gamma=\{\pm I\}$. Formula (9.4.7) gives rotation by $2t$ about $e_1$ for $\gamma_{D_t}$ [S1, §9.4, printed pp. 269 and 272, PDF pp. 281 and 284]. Therefore

$$
\begin{aligned}
h^{-1}(v)&=P_0T,\\
c^{-1}(v)&=\gamma(P_0T)=\gamma_{P_0}\operatorname{Stab}_{SO_3}(e_1),\\
P_0D_t&\longmapsto \gamma_{P_0}\operatorname{diag}(1,\rho_{2t}),
\end{aligned}
$$

where $\rho_{2t}$ denotes a plane rotation. Exactly $P_0D_t$ and $-P_0D_t$ represent the same rotation. Each product chart therefore descends by replacing its phase $z$ with $z^2$, using the homeomorphism $S^1/\{\pm1\}\to S^1$ given by $[z]\mapsto z^2$. The transition multiplier becomes $g^2$. The total space is $S^3/\{\pm1\}\cong\mathbb{RP}^3$ [S1, §9.4, (9.4.2), printed p. 270, PDF p. 282].

Finally $R\mapsto(Re_1,Re_2)$ identifies a rotation with a point $v$ of the sphere and a unit vector $u$ in its tangent plane $v^\perp$. The inverse $(v,u)\mapsto(v\;\;u\;\;v\times u)$ is continuous. Both projections remember just $v$.

### Why there is no global section

> [!abstract] Proposition (independent derivation) — The obstruction on the equator
> Neither $p:S^3\to\mathbb{CP}^1$ nor $c:SO_3\to S^2$ admits a continuous global section. In particular neither is a product bundle.

**Proof.** Use the closed disks $|\lambda|\le1$ and $|\mu|\le1$ in the two charts. On their common boundary $\lambda=e^{it}$, $\mu=e^{-it}$. The two local sections differ by $g=e^{-it}$ for $p$ and by $g^2=e^{-2it}$ for $c$. Write $m=1$ or $2$, respectively. A global section would have continuous phase coordinates $a_0,a_\infty$ on the two disks satisfying

$$
\frac{a_0(e^{it})}{a_\infty(e^{-it})}=e^{-imt}.
$$

Every continuous $a:D^2\to S^1$ has a continuous real argument. To see this, choose $N$ so large that the ratios $a(kx/N)/a((k-1)x/N)$ lie in the open right half-plane for all $x\in D^2$ and $1\le k\le N$. Such an $N$ exists by uniform continuity, since consecutive values can be kept at distance less than $1$. Add the principal arguments of these ratios to a chosen argument of $a(0)$. The sum $\theta(x)$ is continuous and $e^{i\theta(x)}=a(x)$ by cancellation.

The left side therefore has a continuous argument with the same value at $0$ and $2\pi$. Every continuous argument of the right side differs from $-mt$ by a constant multiple of $2\pi$, so its endpoints differ by $-2\pi m$. This contradiction resolves the opening question. For LA289 it says that the second column of an oriented frame cannot be chosen continuously over the whole sphere. A product bundle would have a constant choice in its circle factor.

### What the Hopf map generates

> [!abstract] Example 4.51 (Hatcher, §4.2) — Homotopy groups of the Hopf bundle
> For the Hopf projection $p:S^3\to S^2$, the connecting map identifies $\pi_2(S^2)$ with $\pi_1(S^1)$. The induced map $p_*:\pi_n(S^3)\to\pi_n(S^2)$ is an isomorphism for $n\ge3$. In particular the Hopf map generates $\pi_3(S^2)\cong\mathbb Z$ [Hatcher, printed p. 380, PDF p. 195].

**Proof sketch following Hatcher.** Here $\pi_n(X)$ denotes based homotopy classes of maps $S^n\to X$, with compatible basepoints understood. The homotopy lifting property for disks gives the exact sequence

$$
\pi_n(S^1)\longrightarrow\pi_n(S^3)\xrightarrow{p_*}
\pi_n(S^2)\longrightarrow\pi_{n-1}(S^1)\longrightarrow\pi_{n-1}(S^3).
$$

For $n=2$ the two adjacent groups of $S^3$ vanish by cellular approximation. For $n\ge3$ the two groups of $S^1$ vanish because its universal cover $\mathbb R$ is contractible. Exactness gives the asserted isomorphisms. At $n=3$, $p_*$ sends the generator $[\operatorname{id}_{S^3}]$ to $[p]$. This last step explains why the map itself matters in addition to the shapes of its fibers. The homotopy-theoretic inputs are listed below.

## Related Concepts

- [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations|Fiber Bundles and Fibrations]] compares local product charts with homotopy lifting and explains why the converse fails for a triangle.
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]] gives the quaternion basis and the doubled rotation angle.
- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]] explains why the stabilizer of a direction gives a whole coset of lifts.

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

- **Hatcher.** Allen Hatcher, *Algebraic Topology*, [§4.2, Fiber Bundles](https://math.uchicago.edu/~farb/algtop2023/Hatcher.pdf#page=192). All PDF numbers refer to the [local double-page edition](file:///E:/project/math/ant/input/Algebraic%20Topology%20-%20Allen%20Hatcher%20%282002%2C%20double-page%29.pdf). Examples 4.44–4.45 give the projective bundle, local charts and torus description (printed pp. 377–378, PDF pp. 193–194). Examples 4.46–4.47 continue with the quaternionic and octonionic Hopf bundles (printed pp. 378–379, PDF p. 194). The use of unit quaternions to describe the **complex** Hopf map here still gives circle fibers. The quaternionic Hopf bundle has fiber $S^3$ and projection $S^7\to S^4$.
- **Homotopy inputs.** The optional last calculation follows [Hatcher's discussion](https://math.uchicago.edu/~farb/algtop2023/Hatcher.pdf#page=192) and [Example 4.51](https://math.uchicago.edu/~farb/algtop2023/Hatcher.pdf#page=195) (printed pp. 375 and 380, PDF pp. 192 and 195). We import cellular approximation, the covering-space result in Proposition 4.1 (§4.1, printed p. 342, PDF p. 176), the sphere generator in Corollary 4.25 (§4.2, printed p. 361, PDF p. 185), and the exact sequence and lifting property from Theorem 4.41 and Proposition 4.48 (§4.2, printed pp. 376 and 379, PDF pp. 193–194).
- **S10.** Brian C. Hall, *Lie Groups, Lie Algebras, and Representations*, 2nd ed., §13.2, Definition 13.6 and Propositions 13.8–13.9 (printed pp. 376–377, PDF pp. 380–381). The general quotient result is imported. Hall's last-column argument is sketched and the change of columns is supplied here.
- **S1.** Michael Artin, *Algebra*, 2nd ed., §§9.2–9.4. Exercises 2.3 and 4.2 (printed p. 284, PDF p. 296) supply the two questions. The spin theorem and its angle computation are used as cited above. The coordinate comparison, reduction of a pair of fibers to the coordinate link, tangent bundle identification, transition multipliers and no-section proof are independent derivations. We use the compact-to-Hausdorff continuous bijection theorem without proof.
