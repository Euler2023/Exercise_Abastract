---
title: Function Fields
aliases:
  - Function Field
  - Rational Function Fields
  - Algebraic Function Fields
  - Rational Function Field
topic: field-theory
tags:
  - concept
  - definition
  - field-theory
  - function-fields
source: "Michael Artin, Algebra, 2nd ed., §15.9 and Misc. M.6, printed pp. 464–465, 476, PDF pp. 476–477, 488; Serge Lang, Algebra, rev. 3rd ed., IV §2 and Ex. 10, V §4 and Ex. 20, VI §2 and Exs. 35–36, VIII §§1, 4 and Ex. 4, XII §4, printed pp. 181–183, 214, 243–244, 254, 275, 326–327, 355–357, 363–365, 374, 485–486, PDF pp. 196–198, 229, 258–259, 269, 290, 341–342, 370–372, 378–380, 389, 500–501; Diamond and Shurman, A First Course in Modular Forms, §7.2, printed pp. 261, 268, 271, PDF pp. 274, 281, 284; Robin Hartshorne, Algebraic Geometry, I §§3–4, 6, II §6, IV §§1–2 and Appendix B §3, printed pp. 16–19, 21, 24–27, 30, 42–46, 137–138, 297, 301, 303, 441–442, PDF pp. 31–34, 36, 39–42, 45, 57–61, 152–153, 312, 316, 318, 456–457"
source_status: verified
status: not-started
created: 2026-10-14
---

# Function Fields

The parabola $x^2=t$ is smooth. The curve $y^2=t^3$ has a cusp at the origin. Yet over $\mathbb C(t)$ their equations give **the same quadratic extension**. Which information about a curve survives when we pass to its field of rational functions?

> [!tip] Where to start
> - **Given an equation**, [[#A parabola and a cusp|compare the two coordinate rings]], then [[#From a field to a curve and back|recover a smooth projective curve]].
> - **Given a field**, [[#The one-variable equivalence|choose a parameter]], [[#Constant Fields|check the constants]] and [[#Separating Parameters and Plane Models|find a plane equation]].
> - **Given a rational function**, [[#Rational-Function Degree and Automorphisms|compute its degree]]. For a tower of maps, [[#Three intermediate fields of a four-sheeted cover|find the intermediate fields]] and compare their branch fibres.

## Definition

> [!info] Function fields over a specified field $k$
> A **function field** in Lang's broad sense is a [[03 - Field Theory/Concepts/Field Extensions|field extension]] $K/k$ generated as a field by finitely many elements. The number of independent parameters is its [[03 - Field Theory/Concepts/Transcendence Bases and Transcendence Degree|transcendence degree]] over $k$.
>
> A **one-variable function field** has $\operatorname{trdeg}_k K=1$. A **parameter** here means an element $t\in K$ [[03 - Field Theory/Concepts/Algebraic and Transcendental Elements|transcendental over $k$]]. Then $K$ is finite over $k(t)$.
>
> A **rational function field** is $k(z_1,\ldots,z_r)=\operatorname{Frac} k[z_1,\ldots,z_r]$ for algebraically independent $z_i$. A field is **rational over $k$** if it is $k$-isomorphic to one of these. In one variable this asks for a parameter $z$ with $K=k(z)$.

Lang allows any finite transcendence degree [S2, VIII, opening and §1, printed pp. 355–356, PDF pp. 370–371]. Artin fixes an inclusion $F=\mathbb C(t)\hookrightarrow K$ of finite degree [S1, §15.9, printed p. 464, PDF p. 476]. Some authors further restrict the [[#Constant Fields|algebraic constants]]. Always specify the base field and which elements an isomorphism must fix.

## Intuition

On a curve, a rational function can be given by a quotient on any nonempty open set where the denominator is nonzero. Two expressions represent the same function if they agree on a common nonempty open set. Irreducibility makes such sets dense. Thus we can divide by $t$ in the function field even when $t$ vanishes at a point that matters to us [Hartshorne, S15, I §3, unnumbered definition, printed p. 16, PDF p. 31].

There are two choices in writing an equation $f(t,x)=0$. Choosing $t$ specifies a projection. Choosing $x$ to generate the field over $k(t)$ specifies a way to draw the curve in a plane. Change $x$ and a cusp can appear. Change $t$ and even the degree of the map can change.

## Key Properties

For a one-variable function field over an algebraically closed field $k$, distinguish three kinds of data.

1. **The field $K/k$** determines a birational class and a unique nonsingular projective curve up to isomorphism.
2. **An inclusion $k(t)\hookrightarrow K$** specifies a map from that curve to the projective line. Its [[03 - Field Theory/Concepts/Degree of Extension|field degree]] counts a fibre with multiplicities. For a separable map a general fibre has that many distinct points.
3. **A finitely generated $k$-subalgebra $A\subseteq K$** with fraction field $K$ specifies an affine model. Its [[02 - Ring Theory/Concepts/Local Rings|local rings]] decide where a fraction is regular. Different rings inside $K$ can give different answers.

## Examples

### A parabola and a cusp

> [!example] What is lost on taking fractions?
> Work over $\mathbb C$ and put $t=z^2$, $x=z$, $y=z^3$. The two [[08 - Arithmetic Geometry/Concepts/Algebraic Varieties#The Coordinate Ring|coordinate rings]] sit inside the same polynomial ring.
> $$
> A=\mathbb C[t,x]/(x^2-t)\simeq\mathbb C[z],\qquad
> B=\mathbb C[t,y]/(y^2-t^3)\simeq\mathbb C[z^2,z^3].
> $$
> For the second identification, reduce a polynomial to $a(t)+yb(t)$. Its image $a(z^2)+z^3b(z^2)$ has even and odd parts that can vanish together only if $a=b=0$.
>
> In the fraction fields we recover $z=y/t$. Thus
> $$
> \operatorname{Frac}A=\operatorname{Frac}B=\mathbb C(z),\qquad
> [\mathbb C(z):\mathbb C(t)]=2.
> $$
> Indeed $X^2-t$ is [[02 - Ring Theory/Concepts/Irreducible Polynomials#Eisenstein's criterion|Eisenstein at $t$]]. Inverting $t$ gives $A[1/t]=B[1/t]$ already.

At the cusp, suppose $z=g/h$ with $g,h\in B$ and $h(0)\ne0$. Then $zh$ has a nonzero linear term, impossible for $g\in B$. Thus $z$ is missing even from the local ring of the cusp. It is integral over $B$ since $z^2=t$. Since $\mathbb C[z]=B[z]$ is integral over $B$ and integrally closed, it is the [[02 - Ring Theory/Concepts/Integral Ring Extensions and Integrally Closed Domains|integral closure]] of $B$ in the common field. This calculation gives the normalization. See [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#A cusp needs a smooth parameter|the chart at the missing point]].

The parametrization $z\mapsto(z^2,z^3)$ is bijective on complex points. Its inverse is rational and fails to be regular at the cusp. Compare Hartshorne I §3, Exercise 3.2(a), and I §4, Exercise 4.4(b) [S15, printed pp. 21, 30, PDF pp. 36, 45]. The ring calculation above is independent.

### Keep the field and change the map

In $K=\mathbb C(z)$, compare the three choices of base coordinate.

| Parameter $t$ | Equation for $z$ | Degree | Points above $\infty$ on the $z$-sphere |
|---|---|---|---|
| $z$ | $Z-t=0$ | $1$ | $\infty$ with order $1$ |
| $z^2$ | $Z^2-t=0$ | $2$ | $\infty$ with order $2$ |
| $z+z^{-1}$ | $Z^2-tZ+1=0$ | $2$ | $0$ and $\infty$, each with order $1$ |

In the last row inversion fixes $t$ and moves $z$, so the quadratic bound is attained. Even the two degree-two rows determine different subfields inside $K$. The substitution $z\mapsto-z$ fixes $z^2$ and negates $z+z^{-1}$. See [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#Changing the parameter changes the covering|the Laurent ring calculation]] for what happens before compactification.

## Theorems

### The one-variable equivalence

What allows us to start with any transcendental element, even one missing from our list of generators?

> [!abstract] Theorem 1.1 (Lang, VIII §1) — Transcendence bases
> All transcendence bases of an extension $K/k$ have the same cardinality. If $K$ is algebraic over $k(\Gamma)$ and $S\subseteq\Gamma$ is algebraically independent over $k$, a transcendence basis can be chosen between $S$ and $\Gamma$ [S2, printed pp. 356–357, PDF pp. 371–372].

**Proof status.** Lang proves equality of cardinalities in the finite case by exchange. He leaves the infinite case and the completion assertion as exercises. For a finite generating set, take a maximal independent subset. By maximality, every remaining generator is algebraic over the field generated by this subset.

> [!abstract] Proposition (independent) — Every parameter gives a finite extension
> An extension $K/k$ is finitely generated of transcendence degree one if and only if $K$ is finite over $k(t)$ for some transcendental $t\in K$. In this case $[K:k(u)]$ is finite for every $u\in K$ transcendental over $k$.

**Proof.** Write $K=k(a_1,\ldots,a_m)$ and take any transcendental $u$. Each pair $u,a_i$ is dependent. A nonzero relation $P(u,a_i)=0$ remains a nonzero polynomial in its second variable over $k(u)$ since $u$ is transcendental. With $K_0=k(u)$ and $K_i=K_{i-1}(a_i)$, the [[03 - Field Theory/Concepts/Degree of Extension#Tower Law|tower law]] gives
$$
[K:k(u)]=\prod_{i=1}^m [K_i:K_{i-1}]<\infty.
$$
Each factor is the degree of a [[03 - Field Theory/Concepts/Minimal Polynomials|minimal polynomial]]. Conversely a finite $k(t)$-basis together with $t$ generates $K$ over $k$. Algebraicity over $k(t)$ makes $\{t\}$ a transcendence basis. Lang uses this observation in XII §4, unnumbered example [S2, printed pp. 485–486, PDF pp. 500–501].

**Two ways the argument can fail.** In $k(t,u)$ with independent variables, $u$ satisfies no such relation over $k(t)$. In an algebraic closure of $k(t)$ every element is algebraic over $k(t)$, yet roots of $X^n-t$ have arbitrarily large degrees by Eisenstein. There is no finite list of adjunctions.

### Constant Fields

When $k$ is not algebraically closed, an element outside $k$ may still be algebraic over $k$. Write
$$
C=\{c\in K:c\text{ is algebraic over }k\}.
$$
This is a field since any two such elements lie in a common finite extension of $k$ inside $K$.

> [!abstract] Proposition (independent) — A bound on the constants
> For a one-variable function field $K/k$ and any parameter $t$, the algebraic constant field $C$ satisfies $[C:k]\le [K:k(t)]$.

**Proof.** The element $t$ remains transcendental over $C$ by transitivity of algebraicity. Let $c_1,\ldots,c_m\in C$ be linearly independent over $k$. Clear denominators in a proposed $k(t)$-linear relation to obtain $\sum_i p_i(t)c_i=0$ with $p_i\in k[T]$. Comparing coefficients of powers of $t$ yields $k$-linear relations, forcing every $p_i$ to vanish. Thus $m\le[K:k(t)]$. Compare the more general finite-generation problem in [[03 - Field Theory/Exercises/Exercise F90 - Finite Generation of Subextensions of Function Fields|F90]] [Lang, S2, VIII, Exercise 4, printed p. 374, PDF p. 389].

**Test the base field.** Take $K=\mathbb Q(\sqrt2)(t)$. The degree over $\mathbb Q(t)$ is at most two, and $C$ contains $\mathbb Q(\sqrt2)$. The bound forces equality in both places. Over $\mathbb Q(\sqrt2)$ the field is rational. Over $\mathbb Q$ it cannot be rational, since applying the bound to $\mathbb Q(z)$ gives only $\mathbb Q$ as constants. Thus $\sqrt2$ lies outside the base field but cannot serve as a parameter.

There is also an intrinsic test. The [[08 - Arithmetic Geometry/Concepts/Valuations and Places#Which elements have no poles?|intersection of all valuation rings containing the base field]] recovers exactly $C$. Here every such ring contains $\sqrt2$, while the place at infinity excludes $t$.

Diamond–Shurman work in characteristic zero and require $K\cap\bar k=k$ in a common overfield and $[K:k(t)]<\infty$ for some transcendental $t$ [S7, §7.2, printed p. 261 and unnumbered conditions before Theorem 7.2.5 on p. 268, PDF pp. 274, 281]. The example fails the constant-field requirement over $\mathbb Q$. Its equation $X^2-2=0$ splits into two lines in the $(t,X)$-plane after extending constants to $\overline{\mathbb Q}$. See [[03 - Field Theory/Exercises/Exercise F142 - Constant Fields and Absolute Irreducibility|F142]] for the role of this condition in absolute irreducibility [S7, Exercise 7.2.10, printed p. 271, PDF p. 284].

### Separating Parameters and Plane Models

A **separating parameter** $t$ makes $K/k(t)$ [[03 - Field Theory/Concepts/Separable Extensions|separable]]. This extra condition gives a way to replace all other generators by one.

> [!abstract] Corollary 4.4 (Lang, VIII §4) — Perfect ground field
> If $k$ is perfect, every extension of $k$ is separable in Lang's general sense [S2, printed p. 365, PDF p. 380].

**Proof status.** A finitely generated extension is **separably generated** if it admits a separating transcendence basis, one over which the remaining algebraic extension is separable. Lang calls an extension separable when every finitely generated intermediate field is separably generated. In positive characteristic his equivalent criterion in Proposition 4.1 uses linear disjointness from $k^{1/p^\infty}=\bigcup_{m\ge1}k^{1/p^m}$. For perfect $k$ this field is just $k$ [S2, VIII §4, printed pp. 363–364, PDF pp. 378–379]. For finitely generated fields the useful content is the following choice of generators.

> [!abstract] Proposition 4.8 (Lang, VIII §4) — Choosing a separating basis
> If $K/k$ is finitely generated and separable in Lang's sense, any given generating set contains a transcendence basis $T$ such that $K/k(T)$ is separable algebraic [S2, printed p. 365, PDF p. 380].

**Proof status.** Lang refers to the first part of the proof of Proposition 4.1 [S2, VIII §4, printed pp. 363–364, PDF pp. 378–379]. In transcendence degree one we obtain a single $t$, and finite generation gives finiteness as above.

> [!abstract] Theorem 4.6 (Lang, V §4) — Primitive element theorem
> A finite extension $L/F$ admits a [[03 - Field Theory/Concepts/Primitive Elements|primitive element]] if and only if it has only finitely many intermediate fields. In particular, every finite separable extension is simple [S2, printed pp. 243–244, PDF pp. 258–259].

**Proof for the case used here.** Follow Lang's separable argument with $F=k(t)$, which is infinite. For $L=F(a,b)$ the $[L:F]$ distinct $F$-embeddings into an algebraic closure give distinct pairs of images. Each pair of embeddings rules out at most one $c\in F$ for which their images of $a+cb$ coincide. Choose $c$ outside this finite set. The minimal polynomial of $a+cb$ has at least $[L:F]$ roots, so $F(a+cb)=L$. Iterate for more generators. The embedding count is the separable-degree theorem. Lang also proves the full criterion.

> [!abstract] Proposition (independent) — An equation over the chosen parameter
> If $K/k$ is a one-variable function field with separating parameter $t$, there is an irreducible $f\in k[T,X]$ with $\deg_X f=[K:k(t)]$ and
> $$
> \operatorname{Frac}\bigl(k[T,X]/(f)\bigr)\xrightarrow{\;\sim\;} K,\qquad T\longmapsto t.
> $$

**Proof.** Write $K=k(t)(x)$ and take the monic minimal polynomial $m(X)\in k(t)[X]$. Clear its denominators and divide out the common factor of its coefficients in $k[t]$. This gives a primitive polynomial $f(t,X)$ differing from $m$ by a nonzero scalar in $k(t)$. [[02 - Ring Theory/Concepts/Irreducible Polynomials#Gauss's lemma and primitive polynomials|Gauss's lemma]] and the factorization theorem over a UFD give irreducibility and primality in $k[T,X]$ [Lang, S2, IV §2, Theorem 2.1, Corollary 2.2 and Theorem 2.3, printed pp. 181–183, PDF pp. 196–198]. For $A=k[T,X]/(f)$, [[02 - Ring Theory/Concepts/Localization and Laurent Polynomials|localization]] gives
$$
(k[T]\setminus\{0\})^{-1}A\simeq k(t)[X]/(m)\simeq K.
$$
The localization contains $A$ and lies in $\operatorname{Frac}A$. Since it is a field, it equals $\operatorname{Frac}A$.

**Why remove the common factor?** From $z^2=t$ put $w=1/z$. Clearing the denominator of $X^2-1/t$ gives $tX^2-1$. Multiplying instead by $t^2$ introduces the spurious component $t=0$. The primitive polynomial need not be monic in $X$. Artin scales its leading coefficient to be monic *as a polynomial in $t$* [S1, §15.9, (15.9.1), printed p. 464, PDF p. 476].

**Source qualification.** Diamond–Shurman, Exercise 7.2.10 [S7, printed p. 271, PDF p. 284] describes clearing denominators. Its absolute irreducibility claim requires taking the primitive part, as the example above shows.

> [!warning] A perfect ground field does not make every parameter separating
> Take $k=\overline{\mathbb F}_p$, $K=k(z)$ and $t=z^p$. The polynomial $X^p-t$ is Eisenstein at $t$ and has zero derivative. Hence $[K:k(t)]=p$ and the extension is [[03 - Field Theory/Concepts/Purely Inseparable Extensions|purely inseparable]]. Over each $a\in k$ there is just one distinct root of multiplicity $p$. The parameter $z$ itself gives degree one. Compare Hartshorne I §3, Exercise 3.2(b) [S15, printed p. 21, PDF p. 36].
>
> Both the cusp parametrization and $z\mapsto z^p$ are bijections on $k$-points. The first induces a field isomorphism. The second induces the proper inclusion $k(z^p)\subsetneq k(z)$. This latter extension happens to be simple even though the separability argument is unavailable.

### Rational-Function Degree and Automorphisms

Suppose we already know $K=k(z)$. Which $r\in K$ can replace $z$ as a generator? The quadratic examples suggest computing the degree of an equation for $z$. We need to show that this equation is minimal.

> [!abstract] Proposition (independent proof of Lang, V, Exercise 20(a)–(b) and VI, Exercise 35(a)) — Degree after cancellation
> Let $z$ be transcendental over any field $k$. Write $r=P(z)/Q(z)\notin k$ with $P,Q\in k[Z]$ coprime and $Q\ne0$. Then $r$ is transcendental and
> $$
> [k(z):k(r)]=\deg r=\max(\deg P,\deg Q).
> $$
> In particular $z$ is algebraic over any intermediate field strictly containing $k$ [S2, printed pp. 254, 326, PDF pp. 269, 341].

**Proof.** The polynomial $P(Z)-rQ(Z)$ is nonzero since $r\notin k$, and vanishes at $z$. Thus $z$ is algebraic over $k(r)$, forcing $r$ to be transcendental. Introduce a fresh variable $Y$. Any factorization of
$$
P(Z)-YQ(Z)
$$
in $k[Z,Y]$ has a factor independent of $Y$ by its degree in $Y$. Such a factor divides both $P$ and $Q$, so is a unit. As an irreducible polynomial of positive $Z$-degree it is primitive over $k[Y]$. Gauss's lemma carries irreducibility to $k(Y)[Z]$. The isomorphism $k(Y)\to k(r)$ preserves that degree and irreducibility. This proves the formula. See [[03 - Field Theory/Exercises/Exercise F81 - Degrees of Rational Function Subfields|F81]] for the intermediate-field argument.

**Cancellation matters.** For $r=(z^3-z)/(z^2-1)$ the apparent cubic equation has the factor $Z^2-1$ independent of $r$. Reducing first gives $r=z$ and degree one.

> [!abstract] Corollary (independent) — Changes of rational coordinate
> For any field $k$, the $k$-automorphisms of $k(z)$ send $z$ precisely to the functions
> $$
> \frac{az+b}{cz+d},\qquad a,b,c,d\in k,\qquad ad-bc\ne0.
> $$
> Thus $\operatorname{Aut}_k k(z)\simeq\operatorname{PGL}_2(k)$.

**Proof.** A generator has degree one. A reduced fraction of degree one has linearly independent coefficient rows, and conversely an invertible matrix supplies an inverse substitution. Two matrices give the same fraction precisely up to a common nonzero scalar, by uniqueness of reduced fractions. If $m_A$ denotes the fractional linear map of a matrix $A$, the substitutions $\sigma_A(h)=h\circ m_A$ satisfy $\sigma_A\sigma_B=\sigma_{BA}$. The group isomorphism sends $[A]$ to $\sigma_{A^{-1}}$.

Artin asks for the complex case in [[03 - Field Theory/Exercises/Exercise F61 - Automorphisms of the Rational Function Field|F61]] [S1, Ch. 15, Miscellaneous Exercise \*M.6(a)–(c), printed p. 476, PDF p. 488]. Lang's [[03 - Field Theory/Exercises/Exercise F62 - Automorphisms of K of X over an Arbitrary Field|F62]] treats arbitrary fields [S2, IV, Exercise 10, printed p. 214, PDF p. 229]. In [[05 - Galois Theory/Exercises/Exercise Gal119 - Degree of Rational Functions and Automorphisms of Rational Function Fields|Gal119]] the extra step is generation by translations, nonzero scalings and inversion [S2, VI, Exercise 35(b)–(c), printed p. 326, PDF p. 341]. For $c\ne0$ the identity
$$
\frac{az+b}{cz+d}=\frac ac+\frac{bc-ad}{c^2}\frac{1}{z+d/c}
$$
gives the decomposition. For $c=0$ the map is affine.

### Does every intermediate field have one generator?

The degree formula tests a proposed $u$. It leaves open whether an arbitrary intermediate field contains a suitable $u$.

> [!abstract] Example 2.5.5 (Hartshorne, IV §2) — Lüroth's theorem
> Over an algebraically closed field $k$, if $k\subsetneq E\subseteq k(z)$ for $z$ transcendental, then $E=k(u)$ for some $u\in E$ [S15, printed p. 303, PDF p. 318].

**Why the curve exists.** Choose $r\in E\setminus k$. Since $[k(z):k(r)]$ is finite, so is $[E:k(r)]$. Thus $E$ is finitely generated of transcendence degree one.

**Hartshorne's proof.** The inclusion gives a finite map from the projective line to the nonsingular projective curve of $E$. Its genus is at most that of the line by Example 2.5.4 on the same page, hence zero. Hartshorne invokes the genus-zero classification [S15, IV §1, Example 1.3.5, printed p. 297, PDF p. 312] to identify the curve with $\mathbb P^1$. The [[#From a field to a curve and back|curve construction]] is explained below.

> [!abstract] Proposition (independent) — Lüroth over an arbitrary field
> Let $z$ be transcendental over any field $k$ and $k\subsetneq E\subseteq k(z)$. There exists $u\in E$ with $E=k(u)$, without a separability hypothesis.

**Proof.** Choose any nonconstant element of $E$. The degree formula shows that $d=[k(z):E]$ is finite. Clear denominators in the monic minimal polynomial of $z$ over $E$ and remove the content in $k[z]$. The result is
$$
F(z,X)=\sum_{j=0}^d a_j(z)X^j,\qquad
F(z,X)/a_d(z)\in E[X].
$$
Some ratio $u=a_j(z)/a_d(z)$ is nonconstant, since otherwise $z$ would be algebraic over $k$. Write it in lowest terms $A(z)/B(z)$. Then $\deg u\le\deg_z F$.

The polynomial $A(X)-uB(X)\in E[X]$ vanishes at $z$. Minimality gives divisibility by $F$ over $k(z)$, and primitivity gives divisibility in $k[z,X]$ after clearing denominators. Thus
$$
H(z,X)=B(z)A(X)-A(z)B(X)=F(z,X)D(z,X).
$$
The degree of $H$ in either variable is $\deg u$ since $A,B$ are linearly independent over $k$. Comparing $z$-degrees forces $\deg_z D=0$. Now $D\in k[X]$ divides every coefficient of $H$ in $z$. Two coefficient rows of $A,B$ form an invertible two-by-two matrix, so those coefficients have $k$-linear combinations equal to $A(X)$ and $B(X)$. Coprimality forces $D$ to be a unit. Comparing $X$-degrees gives
$$
[k(z):k(u)]=\deg u=d=[k(z):E].
$$
The tower law gives $E=k(u)$.

**Finding a particular generator.** Over $k=\mathbb F_q$, translations $z\mapsto z+b$ fix $u=z^q-z$. Its degree is $q$. Since the $q$ translations give $q$ distinct automorphisms over the fixed field, the index of that field is at least $q$ and at most $[k(z):k(u)]=q$. Hence it is exactly $k(u)$. Lüroth gives existence. The degree comparison verifies this particular answer, the first step in [[05 - Galois Theory/Exercises/Exercise Gal120 - Automorphisms of Rational Function Fields over Finite Fields|Gal120]] [Lang, S2, VI, Exercise 36(d), printed pp. 326–327, PDF pp. 341–342].

### What does a field isomorphism remember?

For the geometric results in this section and the next, take $k$ algebraically closed and varieties irreducible and reduced. A rational map is a [[08 - Arithmetic Geometry/Concepts/Affine and Projective Varieties#Morphisms|morphism]] on a nonempty open set, up to agreement on a smaller such set. It is **dominant** if its image is dense. A **birational** map has a rational inverse [Hartshorne, S15, I §4, unnumbered definitions, printed p. 24, PDF p. 39].

> [!abstract] Theorem 3.2(a), (c), (d) (Hartshorne, I §3) — Affine functions
> Let $X$ be an affine variety with coordinate ring $A$. The ring of global regular functions is $A$, the local ring at $P$ is $A_{\mathfrak m_P}$, and $k(X)=\operatorname{Frac}A$ is finitely generated of transcendence degree $\dim X$ [S15, printed p. 17, PDF p. 32].

**Proof idea.** A fraction with denominator nonzero at $P$ belongs to the localization there. Conversely every regular germ has such a representative. A rational function is represented near some point, so these local rings have common fraction field $k(X)$. Hartshorne obtains the global ring by intersecting the local rings and uses the dimension theorem for the transcendence degree.

> [!abstract] Theorem 3.4(a), (c) (Hartshorne, I §3) — Projective functions
> If $X$ is a projective variety with homogeneous coordinate ring $S$, then $\mathcal O(X)=k$. The field $k(X)$ consists of fractions of homogeneous elements of $S$ of the same degree, with nonzero denominator [S15, printed pp. 18–19, PDF pp. 33–34].

**Proof idea.** Pass to a nonempty [[08 - Arithmetic Geometry/Concepts/Affine and Projective Varieties#Affine Patches|affine chart]] and homogenize numerator and denominator to the same degree. This makes the quotient invariant under rescaling of coordinates. Hartshorne proves constancy of global regular functions separately. On $\mathbb P^1$, $z=Z_1/Z_0$ generates the field but has a pole at $[0:1]$. A polynomial in $z$ regular there must be constant.

> [!abstract] Theorem 4.4 (Hartshorne, I §4) — Pullback reverses arrows
> For varieties $X,Y$ over $k$, dominant rational maps $f:X\dashrightarrow Y$ correspond bijectively to $k$-embeddings
> $$
> f^*:k(Y)\hookrightarrow k(X),\qquad h\longmapsto h\circ f.
> $$
> This gives an arrow-reversing equivalence with finitely generated extensions of $k$ [S15, printed pp. 25–26, PDF pp. 40–41].

**Proof.** Dominance ensures that a nonempty domain of definition for $h$ meets the image of $f$. For the inverse construction, take an affine open in $Y$ and generators of its coordinate ring. Their field images are all regular on one nonempty open of $X$, obtained by intersecting finitely many domains. Their relations give a map into the affine open. If its image were contained in a proper closed subset, some nonzero element of the affine coordinate ring vanishing on that closed subset would pull back to zero, contradicting injectivity. The generators determine the map there. Finally $K=k(a_1,\ldots,a_m)$ is the fraction field of $k[a_1,\ldots,a_m]$, which is the coordinate ring of an affine variety. This follows Hartshorne's construction.

**Where dominance enters.** The constant map to $0\in\mathbb A^1$ pulls back polynomials by evaluation, but it cannot pull back $1/t$. Evaluation at a point is defined on the local ring there.

> [!abstract] Corollary 4.5 (Hartshorne, I §4) — The birational test
> Two varieties over $k$ are birational if and only if they have isomorphic nonempty open subsets, or equivalently if their function fields are $k$-isomorphic [S15, printed p. 26, PDF p. 41].

**Proof.** Restrict inverse rational maps to opens where the compositions are defined and equal to the identities. Isomorphic opens have the same function field, and a field isomorphism and its inverse give inverse rational maps by Theorem 4.4. In the cusp example, inverting $t$ gives such opens.

> [!abstract] Proposition 4.9 (Hartshorne, I §4) — Hypersurface models
> Every $r$-dimensional variety over $k$ is birational to a hypersurface in $\mathbb P^{r+1}$ [S15, printed p. 27, PDF p. 42].

**Proof outline.** Choose $r$ separating coordinates and a primitive element over their rational field. The [[#Separating Parameters and Plane Models|primitive polynomial construction]] works in $k[T_1,\ldots,T_r]$. Take the [[08 - Arithmetic Geometry/Concepts/Affine and Projective Varieties#Projective Closure|projective closure]] of the resulting affine hypersurface and apply Corollary 4.5. Hartshorne refers out for Theorems 4.6A and 4.8A on the primitive element and separating basis. For $r=1$ this produces a plane curve, possibly singular.

> [!abstract] Proposition 15.9.5 (Artin, §15.9) — Keeping the projection fixed
> Let $F=\mathbb C(t)$ and let $f(t,X),g(t,Y)$ be irreducible complex plane polynomials of positive degree in their second variable. If $F[X]/(f)$ and $F[Y]/(g)$ are isomorphic over $F$, their plane coverings become isomorphic over the $t$-line after suitable finite deletions [S1, printed pp. 464–465, PDF pp. 476–477].

**Proof.** In Artin's argument, transport the class of $Y$ to a representative $u(t,X)$ in the first field. Then $g(t,u)$ is divisible by $f$ in $F[X]$. Clearing denominators gives a map $(t,x)\mapsto(t,u(t,x))$ away from finitely many fibres. Apply the inverse isomorphism and exclude the remaining exceptional fibres. The two maps are inverse there. Fixing $F$ is what keeps the first coordinate unchanged.

**Back to the cusp.** With $y=tx$ the inverse is $x=y/t$. This proves the stronger statement over $\mathbb C(t)$ for the opening pair. The two degree-two maps $z^2$ and $z+z^{-1}$ on the same sphere have different pole multiplicities. No change of source coordinate can make them agree over a fixed target. See [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Why the Field Isomorphism Gives a Covering Isomorphism|the effect of an isomorphism on continuation of the sheets]].

### From a field to a curve and back

Passing to a nonempty open subset of an irreducible curve leaves its function field unchanged. How can the field tell us which points belong on the complete model?

> [!abstract] Example (Lang, XII §4, unnumbered) — Places in one variable
> Let $K/k$ be finitely generated of transcendence degree one over any field. Every proper [[08 - Arithmetic Geometry/Concepts/Valuations and Places|valuation ring]] of $K$ containing $k$ is discrete and its residue field is finite over $k$ [S2, printed pp. 485–486, PDF pp. 500–501].

**Proof outline.** Restrict the valuation to $k(t)$. It cannot become trivial. If an algebraic element had positive value over a trivially valued field, the constant term in its minimal polynomial would have uniquely smallest value. For negative value the leading term would. Neither permits a zero sum. For the [[08 - Arithmetic Geometry/Concepts/Valuations and Places#Places of a rational function field|classification on the rational line]], choose $t$ or $1/t$ of nonnegative value. The centre in the resulting polynomial ring is generated by an irreducible polynomial, and factoring it out of every fraction gives the discrete order. Lang uses the finite-extension bounds on the value group index and residue degree to pass to $K$.

For algebraically closed $k$ the residue field is $k$. Let $C_K$ be the set of these discrete valuation rings $R_P$. Give it the cofinite topology, so the complement of each nonempty open set is finite. A fraction is regular on a nonempty open $U$ exactly when it belongs to every $R_P$ there. In particular
$$
\mathcal O(U)=\bigcap_{P\in U}R_P,\qquad R_P=\{0\}\cup\{h\in K^\times:v_P(h)\ge0\}.
$$
Here $v_P$ is the order normalized to take value $1$ on a local parameter. Compare Hartshorne's construction following Corollary 6.6 [S15, I §6, printed p. 42, PDF p. 57].

> [!abstract] Proposition 6.8 (Hartshorne, I §6) — Filling a missing point
> Let $X$ be an abstract nonsingular curve over an algebraically closed field, $P\in X$ and $Y$ a projective variety. Every morphism $X\setminus\{P\}\to Y$ extends uniquely to $X$ [S15, printed pp. 43–44, PDF pp. 58–59].

**Proof.** In projective coordinates write the map generically as $[h_0:\cdots:h_N]$. Divide by a nonzero coordinate of minimal order at $P$. All ratios now belong to $R_P$ and one equals $1$. They define the extension in an affine chart. The equations of $Y$ hold on a dense open, hence at $P$ as well. Agreement on the dense open gives uniqueness. This is the local step of Hartshorne's proof.

> [!abstract] Theorem 6.9 (Hartshorne, I §6) — A complete model from valuations
> If $K/k$ is a one-variable function field over an algebraically closed field, the abstract curve $C_K$ is isomorphic to a nonsingular projective curve with function field $K$ [S15, printed pp. 44–45, PDF pp. 59–60].

**Proof outline.** Hartshorne covers $C_K$ by finitely many nonsingular affine charts. Maps to their projective closures extend by Proposition 6.8. Taking the image closure in the product gives a projective curve. The local rings supplied by the charts recover the original valuation rings. The existence of the charts and the global isomorphism are used from the book.

> [!abstract] Corollary 6.12 (Hartshorne, I §6) — Maps between complete models
> Over an algebraically closed field, nonsingular projective curves with dominant morphisms correspond contravariantly to one-variable function fields with $k$-embeddings. One may equivalently use quasi-projective curves with dominant rational maps [S15, printed pp. 45–46, PDF pp. 60–61].

**Proof.** Theorem 4.4 gives the rational maps. On a curve the omitted set is finite, so Proposition 6.8 fills it point by point for a nonsingular source and projective target. Uniqueness makes composition compatible. Theorem 6.9 supplies every field with a model. In particular a specified field isomorphism determines a unique isomorphism of the complete nonsingular models in the opposite direction.

**Check at the origin and infinity.** For $K=k(z)$ the orders are $v_{z-a}$ and $v_{1/z}$ at infinity, giving $\mathbb P^1$. The cusp has one point over $t=0$ on this model. There $v(t)=2$, $v(y)=3$ and $v(y/t)=1$. At infinity $v(t)=-2$, so the map to the $t$-line extends in the chart $1/t=(1/z)^2$. At a node the same procedure may recover two different points. See [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#Recovering a point from its order of vanishing|how to construct the charts from orders]].

### How many points lie over one value?

> [!abstract] Proposition 6.8 (Hartshorne, II §6) — Finiteness
> Let $X$ be a complete nonsingular curve over an algebraically closed field and $Y$ any curve. A nonconstant morphism $f:X\to Y$ is surjective and finite, $Y$ is complete and $k(X)/f^*k(Y)$ is finite [S15, printed p. 137, PDF p. 152].

**Proof outline.** Completeness makes the image closed, and a nonconstant map has dense image. Hartshorne uses the finite integral closure of an affine coordinate ring of $Y$ in $k(X)$ to describe its inverse image. The unnumbered definition following this proposition sets $\deg f=[k(X):f^*k(Y)]$. This is the finiteness step after the extension step in **I** §6, Proposition 6.8.

> [!abstract] Proposition 6.9 (Hartshorne, II §6) — Degrees of pullbacks
> For a finite morphism $f:X\to Y$ of nonsingular curves over an algebraically closed field and a [[08 - Arithmetic Geometry/Concepts/Divisors and Riemann-Roch on Compact Curves|divisor]] $D$ on $Y$, one has $\deg f^*D=(\deg f)\deg D$ [S15, printed p. 138, PDF p. 153].

**Proof idea.** Take $D=Q$ and a uniformizer $u$ at $Q$. The integral closure over the local ring at $Q$ is a finite torsion-free module over a discrete valuation ring, hence free of rank $\deg f$. Modulo $u$, it has dimension $\deg f$ over $k$. The local summands have dimensions $e_P=v_P(f^*u)$, the **ramification indices**, since all residue fields are $k$. This is Hartshorne's length calculation. Additivity handles arbitrary $D$.

For a parameter $t$ on $C_K$ this gives two convenient checks.
$$
[K:k(t)]=\sum_{t(P)=a}v_P(t-a)
=\sum_{t(P)=\infty}-v_P(t).
$$
The cusp calculation gives $2$ both ways. For $t=z+z^{-1}$ the poles are simple, while $t-2=(z-1)^2/z$ has one double zero. For the residue-degree weights in a finite separable extension over a general base, see [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#Recovering a complete fibre|the valuation degree formula]].

### Can a quadratic extension fail to be rational?

Lüroth concerns a field *inside* a rational function field. A finite extension *of* a rational function field can behave very differently. For complex curves we can decide this by counting ramification.

> [!abstract] Corollary 2.4 (Hartshorne, IV §2) — Hurwitz formula
> For a finite separable morphism $f:X\to Y$ of degree $n$ between nonsingular projective curves over an algebraically closed field, with ramification divisor $R$,
> $$
> 2g(X)-2=n(2g(Y)-2)+\deg R.
> $$
> For tame ramification, in particular in characteristic zero, $\deg R=\sum_P(e_P-1)$ [S15, printed p. 301, PDF p. 316].

**Proof status.** Hartshorne takes degrees in the canonical divisor formula of IV §2, Proposition 2.3 on the same page, using II §6, Proposition 6.9 and $\deg K_X=2g(X)-2$. We use that result here. In positive characteristic the [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Ramification and the different in positive characteristic|different]] can contribute more at wildly ramified points.

**Compare two square roots.** In $K=\mathbb C(t,y)$ with $y^2=h(t)$, an odd value of $\operatorname{ord}_a h$ rules out a square in $\mathbb C(t)$, hence gives degree two. In a local parameter $u$ write $h=u^{2m+\epsilon}v$ with $v$ a unit and $\epsilon=0$ or $1$, allowing $m<0$. Locally a nonvanishing holomorphic function has a square root. Dividing $y$ by $u^m\sqrt v$ reduces the equation to $w^2=u^\epsilon$. The normalized curve has two unramified points for $\epsilon=0$ and one point of index two for $\epsilon=1$. At infinity take $u=1/t$.

| $h(t)$ | Odd orders on the $t$-sphere | $2g-2$ | Result |
|---|---|---|---|
| $t^3$ | $3$ at $0$, $-3$ at $\infty$ | $-4+2=-2$ | $g=0$, with generator $y/t$ |
| $t^3-t$ | $1$ at $0,1,-1$, $-3$ at $\infty$ | $-4+4=0$ | $g=1$, so no rational generator |

If the second field were $\mathbb C(z)$, its complete nonsingular model would be $\mathbb P^1$ by Corollary 6.12, contradicting genus one. This independently answers the rationality question of Hartshorne I §6, Exercise 6.2 over $\mathbb C$ [S15, printed p. 46, PDF p. 61] by a different method. See [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#A torus, a cubic and a double cover|the torus interpretation]] and [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#A node, a cusp and a misleading double root|why a repeated root alone is inconclusive]].

### Three intermediate fields of a four-sheeted cover

A function field can answer a more detailed question. If a degree-four projection factors into two quadratic maps, how many such factorizations are there up to a change of the middle coordinate?

> [!abstract] Proposition (independent) — Two square roots with three quadratic subfields
> Let $K=\mathbb C(z)$ and $s=(z+z^{-1})^2$. Then $K/\mathbb C(s)$ is Galois of degree four with group $C_2\times C_2$. Its three strictly intermediate fields are
> $$
> \mathbb C(z^2),\qquad \mathbb C(z+z^{-1}),\qquad \mathbb C(z-z^{-1}).
> $$

**Proof.** The reduced fraction $s=(z^2+1)^2/z^2$ has degree four. The equation for $z$ is
$$
Z^4+(2-s)Z^2+1=0.
$$
All four roots $z,-z,1/z,-1/z$ are distinct in $K$. The substitutions $a(z)=-z$ and $b(z)=1/z$ commute and generate all four automorphisms. Thus the polynomial splits with distinct roots in the field they generate, giving a [[05 - Galois Theory/Concepts/Galois Extensions|Galois extension]]. The [[05 - Galois Theory/Concepts/Fundamental Theorem|Galois correspondence]] gives one intermediate field per subgroup of order two. In each row the displayed $u$ is invariant and has degree two in $z$, proving $\mathbb C(u)$ is the full [[05 - Galois Theory/Concepts/Fixed Fields|fixed field]].

| Involution | Middle coordinate $u$ | Second map | Fixed points on the sphere | Their common $s$-value |
|---|---|---|---|---|
| $a$ | $z^2$ | $s=u+2+1/u$ | $0,\infty$ | $\infty$ |
| $b$ | $z+z^{-1}$ | $s=u^2$ | $1,-1$ | $4$ |
| $ab$ | $z-z^{-1}$ | $s=u^2+4$ | $i,-i$ | $0$ |

**Independent fibre check.** The numerator of $s$ is $(z^2+1)^2$ and $s-4=(z^2-1)^2/z^2$. The two poles have order two. All six listed points therefore have index two. Hurwitz gives $-2=4(-2)+6$, leaving no other ramification. In particular each branch loop acts by two disjoint transpositions.

Label the four sheets locally by $(z,-z,1/z,-1/z)$. Near $s=4$ the pairs agreeing in the limit are $(1,3)$ and $(2,4)$. Near $s=0$ they are $(1,4)$ and $(2,3)$, and near $\infty$ they are $(1,2)$ and $(3,4)$. The [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#The Local Cycle Criterion|local cycle criterion]] now recovers the same group from permutations. In contrast, [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#A four-sheeted cover built from two square roots|the tower of two square roots]] given by $t=(x^2-1)^2$ has a single pole of order four, a four-cycle at infinity and dihedral monodromy of order eight. The two quadratic steps alone do not determine the group.

### Complex Geometry and Proof Boundaries

The quartic let us compute permutations from a field. Can we go back from a connected covering to a field?

> [!abstract] Theorem 15.9.4 (Artin, §15.9) — Riemann existence
> For $F=\mathbb C(t)$, isomorphism classes of degree-$n$ extensions of $F$ correspond to isomorphism classes of connected $n$-sheeted branched coverings of the complex $t$-plane in Artin's sense. A field defined by an irreducible $f(t,X)$ corresponds to its plane covering, allowing finite deletions as in (15.9.2)–(15.9.3) [S1, printed pp. 464–465, PDF pp. 476–477].

**Proof status.** Artin omits the general proof. Proposition 15.9.5 proves compatibility with a given field isomorphism. To recover a cover from permutations we also need the existence direction. For the compact version one keeps the behaviour at infinity, as in [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Which permutations determine a connected cover?|the product and transitivity tests]].

**Lang's application.** The fundamental group of a sphere with $n+1$ punctures is free on $n$ generators. Map them onto generators of a finite group $G$. The kernel gives a connected regular cover and therefore a Galois extension of $\mathbb C(t)$ with group $G$. Lang assumes the topology and covering correspondence [S2, VI §2, Example 9, printed p. 275, PDF p. 290]. See [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Infinity, Lang, and the Galois Boundary|the permutation construction and the descent question]].

> [!warning] Source issue in Lang, VI §2, Example 9
> Lang first chooses $P_1,\ldots,P_{n+1}$, twice ends a subsequent list at $P_{n-1}$, then uses $P_{n+1}$ in the displayed punctured spheres. The count $n+1$ agrees with the stated free rank $n$ [S2, printed p. 275, PDF p. 290].

> [!abstract] Theorem 3.1 (Hartshorne, Appendix B §3) — Riemann's theorem
> Every compact complex manifold of dimension one is projective algebraic [S15, printed pp. 441–442, PDF pp. 456–457].

**Proof status.** Hartshorne sketches two steps. First produce a nonconstant meromorphic function. Then algebraize the resulting finite map to the projective line. The analytic existence proof and the general algebraization theorem are imported. For a smooth projective complex curve $X$, the identification
$$
\mathcal M(X^{\mathrm{an}})=\mathbb C(X)
$$
comes from the separate comparison discussed **after** Proposition 3.3 [S15, Appendix B §3, printed p. 442, PDF p. 457]. See [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#Function Fields and Compactness|the compactness argument and its inputs]].

**Delete just one point.** Passing from $\mathbb P^1$ to $\mathbb A^1$ preserves the rational function field $\mathbb C(z)$. On the analytic plane, however, $e^z$ is holomorphic and transcendental over $\mathbb C(z)$. Otherwise clearing denominators would give
$$
\sum_{j=0}^{N}p_j(z)e^{jz}=0,\qquad p_N\ne0.
$$
Divide by $e^{Nz}$ and let real $z\to+\infty$. Every lower term tends to zero, which would force the nonzero polynomial $p_N$ to tend to zero. Thus $\mathcal M(\mathbb C)$ contains two algebraically independent elements. The common algebraic field of our parabola and cusp records exactly the functions that remain meromorphic on the completed $z$-sphere.

## Related Concepts

- [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces|Riemann Surfaces]] — Construct smooth charts at singular plane points and compare rational functions with meromorphic functions on the compact surface.
- [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy|Branch Points and Monodromy]] — Turn local degrees into permutations and distinguish the monodromy group from the automorphism group of the field over the base.
- **Parameters.** [[03 - Field Theory/Concepts/Field Extensions|Field Extensions]], [[03 - Field Theory/Concepts/Transcendence Bases and Transcendence Degree|Transcendence Bases and Transcendence Degree]], [[03 - Field Theory/Concepts/Degree of Extension|Degree of Extension]], [[03 - Field Theory/Concepts/Separable Extensions|Separable Extensions]] and [[03 - Field Theory/Concepts/Purely Inseparable Extensions|Purely Inseparable Extensions]].
- **Equations.** [[03 - Field Theory/Concepts/Primitive Elements|Primitive Elements]], [[03 - Field Theory/Concepts/Minimal Polynomials|Minimal Polynomials]] and [[02 - Ring Theory/Concepts/Irreducible Polynomials|Irreducible Polynomials]].
- **Models and points.** [[08 - Arithmetic Geometry/Concepts/Algebraic Varieties|Algebraic Varieties]], [[08 - Arithmetic Geometry/Concepts/Affine and Projective Varieties|Affine and Projective Varieties]], [[08 - Arithmetic Geometry/Concepts/Valuations and Places|Valuations and Places]] and [[08 - Arithmetic Geometry/Concepts/Divisors and Riemann-Roch on Compact Curves|Divisors and Riemann-Roch on Compact Curves]].
- **Intermediate fields.** [[05 - Galois Theory/Concepts/Fixed Fields|Fixed Fields]], [[05 - Galois Theory/Concepts/Galois Extensions|Galois Extensions]] and the [[05 - Galois Theory/Concepts/Fundamental Theorem|Fundamental Theorem of Galois Theory]].

## Exercises

```dataview
TABLE status, difficulty, source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
SORT file.name ASC
```

## Source and Proof Status

- **Artin [S1].** Section 15.9, (15.9.1)–(15.9.3), Theorem 15.9.4 and Proposition 15.9.5 [printed pp. 464–465, PDF pp. 476–477] give the plane model, the fixed-base correspondence and the proved isomorphism direction. General Riemann existence is stated without proof. The complex automorphism problem is an exercise.
- **Lang [S2].** IV §2 and V §4 supply factorization and the primitive element theorem. VIII §§1, 4 supply the finite exchange argument and the separating basis. XII §4 gives the valuation argument. The rational-function and intermediate-field problems are exercises. VI §2, Example 9 assumes covering theory and contains the puncture discrepancy recorded above.
- **Diamond–Shurman [S7].** Section 7.2 assumes characteristic zero and specifies the constant field before Theorem 7.2.5 [printed p. 268, PDF p. 281]. Exercise 7.2.10 requires removal of polynomial content after clearing denominators.
- **Hartshorne [S15].** I §§3–4 establish the function-field and birational descriptions. I §6 constructs the nonsingular projective model. II §6 gives finiteness and the degree formula. IV §1, Example 1.3.5 and IV §2, Corollary 2.4 and Example 2.5.5 supply the genus arguments. Appendix B §3 outlines the analytic comparison. Results invoked from these sections retain the hypotheses given above.
- **Independent work.** The parameter and constant-field bounds, the detailed plane and substitution calculations, the arbitrary-field proof of Lüroth, the genus comparison, the four-sheeted example and the noncompact counterexample are derivations for this note. Exercise references identify the problems that motivate them.

### Artin and Lang Compared

| Starting data | What to compute | What the computation determines |
|---|---|---|
| Artin's equation over $\mathbb C(t)$ | A primitive equation and inverse rational substitutions fixing $t$ | The covering away from exceptional fibres |
| Lang's finitely generated $K/k$ | Transcendence degree, algebraic constants and a separating basis when available | Whether the one-variable construction applies and how to present the field |
| Hartshorne's field of a curve over algebraically closed $k$ | The valuation rings of $K/k$, then the orders of the chosen $t$ | The nonsingular projective model, then the map and its fibres |
| A compact connected Riemann surface | A nonconstant meromorphic function and its poles | An algebraic function field with a finite map to the sphere |
