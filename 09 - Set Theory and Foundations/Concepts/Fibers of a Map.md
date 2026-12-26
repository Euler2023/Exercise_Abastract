---
title: Fibers of a Map
aliases:
  - Fiber
  - Fibers
  - Fibre
  - Fibres
  - Fibres of a Map
  - Preimage
  - Preimages
  - Inverse Image
  - Inverse Images
  - Level Set
  - Level Sets
topic: set-theory
tags:
  - concept
  - definition
  - set-theory
  - fibers
created: 2026-12-22
source: >-
  Michael Artin, Algebra, 2nd ed., Ch. 2, §2.7, printed pp. 55–56, PDF pp. 67–68, and Ch. 3, Miscellaneous Problems, Ex. M.1, printed p. 101, PDF p. 113.
  Serge Lang, Algebra, rev. 3rd ed., Ch. I, §§2–3, 5, 11 and Ex. 51(a), printed pp. 12, 14, 16, 28, 61–62, 81, PDF pp. 27, 29, 31, 43, 76–77, 96.
  Ravi Vakil, The Rising Sea: Foundations of Algebraic Geometry, 2024-09-08 draft, §§7.3, 10.1, 10.3, printed pp. 209, 211, 275–279, 286–288, PDF pp. 209, 211, 275–279, 286–288.
source_status: verified
status: not-started
---

# Fibers of a Map

There are $81$ two-by-two matrices over the [[03 - Field Theory/Concepts/Finite Fields#Definition|finite field]] $\mathbb F_3$. How many have [[04 - Linear Algebra and Modules/Concepts/Determinants#Definition|determinant]] $1$? In [[04 - Linear Algebra and Modules/Exercises/Exercise LA99 - Fibers of the Determinant over Fp|LA99]], this means counting the **fiber over $1$**. The [[#Counting matrices with a prescribed determinant|calculation below]] explains why the answer changes when we ask for determinant $0$.

For the algebra behind the count, follow [[#Factoring a homomorphism through its fibers|Lang's quotient map]] and the [[#Fibers of an orbit map|orbit map]]. For the geometric meaning of “over a point,” start with [[#A fiber as a pullback|the pullback of sets]] and compare [[#The square map over the rationals|Vakil's four fibers of the same parabola]].

## Definition

> [!info] Fiber over a point
> Let $f:X\to Y$ be a map of sets and fix $y\in Y$. The **fiber** of $f$ over $y$ is the set of all solutions of $f(x)=y$ in $X$.
> $$
> F_y=f^{-1}(\{y\})=\{x\in X\mid f(x)=y\}.
> $$
> Artin writes $f^{-1}(y)$ and uses the spelling *fibre* [S1, Ch. 2, §2.7, formula (2.7.11) and following discussion, printed p. 55, PDF p. 67].

The value $y$ belongs to the target. The fiber $F_y$ is a subset of the domain. Even when $f$ has no inverse function, the **preimage** (or **inverse image**) of any subset $B\subseteq Y$ makes sense. It collects all the fibers over points of $B$.

$$
f^{-1}(B)=\{x\in X\mid f(x)\in B\}=\bigcup_{y\in B}F_y.
$$

## Intuition

For $f:\mathbb R\to\mathbb R$ given by $f(x)=x^2$, fix the **output** and solve for **all inputs**.

| Output $y$ | Equation | Fiber $F_y$ |
|---|---|---|
| $4$ | $x^2=4$ | $\{-2,2\}$ |
| $0$ | $x^2=0$ | $\{0\}$ |
| $-1$ | $x^2=-1$ | $\varnothing$ |

The two inputs $-2$ and $2$ belong to the same fiber. Changing the target to $[0,\infty)$ removes every empty fiber and makes the map surjective. Restricting the domain as well to $[0,\infty)$ leaves exactly one input for each output.

## Key Properties

1. **Image.** A point $y$ lies in $f(X)$ exactly when $F_y$ is nonempty. Thus $f$ is surjective precisely when every fiber is nonempty.
2. **Uniqueness.** Injectivity means each equation $f(x)=y$ has at most one solution. Bijectivity means each has exactly one.
3. **Partition.** Every $x$ belongs to $F_{f(x)}$. Two fibers that share an input have the same output label. Thus the nonempty fibers partition $X$. They are precisely the equivalence classes for $x\sim x'$ if $f(x)=f(x')$ [S1, Ch. 2, §2.7, discussion following (2.7.11), printed p. 55, PDF p. 67].
4. **Counting.** For finite $X$, summing the sizes of these disjoint classes counts each input once.

$$
|X|=\sum_{y\in f(X)}|F_y|.
$$

The square map onto $[0,\infty)$ is surjective, yet its fibers over $0$ and $4$ have different sizes. To prove two fibers have the same size, look for a reversible operation taking one equation to the other.

## Examples

### Circles as fibers

Artin illustrates the absolute value map $f:\mathbb C^\times\to\mathbb R^\times$ [S1, Ch. 2, §2.7, diagram (2.7.12), printed p. 55, PDF p. 67]. For $r>0$, the equation $|x+iy|=r$ gives the circle $x^2+y^2=r^2$. Such a fiber of a real-valued function is also called a **level set**. For $r<0$ the fiber is empty. Here $0$ lies outside the target, so the question of a fiber over $0$ does not arise.

### Counting matrices with a prescribed determinant

Let $p$ be prime. Write $F_t$ for the fiber of $\det:M_2(\mathbb F_p)\to\mathbb F_p$ over $t$. The matrix $\operatorname{diag}(t,1)$ lies in $F_t$ for every $t$. In this independent solution of Artin's Exercise M.1 [S1, Ch. 3, Miscellaneous Problems, printed p. 101, PDF p. 113], we fix the first column and solve for the second.

$$
\begin{pmatrix}a&b\\c&d\end{pmatrix}\in F_t
\quad\Longleftrightarrow\quad ad-bc=t.
$$

- **Nonzero first column.** If $a\ne0$, choose any $b$ and set $d=(t+bc)/a$. If $a=0$ and $c\ne0$, set $b=-t/c$ and choose any $d$. Each of the $p^2-1$ nonzero first columns contributes exactly $p$ matrices to **every** fiber.
- **Zero first column.** The equation reduces to $0=t$. All $p^2$ second columns work for $t=0$, and none work for $t\ne0$.

This accounts for the entire excess in the zero fiber.

$$
|F_t|=
\begin{cases}
p(p^2-1) & t\ne0,\\
p(p^2-1)+p^2 & t=0.
\end{cases}
$$

For $p=3$, the eight nonzero first columns contribute $8\cdot3=24$ matrices to each fiber. The zero column contributes nine more to $F_0$. Thus $(|F_0|,|F_1|,|F_2|)=(33,24,24)$ and $33+24+24=81$.

### Why fixing a column helps

For a [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Definition|linear map]] $T:V\to W$, one solution $v_0$ of $T(v)=w$ determines the entire fiber. Indeed, $T(v)=T(v_0)$ exactly when $T(v-v_0)=0$, so

$$
T^{-1}(\{w\})=v_0+\ker T.
$$

The fiber is empty if $w$ is outside the image. Otherwise it is a translate of the [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Kernel and Image|kernel]], and it contains the origin exactly when $w=0$.

The determinant on all matrices fails additivity. The diagonal matrices $\operatorname{diag}(1,0)$ and $\operatorname{diag}(0,1)$ each have determinant zero, while their sum has determinant one. Fixing the first column $(a,c)^{\mathsf T}$ gives a linear map of the **second** column, $(b,d)\mapsto ad-bc$. For $(a,c)\ne(0,0)$ its kernel is the line spanned by $(a,c)$, as the two cases above show with $t=0$. When $(a,c)=(0,0)$ the kernel becomes the whole plane.

## Theorems

### Why do nonempty fibers of a homomorphism have equal size?

> [!abstract] Proposition 2.7.15 (Artin, Ch. 2, §2.7)
> Let $\varphi:G\to H$ be a [[01 - Group Theory/Concepts/Group Homomorphisms#Definition|group homomorphism]] with [[01 - Group Theory/Concepts/Group Homomorphisms#Kernel and Image|kernel]] $K=\varphi^{-1}(\{e_H\})$. For each $g\in G$, the fiber containing $g$ is the [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem#Cosets|left coset]] $gK$. These cosets partition $G$ and correspond bijectively to the points of $\varphi(G)$ [S1, printed p. 56, PDF p. 68].

**Proof.** Artin invokes Proposition 2.5.8 [S1, Ch. 2, §2.5, printed p. 49, PDF p. 61]. For $x\in G$, the homomorphism law gives

$$
\varphi(x)=\varphi(g)
\iff \varphi(g^{-1}x)=e_H
\iff g^{-1}x\in K
\iff x\in gK.
$$

The partition property now identifies each coset with one output in the image. Multiplication $k\mapsto gk$ gives a bijection $K\to gK$ with inverse $x\mapsto g^{-1}x$. This proves the equal-size assertion even for infinite groups.

### Factoring a homomorphism through its fibers

What map remains if we replace each nonempty fiber by a single point? For a homomorphism the fibers fit together into a group. Indeed, $K$ is [[01 - Group Theory/Concepts/Normal Subgroups|normal]] since $\varphi(gkg^{-1})=\varphi(g)e_H\varphi(g)^{-1}=e_H$ for every $g\in G$ and $k\in K$.

> [!abstract] Canonical homomorphisms, item (i) (Lang, I §3, unnumbered)
> Let $\varphi:G\to H$ be a group homomorphism, $K=\ker\varphi$, and $q:G\to G/K$ the [[01 - Group Theory/Concepts/Quotient Groups#Definition|quotient map]]. There is a unique homomorphism $\bar\varphi:G/K\to H$ with $\varphi=\bar\varphi\circ q$. It is injective and induces an isomorphism $G/K\cong\operatorname{im}\varphi$ [S2, printed p. 16, PDF p. 31].

**Proof, expanding Lang's argument.** The condition forces $\bar\varphi(gK)=\varphi(g)$ because $q$ is onto. By the preceding proof, $gK=g'K$ exactly when $\varphi(g)=\varphi(g')$. The forward implication gives well-definedness and the reverse gives injectivity. The rule respects multiplication since $\varphi(gg')=\varphi(g)\varphi(g')$. Its values exhaust $\operatorname{im}\varphi$. This is the [[01 - Group Theory/Concepts/Group Homomorphisms#First Isomorphism Theorem|first isomorphism theorem]].

For a finite group $G$, Lang's left multiplication bijection before Proposition 2.2 [S2, I §2, printed p. 12, PDF p. 27] now gives $|G|=|K|\,|\operatorname{im}\varphi|$. The image indexes the nonempty fibers even when $\varphi$ misses part of $H$.

### Why does the determinant have an exceptional fiber?

Lang's first unnumbered example under “Examples” identifies the kernel of the determinant on the [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Definition|general linear group]] over a field [S2, I §3, printed p. 14, PDF p. 29]. Specialize to size two over $\mathbb F_p$. Multiplicativity makes the restriction a group homomorphism [S1, Ch. 1, §1.4, Theorem 1.4.9, printed p. 21, PDF p. 33].

$$
\det:GL_2(\mathbb F_p)\longrightarrow\mathbb F_p^\times,
\qquad \ker(\det)=F_1=SL_2(\mathbb F_p).
$$

For $t=ad-bc\ne0$, the matrix $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ has inverse $t^{-1}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ by direct multiplication. Thus the restriction keeps every nonzero fiber intact. Each $t\ne0$ is attained by $\operatorname{diag}(t,1)$. Lang's isomorphism and Artin's Proposition 2.7.15 give, respectively,

$$
GL_2(\mathbb F_p)/SL_2(\mathbb F_p)\cong\mathbb F_p^\times,
\qquad F_t=\operatorname{diag}(t,1)SL_2(\mathbb F_p).
$$

Left multiplication scales the first row by $t$, and scaling it by $t^{-1}$ reverses the operation. For $p=3$, there are eight choices for the first nonzero column and six choices outside its span for the second. The $48$ invertible matrices split into two cosets of $24$, leaving $81-48=33$ singular matrices.

The restricted map omits $0$ from its target and all singular matrices from its domain. Scaling a row by $0$ loses information. The [[#Counting matrices with a prescribed determinant|first-column count]] explains exactly how many extra matrices the original map sends to $0$.

### Fibers of an orbit map

Can a fiber be a coset when the target has no specified group law? In [[04 - Linear Algebra and Modules/Exercises/Exercise LA289 - Fibres of the First-Column Map on SO3|LA289]], the map $P\mapsto Pe_1$ sends a rotation to a point of the sphere [S1, Ch. 9, §9.4, Exercise 4.2, printed p. 284, PDF p. 296].

> [!abstract] Proposition 5.1 (Lang, I §5)
> If a group $G$ [[01 - Group Theory/Concepts/Group Actions#Definition|acts on the left]] on a set $S$ and $s\in S$, the cardinality of its orbit $Gs$ is the index $[G:G_s]$ of the [[01 - Group Theory/Concepts/Group Actions#Stabilizers|stabilizer]] $G_s=\{g\in G:gs=s\}$ [S2, printed p. 28, PDF p. 43].

**Proof.** Lang constructs the bijection in the paragraph before the proposition. For the orbit map $\rho_s:G\to S$, the calculation is

$$
\rho_s(h)=gs\iff g^{-1}hs=s\iff h\in gG_s.
$$

Thus $gG_s\mapsto gs$ is well defined, injective and onto the orbit. Here $G/G_s$ is a set of left cosets. The stabilizer need not be normal. In LA289, once $P_0e_1=v$, the rotations with first column $v$ form $P_0G_{e_1}$. The stabilizer consists of all rotations about the $e_1$-axis. The kernel of the action must fix every point on the sphere, so it consists only of the identity.

What changes if we lift the rotation to $SU_2$? The composite with the spin double cover is the [[06 - Representation Theory/Concepts/Hopf Fibration#From a unit vector to a rotation|Hopf map]] after a fixed change of coordinates on the sphere. In the linked conventions the projective coordinates $(u_0,u_1,u_2)$ become $(-u_0,u_2,u_1)$ for the first column. Its fiber is the circle of unit vectors on one complex line. The spin cover identifies opposite points of this circle, giving the circle of rotations above $v$.

### Why a fiber count may change

A continuous map into a discrete set is constant on each [[08 - Arithmetic Geometry/Concepts/Connectedness and Connected Components|connected component]]. For smooth maps between oriented manifolds of the same dimension, even the size of a nonempty fiber need not determine the signed count. For example, $f(e^{it})=e^{i\pi\sin t}$ traverses the whole circle. The fiber over $1$ consists of $1$ and $-1$, and the angular derivatives at those inputs are $\pi$ and $-\pi$. Their signs cancel. The fiber over $-1$ consists of $i$ and $-i$, where the derivatives vanish.

For a different phenomenon, let $K=\mathrm{SU}(2)$ and let $T$ be its diagonal subgroup. The map $(H,xT)\mapsto xe^{2\pi H}x^{-1}$ for traceless diagonal skew-Hermitian $H$ is well defined since $T$ commutes with $H$. For a fixed $H$ with distinct exponential eigenvalues, equal outputs force $x^{-1}x'$ to preserve both coordinate lines, hence $xT=x'T$. At $H=0$ every coset gives the identity. The change is explained by the larger [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|centralizer]], even with $H$ held fixed.

### A fiber as a pullback

The equation $f(x)=z$ fixes one output. If the output can vary with a second input, the equation becomes $f(x)=g(y)$. Lang's **fiber product** (or **pullback**) records the compatible pairs.

> [!abstract] Universal property (Lang, I §11, unnumbered)
> For morphisms $f:X\to Z$ and $g:Y\to Z$ in a category, a pullback is an object $P=X\times_Z Y$ with projections $p_X:P\to X$, $p_Y:P\to Y$ satisfying $fp_X=gp_Y$. For every object $T$ with maps $u:T\to X$, $v:T\to Y$ satisfying $fu=gv$, there must be a unique map $h:T\to P$ with $p_Xh=u$ and $p_Yh=v$ [S2, printed pp. 61–62, PDF pp. 76–77].

> [!abstract] Exercise 51(a) (Lang, Ch. I)
> Show that fiber products exist in the category of sets [S2, printed p. 81, PDF p. 96].

**Independent solution.** For sets, take the subset of the product

$$
P=\{(x,y)\in X\times Y\mid f(x)=g(y)\}.
$$

The coordinate projections satisfy the required equality. The condition $fu=gv$ puts $(u(t),v(t))$ in $P$ for every $t\in T$. This defines $h$, and its two coordinates force uniqueness. See [[01 - Group Theory/Exercises/Exercise G320 - Pullbacks of Sets and Representable Functors|G320]] for the corresponding statement about maps into a pullback.

**Fix one output.** Take $g:\{z\}\hookrightarrow Z$ to be the inclusion. Projection and its inverse give

$$
X\times_Z\{z\}\ \cong\ f^{-1}(\{z\}),
\qquad (x,z)\longmapsto x,\qquad x\longmapsto(x,z).
$$

In LA99 this construction works even at $z=0$. The set of pairs $(A,0)$ with $\det A=0$ projects bijectively onto the singular matrices. No group structure is needed.

### What topology does the fiber carry?

> [!abstract] Exercise 10.3.A (Vakil, §10.3.2)
> Let $g:Y\to Z$ be continuous and $p\in Z$. Give $g^{-1}(\{p\})$ the subspace topology. Show that this fiber is naturally homeomorphic to $\{p\}\times_Z Y$ [S13, printed p. 286, PDF p. 286].

**Independent solution.** Give the compatible pairs the subspace topology from $\{p\}\times Y$. The map to a pair of coordinates in the preceding proof is continuous whenever both coordinates are continuous, so this space has the pullback property. The projection $(p,y)\mapsto y$ and its inverse $y\mapsto(p,y)$ are continuous by restriction. For the [[#Circles as fibers|absolute value map]], this recovers the usual topology of each circle.

More generally, pulling $g$ back along $\pi:X\to Z$ gives $X\times_ZY\to X$. Its fiber at $x$ is homeomorphic to $g^{-1}(\{\pi(x)\})$ by the same two maps with $x$ fixed [S13, discussion following Exercise 10.3.A, printed p. 286, PDF p. 286].

There is a further question about a whole family of fibers. For $z\mapsto |z|$ restricted to $\mathbb C^\times\to(0,\infty)$, the coordinates $(|z|,z/|z|)$ give a product with $S^1$, with inverse $(r,u)\mapsto ru$. A [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations#Fiber bundle|fiber bundle]] requires such a product over each sufficiently small neighborhood. A [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations#Fibration and homotopy lifting|fibration]] instead specifies how homotopies can be lifted from a given initial lift.

### What does a scheme fiber remember?

The square map on $\mathbb Q$ has no input above $-1$. Yet the equation $y^2=-1$ defines a [[03 - Field Theory/Concepts/Field Extensions|field extension]] of $\mathbb Q$. To keep that information, we need a point equipped with its field and a fiber equipped with its ring of functions.

> [!abstract] Definition 10.3.3 (Vakil, §10.3.2)
> For a [[08 - Arithmetic Geometry/Concepts/Morphisms of Schemes#Definition|morphism of schemes]] $g:Y\to Z$ and any point $p\in Z$, use its [[02 - Ring Theory/Concepts/Local Rings#Definition|residue field]] $\kappa(p)$ and the canonical morphism $\operatorname{Spec}\kappa(p)\to Z$. The **scheme-theoretic fiber** over $p$ is
> $$
> Y_p=Y\times_Z\operatorname{Spec}\kappa(p).
> $$
> The point need not be closed. For irreducible $Z$, the fiber over its [[08 - Arithmetic Geometry/Concepts/Schemes#Generic Points|generic point]] is the **generic fiber** [S13, printed p. 286, PDF p. 286].

**Existence.** Vakil's Theorem 10.1.1 guarantees [[08 - Arithmetic Geometry/Concepts/Morphisms of Schemes#Fiber Products|fiber products]] for any two morphisms of schemes with the same target [S13, printed p. 275, PDF p. 275]. We use this theorem without reproducing the general gluing argument on printed pp. 277–279, PDF pp. 277–279.

> [!abstract] Exercise 10.1.A (Vakil, §10.1)
> For maps of commutative rings $C\to A$ and $C\to B$, show that the [[08 - Arithmetic Geometry/Concepts/Schemes#Definition|affine schemes]] satisfy the following formula [S13, printed p. 276, PDF p. 276].
> $$
> \operatorname{Spec}A\times_{\operatorname{Spec}C}\operatorname{Spec}B
> \cong\operatorname{Spec}(A\otimes_C B).
> $$

**Derivation using Vakil's hint.** Use the natural correspondence between maps $W\to\operatorname{Spec}A$ and ring maps $A\to\Gamma(W,\mathcal O_W)$ for every scheme $W$ [S13, Essential Exercise 7.3.G, printed p. 209, PDF p. 209, taken as input]. Compatible maps out of $A$ and $B$ agree on $C$. If they are $\alpha$ and $\beta$, they give exactly one ring map from the [[04 - Linear Algebra and Modules/Concepts/Tensor Product#Tensor Product of Algebras|tensor product of algebras]], sending $a\otimes b$ to $\alpha(a)\beta(b)$. This is the pullback property.

In particular, if $C\to A$ defines $g$ and $p$ corresponds to a [[02 - Ring Theory/Concepts/Prime and Maximal Ideals|prime ideal]] $\mathfrak p\subset C$, the fiber ring is $A\otimes_C\kappa(p)$, where $\kappa(p)=C_{\mathfrak p}/\mathfrak pC_{\mathfrak p}$. For a field $k$, $C=k[x]$ and $p=(x-t)$ with $t\in k$, this replaces $x$ by $t$ in the equations. Indeed, $a\otimes\bar c\mapsto ac\bmod (x-t)A$ gives an isomorphism $A\otimes_C C/(x-t)\cong A/(x-t)A$ with inverse $\bar a\mapsto a\otimes 1$.

> [!abstract]- Exercise 10.3.B (Vakil, §10.3) — Recovering the topological fiber
> For a morphism $g:Y\to Z$ of schemes and $p\in Z$, the projection identifies the underlying space of $Y_p$ with the fiber of the continuous map of underlying spaces, with its subspace topology [S13, printed p. 287, PDF p. 287].
>
> **Independent proof.** Work over an affine neighborhood $\operatorname{Spec}C$ of $p$ and cover its inverse image by affine opens $\operatorname{Spec}A$. On such a chart, tensoring with $\kappa(p)$ first inverts $S=C\setminus\mathfrak p$ and then kills $\mathfrak p$, giving $S^{-1}(A/\mathfrak p A)$. By the prime correspondences for [[02 - Ring Theory/Concepts/Quotient Rings|quotients]] and [[02 - Ring Theory/Concepts/Localization and Laurent Polynomials|localization]], the primes are exactly those $\mathfrak q\subset A$ containing $\mathfrak p A$ and avoiding the image of $S$. Equivalently, $\mathfrak q$ contracts to $\mathfrak p$.
>
> In the [[08 - Arithmetic Geometry/Concepts/Zariski Topology#Definition|Zariski topology]], each basic open $D(\bar a/s)$ corresponds to the intersection of $D(a)$ with this subset, and every such intersection occurs by taking $s=1$. The bijection is thus a homeomorphism. The chart maps are restrictions of the same projection, so they agree on overlaps.

### The square map over the rationals

> [!example] Example 10.3.4(i)–(iv) (Vakil, §10.3)
> Project the parabola $y^2=x$ over $\mathbb Q$ to the $x$-axis. The ring map is $\mathbb Q[x]\to\mathbb Q[y]$, $x\mapsto y^2$. Compare the fibers over $1$, $0$, $-1$ and the generic point $\eta$ [S13, printed pp. 287–288, PDF pp. 287–288].

At a rational value $t$ the fiber ring is $\mathbb Q[y]/(y^2-t)$. Its prime ideals give the points of the scheme. A $\mathbb Q$-valued point additionally requires a $\mathbb Q$-algebra map to $\mathbb Q$, hence a rational root [S13, Definition 7.3.10, printed p. 211, PDF p. 211].

| Base point $p$ | Fiber ring | Underlying points | $\kappa(p)$-valued points |
|---|---|---|---|
| (i) $1$ | $\mathbb Q\times\mathbb Q$ | Two reduced points | Two, $y=\pm1$ |
| (ii) $0$ | $\mathbb Q[y]/(y^2)$ | One nonreduced point | One, $y=0$ |
| (iii) $-1$ | $\mathbb Q(i)$ | One reduced point of degree two | None over $\mathbb Q$ |
| (iv) $\eta$ | $\mathbb Q(y)$ over $\mathbb Q(x)$, $x=y^2$ | One reduced point of degree two | None over $\mathbb Q(x)$ |

**Checking the four cases.** At $1$, the factors $y-1$ and $y+1$ are coprime, so the [[02 - Ring Theory/Concepts/Product Rings and the Chinese Remainder Theorem|Chinese remainder theorem]] gives the product. At $0$, every prime contains the nonzero [[02 - Ring Theory/Concepts/Nilpotent and Idempotent Elements#Definition|nilpotent]] class of $y$ and the quotient by that class is a field. At $-1$, $y^2+1$ is irreducible over $\mathbb Q$.

At $\eta$, we invert all nonzero polynomials in $y^2$. Vakil observes that this inverts every nonzero polynomial $h(y)$ because

$$
\frac{1}{h(y)}=\frac{h(-y)}{h(y)h(-y)}
$$

and the denominator is an even polynomial. In all four cases the coordinate algebra has basis $1,y$ over the base point's residue field by division by the monic quadratic. In (iii) and (iv) a point over that field would give an injective linear map from a two-dimensional field extension to its one-dimensional base field, which is impossible. Thus **dimension two** can record two distinct points, a nilpotent, or a quadratic extension.

### Back to the determinant

Take $k=\mathbb F_p$. The same substitution applied to $k[u]\to k[a,b,c,d]$, $u\mapsto ad-bc$, gives the scheme fiber

$$
D_t=\operatorname{Spec}\bigl(k[a,b,c,d]/(ad-bc-t)\bigr).
$$

A $k$-valued point assigns four elements of $k$ to the four variables subject to that one equation. Thus **LA99 counts $D_t(k)$**, exactly the original set $F_t$. The distinction matters even over $\mathbb F_3$. The fiber of $y^2=x$ at $-1$ has ring $\mathbb F_3[y]/(y^2+1)$, a field because the only squares in $\mathbb F_3$ are $0$ and $1$. Its spectrum has one point and it has no $\mathbb F_3$-valued points.

## Related Concepts

- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]] identifies the fiber over the identity as the kernel.
- [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|Cosets and Lagrange Theorem]] explains why translating a subgroup preserves its size.
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]] gives the row operations that relate the nonzero fibers.
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]] explains the kernel that determines a nonempty linear fiber.
- [[01 - Group Theory/Concepts/Group Actions|Group Actions]] describes orbit maps and stabilizers.
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]] explains why opposite unit quaternions represent the same rotation.
- [[06 - Representation Theory/Concepts/Hopf Fibration|Hopf Fibration]] compares the two circle fibers in LA284 and LA289 and shows how they fit together over a neighborhood.
- [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations|Fiber Bundles and Fibrations]] gives a projection whose fibers are homotopy equivalent even though a point and an interval occur in the same family.
- [[08 - Arithmetic Geometry/Concepts/Morphisms of Schemes|Morphisms of Schemes]] treats fibers over residue fields and base change.
- [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|Conjugacy Classes Centralizers and the Class Equation]]
- [[01 - Group Theory/Concepts/Normal Subgroups|Normal Subgroups]]
- [[01 - Group Theory/Concepts/Quotient Groups|Quotient Groups]]
- [[08 - Arithmetic Geometry/Concepts/Connectedness and Connected Components|Connectedness and Connected Components]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

### Artin and the counting problem

- **S1** is Michael Artin, *Algebra*, 2nd ed. The definition, partition argument and circle example follow §2.7, (2.7.11)–(2.7.12), printed p. 55, PDF p. 67. The square map, finite counting rule and examples of changing fibers are independent illustrations. The coordinate change and circle-cover comparison use the linked Hopf fibration note.
- Artin deduces Proposition 2.7.15 (printed p. 56, PDF p. 68) from Proposition 2.5.8 (printed p. 49, PDF p. 61). The proof above expands the equivalences and supplies the explicit bijection.
- Artin assigns the determinant comparison as Ch. 3, Ex. M.1 (printed p. 101, PDF p. 113) and the rotation problem as Ch. 9, Ex. 4.2 (printed p. 284, PDF p. 296). The solutions here are independent. The group argument imports multiplicativity (Theorem 1.4.9, printed p. 21, PDF p. 33) and gives the two-by-two inverse explicitly. Direct enumeration for $p=2,3,5,7$ confirmed the counts in those four cases.

### Lang and the algebra of fibers

- **S2** is Serge Lang, *Algebra*, revised 3rd ed. The coset bijection, determinant example and canonical factorization are in I §§2–3 (printed pp. 12, 14, 16, PDF pp. 27, 29, 31). The orbit bijection precedes Proposition 5.1 in I §5 (printed p. 28, PDF p. 43). The linear and matrix applications here are independent.
- I §11 states the universal property (printed pp. 61–62, PDF pp. 76–77). Lang assigns existence for sets in Exercise 51(a) (printed p. 81, PDF p. 96). The solution and specialization to a singleton are supplied here.

### Vakil and geometric fibers

- **S13** is Ravi Vakil, *The Rising Sea: Foundations of Algebraic Geometry*, September 8, 2024 draft. Exercises 10.3.A–B and Definition 10.3.3 (printed pp. 286–287, PDF pp. 286–287) relate the topological and scheme fibers. The solutions here are independent and use the prime correspondences for quotients and localization.
- The general existence theorem 10.1.1 and its gluing proof are imported (printed pp. 275, 277–279, PDF pp. 275, 277–279). The affine argument for Exercise 10.1.A (printed p. 276, PDF p. 276) uses Essential Exercise 7.3.G (printed p. 209, PDF p. 209) without proving the latter.
- Example 10.3.4(i)–(iv) (printed pp. 287–288, PDF pp. 287–288) supplies the four fiber rings. The last column applies Definition 7.3.10 (printed p. 211, PDF p. 211). The finite-field examples and the identification $D_t(\mathbb F_p)=F_t$ are independent applications.
