---
title: Riemann Surfaces
aliases:
  - Riemann Surface
topic: arithmetic-geometry
tags:
  - concept
  - definition
  - arithmetic-geometry
  - complex-curves
  - function-fields
source: "Michael Artin, Algebra, 2nd ed., Ch. 11, §11.9, printed pp. 347–353, PDF pp. 359–365; Ch. 15, §15.9, printed pp. 464–471, 475, PDF pp. 476–483, 487; Appendix §A.4, printed pp. 519–520, 522, PDF pp. 531–532, 534; Serge Lang, Algebra, rev. 3rd ed., Ch. IV, §2, Thm. 2.1 and Cor. 2.2, printed pp. 181–182, PDF pp. 196–197; Ch. V, §4, printed pp. 243–244, PDF pp. 258–259; Ch. VI, §§2, 6, printed pp. 275–276, 289, PDF pp. 290–291, 304; Ch. VIII, §§1–2, 4, printed pp. 355–358, 363–365, PDF pp. 370–373, 378–380; Ch. XII, §§4, 6 and Exercises 18–20, printed pp. 484–486, 490–491, 498–499, PDF pp. 499–501, 505–506, 513–514; Neukirch, Algebraic Number Theory, II §3, Exercise 3, printed p. 123, PDF p. 142; Diamond and Shurman, A First Course in Modular Forms, §§1.3–1.4, 2.1–2.4, 3.3–3.4, 7.2–7.3, printed pp. 25, 32–34, 47–50, 52, 56, 58–62, 81–85, 264–265, 268–270, 272, 279, PDF pp. 40, 47–49, 62–65, 67, 71, 73–77, 95–99, 277–278, 281–283, 285, 292; Harris, Algebraic Geometry: A First Course, Lecture 20, printed pp. 260–261, PDF pp. 275–276; Hartshorne, Algebraic Geometry, I §6, II §6 and Appendix B §3, printed pp. 42–46, 137–138, 441–442, PDF pp. 57–61, 152–153, 456–457"
source_status: partially-verified
status: not-started
created: 2026-10-14
---

# Riemann Surfaces

The equations $x^2=t$, $x^2=t^3$ and $x^2=t^2(1+t)$ all give $x^2=0$ at $t=0$. Yet the first curve is smooth, the second has a cusp and the third has two branches meeting at a node. How many points does the associated Riemann surface have above $0$, and what is a coordinate at each one?

> [!tip] Where to start
> - **Given a plane equation**, compare the [[#Smooth surface with a ramified projection|three local models]], then use [[#Artin's Plane Models|Artin's projection]] to find the ordinary sheets.
> - **Given a field**, [[#Why one equation suffices|choose a projection]] and [[#Recovering a complete fibre|recover its missing points]] from valuations.
> - **Given a compact surface**, [[#Why a compact surface has enough meromorphic functions|construct a meromorphic function]] and [[#Smooth projective models and the direction of maps|pass to an algebraic curve]].
> - **For applications**, compare [[#Two identical specializations with different branches|a six-sheeted cover]], [[#A double cover without branch points|an unramified double cover]] and [[#Why weight two gives holomorphic differentials|weight-two cusp forms]].

## Definition

> [!info] Riemann surface (complex atlas convention)
> A **Riemann surface** is a connected, Hausdorff, second-countable space $X$ equipped with an atlas of homeomorphisms
> $$
> z_i:U_i\longrightarrow V_i\subseteq\mathbb C,
> $$
> where the open sets $U_i$ cover $X$, each $V_i$ is open and every transition map $z_j\circ z_i^{-1}$ on an overlap is holomorphic. Equivalent compatible atlases define the same complex structure.
> Thus $X$ is a complex manifold of complex dimension $1$, and its underlying real manifold has dimension $2$.

A map between Riemann surfaces is **holomorphic** if its expression in local complex coordinates is holomorphic. A **meromorphic function** is locally a quotient of holomorphic functions with denominator not identically zero. Equivalently, it is a holomorphic map to the **Riemann sphere** $\mathbb P^1(\mathbb C)=\mathbb C\cup\{\infty\}$ that is not identically infinity.

**Terminology.** We use the complex-atlas convention throughout. Compare the unnumbered definition in Diamond–Shurman, §2.1 [S7, printed p. 47, PDF p. 62]. Artin calls the affine zero locus of $f(t,x)$ the Riemann surface of $f$ while explicitly allowing finite deletions [S1, (11.9.11)–(11.9.12), printed p. 350, PDF p. 362]. At a singularity, the analytic surface uses one point per local branch. The compact model also supplies the points at infinity.

## Intuition

Follow the positive square root of $1$ as $t$ travels once around $0$. Its endpoint is $-1$. On the curve of pairs $(t,x)$, however, $x$ is a single-valued coordinate throughout the journey. What changed was the point over $t=1$.

There are three different questions. Which local disks make up the surface? Which function projects those disks to the base? Which points of the surface happen to have the same coordinates in a chosen plane equation? The examples below separate these questions.

## Key Properties

1. A coordinate identifies a neighborhood with a plane domain. A compact surface cannot have a single chart onto a nonempty open subset of $\mathbb C$.
2. For a nonconstant holomorphic map, the local analytic form at a point can be written as $w=z^e$ after suitable local coordinates, where $e\ge1$ is the ramification index. The [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Definition|local-coordinate argument]] absorbs a holomorphic unit into the parameter.
3. A **ramification point** is a point upstairs with $e>1$. Its image downstairs is a **branch value**. Changing the projected function can change both sets while preserving the surface.
4. For a nonconstant holomorphic map between compact connected Riemann surfaces, removing the branch values and their full fibres gives a finite covering. Continuing the inverse branches around loops permutes the sheets transitively. See [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy|Branch Points and Monodromy]] for the relevant Artin statements and proof boundaries.
5. Compactness belongs to the surface. Removing branch fibres or points at infinity generally produces a noncompact surface while retaining useful local covering data.

### Local orders and differentials

Choose a coordinate $z$ with $z(P)=0$. A meromorphic function that is not identically zero has a unique local expression $f=z^m u(z)$ with $m\in\mathbb Z$ and $u$ a holomorphic unit. In another centered coordinate $w$, the quotient $w/z$ is a unit. Thus $\operatorname{ord}_P(f)=m$ defines an intrinsic [[08 - Arithmetic Geometry/Concepts/Valuations and Places|valuation]] on the meromorphic function field. In particular, a pole of order $d$ is a zero of order $d$ for $1/f$, the coordinate at infinity on the target sphere.

A **meromorphic differential** has expressions $a(z)\,dz=b(w)\,dw$ on overlaps. Since $a(z)=b(w(z))w'(z)$ and $w'(P)\ne0$, its order is also intrinsic. Under a map with local expression $w=z^e$ the derivative can vanish. For a nonzero differential $\omega$ on the target,
$$
\operatorname{ord}_P(\pi^*\omega)=e\operatorname{ord}_{\pi(P)}(\omega)+e-1.
$$
Indeed, pullback replaces $w^m\,dw$ by $e z^{em+e-1}\,dz$. This extra $e-1$ underlies [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Riemann–Hurwitz from the cycles|Riemann–Hurwitz]] over $\mathbb C$.

## Examples

### Smooth surface with a ramified projection

For $f(t,x)=x^2-t$, one has $f_t=-1$, so the plane curve is smooth everywhere. The parameterization
$$
s\longmapsto(t,x)=(s^2,s)
$$
identifies the curve with the complex $s$-plane. Under this identification the projection is $s\mapsto s^2$, which ramifies at $s=0$. The branch value is $t=0$, and a positive loop around it interchanges the two sheets.

Adding the point at infinity gives a map of Riemann spheres. Its local expression near infinity is again a square map, using $u=1/t$ and $v=1/s$ with $u=v^2$.

### A cusp needs a smooth parameter

The curve $x^2=t^3$ is singular at $(0,0)$ because both partial derivatives vanish there. Its parameterization is
$$
s\longmapsto(t,x)=(s^2,s^3).
$$
For $s\ne0$, the inverse parameter is $s=x/t$. This identifies the punctured curve with a punctured complex plane. Adding $s=0$ on the parameter plane produces the smooth normalization. The plane cusp remains singular in its original embedding, while the normalized projection $t=s^2$ has ramification index $2$.

Algebraically, the coordinate ring is $A=\mathbb C[s^2,s^3]$. Its fraction field contains $s=s^3/s^2$, and $s$ is integral over $A$ because $s^2\in A$. Since $\mathbb C[s]$ is a PID and hence integrally closed, it is the [[02 - Ring Theory/Concepts/Integral Ring Extensions and Integrally Closed Domains|integral closure]] of $A$ in their common fraction field. This verifies the particular normalization model without establishing existence of normalization for every algebraic curve.

### A node has two local branches

Artin illustrates a node by $x^2=t^3-t^2$ and a cusp by $x^2=t^3$ [S1, (11.9.13), printed p. 351, PDF p. 363]. In the node equation the substitution $t=-T$, $x=iX$ gives $X^2=T^2(1+T)$. We use this equivalent complex model with lower-case coordinates. Near $t=0$, the holomorphic square root $h(t)=\sqrt{1+t}$ with $h(0)=1$ gives two local branches
$$
x=t h(t),\qquad x=-t h(t).
$$
They meet at the singular point $(0,0)$ in the plane model. On the normalization they correspond to two different points, each with local coordinate $t$. A small loop around $0$ preserves each branch, so its local monodromy is the identity even though the affine fibre has a repeated root.

For the global parametrization put $z=x/t$. Then $t=z^2-1$ and $x=z(z^2-1)$, so the two points above the node are $z=1$ and $z=-1$. Both have $dt/dz\ne0$. Compare [[08 - Arithmetic Geometry/Exercises/Exercise AG111 - Normalization of a Nodal Cubic|AG111]] and Harris's discussion of analytic branches [S14, Lecture 20, printed pp. 260–261, PDF pp. 275–276].

| Equation at the origin | Parameter on the smooth surface | Points above the origin | Local degrees of $t$ |
|---|---|---:|---|
| $x^2=t$ | $s=x$ | $1$ | $2$ |
| $x^2=t^3$ | $s=x/t$ extended across the cusp | $1$ | $2$ |
| $x^2=t^2(1+t)$ | $s=t$ on either branch | $2$ | $1,1$ |

In the first two rows a loop exchanges the sheets. In the third it fixes them both. The second row also shows why the smooth parameter can be invisible in the original coordinate ring.

In terms of [[08 - Arithmetic Geometry/Concepts/Valuations and Places#One centre and two branches|valuation rings centred at the node]], both branches send $t$ and $x$ to zero. They are distinguished by the residues $1$ and $-1$ of $x/t$.

### Three ways to build a compact surface

| Surface | Local charts | What the charts explain |
|---|---|---|
| Sphere $\mathbb P^1(\mathbb C)$ | $z$ and $w=1/z$ | $dz=-w^{-2}dw$ has a double pole at infinity. |
| [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies\|Complex torus]] $\mathbb C/\Lambda$ | Small disks in $\mathbb C$ related by translations | $dz$ descends to a nowhere vanishing differential although $z$ does not descend. |
| [[07 - Modular Forms/Concepts/Modular Curves and Moduli\|Modular curve]] $X(\Gamma)$ | Local rotation quotients and disks at the cusps | Invariant functions and differentials have to be regular in the quotient coordinate to be holomorphic there. |

### A torus, a cubic and a double cover

For a rank-two lattice $\Lambda\subset\mathbb C$, a closed fundamental parallelogram maps onto $E=\mathbb C/\Lambda$, proving compactness. Identifying opposite edges gives genus one [S7, §1.3, printed p. 25, PDF p. 40]. The even [[08 - Arithmetic Geometry/Concepts/Weierstrass Elliptic Functions|Weierstrass function]] $\wp_\Lambda$ has one double pole at the origin on $E$.

> [!abstract] Proposition 1.4.1(b)–(c) (Diamond–Shurman) — The Weierstrass cubic
> For a lattice $\Lambda$, put $x=\wp_\Lambda(z)$ and $y=\wp'_\Lambda(z)$. Then
> $$
> y^2=4x^3-g_2(\Lambda)x-g_3(\Lambda).
> $$
> The roots of the cubic on the right are the three distinct values of $\wp_\Lambda$ at the nonzero half-periods modulo $\Lambda$ [S7, printed pp. 32–33, PDF pp. 47–48].

**From the identity to an isomorphism.** The book sketches the proof. The book describes the bijection after the proposition. Here is the local check at infinity. Since $x$ has degree two and is even, a generic fibre consists of $z,-z$. The odd function $y$ distinguishes the two points whenever $y\ne0$. At each nonzero half-period $y=0$ and the pair has already coalesced. At the origin the expansions in Proposition 1.4.1(a) give
$$
[z^3\wp_\Lambda(z):z^3\wp'_\Lambda(z):z^3]\longrightarrow[0:-2:0].
$$
Thus the map extends holomorphically to the point at infinity. It is a bijection between compact Riemann surfaces, hence biholomorphic. Indeed a local degree greater than one would contradict injectivity nearby.

At each of the four fixed points $2z=0$ a centered coordinate $u$ changes to $-u$, and the quotient coordinate is $u^2$. Hence the cover has four simple ramification points, including the origin. The genus check gives $2g(E)-2=2(-2)+4=0$. On the cubic we have $dx/y=dz$ wherever $y\ne0$, so it extends across the branch points and infinity. This also explains why $x$ alone loses the sign of $z$.

## Theorems

### Artin's Plane Models

**When can the base coordinate serve as a chart?** Let $C$ be defined by an irreducible $f\in\mathbb C[t,x]$ of positive $x$-degree, and fix $\pi(t,x)=t$. The implicit function theorem tells us which coordinate is valid at a smooth point.

> [!abstract] Theorem A.4.3 (Artin) — Implicit function theorem for complex polynomials
> Let $f\in\mathbb C[t,x]$, $f(a,b)=0$ and $f_x(a,b)\ne0$. Near $t=a$ there is a unique continuous local solution $x=X(t)$ through $X(a)=b$ [S1, printed p. 520, PDF p. 532].

**Proof and holomorphic refinement.** Artin applies the real implicit function theorem to the real and imaginary parts of $f$. By Lemma A.4.2 their real Jacobian determinant in the two components of $x$ is $|f_x|^2>0$. The real theorem requires that the base point solve the equation. That hypothesis is missing from the printed Theorem A.4.1 [S1, printed p. 519, PDF p. 531] and is explicit in A.4.3. The real theorem gives a continuously differentiable solution here. To see the additional holomorphic conclusion, differentiate $f(t,X(t))=0$ with respect to $\bar t$. Then $f_x(t,X(t))\,\partial X/\partial\bar t=0$, so the Cauchy–Riemann equations hold after shrinking the disk. See the [[08 - Arithmetic Geometry/Concepts/Implicit Function Theorem for Complex Polynomials|implicit function theorem]] and Artin's Exercise A.15 ([[08 - Arithmetic Geometry/Exercises/Exercise AG16 - Smoothness of a Nonsingular Complex Plane Curve|AG16]]) for the real dimension of the resulting charts [S1, printed p. 522, PDF p. 534].

- If $f_x(a,b)\ne0$, solve for $x$ as a holomorphic function of $t$. The base parameter $t-a$ is already a coordinate on the curve.
- If $f_x(a,b)=0$ but $f_t(a,b)\ne0$, use $x-b$ as a coordinate. A root of multiplicity $e$ in $f(a,x)$ gives a zero of order $e$ in $t(x)-a$. Indeed $f(a,x)-f(t(x),x)$ is $(a-t(x))$ times a holomorphic unit with value $f_t(a,b)$. Thus the projection has [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#The Local Cycle Criterion|local degree]] $e$.
- If both partials vanish, the plane model is singular. The multiplicity of the specialized root alone does not determine how many points lie above it. Each branch needs its own parameter.

#### What the generic sheets tell us

> [!abstract] Theorem 11.9.16 (Artin) — Projection of an irreducible plane curve
> If $f\in\mathbb C[t,x]$ is irreducible and $\deg_x f=n>0$, projection onto $t$ makes its zero locus an $n$-sheeted branched covering of the complex plane in the sense of Definition 11.9.14 [S1, printed pp. 351–353, PDF pp. 363–365].

**Meaning of branched covering.** Artin allows a finite exceptional set $\Delta$ in the base. The fibres are finite, the source has no isolated points, and deleting $\Delta$ together with its full inverse image leaves an ordinary covering. The exceptional set can include extra values where the normalized map is unramified.

**Proof.** Write $f=a_n(t)x^n+\cdots+a_0(t)$. Outside the finite set
$$
S=\{a:a_n(a)=0\}\cup\pi\bigl(V(f,f_x)\bigr)
$$
the equation has $n$ distinct finite roots. Choose disjoint neighborhoods of these roots and a common small disk about the base value on which all $n$ implicit functions exist. They exhaust each fibre by the degree bound. Hence
$$
C^\circ=\pi^{-1}(\mathbb C\setminus S)\longrightarrow\mathbb C\setminus S
$$
is an ordinary $n$-sheeted covering. The finiteness of $S$ is proved below. No point $(a,b)$ of $C$ is isolated. Indeed $f(a,x)$ is a nonzero polynomial. On a small circle isolating its root $b$ the modulus has a positive minimum. For $t$ sufficiently near $a$, Rouché's theorem preserves the number of roots inside that circle, counted with multiplicity. This last argument supplies the no-isolated-points condition explicitly.

**A lost affine root.** For $tx^2-x+1=0$ only $x=1$ remains visible at $t=0$. In the chart $w=1/x$ the same equation becomes $t=w-w^2$. Now the fibre has two points, $w=0,1$, and $dt/dw=1-2w$ is nonzero at both. The missing root went to infinity in the $x$-coordinate. The actual finite branch value is $t=1/4$, where $w=1/2$. The polynomial map in $w$ also ramifies at infinity. This example separates the exceptional set of an equation from the branch set of a map.

#### Ring-Chapter Results Used for Riemann Surfaces

##### Why only finitely many fibres have to be removed

> [!abstract] Lemma 11.9.7 (Artin) — Vertical components
> For $f\in\mathbb C[t,x]$ and $a\in\mathbb C$, the line $t=a$ lies in $V(f)$ exactly when $f(a,x)$ is identically zero, equivalently when $t-a$ divides $f$ [S1, printed pp. 348–349, PDF pp. 360–361].

**Proof.** A polynomial in $x$ vanishing at every complex number is zero. The remainder on division by $t-a$ is $f(a,x)$. In particular an irreducible $f$ of positive $x$-degree cannot contain such a line.

> [!abstract] Proposition 11.9.9 (Artin) — Divisibility over the rational function field
> Let $h,g\in\mathbb C[t,x]$ be nonzero and suppose no $t-a$ divides $h$. If $h$ divides $g$ in $\mathbb C(t)[x]$, it already divides $g$ in $\mathbb C[t,x]$ [S1, printed p. 349, PDF p. 361].

**Proof.** Clear denominators to obtain $u(t)g=hq$ with $q\in\mathbb C[t,x]$. At any root $a$ of $u$, we have $h(a,x)\ne0$, so $q(a,x)=0$. By the lemma, cancel $t-a$ from $u$ and $q$. Repeat until $u$ is constant.

> [!abstract] Theorem 2.1 and Corollary 2.2 (Lang, IV §2) — Gauss’s lemma
> Over a [[02 - Ring Theory/Concepts/Unique Factorization Domains|unique factorization domain]], the content of a product is the product of the contents up to units. In particular a factorization of a primitive polynomial over the fraction field can be rescaled to one by primitive polynomials over the domain [S2, printed pp. 181–182, PDF pp. 196–197].

**Proof in the integral case.** Reduce two primitive factors modulo any prime element. Both reductions are nonzero, so their product remains nonzero in the polynomial ring over the residue domain. Thus the product is primitive. Taking out the two contents proves multiplicativity. Clearing denominators and removing contents now gives the factorization assertion. We will use [[02 - Ring Theory/Concepts/Irreducible Polynomials#Gauss's lemma and primitive polynomials|Gauss's lemma]] again when constructing a plane model.

> [!abstract] Theorem 11.9.10 (Artin) — Finite intersections
> Two nonzero polynomials in $\mathbb C[t,x]$ without a common nonconstant factor have only finitely many common zeros in $\mathbb C^2$ [S1, printed pp. 349–350, PDF pp. 361–362].

**Proof.** A common factor of positive $x$-degree over $\mathbb C(t)$ could be made primitive and would divide both polynomials by Proposition 11.9.9. Thus a Bézout identity over $\mathbb C(t)$ gives, after clearing denominators, $Af+Bg=d(t)\ne0$ with polynomial coefficients. Interchanging $x$ and $t$ gives the other coordinate bound. Every common zero lies in the resulting finite grid. See [[08 - Arithmetic Geometry/Concepts/Affine and Projective Varieties#Finite Intersections in the Affine Plane|finite intersections]].

**Return to the covering.** In characteristic zero $0\le\deg_x f_x<\deg_x f$, so irreducibility makes $f$ and $f_x$ coprime. The theorem bounds their common zeros. The leading coefficient has only finitely many zeros, which completes the proof that $S$ is finite.

> [!abstract] Theorem 11.9.1 (Artin) — Points and maximal ideals
> Let $I=(f_1,\ldots,f_r)\subseteq\mathbb C[x_1,\ldots,x_n]$. The maximal ideals of the quotient by $I$ correspond bijectively to common zeros of the $f_i$ in $\mathbb C^n$ [S1, printed p. 347, PDF p. 359].

**Proof.** Pull the maximal ideals back to the polynomial ring. By the [[02 - Ring Theory/Concepts/Hilbert Nullstellensatz#Artin's Ring-Chapter Results and Lang's Generalization|Nullstellensatz]] they are evaluation kernels. Containing $I$ is exactly the condition that the evaluation point annihilate all the $f_i$. At a node one maximal ideal still represents the intersection of two branches. Recovering both points requires a different ring inside the same function field.

### From a function field to a choice of projection

#### Why one equation suffices

> [!abstract] Proposition — Plane model over a chosen parameter (independent deduction)
> If $K/\mathbb C$ is finitely generated of transcendence degree one and $t\in K\setminus\mathbb C$, then $K/\mathbb C(t)$ is finite separable. There is an irreducible $f\in\mathbb C[t,x]$ of $x$-degree $[K:\mathbb C(t)]$ whose plane curve has function field $K$, with the given $t$ as projection.

**First step.** Let $K/\mathbb C$ be a finitely generated [[03 - Field Theory/Concepts/Function Fields|function field]] of [[03 - Field Theory/Concepts/Transcendence Bases and Transcendence Degree|transcendence degree]] one. Choose any $t\in K\setminus\mathbb C$. Since $\mathbb C$ is algebraically closed, $t$ is transcendental. Then $\{t\}$ is a transcendence basis. Each of the finitely many remaining generators is algebraic over $F=\mathbb C(t)$, so $[K:F]$ is finite [Lang, S2, VIII §1, Theorem 1.1 on finite transcendence bases, printed pp. 356–357, PDF pp. 371–372, and XII §4, unnumbered example, printed pp. 485–486, PDF pp. 500–501]. Characteristic zero gives [[03 - Field Theory/Concepts/Separable Extensions|separability]].

> [!abstract] Theorem 4.6 (Lang, V §4) — Primitive element theorem
> A finite field extension is simple if and only if it has only finitely many intermediate fields. In particular every finite separable extension is simple [S2, printed pp. 243–244, PDF pp. 258–259].

**Proof of the case used here.** For the [[03 - Field Theory/Concepts/Primitive Elements#Primitive Element Theorem|primitive element theorem]] over $F=\mathbb C(t)$, suppose $K=F(a,b)$ and list its $n=[K:F]$ distinct $F$-embeddings into an algebraic closure. Equality
$$
\sigma_i(a)+c\,\sigma_i(b)=\sigma_j(a)+c\,\sigma_j(b)
$$
excludes at most one $c\in\mathbb C$, since the embeddings cannot agree on both generators. Avoid the finitely many bad values. Then $x=a+cb$ has $n$ distinct images, so $[F(x):F]=n$ and $K=F(x)$. Repeat for more generators.

**Finish the plane model.** Clear denominators in the minimal polynomial of $x$ and remove its content. The result is an irreducible $f(t,x)$ with fraction field $K$. Replacing $x$ by another primitive element gives rational expressions in both directions over $F$. Away from their poles these give inverse maps over the same $t$-line [Artin, S1, Prop. 15.9.5, printed p. 465, PDF p. 477]. On the smooth projective models the maps extend uniquely [Hartshorne, S15, I §6, Prop. 6.8, printed pp. 43–44, PDF pp. 58–59]. This changes the generator over $F$ while keeping the base function $t$ fixed.

> [!abstract] Corollary 4.4 and Proposition 4.8 (Lang, VIII §4) — Separating parameters
> Every extension of a perfect field is separable in the sense of field extensions of arbitrary transcendence degree. For a finitely generated separable extension one can choose a transcendence basis from a generating set so that the extension of the corresponding rational function field is finite separable [S2, printed pp. 363–365, PDF pp. 378–380].

**Why the choice matters.** In characteristic $p>0$, even over a perfect field $k$ the parameter $t=z^p$ gives the [[03 - Field Theory/Concepts/Purely Inseparable Extensions|purely inseparable]] extension $k(z)/k(t)$, with a single geometric root of multiplicity $p$. Taking $z$ instead gives degree one. The general existence result is imported here.

#### Changing the parameter changes the covering

> [!abstract] Theorem 2.1 (Lang, VIII §2) — Noether normalization in transcendence degree one
> Let $A$ be a finitely generated domain over a field $k$ with $\operatorname{trdeg}_k\operatorname{Frac}(A)=1$. There exists a transcendental $t\in A$ such that $A$ is integral over $k[t]$ [S2, printed pp. 357–358, PDF pp. 372–373].

**Consequence.** Use Lang's existence theorem. Choose finitely many algebra generators of $A$ over $k[t]$. Their monic equations reduce high powers, so the finitely many products of lower powers span $A$ as a $k[t]$-module. Thus the resulting projection is finite.

On $\mathbb C^\times$ the [[02 - Ring Theory/Concepts/Localization and Laurent Polynomials|Laurent polynomial ring]] $A=\mathbb C[z,z^{-1}]$ has fraction field $\mathbb C(z)$. The parameter $z$ gives a map to the affine line that misses $0$. The parameter $t=z+z^{-1}$ gives
$$
z^2-tz+1=0,\qquad z^{-1}=t-z.
$$
Now $1,z$ generate $A$ as a $\mathbb C[t]$-module. The involution $z\mapsto z^{-1}$ fixes $t$ and is nontrivial, so the degree is exactly two. The finite branch values are $\pm2$. Both $0$ and $\infty$ on the completed $z$-sphere are simple poles of $t$.

The contrast is visible in two calculations. For the projection $z$, the fibre at $0$ is empty, so this map cannot be finite and dominant. For $t=z+z^{-1}$ one has $dt/dz=1-z^{-2}$, giving the two critical points $z=\pm1$. The new projection changes the degree as well as the branch locus.

Both $z^2$ and $z+z^{-1}$ have degree two. To decide whether they determine the same subfield of $\mathbb C(z)$, test which substitutions fix each parameter. The [[03 - Field Theory/Concepts/Function Fields#Keep the field and change the map|comparison of the two projections]] also explains how to distinguish changing a generator of one rational subfield from choosing a different subfield.

**Noether normalization** selects the base polynomial subring. **Normalization of a curve** replaces a coordinate ring by its [[02 - Ring Theory/Concepts/Integral Ring Extensions and Integrally Closed Domains|integral closure]] in the same fraction field. The Laurent ring above is already integrally closed. For a singular curve, normalization can separate several branches over one plane point.

### Recovering a point from its order of vanishing

#### From a smooth point to a valuation

> [!abstract] Propositions 7.2.3 and 7.2.4 (Diamond–Shurman) — Local parameters and orders
> At a nonsingular point $P$ of an algebraic curve over $\mathbb C$, the maximal ideal of the local ring is principal (7.2.3). On a nonsingular curve its order function takes every integer value on nonzero rational functions and satisfies (7.2.4)
> $$
> v_P(fg)=v_P(f)+v_P(g),\qquad v_P(f+g)\ge\min\{v_P(f),v_P(g)\},
> $$
> with equality in the second formula when the orders differ [S7, printed pp. 264–265, PDF pp. 277–278].

> [!abstract] Exercise 19 (Lang, XII) — A smooth point determines a valuation
> Suppose $K=k(t,x)$ has transcendence degree one with irreducible relation $f(t,x)=0$. If $(a,b)\in k^2$, $f(a,b)=0$ and $f_x(a,b)\ne0$, there is a unique valuation ring containing $k$ centered at $(a,b)$. Its residue field is $k$ and $t-a$ generates its maximal ideal [S2, printed p. 498, PDF p. 513].

**Independent proof for a plane chart.** At a smooth point $P=(a,b)$ with $f_x(P)\ne0$, the implicit function theorem made $t-a$ a coordinate. The algebra behind this assertion also works over fields without analytic disks. In the [[02 - Ring Theory/Concepts/Local Rings|local ring]] $A=\mathcal O_{C,P}$ write
$$
f(t,x)=(t-a)G(t,x)+(x-b)H(t,x),\qquad H(a,b)=f_x(a,b)\ne0.
$$
Since $H$ is a unit in $A$, the equation gives $x-b=-(t-a)G/H$. Thus $s=t-a$ generates the maximal ideal, and evaluation at $(a,b)$ gives residue field $k$. Repeatedly divide a nonzero nonunit by $s$. Each division strictly enlarges the principal ideal generated by the quotient, so the Noetherian property forces termination. Every nonzero element of the fraction field has a unique expression $s^m u$ with $u\in A^\times$ and $m\in\mathbb Z$. The exponent defines the order, and the positive orders recover the maximal ideal.
$$
v_P(s^m u)=m,\qquad
A=\{h\in K:v_P(h)\ge0\},\qquad
\mathfrak m_P=\{h:v_P(h)>0\},
$$
where $v_P(0)=+\infty$. This makes $A$ a **discrete valuation ring**. Any valuation ring of $K$ centered at this point contains the units of $A$ and assigns $s$ positive value. Its elements therefore have exactly the same nonnegative exponents. This proves uniqueness.

The product rule follows from multiplying the two unit factorizations. For a sum, factor out the lower power of $s$. If the exponents differ, the remaining sum has nonzero residue and is a unit. When they agree the leading residues can cancel. Every integer occurs on a power of $s$.

For instance, on $y^2=4x^3-4x$ near $(0,0)$ one has $x=y^2/(4x^2-4)$. The denominator is a unit there, hence $y$ is a uniformizer and $x$ has order two. Globally $y$ also vanishes at $(1,0)$ and $(-1,0)$. A local parameter need not cut out its point globally [Diamond–Shurman, S7, §7.2, printed pp. 264–265, PDF pp. 277–278]. Verification of the valuation laws of Proposition 7.2.4 is assigned in Exercise 7.2.6, [[02 - Ring Theory/Exercises/Exercise R442 - Valuations at Nonsingular Curve Points|R442]] [S7, printed p. 270, PDF p. 283].

#### From a valuation to a smooth chart

> [!abstract] Exercise 18 (Lang, XII) — Local uniformization at a rational place
> Let $K/k$ be finitely generated of transcendence degree one. Let a discrete valuation ring of $K$ containing $k$ have residue field $k$ and uniformizer $s$, with $K/k(s)$ separable. There is a generator $K=k(s,y)$ with $y$ regular at the place whose primitive equation $g(s,Y)=0$ satisfies $g_Y(0,\bar y)\ne0$ [S2, printed p. 498, PDF p. 513].

**Independent proof following the hint.** The idea is to distinguish conjugates by the first coefficients at which they differ. If $K=k(s)$, use $y=0$ with equation $Y=0$. Otherwise choose a primitive generator $z$ and multiply it by a common denominator of its monic equation to make it integral over $k[s]$. Extend the valuation to a normal closure, with $v(s)=1$. For the conjugates $z=z_1,z_2,\ldots,z_n$, take an integer $r$ larger than every $v(z_i-z_1)$ for $i>1$. Successively subtract the residue in $k$ and divide by $s$ to obtain the expansion $P_r(s)$ of $z_1$ through degree $r$ and set
$$
y_i=\frac{z_i-P_r(s)}{s^r}.
$$
Since $v(z_1-P_r(s))>r$, the valuation inequality gives $v(y_1)>0$ and $v(y_i)=v(z_i-z_1)-r<0$ for $i>1$. We still have $K=k(s,y_1)$ because $z=P_r(s)+s^r y_1$. Write the primitive equation as
$$
g(s,Y)=c\,(Y-y_1)\prod_{i>1}(1-Y/y_i).
$$
The product including $Y-y_1$ reduces to $Y$, so its linear coefficient is a unit. The coefficients of $g$ are integral, forcing $v(c)\ge0$. If $v(c)>0$, every coefficient would vanish at $s=0$, contradicting primitivity. Hence $g(0,Y)$ is a nonzero multiple of $Y$ and $g_Y(0,0)\ne0$. This is the construction behind Lang's hint. The full argument is in [[08 - Arithmetic Geometry/Exercises/Exercise AG23 - Local Uniformization at a Rational Place|AG23]]. In the earlier nodal example the simpler choice $z=x/t$ already separates the two branches by their residues $+1$ and $-1$, as in [[08 - Arithmetic Geometry/Exercises/Exercise AG111 - Normalization of a Nodal Cubic|AG111]].

**What changed?** If the original projection has index $e>1$, its base parameter has order $e$ upstairs and cannot be a uniformizer. A new equation can make the branch smooth while the original projection remains ramified.

> [!note] Lang's exercise references
> The smooth-point argument appears in [[08 - Arithmetic Geometry/Exercises/Exercise AG24 - A Smooth Point Determines a Unique Valuation|AG24]]. Lang XII, Exercise 19 calls it the converse of Exercise 17. The relevant local uniformization problem is Exercise 18 [S2, printed p. 498, PDF p. 513]. Both are exercises. The arguments above expand them independently.

#### Recovering a complete fibre

> [!abstract] Proposition 4.8 and Corollaries 4.9–4.10 (Lang, XII §4) — Extending a valuation
> Let $K/F$ be a finite extension and let $B$ be the integral closure in $K$ of the valuation ring at a place $Q$ of $F$. For an extension $P$ of $Q$ the valuation ring is $B_{\mathfrak p}$, where $\mathfrak p$ is the contraction of its maximal ideal. There are finitely many extensions, and in the Galois case they are conjugate [S2, printed pp. 484–485, PDF pp. 499–500].

> [!abstract] Corollary 6.3 (Lang, XII §6) — Degree formula, separable case
> For a finite separable extension $K/F$ and a discrete valuation $Q$ on $F$, let $e_P$ and $\kappa(P)$ denote the index and residue field at an extension $P$. Then
> $$
> [K:F]=\sum_{P\mid Q}e_P[\kappa(P):\kappa(Q)].
> $$

**How to use the two results.** The localization theorem is imported. The [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Which zeros of the discriminant are genuine branch values?|proof of the degree formula by completion]] reduces it to Lang's Proposition 6.1 [S2, printed pp. 490–491, PDF pp. 505–506]. The [[08 - Arithmetic Geometry/Concepts/Valuations and Places#Counting the places above one place|filtration by powers of the maximal ideal]] gives a second way to see where the residue degree enters.

Fix the original function $t$ again. At $Q=a$ on the base take $v=t-a$, and at $Q=\infty$ take $v=1/t$. The [[08 - Arithmetic Geometry/Concepts/Valuations and Places#Places|places]] above $Q$ are found by extending the order at $Q$ to $K$. For complex function fields all valuations here are trivial on $\mathbb C$.

1. Form the integral closure $B$ of the base local ring $\mathcal O_{\mathbb P^1,Q}$ in $K$.
2. For each maximal ideal $\mathfrak p$ of $B$ above $(v)$, the localization $B_{\mathfrak p}$ is the valuation ring of one point $P$ on the smooth model. Its uniformizer $s$ gives $v=s^{e_P}u$ with $u$ a unit.
3. Count the points with multiplicity. Over $\mathbb C$ every residue degree equals one, so $\sum_{P\mid Q}e_P=[K:\mathbb C(t)]$. For $tx^2-x+1=0$ at $t=0$ the single visible point has index one. The second point, at $w=1/x=0$, restores the missing unit in the degree count.

> [!warning] Which ideal contracts to the base?
> In the example on $k(t)$, Lang prints $\mathfrak o\cap k[t]$ where the argument requires $\mathfrak m\cap k[t]$ [S2, printed p. 486, PDF p. 501]. If $t\in\mathfrak o$, the first intersection is all of $k[t]$. The second must be nonzero for a nontrivial valuation trivial on $k$, since otherwise every nonzero polynomial would be a unit. This gives the finite places. If $t$ has a pole, use $1/t$ instead. See [[03 - Field Theory/Exercises/Exercise F131 - Valuations of a Rational Function Field and the Constant Field Condition|F131]] for the role of the constant field in Neukirch's exercise [S4, II §3, Ex. 3, printed p. 123, PDF p. 142].

### Function Fields and Compactness

Starting with an equation, we have seen how to recover its local branches. Conversely, does a compact Riemann surface always admit an algebraic equation, and can we reconstruct the surface from its functions?

#### Why a compact surface has enough meromorphic functions

On a connected compact $X$ every holomorphic function $X\to\mathbb C$ is constant by the maximum modulus principle. How many poles must we allow to obtain a nonconstant function?

> [!abstract] Theorem 3.4.1 (Diamond–Shurman) — Riemann–Roch
> Let $X$ be a compact Riemann surface of genus $g$ with canonical divisor $K_X$. For any divisor $D$, put $L(D)=\{0\}\cup\{f\in\mathcal M(X)^\times:\operatorname{div}(f)+D\ge0\}$ and $\ell(D)=\dim_{\mathbb C}L(D)$. Then
> $$
> \ell(D)=\deg D+1-g+\ell(K_X-D).
> $$

**Proof status.** Diamond–Shurman state the [[08 - Arithmetic Geometry/Concepts/Divisors and Riemann-Roch on Compact Curves|Riemann–Roch theorem]] without proof [S7, printed p. 84, PDF p. 98]. The following deductions use it as an input.

> [!abstract] Corollary 3.4.2 (Diamond–Shurman) — Canonical dimension and degree
> For a canonical divisor $K_X$ on a compact Riemann surface of genus $g$, one has $\ell(K_X)=g$ and $\deg K_X=2g-2$ [S7, printed pp. 84–85, PDF pp. 98–99].

**Proof.** Set $D=0$ and use $\ell(0)=1$ to get $\ell(K_X)=g$. Set $D=K_X$ to obtain $g=\deg K_X+2-g$. If $\eta$ has divisor $K_X$, multiplication by $\eta$ identifies $L(K_X)$ with the holomorphic differentials. The inverse divides a holomorphic differential by $\eta$. Compare Exercise 3.4.3 for modular curves, [[08 - Arithmetic Geometry/Exercises/Exercise AG81 - Holomorphic Differentials and a Canonical Riemann Roch Space|AG81]].

**Construct a projection.** Choose $P\in X$ and take $D=(g+1)P$. Then $\ell(D)\ge2$, so there is a nonconstant meromorphic function $t$ with a pole of order at most $g+1$ at $P$ and no other poles. At a pole use the coordinate $1/t$ on the target. The resulting holomorphic map $t:X\to\mathbb P^1$ has open image by the open mapping theorem and closed image by compactness, hence is onto. Its fibres are discrete and compact, hence finite.

#### Smooth projective models and the direction of maps

> [!abstract] Theorem 3.1 (Hartshorne, Appendix B §3) — Riemann’s theorem
> Every compact complex manifold of dimension one is projective algebraic. In particular, each connected compact Riemann surface is the analytification of a smooth projective complex curve [S15, printed pp. 441–442, PDF pp. 456–457].

**Proof outline.** The meromorphic function just constructed gives a finite analytic map to the projective line. Hartshorne's outline uses the following algebraization result for that map. Its general proof is imported.

> [!abstract] Theorem 3.2 (Hartshorne, Appendix B §3) — Generalized Riemann existence
> Let $Y$ be a normal scheme of finite type over $\mathbb C$. A finite analytic map $X'\to Y^{\mathrm{an}}$ from a normal complex analytic space comes from a finite morphism $X\to Y$ with $X$ normal, uniquely up to isomorphism over $Y$ with the given analytic identification [S15, printed p. 442, PDF p. 457].

**Application.** Here $Y=\mathbb P^1_{\mathbb C}$. Properness and finite fibres give finiteness of the analytic map. The resulting finite algebraic cover is projective and its normal curve is smooth. On a projective curve, the identification of meromorphic functions with rational functions is a separate comparison result [S15, Appendix B §3, discussion after Proposition 3.3, printed p. 442, PDF p. 457]. Diamond–Shurman use this comparison at the start of §7.3 [S7, printed p. 272, PDF p. 285]. The finite map here can be branched. The [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Finite étale covers and inertia|finite étale comparison]] applies on the complement of the branch locus.

> [!abstract] Theorem 6.9 (Hartshorne, I §6) — Curves from fields
> For a finitely generated field $K/\mathbb C$ of transcendence degree one, the abstract curve $C_K$ whose points are the discrete valuation rings of $K$ containing $\mathbb C$ is a nonsingular projective curve [S15, printed pp. 42–45, PDF pp. 57–60].

> [!abstract] Corollary 6.12 (Hartshorne, I §6) — Direction of maps
> Over $\mathbb C$ the function-field functor gives a contravariant equivalence between nonsingular projective curves with nonconstant morphisms and finitely generated fields of transcendence degree one with $\mathbb C$-embeddings [S15, printed pp. 45–46, PDF pp. 60–61].

**Proof status and construction.** Hartshorne proves the valuation-ring construction. Corollaries 6.10–6.11 give the completion of a nonsingular quasi-projective curve and a nonsingular projective model of an arbitrary integral curve. For a plane equation, one can also take its [[08 - Arithmetic Geometry/Concepts/Affine and Projective Varieties|projective closure]] and normalize at all singular points, including those at infinity.

The [[03 - Field Theory/Concepts/Function Fields#From a field to a curve and back|extension argument in valuation coordinates]] explains why a field isomorphism gives an isomorphism of the completed nonsingular curves. On the original plane models the [[03 - Field Theory/Concepts/Function Fields#A parabola and a cusp|fraction $y/t$ at a cusp]] shows exactly where regularity can fail.

> [!abstract] Theorems 7.2.5 and 7.2.6 (Diamond–Shurman) — Curves and fields over the complex numbers
> Up to isomorphism over $\mathbb C$, nonsingular projective curves correspond to one-variable function fields over $\mathbb C$ (7.2.5). For such curves $C,D$, pullback gives a bijection between nonconstant morphisms $C\to D$ and $\mathbb C$-embeddings $\mathbb C(D)\hookrightarrow\mathbb C(C)$ (7.2.6) [S7, printed pp. 268–270, PDF pp. 281–283].

**Why the arrow reverses.** A function $h$ on $D$ becomes $h\circ\pi$ on $C$. Conversely, the image of a field embedding specifies rational coordinate functions, hence a rational map. To see why it has no missing points on a smooth projective model, use the following extension property.

> [!abstract] Proposition 6.8 (Hartshorne, I §6) — Extension across a point
> If $P$ lies on a nonsingular curve $C$ and $Z$ is projective, a morphism $C\setminus\{P\}\to Z$ extends uniquely to $C$ [S15, printed pp. 43–44, PDF pp. 58–59].

**Proof.** In projective coordinates, divide all components by one of minimal order at $P$. The ratios belong to the local ring and one equals $1$. The equations of $Z$ continue to hold because they hold on a dense open set. Separatedness gives uniqueness. Applying this to a map and its rational inverse shows why birationally equivalent smooth projective curves are isomorphic.

Over $\mathbb C$ there are three corresponding objects.

| Analytic | Algebraic | Field |
|---|---|---|
| Connected compact Riemann surface $X$ | Smooth projective integral curve $C$ with $C^{\rm an}\simeq X$ | $\mathcal M(X)\simeq\mathbb C(C)$, finitely generated of transcendence degree one |
| Point $P$ with a local parameter | Local ring $\mathcal O_{C,P}$ | The discrete valuation ring of rational functions of nonnegative order at $P$ |
| Nonconstant holomorphic map $X\to Y$ | Nonconstant morphism $C\to D$ | Embedding $\mathbb C(D)\hookrightarrow\mathbb C(C)$ by pullback |

The local ring in the second row is **algebraic**. The ring of all holomorphic germs is larger. For example, $e^z$ is a holomorphic germ at $0$ on the sphere, but it cannot agree there with a rational function, since continuation would give an essential singularity at infinity.

> [!warning] What can go wrong on a noncompact surface
> For an arbitrary holomorphic map from a punctured disk the extension property fails. The map $e^{1/z}$ approaches $\infty$ and $0$ along opposite real rays, so it has no continuous extension even to the sphere.
>
> Already $\mathcal M(\mathbb C)$ contains $z$ and $e^z$, algebraically independent over $\mathbb C$. In a putative relation $\sum_{j=0}^m p_j(z)e^{jz}=0$ with $p_m\ne0$, divide by $e^{mz}$ and let real $z\to+\infty$. All lower terms tend to zero, forcing the nonzero polynomial $p_m$ to tend to zero. Thus the analytic field in Lang XII, Exercise 20 [S2, printed pp. 498–499, PDF pp. 513–514] ([[08 - Arithmetic Geometry/Exercises/Exercise AG25 - Discrete Valuations of Meromorphic Function Fields|AG25]]) can exceed the class of one-variable algebraic [[03 - Field Theory/Concepts/Function Fields|function fields]].

#### From a meromorphic function to a finite extension

> [!abstract] Proposition 6.8 (Hartshorne, II §6) — Finiteness
> A nonconstant morphism from a complete nonsingular curve to a curve is finite and surjective [S15, printed p. 137, PDF p. 152].

> [!abstract] Proposition 6.9 (Hartshorne, II §6) — Degree of a pullback
> For a finite nonconstant morphism $\pi:C\to D$ of nonsingular complex curves of degree $n=[\mathbb C(C):\pi^*\mathbb C(D)]$, the pullback of a divisor $A$ has degree $n\deg A$ [S15, printed pp. 137–138, PDF pp. 152–153].

**Proof of the degree formula.** It suffices to take $A=Q$ a single point. Over the local ring at $Q$, the finite algebra of the cover is torsion-free, hence free of rank equal to the field degree. Modulo a target parameter its dimension is that rank. Splitting the fibre into local factors gives the same dimension as $\sum e_P$, since each factor has length $e_P$ and residue field $\mathbb C$. For a nonconstant meromorphic function $t$ on a compact surface, the algebraic model is complete, so Proposition 6.8 gives finiteness. Apply the degree formula with $Q=\infty$. Since $\operatorname{ord}_P(1/t)=-\operatorname{ord}_P(t)$, the [[03 - Field Theory/Concepts/Degree of Extension|field degree]] is
$$
[\mathcal M(X):\mathbb C(t)]=\deg(t)=\sum_{P\text{ a pole of }t}-\operatorname{ord}_P(t).
$$

A degree-one map has one point of index one in each fibre, hence a holomorphic inverse. This recovers the obstruction for positive genus in [[08 - Arithmetic Geometry/Exercises/Exercise AG92 - Degree One Meromorphic Functions and Genus|AG92]] and shows that a compact surface of genus zero is a sphere by the preceding pole bound.

#### A genus-two curve and its holomorphic differentials

The smooth completion of $y^2=x^5-1$ gives a double cover of the sphere. Each fifth root of unity $a$ is a simple zero of $x^5-1$. Near $(a,0)$ the parameter is $y$ and $x-a$ has order two. The five visible branch values cannot be the full list, since five transpositions would have odd product.

To find the missing point, use $u=1/x$ and $v=y/x^3$. The second affine chart has equation
$$
v^2=u-u^6.
$$
Over $u=0$ there is one smooth point $P_\infty$, since the derivative of $u-u^6$ at zero is $1$. Its parameter is $v$ and $u$ has order two. Away from these six points the implicit function theorem gives two sheets locally. The [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Riemann–Hurwitz from the cycles|six transpositions]] give $2g-2=2(-2)+6=2$, hence $g=2$.

Now consider $\omega_0=dx/y$ and $\omega_1=x\,dx/y$. At a finite branch point, $2y\,dy=5x^4dx$ gives $\omega_0=2\,dy/(5x^4)$, which is regular and nonzero there. At infinity,
$$
\omega_0=-u\,\frac{du}{v},\qquad
\omega_1=-\frac{du}{v},\qquad
\frac{du}{v}=\frac{2\,dv}{1-6u^5}.
$$
The orders at $P_\infty$ are $2$ and $0$. Elsewhere on the affine part with $y\ne0$, $x$ is a local coordinate. Thus both forms are holomorphic, and $\operatorname{div}(\omega_0)=2P_\infty$ has degree $2g-2$. Their ratio is the nonconstant $x$, so they are linearly independent. The dimension calculation above shows they form a basis. This is an independent example of how a chart at infinity determines both genus and a space of differentials.

### A six-sheeted cover with two singular affine points

#### From square roots to arbitrary cyclic covers

For a quadratic extension $y^2=h(t)$, a zero or pole of odd order interchanges the two square roots. An even order gives two separate local branches after normalization. This is the local calculation behind Artin's quadratic case in [[08 - Arithmetic Geometry/Exercises/Exercise AG13 - Riemann Existence for Quadratic Extensions|AG13]] [S1, §15.9, Exercise 9.4, printed p. 475, PDF p. 487].

> [!abstract] Theorem 6.2 (Lang, VI §6) — Cyclic extensions and radicals
> Let $m\ge2$. Suppose $m$ is invertible in $F$ and $F$ contains a primitive $m$th root of unity. Every cyclic extension of degree $m$ is generated by an element $\alpha$ with $\alpha^m\in F^\times$. Conversely, adjoining an $m$th root $\alpha$ of any element of $F^\times$ gives a cyclic extension of degree $d\mid m$, with $\alpha^d\in F$ [S2, printed p. 289, PDF p. 304].

**Why the degree needs a check.** We use the existence direction of Lang's [[05 - Galois Theory/Concepts/Kummer Extensions#Cyclic extensions of composite degree|cyclic extension theorem]]. For the converse, $F(\alpha)$ contains all roots $\zeta\alpha$ and is separable. The map $\sigma\mapsto\sigma(\alpha)/\alpha$ embeds its Galois group into $\mu_m$. The image has order $d$, so every automorphism fixes $\alpha^d$. For instance a fourth root of $t^2$ over $\mathbb C(t)$ gives a degree-two extension.

> [!abstract] Proposition — One fibre of a cyclic cover (independent derivation)
> Suppose $Y^m-h(t)$ is irreducible over $\mathbb C(t)$ and let $\pi$ be the projection of its smooth projective model. At $Q\in\mathbb P^1$, set $a=\operatorname{ord}_Q h$, allowing $a<0$ at poles. Then
> $$
> d=\gcd(m,|a|),\qquad
> \#\pi^{-1}(Q)=d,\qquad e_P=m/d,\qquad
> \sum_{P\mid Q}(e_P-1)=m-d.
> $$
> For $a=0$ take $d=m$.

**Proof.** Write $h=v^a u(v)$ for a parameter $v$ at $Q$ with $u(0)\ne0$. A holomorphic $m$th root of the unit exists on a small disk. A positive loop about $Q$ therefore sends sheet $j$ to $j+a$ in $\mathbb Z/m\mathbb Z$. The orbit length is the least positive $e$ with $m\mid ea$. The shift has $d$ orbits of length $m/d$. Each orbit gives one disk after filling its center. Indeed, after dividing $y$ by a root of the unit, the equation factors as $d$ equations $Y^{m/d}=\xi v^{a/d}$ for $\xi^d=1$. The coprime exponents give a single branch for each factor. In its parameter $s$ the base coordinate is $v=s^{m/d}$ and $y$ is a unit times $s^{a/d}$. Negative exponents simply mean poles. This calculation combines the local power map with the [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Key Properties|cycle description of a fibre]].

#### Two identical specializations with different branches

The affine model has two singular points, over $0$ and $1$. The compact covering also ramifies at infinity. Consider
$$
y^6=t^2(t-1)^3.
$$
At both $t=0$ and $t=1$ the specialized equation is $y^6=0$. To find its smooth model, first construct the cubic
$$
E:\quad Y^2=X^3-1,\qquad t=X^3,\qquad y=XY.
$$
The substitution satisfies the original equation. Conversely the rational functions
$$
X=\frac{t(t-1)}{y^2},\qquad Y=\frac{y}{X}
$$
recover $X,Y$ on the open set $t(t-1)\ne0$. The degree of $\mathbb C(X)/\mathbb C(t)$ is three by [[02 - Ring Theory/Concepts/Irreducible Polynomials#Eisenstein's criterion|Eisenstein's criterion]] at $t$ for $Z^3-t$. The degree of $\mathbb C(X,Y)/\mathbb C(X)$ is two because $X^3-1$ has simple zeros and cannot be a square. Thus $y$ generates an extension of degree six, proving irreducibility.

This construction gives the normalization explicitly. Both $X$ and $Y$ are integral over $\mathbb C[t,y]$ inside the common field, since $X^3=t$ and $Y^2=t-1$. The affine cubic is nonsingular, so its coordinate ring is integrally closed by the local discrete valuation argument. An integral extension inside the same field with integrally closed target is the integral closure. The smooth projective cubic adds the point $O=[0:1:0]$.

| Base point | Order of $t^2(t-1)^3$ | Points on the cubic | Cycle lengths | Contribution |
|---|---:|---|---|---:|
| $0$ | $2$ | $(0,i)$ and $(0,-i)$ | $3,3$ | $4$ |
| $1$ | $3$ | $(\xi,0)$ for $\xi^3=1$ | $2,2,2$ | $3$ |
| $\infty$ | $-5$ | $O$ | $6$ | $5$ |

These counts can be read directly from the cubic. At $X=0$ the local coordinate is $X$ and $t=X^3$. At $Y=0$ the coordinate is $Y$ and $t-1=Y^2$. At $O$ use $u=X/Y$ and $w=1/Y$. The equation becomes $w(1+w^2)=u^3$, so $u$ is a parameter and $w$ has order three. Therefore $X=u/w$ has a double pole, and $t$ has a pole of order six.

The shifts $2,3,-5$ add to zero modulo six and generate the full cyclic group. The cover is connected. The [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Riemann–Hurwitz from the cycles|Riemann–Hurwitz formula]] gives
$$
2g(E)-2=6(-2)+4+3+5=0.
$$
The normalized curve has genus one. Compare the [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#The degree-six map from the lambda-line to the j-line|degree-six modular cover]]. Its first two cycle types agree with those here, but it has three double poles instead of one pole of order six. That reduces the contribution at infinity from five to three and the genus from one to zero.

The same [[08 - Arithmetic Geometry/Concepts/Elliptic Curves Arithmetic|elliptic curve]] also admits the degree-two projection $X$, with four branch values. The function field determines the smooth projective curve up to isomorphism. The rational subfield determines the projection up to a change of coordinate on the target. Specifying $t$ fixes that coordinate.

### What local information leaves undetermined

#### A double cover without branch points

> [!abstract] Proposition — The obstruction to a square root (independent derivation)
> Let $h\ne0$ be meromorphic on a compact Riemann surface $X$, with even order everywhere. Write $\operatorname{div}(h)=2D$. The normalized double cover $W^2=h$ is unramified. It is connected exactly when the class of $D$ is nonzero in $\operatorname{Pic}^0(X)$, in which case that class has order two.

**Proof.** Locally remove the even power of a parameter from $h$ and take the two square roots of the remaining unit. Thus every point has two distinct local lifts. Globally $h=g^2$ implies $D=\operatorname{div}(g)$. Conversely if $D=\operatorname{div}(g)$, then $h/g^2$ has zero divisor and is a nonzero constant by compactness, hence is a square over $\mathbb C$. The polynomial $W^2-h$ splits exactly in this case. Otherwise it gives a field and a connected cover. Since $2D$ is principal, the nonzero class has order two.

Over $\mathbb C(t)$ a nonzero rational function with even order everywhere is a square. Factor it into powers of $t-a$ and take a square root of its constant factor. In particular two quadratic extensions of the rational function field with the same branch values coincide up to isomorphism, since the quotient of their radicands has even orders.

Try the same reasoning on the cubic $E$ above. At $P=(1,0)$ the equation
$$
Y^2=(X-1)(X^2+X+1)
$$
shows that $X-1$ has a double zero. Its only pole is the double pole at $O$, so $\operatorname{div}(X-1)=2P-2O$. Compare the order calculation in [[02 - Ring Theory/Exercises/Exercise R445 - Quadratic Function Fields and Even Valuations|R445]] [S7, §7.3, Exercise 7.3.4(b), printed p. 279, PDF p. 292], where rational functions of the Weierstrass $x$-coordinate have even order at a branch point. A square root in $\mathbb C(E)$ would have divisor $P-O$, hence would define a degree-one map $E\to\mathbb P^1$. That would make $E$ a sphere, contradicting $g(E)=1$ as in [[08 - Arithmetic Geometry/Exercises/Exercise AG92 - Degree One Meromorphic Functions and Genus|AG92]].

Consequently the smooth projective curve with function field $\mathbb C(E)(W)$, where $Y^2=X^3-1$ and $W^2=X-1$, defines a **connected unramified double cover** of $E$. The field has degree two because $X-1$ is not a square. Locally, even at $P$ and $O$, dividing $W$ by the appropriate power of a uniformizer leaves the square root of a unit. Each point therefore has two unramified lifts. The obstruction is the nonzero class of $P-O$ of order two in the [[08 - Arithmetic Geometry/Concepts/Jacobians and Functorial Maps|degree-zero divisor class group]]. Topologically the monodromy occurs along a handle loop, invisible to small circles around points.

#### Beyond cyclic monodromy

> [!abstract] Theorem 15.9.4 (Artin) — Riemann existence
> Isomorphism classes of degree-$n$ extensions of $\mathbb C(t)$ correspond to isomorphism classes of connected $n$-sheeted branched coverings of the complex $t$-plane. Connectedness is tested after deleting the exceptional fibres. Isomorphisms are taken over the common complement of finitely many base values, with $t$ fixed [S1, printed p. 465, PDF p. 477].

**Proof status.** Artin omits the general proof. His Proposition 15.9.5 proves that a field isomorphism over $\mathbb C(t)$ gives a covering isomorphism after finite deletions. For the classification by simultaneous conjugacy and transitivity see [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Which permutations determine a connected cover?|the permutation formulation]] and Artin's Lemmas 15.9.9–15.9.11 [S1, printed p. 467, PDF p. 479].

For $x^3-3x+t=0$ the two finite branch values are $\pm2$. Each gives a transposition. The map $t=3x-x^3$ has a triple pole at infinity, so the product of the finite permutations is a three-cycle. They must be distinct, and they generate $S_3$. This is Artin's Example 15.9.14(b), with the [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Source Issues|printed coordinate correction]] [S1, printed pp. 469–470, PDF pp. 481–482]. The degree-three cover has a degree-six Galois closure. In this example the group generated by continuation acts on three sheets, while the cyclic example above has six sheets and is already Galois.

Lang reverses the construction. If a finite group $G$ is generated by $r$ elements, the sphere minus $r+1$ points has a free fundamental group on $r$ generators. Map them onto the chosen generators of $G$. The last loop maps to the inverse product. The kernel gives a connected regular cover with group $G$. Completing the cover and applying Riemann existence produces a Galois extension of $\mathbb C(t)$ with group $G$ [S2, VI §2, Example 9, printed pp. 275–276, PDF pp. 290–291]. The [[08 - Arithmetic Geometry/Concepts/Inverse Galois Problem|descent to a rational base field]] requires further arguments.

For a new equation, first fix the projected function. Find the generic degree, examine every exceptional value including infinity on the smooth model, and check the sum of local degrees. To recover the global cover, keep all the continuation permutations in a common labeling, including the handle loops when the base has positive genus.

### How a modular curve acquires its charts

The same local power maps occur when a surface is built as a quotient. This time the initial data are a group and its stabilizers.

> [!abstract] Proposition 2.2.2 (Diamond–Shurman) — Interior stabilizers
> For a congruence subgroup $\Gamma\le\mathrm{SL}_2(\mathbb Z)$, the stabilizer of a point of the upper half-plane is finite cyclic [S7, printed p. 48, PDF p. 63].

> [!abstract] Proposition 2.4.2 (Diamond–Shurman) — Compactification
> For a congruence subgroup $\Gamma$, the quotient $X(\Gamma)$ obtained by adjoining the cusp orbits to $Y(\Gamma)$ is Hausdorff, connected and compact [S7, printed pp. 58–59, PDF pp. 73–74].

**From topology to complex coordinates.** The stabilizer assertion is proved in Corollary 2.3.5 [S7, printed p. 56, PDF p. 71]. The book gives the compactification argument with some checks left to Exercises 2.4.2–2.4.3. The complex charts are constructed separately.

For a [[07 - Modular Forms/Concepts/Congruence Subgroups|congruence subgroup]] $\Gamma$ of $SL_2(\mathbb Z)$ let $Y(\Gamma)=\Gamma\backslash\mathcal H$, where $\mathcal H$ is the upper half-plane. Two distinct local identifications produce the [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|quotient charts]].

- At $\tau_0\in\mathcal H$ set $u=(\tau-\tau_0)/(\tau-\overline{\tau_0})$. The stabilizer modulo elements acting trivially is cyclic of order $h$ and acts by rotations. The coordinate on the quotient is $w=u^h$. For example $\tau\mapsto-1/\tau$ sends $u$ to $-u$ at $\tau_0=i$, so the full modular group gives $w=u^2$ there.
- For a cusp $s\in\mathbb P^1(\mathbb Q)$ choose $\delta\in SL_2(\mathbb Z)$ with $\delta s=\infty$. In $z=\delta\tau$ the effective stabilizer acts by translations by multiples of the width $b$. Thus $q_s=\exp(2\pi i z/b)$ identifies the quotient of a high half-plane with a punctured disk. Adjoining $q_s=0$ fills in one point per cusp orbit and yields the compact $X(\Gamma)$.

An elliptic point is already a smooth point of the quotient. A modular cusp is a smooth point added in forming its compactification. The singular **plane cusp** in the opening examples has a different meaning. These charts follow [S7, §§2.2, 2.4, printed pp. 49–50, 59–62, PDF pp. 64–65, 74–77]. See Exercises 2.2.5 and 2.4.5 [S7, printed pp. 52, 62, PDF pp. 67, 77], [[07 - Modular Forms/Exercises/Exercise MF37 - Homeomorphism of the Elliptic Quotient Chart|MF37]] and [[07 - Modular Forms/Exercises/Exercise MF38 - The Cusp Coordinate Is a Homeomorphism|MF38]] for the homeomorphism checks.

#### Why weight two gives holomorphic differentials

> [!abstract] Theorem 3.3.1 (Diamond–Shurman) — Meromorphic differentials
> For a congruence subgroup $\Gamma$ and positive even $k$, meromorphic automorphic forms of weight $k$ correspond to meromorphic $(k/2)$-differentials on $X(\Gamma)$. Upstairs the correspondence sends $f$ to $f(\tau)(d\tau)^{k/2}$ [S7, printed pp. 81–82, PDF pp. 95–96].

**Proof status.** The book proves the meromorphic correspondence. For weight two one must still check regularity at elliptic points and cusps. This is the content of Exercise 3.3.6, using the local coordinates in (3.6) and (3.7).

> [!abstract] Exercise 3.3.6 (Diamond–Shurman) — The holomorphic weight-two case
> For every congruence subgroup $\Gamma$, the map $f\mapsto f(\tau)\,d\tau$ identifies weight-two cusp forms with holomorphic differentials. Including the dimension consequence of Corollary 3.4.2, we have
> $$
> S_2(\Gamma)\simeq H^0(X(\Gamma),\Omega^1),\qquad
> \dim S_2(\Gamma)=g(X(\Gamma)).
> $$

**Independent proof.** For a [[07 - Modular Forms/Concepts/Modular Forms Definition|modular form]] $f$ of weight two, the factor $(c\tau+d)^2$ cancels the derivative of $\gamma\tau$ for $\gamma\in\Gamma$. Hence $f(\tau)\,d\tau$ is invariant. Two local checks determine when it descends holomorphically.

1. At an elliptic point write the differential as $F(u)\,du$. Under $u\mapsto\zeta u$ with $\zeta$ of order $h$, invariance forces each nonzero Taylor term $u^m\,du$ to satisfy $h\mid m+1$. Thus $m=hr-1$ with $r\ge1$ and $u^m\,du=w^{r-1}\,dw/h$. Every such term descends holomorphically.
2. At a cusp write $(f|_2\delta^{-1})(z)=\sum_{n\ge0}a_nq_s^n$. Since $dq_s=(2\pi i/b)q_s\,dz$, we have
   $$
   f(\tau)\,d\tau=\frac{b}{2\pi i}\sum_{n\ge0}a_nq_s^{n-1}\,dq_s.
   $$
   The sole possible pole comes from $a_0$. It disappears precisely when the constant term vanishes.

Conversely, pulling back a holomorphic differential yields an invariant differential whose coefficient transforms with weight two. In the cusp coordinate a regular coefficient of $dq_s$ becomes a multiple of $q_s$ in front of $dz$, so its constant Fourier coefficient vanishes. Thus the pulled-back form is a [[07 - Modular Forms/Concepts/Cusp Forms|cusp form]]. The dimension follows from Corollary 3.4.2 and the canonical-space identification. Exercise 3.3.6 also asks about vanishing at elliptic points [S7, printed p. 83, PDF p. 97]. The first calculation forces $m\ge h-1>0$ whenever $h>1$. See [[08 - Arithmetic Geometry/Exercises/Exercise AG78 - Weight Two Cusp Forms and Holomorphic Differentials|AG78]].

## Related Concepts

- [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy|Branch Points and Monodromy]] — Computing branch permutations, counting genus from cycles and distinguishing deck transformations from monodromy.
- **Plane equations.** [[08 - Arithmetic Geometry/Concepts/Implicit Function Theorem for Complex Polynomials|Implicit Function Theorem for Complex Polynomials]], [[08 - Arithmetic Geometry/Concepts/Algebraic Varieties|Algebraic Varieties]], [[08 - Arithmetic Geometry/Concepts/Affine and Projective Varieties|Affine and Projective Varieties]], [[02 - Ring Theory/Concepts/Irreducible Polynomials|Irreducible Polynomials]], [[02 - Ring Theory/Concepts/Hilbert Nullstellensatz|Hilbert Nullstellensatz]].
- [[03 - Field Theory/Concepts/Function Fields|Function Fields]] — Choose a separating parameter, compare plane models and recover the complete curve from its valuation rings.
- **Fields and projections.** [[03 - Field Theory/Concepts/Transcendence Bases and Transcendence Degree|Transcendence Bases and Transcendence Degree]], [[03 - Field Theory/Concepts/Primitive Elements|Primitive Elements]], [[05 - Galois Theory/Concepts/Kummer Extensions|Kummer Extensions]].
- **Points and normalization.** [[02 - Ring Theory/Concepts/Local Rings|Local Rings]], [[02 - Ring Theory/Concepts/Integral Ring Extensions and Integrally Closed Domains|Integral Ring Extensions and Integrally Closed Domains]], [[08 - Arithmetic Geometry/Concepts/Valuations and Places|Valuations and Places]].
- **Compact curves and divisors.** [[08 - Arithmetic Geometry/Concepts/Divisors and Riemann-Roch on Compact Curves|Divisors and Riemann-Roch on Compact Curves]], [[08 - Arithmetic Geometry/Concepts/Jacobians and Functorial Maps|Jacobians and Functorial Maps]], [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|Complex Tori and Isogenies]], [[08 - Arithmetic Geometry/Concepts/Weierstrass Elliptic Functions|Weierstrass Elliptic Functions]].
- **Modular curves.** [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]], [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|Modular Curve Charts and Cusp Widths]], [[07 - Modular Forms/Concepts/Cusp Forms|Cusp Forms]].

## Exercises

```dataview
TABLE status, difficulty, source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
SORT file.name ASC
```

## Source and Proof Status

### Textbook results and proof boundaries

- **Artin [S1].** Section 11.9, printed pp. 347–353, PDF pp. 359–365, gives the affine point correspondence, finite-intersection argument and projection theorem. In §A.4, Theorem A.4.3 states continuity [printed p. 520, PDF p. 532]. The holomorphic refinement and the check that the plane curve has no isolated points are supplied here. Section 15.9 gives Proposition 15.9.5 and the gluing lemmas but omits the general proof of Theorem 15.9.4 [printed pp. 464–471, PDF pp. 476–483].
- **Lang [S2].** The primitive-element, normalization and cyclic-extension results are in V §4, VIII §2 and VI §6. Theorem 2.1 in IV §2 is Gauss's lemma, while Theorem 2.1 in VIII §2 is Noether normalization. The valuation results are in XII §§4, 6 [printed pp. 484–486, 490–491, PDF pp. 499–501, 505–506]. The smooth-chart arguments independently expand XII, Exercises 18–19 [printed p. 498, PDF p. 513].
- **Diamond–Shurman [S7].** Proposition 1.4.1 and the subsequent discussion give the Weierstrass equation and parametrization [printed pp. 32–34, PDF pp. 47–49]. The modular charts use §§2.2–2.4. Theorem 3.3.1 is the meromorphic correspondence. Exercises 3.3.6 and 3.4.3 deal with holomorphic differentials [printed pp. 81–85, PDF pp. 95–99]. Riemann–Roch is stated without proof. Propositions 7.2.3–7.2.4 and Theorems 7.2.5–7.2.6 give the local and global algebraic descriptions [printed pp. 264–265, 268–270, PDF pp. 277–278, 281–283].
- **Hartshorne [S15].** I §6, Proposition 6.8, Theorem 6.9 and Corollaries 6.10–6.12 concern extension and smooth models [printed pp. 43–46, PDF pp. 58–61]. II §6, Propositions 6.8–6.9 concern finiteness and degree [printed pp. 137–138, PDF pp. 152–153]. Appendix B §3 sketches Theorem 3.1 and cites Theorem 3.2 without proof [printed pp. 441–442, PDF pp. 456–457].
- **Harris [S14] and Neukirch [S4].** Harris gives the analytic descriptions of a node and a cusp in Lecture 20 [printed pp. 260–261, PDF pp. 275–276]. Neukirch II §3, Exercise 3 motivates the rational-function-field example [printed p. 123, PDF p. 142]. The classification used here requires valuations trivial on the constant field.

### Independent calculations and source issues

- The lost affine root, Laurent projection, genus-two differentials, six-sheeted normalization and connected unramified double cover are independent calculations. The analytic arguments use the implicit and open mapping theorems, the maximum modulus principle and Rouché's theorem. General normalization, the classification of topological coverings and the algebraization results are used without complete proofs.
- The notes at the relevant steps record Lang's contracted ideal on printed p. 486 and the cross-reference in Exercise 19 on printed p. 498. See also [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Source Issues|the source notes on branch permutations]] for Artin's cubic formulas and Lang's puncture indices.
