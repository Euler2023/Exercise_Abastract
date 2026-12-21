---
title: Valuations and Places
topic: arithmetic-geometry
tags:
  - concept
  - definition
  - arithmetic-geometry
  - number-theory
created: 2026-01-19
source: "Serge Lang, Algebra, rev. 3rd ed., VII §3, XII §§2–6 and Exercises 2, 8, 18–19, printed pp. 347–349, 351–352, 473–474, 477–478, 480–491, 496, 498, PDF pp. 362–364, 366–367, 488–489, 492–493, 495–506, 511, 513; Serge Lang, Algebraic Number Theory, 2nd ed., II §1 and V §1, printed pp. 31, 34–35, 38–39, 99–100, PDF pp. 43, 46–47, 50–51, 109–110; Jürgen Neukirch, Algebraic Number Theory, English ed., 1999, I §8, II §§2–5, 8 and III §1, printed pp. 45–49, 107–109, 116–121, 123–127, 129–130, 134–135, 161–166, 183–185, PDF pp. 64–68, 126–128, 135–140, 142–146, 148–149, 153–154, 180–185, 202–204; Robin Hartshorne, Algebraic Geometry, I §§4–6, II §§4, 6, printed pp. 29–30, 32, 34–35, 39–45, 97–99, 101–102, 106, 136–138, PDF pp. 44–45, 47, 49–50, 54–60, 112–114, 116–117, 121, 151–153"
source_status: verified
status: not-started
---

# Valuations and Places

Modulo $2$, both $X^2+1$ and $X^2-5$ become $(X+1)^2$. Yet $2$ ramifies in $\mathbb Q(i)$ and remains prime in $\mathbb Q(\sqrt5)$. On a curve, setting $x=0$ in either $y^2=x^3$ or $y^2=x^2(1+x)$ gives $y^2=0$. One model hides a single ramified point, the other two unramified points.

What do we have to measure to tell these cases apart?

> [!tip] Where to start
> - **For the opening puzzle**, [[#Repeated roots and ramification|compare the two number fields with the cusp and the node]].
> - **Given a rational prime**, [[#Places of Number Fields|find the places above it]] and [[#Two repeated roots modulo two|test whether reduction of the equation is reliable]].
> - **Given a function**, [[#Places of a rational function field|include the place at infinity]]. At a singularity, [[#One centre and two branches|separate the branches]] before taking orders.
> - **Given an extension**, [[#Counting the places above one place|compute the local degrees]] and compare them with the [[#Product Formula|weights in the product formula]].

## Definition

> [!info] Additive valuation and its ring
> Let $K$ be a field and $\Gamma$ a totally ordered abelian group, with order preserved by translation. An **additive valuation** is a map $v:K^\times\to\Gamma$ extended by $v(0)=+\infty$, with
> $$
> v(xy)=v(x)+v(y),\qquad v(x+y)\ge\min\{v(x),v(y)\}.
> $$
> Its **value group** is the image $v(K^\times)$. The valuation is **trivial** if this image is zero. It is **discrete** here if the image is order-isomorphic to $\mathbb Z$. We normalize a discrete valuation to have image $\mathbb Z$.
>
> The **valuation ring**, its **maximal ideal** and its **residue field** are
> $$
> \mathcal O_v=\{x:v(x)\ge0\},\qquad
> \mathfrak m_v=\{x:v(x)>0\},\qquad
> \kappa(v)=\mathcal O_v/\mathfrak m_v.
> $$
> The ring of a normalized discrete valuation is a **discrete valuation ring** (DVR). A **uniformizer** or **local parameter** is an element $\pi$ with $v(\pi)=1$.

We use Hartshorne's additive order [S15, I §6, unnumbered definitions, printed pp. 39–40, PDF pp. 54–55]. Lang writes a general valuation multiplicatively with zero as the least value [S2, XII §4, VAL 1–3, printed pp. 480–482, PDF pp. 495–497]. In additive notation a larger order means a smaller element in the associated metric, when that metric exists.

> [!info] Absolute value
> An **absolute value** $|\cdot|:K\to\mathbb R_{\ge0}$ vanishes exactly at $0$, is multiplicative and satisfies $|x+y|\le |x|+|y|$. It is **non-Archimedean** when $|x+y|\le\max(|x|,|y|)$, and **Archimedean** otherwise.
>
> For an additive valuation with real values on $K^\times$ and $c>1$, the rule $|x|=c^{-v(x)}$ for $x\ne0$, $|0|=0$, gives a non-Archimedean absolute value. Conversely $v(x)=-\log |x|$ converts such an absolute value to additive form.

Neukirch calls an absolute value a *valuation* and the additive order an *exponential valuation* [S4, II §3, Definitions (3.1), (3.5), Proposition (3.6) and the discussion after (3.7), printed pp. 116, 118, 120, PDF pp. 135, 137, 139]. In Lang's *Algebraic Number Theory*, the word *valuation* is reserved here for the strong triangle inequality [S3, II §1, AV 1–4, printed p. 31, PDF p. 43].

### Places

Two uses of **place** occur in the same collection of exercises.

- **An absolute-value place** is an equivalence class of nontrivial absolute values inducing the same topology. It determines a [[#Completions|completion]] $K_v$. A real embedding, for instance, gives an Archimedean place [Neukirch, S4, II §3, Definition (3.2), printed p. 116, PDF p. 135, and III §1, Definition (1.1), printed p. 183, PDF p. 202].
- **An algebraic place** is a map $\varphi:K\to F\cup\{\infty\}$ to a field with an extra symbol. It preserves $1$, addition and multiplication whenever the right sides are defined. For a valuation ring the canonical such map takes a residue inside the ring and sends poles to $\infty$ [Lang, S2, VII §3, unnumbered definition, printed p. 349, PDF p. 364].

Explicitly,
$$
\varphi_v(x)=
\begin{cases}
x\bmod\mathfrak m_v & x\in\mathcal O_v,\\
\infty & x\notin\mathcal O_v.
\end{cases}
$$
One may embed $\kappa(v)$ into a larger target field. Algebraic places are equivalent if their finite images are identified by a field isomorphism respecting the maps. Equivalently, they have the same valuation ring. An additive valuation is **over $k$** if it vanishes on $k^\times$, equivalently $k\subseteq\mathcal O_v$. Then $\kappa(v)$ contains a copy of $k$. The place is **$k$-rational** if this copy is the whole residue field.

**Check the distinction.** At $3$ on $\mathbb Q$, $|12|_3=1/3$, $v_3(12)=1$ and $\varphi_3(12)=0$ in $\mathbb F_3$. Also $\varphi_3(1/3)=\infty$. At the real place the usual closed unit ball fails to be a ring since $1+1=2$. There is no corresponding residue operation from that ball.

## Intuition

At a prime, count how often a prime factor divides a fraction. At a smooth point, count how often a local coordinate divides a function. Once a uniformizer is chosen, both calculations have the form
$$
x=\pi^m u,\qquad u\in\mathcal O_v^\times.
$$
Here the valuation is normalized and discrete. The integer $m$ gives the order. The nonzero residue $\bar u$ is the first coefficient. For $m>0$ the original element reduces to zero, so taking the residue first would lose the order.

For instance $12=2^2\cdot3$ has order two at $2$, and $t^2+t^3=t^2(1+t)$ has order two at $t=0$. Their unit factors both reduce to $1$ in the corresponding residue fields.

## Key Properties

1. **Unequal orders cannot cancel.** If $v(x)<v(y)$, applying the valuation inequality to $x=(x+y)-y$ forces $v(x+y)=v(x)$. If $v(x)=v(y)<\infty$, then $v(x+y)>v(x)$ exactly when $1+\overline{y/x}=0$ in $\kappa(v)$. In the discrete case this says the leading coefficients cancel.
2. **The ring detects order comparisons.** For $y\ne0$, $v(x)\ge v(y)$ exactly when $x/y\in\mathcal O_v$. Its units are the elements of order zero. This will let us reconstruct the valuation without first finding a formula.
3. **A local degree has two contributions.** When a place extends, a downstairs parameter may acquire order $e$ and the residue field may grow by degree $f$. In a finite separable extension at a discrete place, the sum of $ef$ over the places above it is the extension degree.

## Examples

> [!example] Which places see $12$?
> On $\mathbb Q$ set $|x|_p=p^{-v_p(x)}$ with $v_p(p)=1$. The only finite places at which $12$ has nonzero order are $2$ and $3$. Including the ordinary absolute value gives
> $$
> |12|_\infty |12|_2|12|_3=12\cdot\frac14\cdot\frac13=1.
> $$

> [!example] A zero of degree two and a pole at infinity
> In $\mathbb F_5(t)$ take $h=(t^2-2)/(t-1)$. The squares modulo $5$ are $0,1,4$, so $t^2-2$ is irreducible. The numerator gives one zero of order one whose residue field has degree two. The denominator gives a simple pole at $1$. With $u=1/t$ we get
> $$
> h=\frac{1-2u^2}{u(1-u)}.
> $$
> Thus infinity is another simple pole. The three orders sum to $-1$. Weighting them by their residue degrees gives $2-1-1=0$.

The first example needs the real place. The second needs both infinity and the residue degree. We will derive both balances in the [[#Product Formula|product formula]].

### Repeated roots and ramification

> [!note] Why do the same repeated roots give different answers?
> A repeated root tells us what happened to the **chosen equation**. To test for ramification, pass to the [[02 - Ring Theory/Concepts/Integral Ring Extensions and Integrally Closed Domains|integral closure]] and measure the order of the base parameter at each prime or branch there.
>
> **Number fields.** Modulo $2$, both $X^2+1$ and $X^2-5$ become $(X+1)^2$.
>
> - In $\mathbb Z[i]$, the identity $2=-i(1+i)^2$ gives one prime above $2$ with ramification index $e=2$ and residue degree $f=1$.
> - In $\mathbb Q(\sqrt5)$, the order $\mathbb Z[\sqrt5]$ has index two in the full ring of integers $\mathbb Z[\omega]$, where $\omega=(1+\sqrt5)/2$. The minimal polynomial $X^2-X-1$ of $\omega$ reduces to the irreducible $X^2+X+1$. Thus $2$ stays prime with $e=1$ and $f=2$. The repeated root disappears on passing to the full ring.
>
> **Complex curves.** At $x=0$, both $y^2=x^3$ and $y^2=x^2(1+x)$ give $y^2=0$. Use $u=y/x$ on the normalization.
>
> - At the cusp, $x=u^2$. The single point $u=0$ has $e=2$. A loop around $x=0$ exchanges the two sheets.
> - At the node, $x=(u-1)(u+1)$. The points $u=1$ and $u=-1$ each have $e=1$. Both lie over the same plane point, and a small loop fixes each sheet.
>
> **The common calculation.** For a place $P$ above $Q$, let $\pi_Q$ be a uniformizer downstairs and normalize $v_P$ to have value group $\mathbb Z$. Then
> $$
> \boxed{e(P/Q)=v_P(\pi_Q)}.
> $$
> Here $\pi_Q$ is $2$ or $x$, respectively. All four extensions have degree two and separable residue extensions, so ramification is detected by $e>1$. The inert prime contributes $1\cdot2$ through its residue degree, the node contributes $1\cdot1+1\cdot1$ through its two branches, and each ramified example contributes $2\cdot1$ through a single point of order two.
>
> See [[#Two repeated roots modulo two|Neukirch's conductor test]] and [[#One centre and two branches|the two valuation rings at the node]] for the detailed arguments.

## Theorems

### How much does the valuation ring determine?

> [!abstract] Proposition (independent formulation) — Recovering an order from a ring
> A subring $A\subseteq K$ is a valuation ring of $K$ if and only if for each $x\in K^\times$ at least one of $x,x^{-1}$ belongs to $A$. The ring determines the valuation up to order-preserving isomorphism of its value group.

**Proof.** A valuation gives this alternative since $v(x^{-1})=-v(x)$. Conversely write $\Gamma=K^\times/A^\times$ additively and put
$$
[x]\ge[y]\quad\Longleftrightarrow\quad x/y\in A.
$$
Multiplying by units does not affect membership. The alternative makes the order total, and both inequalities hold exactly when $x/y$ is a unit. The order is translation invariant. If $[x]\ge[y]$ then $(x+y)/y=1+x/y\in A$, proving the valuation inequality with the convention for a zero sum. The class map has ring $A$. Any other valuation with that ring has kernel $A^\times$ on $K^\times$ and induces the same comparisons. The nonunits of $A$ are exactly the elements of positive value, so $A$ is a [[02 - Ring Theory/Concepts/Local Rings|local ring]].

This supplies the verification in Lang, XII §4 [S2, printed pp. 480–482, PDF pp. 495–497] and [[02 - Ring Theory/Exercises/Exercise R379 - The Ordered Value Group of an Arbitrary Valuation Ring|R379]] [Neukirch, S4, II §3, Exercise 4, printed p. 123, PDF p. 142]. For an algebraic place the finite elements form such a ring since a pole has reciprocal of residue zero. Its maximal ideal is the zero fibre, so its finite values factor through the residue field.

**Why allow ordered groups?** In $k((u))((t))$, give a nonzero series with first term $a_m(u)t^m$ the pair $(m,\operatorname{ord}_u a_m)$, ordered lexicographically. Products multiply the leading coefficients. In sums either the first $t$-order increases or the $u$-order of the leading coefficient satisfies the usual inequality. Now $v(t)>n v(u)>0$ for every positive integer $n$. No subgroup of $\mathbb R$ admits these comparisons. The ring and its place still make sense.

> [!abstract] Proposition (3.9) (Neukirch, II §3) — Ideals in a DVR
> If $v$ is normalized discrete with uniformizer $\pi$, every nonzero ideal of $\mathcal O_v$ is $\pi^n\mathcal O_v$ for a unique integer $n\ge0$ [S4, printed p. 121, PDF p. 140].

**Proof.** Take the smallest order $n$ of a nonzero member of the ideal. Such a member is $\pi^n$ times a unit. Every other member is divisible by $\pi^n$ in the ring. This proves the claim and in particular $\mathfrak m_v=(\pi)$. Two uniformizers differ by a unit, so orders are intrinsic.

> [!abstract] Theorem 6.2A (Hartshorne, I §6) — Recognizing a DVR
> Let $A$ be a Noetherian local domain of dimension one with maximal ideal $\mathfrak m$. The conditions (i) $A$ is a DVR, (ii) $A$ is integrally closed, (iii) $A$ is regular and (iv) $\mathfrak m$ is principal are equivalent [S15, printed p. 40, PDF p. 55].

**Proof status.** Hartshorne cites Atiyah–Macdonald. We use this criterion twice. Localizing a [[02 - Ring Theory/Concepts/Dedekind Rings and Fractional Ideals|Dedekind domain]] at a nonzero prime gives an integrally closed local domain of dimension one. Taking the local ring at a nonsingular closed point of a curve gives a regular one.

### Places of $\mathbb{Q}$

> [!abstract] Proposition (3.3) (Neukirch, II §3) — Equivalence of absolute values
> Two nontrivial absolute values on a field induce the same topology exactly when one is a positive power of the other [S4, printed p. 117, PDF p. 136].

**Proof.** The topology determines $|x|<1$ through convergence of $x^n$ to $0$. Fix $|a|_1>1$, so $|a|_2>1$ as well. For every integer $m$ and positive $n$, compare $x^n/a^m$ with $1$ in both absolute values. For $x\ne0$ the ratios $\log |x|_i/\log |a|_i$ have the same rational upper bounds $m/n$, hence are equal. The converse follows by rescaling the radii of balls. This is Neukirch's argument.

> [!abstract] Proposition (3.7) (Neukirch, II §3) — Ostrowski's classification on the rationals
> Every nontrivial absolute value on $\mathbb Q$ is equivalent to exactly one of the usual absolute value or $|\cdot|_p$ for a rational prime $p$ [S4, printed pp. 119–120, PDF pp. 138–139].

**Proof, expanding the two cases in the book.** Write $A(x)$ for the given absolute value. If the values on the integers are bounded by $B$, the binomial theorem gives
$$
A(x+y)^n\le B(n+1)\max(A(x),A(y))^n.
$$
Taking $n$th roots and passing to the limit gives the strong triangle inequality [Proposition (3.6), S4, printed p. 118, PDF p. 137]. Then $A(m)\le1$ on $\mathbb Z$. The integers with $A(m)<1$ form a nonzero prime ideal $(p)$, since otherwise every nonzero rational would have value one. Factoring off powers of $p$ gives $A(x)=A(p)^{v_p(x)}$.

Otherwise pick $m>1$ with $A(m)>1$. Expand $m^r$ in an arbitrary integer base $n>1$. There are at most $1+r\log_n m$ digits, each of absolute value at most $n$, so
$$
A(m)^r\le n(1+r\log_n m)\max\{1,A(n)^{r\log_n m}\}.
$$
First this forces $A(n)>1$ for every $n>1$. Next take $r$th roots, pass to the limit and interchange $m,n$. We get $\log A(m)/\log m=\log A(n)/\log n=s>0$. Multiplicativity gives $A(x)=|x|_\infty^s$, with $s\le1$ by the triangle inequality. Distinct primes are distinguished by which integer prime has value below one.

Neukirch's **Theorem (4.2)** concerns a different classification, that of complete Archimedean fields. We use it under [[#Completions|Completions]].

### Places of Number Fields

How does a place of $\mathbb Q$ give several places of a number field $K$? A nontrivial absolute value on $K$ restricts nontrivially to $\mathbb Q$. Indeed, if the restriction were trivial, all nonzero integers would have absolute value one. The binomial argument above would make the absolute value on $K$ non-Archimedean. Then a nonzero algebraic element with nonzero order would give a uniquely smallest term in its minimal polynomial. Such a sum cannot vanish.

> [!abstract] Extension Theorem (8.1)(i)–(ii) (Neukirch, II §8)
> Let $L/K$ be algebraic. Fix a nontrivial absolute value on $K$ with completion $K_v$ and extend it to an algebraic closure $\overline{K_v}$. Every extension to $L$ comes from a $K$-embedding $L\hookrightarrow\overline{K_v}$. Two embeddings give the same absolute value exactly when they are conjugate over $K_v$ [S4, printed pp. 161–162, PDF pp. 180–181].

**Proof idea.** Neukirch uses uniqueness of the extended absolute value over the complete field. For the converse, embeddings inducing the same absolute value identify the images isometrically. Extending that identification by continuity over $K_v$ and then to the algebraic closure gives the conjugacy. For number fields see also Lang, *Algebraic Number Theory*, II §1, Theorem 2 [S3, printed pp. 38–39, PDF pp. 50–51].

**Above infinity.** Apply this with base $\mathbb Q$, whose real completion has algebraic closure $\mathbb C$. Each real embedding gives one real place. A conjugate pair of nonreal embeddings gives one complex place. Counting embeddings gives $r_1+2r_2=[K:\mathbb Q]$. Thus $\mathbb Q(i)$ has one infinite place whereas $\mathbb Q(\sqrt5)$ has two [Neukirch, S4, III §1, discussion after Definition (1.1), printed p. 183, PDF p. 202].

**Above $p$.** Let $\mathcal O_K$ be the ring of integers. Any valuation ring extending the $p$-adic ring contains $\mathcal O_K$. Indeed a root of a monic integral equation cannot have negative order, since its highest power would have uniquely smallest order. The centre $\mathfrak p=\mathfrak m_v\cap\mathcal O_K$ contains $p$. Elements outside $\mathfrak p$ are units in $\mathcal O_v$, giving
$$
(\mathcal O_K)_{\mathfrak p}\subseteq\mathcal O_v.
$$
The left side is a DVR. Its uniformizer has positive value in the right side, and its units stay units. Writing any field element as a power of that uniformizer times a unit proves equality. Conversely every nonzero prime ideal yields such a place. The normalized order $v_{\mathfrak p}(a)$ is the exponent of $\mathfrak p$ in the principal [[02 - Ring Theory/Concepts/Dedekind Rings and Fractional Ideals|fractional ideal]] $(a)$ [S3, II §1, printed pp. 34–35, PDF pp. 46–47].

### Places of a rational function field

Replace $\mathbb Z$ by $k[t]$. Which valuations did that choice of affine coordinate leave out?

> [!abstract] Proposition (independent solution of Neukirch, II §3, Exercise 3, with the constant-field condition)
> For any field $k$, the nontrivial valuations of $k(t)$ **trivial on $k$**, up to equivalence, are the orders at monic irreducible polynomials $P\in k[t]$ and the order at infinity. For $g,h\in k[t]\setminus\{0\}$,
> $$
> v_P(g/h)=\operatorname{ord}_P(g)-\operatorname{ord}_P(h),
> \qquad v_\infty(g/h)=\deg h-\deg g.
> $$
> The residue fields are $k[t]/(P)$ and $k$, respectively [S4, printed p. 123, PDF p. 142, [[03 - Field Theory/Exercises/Exercise F131 - Valuations of a Rational Function Field and the Constant Field Condition|F131]]].

**Proof.** For $v(t)\ge0$, $k[t]\subseteq\mathcal O_v$. The kernel of reduction on $k[t]$ is $\mathfrak m_v\cap k[t]$. It is nonzero since otherwise every nonzero polynomial, hence every nonzero fraction, would have value zero. It is a prime ideal $(P)$. Factoring out powers of $P$ leaves only units, giving $\mathcal O_v=k[t]_{(P)}$ and the first formula. For $v(t)<0$ put $u=1/t$. The centre in $k[u]$ is $(u)$ since $v(u)>0$. The order of a polynomial in $t$ is then minus its degree. This gives the second formula and the residue at infinity by evaluation in $u$.

> [!warning] Two details in the printed sources
> - Neukirch's Exercise 3 omits the restriction on constants. For $k=\mathbb Q$ the Gauss valuation $\min_i v_p(a_i)$ on nonzero $\sum a_i t^i$ extends to fractions and takes value one on $p$. To check multiplicativity, remove powers of $p$ so both reductions are nonzero. Their product stays nonzero in $\mathbb F_p[t]$ [S4, II §3, discussion before Proposition (3.7), printed p. 119, PDF p. 138].
> - In Lang's proof the first intersection on printed p. 486 is $\mathfrak o\cap k[t]$. With $t\in\mathfrak o$ this is all of $k[t]$. The argument needs the kernel $\mathfrak m\cap k[t]$, as used in the next sentence [S2, XII §4, PDF p. 501].

> [!abstract] Example (Lang, XII §4, unnumbered) — Passing to one-variable function fields
> Let $K/k$ be finitely generated of transcendence degree one. Every proper valuation ring of $K$ containing $k$ is discrete and has residue field finite over $k$. For a parameter $t$ only finitely many such places have $v(t)>0$ [S2, printed pp. 485–486, PDF pp. 500–501].

**Proof.** By [[03 - Field Theory/Concepts/Function Fields#The one-variable equivalence|finite generation in one variable]], $K/k(t)$ is finite. Restriction to $k(t)$ is nontrivial by the minimal-polynomial argument used for number fields. Its value group is cyclic. Lang's Corollary 4.5 and Proposition 4.6 [S2, XII §4, printed pp. 483–484, PDF pp. 498–499] give discreteness and finite residue degree upstairs. The places with $v(t)>0$ lie above $(t)$, and there are finitely many by Corollary 4.9 [S2, printed p. 485, PDF p. 500].

**What counts as a point?** Over $k=\mathbb F_5$ the place $(t^2-2)$ of the opening example has residue field $\mathbb F_{25}$. The residue of $t$ is a root of $T^2-2$ in this field. It is a closed point of degree two with no $\mathbb F_5$-coordinate. Over an algebraic closure it splits into two points. The place at infinity remains a discrete, non-Archimedean place even when $k=\mathbb C$.

### Which elements have no poles?

> [!abstract] Proposition 3.6 (Lang, VII §3) — Integrality tested by places
> Let $A$ be a subring of a field $K$. An element $x\in K$ is integral over $A$ exactly when $x$ belongs to every valuation ring of $K$ containing $A$. Equivalently, every algebraic place finite on $A$ is finite on $x$ [S2, printed pp. 351–352, PDF pp. 366–367].

**Proof.** An integral element has nonnegative order in each such ring by the monic equation argument. Conversely suppose $x\ne0$ is not integral. Then $x^{-1}$ is a nonunit in $A[x^{-1}]$, since an expression of $x$ as a polynomial in $x^{-1}$ would give a monic equation after clearing powers. Reduce modulo a maximal ideal containing $x^{-1}$, embed the resulting residue field into its algebraic closure and extend the composite to a place of $K$ by Lang's VII §3, Corollary 3.3 [S2, printed p. 348, PDF p. 363]. The place is finite on $A$ and sends $x$ to $\infty$. This proves the converse as in Lang.

**Take $A=k$.** Integrality over a field is algebraicity. For a one-variable $K/k$ we obtain
$$
\bigcap_{v\ \mathrm{over}\ k}\mathcal O_v
=\{x\in K:x\text{ is algebraic over }k\}.
$$
These are the [[03 - Field Theory/Concepts/Function Fields#Constant Fields|algebraic constants]]. In $\mathbb Q(\sqrt2)(t)$, $\sqrt2$ has no pole although it is outside $\mathbb Q$. In $k(t)$ testing only the finite polynomial places would leave every polynomial. Testing infinity leaves exactly $k$.

### One centre and two branches

A valuation belongs to a field. To say *where* it lives, choose a model $X$ with function field $K$. A point $P$ is a **centre** of $v$ if $\mathcal O_v$ dominates the local ring at $P$, meaning
$$
\mathcal O_{X,P}\subseteq\mathcal O_v,\qquad
\mathfrak m_v\cap\mathcal O_{X,P}=\mathfrak m_P.
$$
Every function regular at $P$ can then be reduced, and the ones vanishing at $P$ reduce to zero [Hartshorne, S15, I §6, printed p. 40, PDF p. 55].

> [!abstract] Exercise 4.5(a)–(b) (Hartshorne, II §4) — Existence and uniqueness of a centre
> Let $X$ be an integral scheme of finite type over a field $k$ with function field $K$. A valuation of $K/k$ has at most one centre on a separated $X$ and exactly one on a proper $X$ [S15, printed p. 106, PDF p. 121].

**Independent deduction from the hint.** A centre gives a morphism $\operatorname{Spec}\mathcal O_v\to X$ extending the generic point $\operatorname{Spec}K\to X$. Conversely the image of the closed point gives the domination condition. The valuative criterion for separatedness gives uniqueness, and the one for properness gives existence [S15, II §4, Theorem 4.3, Lemma 4.4 and Theorem 4.7, printed pp. 97–99, 101–102, PDF pp. 112–114, 116–117].

For example $v_\infty(t)=-1$ precludes a centre on $\mathbb A^1_t$, where $t$ is regular everywhere. On the [[08 - Arithmetic Geometry/Concepts/Affine and Projective Varieties|projective line]] the coordinate $1/t$ has positive order at infinity. We have recovered the missing point.

> [!abstract] Proposition 6.7 (Hartshorne, II §6) — The complete curve of a field
> Let $X$ be a nonsingular curve over an algebraically closed field $k$, with $K=k(X)$. The curve is projective if and only if it is complete, equivalently if and only if it is isomorphic to the scheme associated with $C_K$. In the classical description the points of $C_K$ are the DVRs of $K/k$ [S15, printed pp. 136–137, PDF pp. 151–152].

**Proof outline.** At a nonsingular closed point the local ring is regular [S15, I §5, Theorem 5.1 and the following definition, printed p. 32, PDF p. 47], hence a DVR by Theorem 6.2A. Any valuation ring dominating it equals it by the uniformizer argument above. On a complete curve each such valuation has a unique centre, giving the closed-point correspondence. Hartshorne uses the projectivity of $C_K$ from I §6, Theorem 6.9 [S15, printed pp. 44–45, PDF pp. 59–60]. See [[03 - Field Theory/Concepts/Function Fields#From a field to a curve and back|the construction from all valuation rings]].

**Return to the singular plane curves.** Work over $\mathbb C$ and put $u=y/x$ in each function field. The ratio makes sense there even when the plane coordinates at the centre are both zero.

| Curve | Equations in $u$ | Points over $x=0$ | Orders of $x$ |
|---|---|---|---|
| Cusp $y^2=x^3$ | $x=u^2$, $y=u^3$ | $u=0$ | $2$ |
| Node $y^2=x^2(1+x)$ | $x=u^2-1$, $y=u(u^2-1)$ | $u=1,-1$ | $1,1$ |

Both fields are $\mathbb C(u)$. At the node the rings $\mathbb C[u]_{(u-1)}$ and $\mathbb C[u]_{(u+1)}$ each dominate the original local ring. In both rings $x,y$ have positive order and every polynomial nonzero at the origin remains a unit. Yet $u$ has residues $1$ and $-1$. Thus a valuation can have a unique centre while a centre supports several valuations. Hartshorne's blowup gives these two points [S15, I §4, Example 4.9.1, printed pp. 29–30, PDF pp. 44–45]. Their separation here uses characteristic different from two.

On the [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#A node has two local branches|two analytic charts at the node]] a small loop around $x=0$ fixes each sheet. At the cusp it exchanges $u$ and $-u$. See [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#A node, a cusp and a misleading double root|the continuation calculation]]. The orders on the separate branches explain why $y^2=0$ alone gave the wrong test.

> [!note] Recovering plane coordinates at a rational place
> In [[08 - Arithmetic Geometry/Exercises/Exercise AG23 - Local Uniformization at a Rational Place|AG23]], Lang starts with a DVR of a one-variable $K/k$ with residue field $k$, a uniformizer $x$ and $K/k(x)$ separable. He asks for $y$ with $K=k(x,y)$ and a plane equation whose $Y$-derivative is nonzero at the residue point. The converse in [[08 - Arithmetic Geometry/Exercises/Exercise AG24 - A Smooth Point Determines a Unique Valuation|AG24]] starts with such a point $(a,b)$ and obtains a unique valuation ring and uniformizer $x-a$. See [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#From a valuation to a smooth chart|the local construction]].
>
> **Source issue.** Exercise 19 refers to Exercise 17. The local uniformization problem it reverses is Exercise 18 [Lang, S2, XII, Exercises 18–19, printed p. 498, PDF p. 513].

### Counting the places above one place

> [!abstract] Theorem 4.1 (Lang, XII §4) — Extension of valuations
> For any field extension $L/K$, a valuation of $K$ extends to $L$, allowing enlargement of the ordered value group [S2, printed p. 482, PDF p. 497].

**Proof idea.** Lang extends the residue map of the original valuation ring to a maximal homomorphism into an algebraic closure of the residue field [S2, VII §3, Theorem 3.2 and Corollary 3.3, printed pp. 347–348, PDF pp. 362–363]. Its domain is a valuation ring in $L$. If $x\in K$ was outside the original ring, $x^{-1}$ already had residue zero. Thus $x$ cannot enter the enlarged domain, which restricts to the required ring.

> [!abstract] Proposition 4.8 (Lang, XII §4) — Finding an extension by localization
> Let $L/K$ be finite, $A$ a valuation ring of $K$ and $B$ its [[02 - Ring Theory/Concepts/Integral Ring Extensions and Integrally Closed Domains|integral closure]] in $L$. For an extension ring $\mathcal O_w$ of $A$, put $\mathfrak P=\mathfrak m_w\cap B$. Then $\mathcal O_w=B_{\mathfrak P}$ [S2, printed pp. 484–485, PDF pp. 499–500].

**Proof status and use.** Lang proves the localization statement. Conversely a valuation ring dominating $B_{\mathfrak P}$ exists for each prime above $\mathfrak m_A$ [Hartshorne, S15, I §6, Theorem 6.1A, cited from other texts, printed p. 40, PDF p. 55]. It restricts to $A$ by the reciprocal argument, so Proposition 4.8 identifies it with $B_{\mathfrak P}$. The extensions are finite in number and are conjugate in a Galois extension [Lang, S2, Corollaries 4.9–4.10, printed p. 485, PDF p. 500]. See [[02 - Ring Theory/Exercises/Exercise R387 - Integral Closure Localized at a Valuation Prime|R387]] for the localization problem [S4, II §8, Exercise 6, printed p. 166, PDF p. 185].

**Two normalizations.** Write $w\mid v$ for a place over $v$. With the same scale on $K$, the **ramification index** is the index of the old value group in the new one. The **residue degree** is $f_w=[\kappa(w):\kappa(v)]$. If we instead normalize the two discrete orders separately to have image $\mathbb Z$, then
$$
v_w(a)=e_w v(a)\quad(a\in K^\times),\qquad
e_w=v_w(\pi_v).
$$
Thus $v_w/e_w$ restricts to $v$ on $K$. The integer-valued $v_w$ counts upstairs orders. A place is **unramified** when $e_w=1$ and the residue extension is separable [S4, I §8, printed pp. 45–46, 49, PDF pp. 64–65, 68].

> [!abstract] Proposition 4.6 (Lang, XII §4) — The bound at one extension
> For a finite extension $L/K$ and any one extension of a valuation, $e_w f_w\le[L:K]$ [S2, printed pp. 483–484, PDF pp. 498–499].

**Proof.** Use an extension with $w\vert_K=v$. Choose elements $a_i$ whose values represent distinct cosets modulo the old value group. Choose units $b_j$ whose residues are independent over $\kappa(v)$. In a nonzero row $\sum_j c_{ij}b_j$ with $c_{ij}\in K$, divide by a coefficient of smallest value. The reduced row is nonzero by residue independence. Its original value therefore equals that minimum. After multiplying by $a_i$ the nonzero rows have values in distinct cosets, so their sum cannot vanish. Thus the $a_i b_j$ are linearly independent. Taking arbitrary finite selections gives finiteness and the bound. This follows Lang's proof.

> [!abstract] Proposition (8.2) (Neukirch, I §8) — The fundamental identity for prime ideals
> Let $A$ be a Dedekind domain with fraction field $K$, $L/K$ finite separable, and $B$ the integral closure of $A$ in $L$. For a nonzero prime $\mathfrak p$ write $\mathfrak pB=\prod_i\mathfrak P_i^{e_i}$ and $f_i=[B/\mathfrak P_i:A/\mathfrak p]$. Then
> $$
> \sum_i e_i f_i=[L:K].
> $$
> [S4, printed pp. 45–47, PDF pp. 64–66].

**Proof, using the same filtration locally.** After localizing at $\mathfrak p$, $B$ is a finite torsion-free module over a DVR, hence free of rank $[L:K]$. Here finiteness uses separability as in Proposition (8.1). Thus $B/\mathfrak p B$ has that dimension over $A/\mathfrak p$. The [[02 - Ring Theory/Concepts/Product Rings and the Chinese Remainder Theorem|Chinese remainder theorem]] splits the quotient into $B/\mathfrak P_i^{e_i}$. Each has $e_i$ successive layers $\mathfrak P_i^j/\mathfrak P_i^{j+1}$, each one-dimensional over $B/\mathfrak P_i$ by multiplication by a local uniformizer power. The $i$th summand therefore contributes $e_i f_i$.

> [!abstract] Proposition 6.9 (Hartshorne, II §6) — The same count on curves
> For a finite morphism $f:X\to Y$ of nonsingular curves over an algebraically closed field and any divisor $D$ on $Y$, $\deg f^*D=(\deg f)\deg D$. In particular, if $\pi_Q$ is a uniformizer at a closed point $Q$, then
> $$
> \deg f=\sum_{P\mid Q}v_P(f^*\pi_Q)
> $$
> [S15, printed pp. 137–138, PDF pp. 152–153].

**Proof idea.** Hartshorne uses the same free-module and filtration argument. Finiteness of the morphism supplies the finite module, so the proof works even for inseparable finite maps. Every residue degree is one. See [[03 - Field Theory/Concepts/Function Fields#How many points lie over one value?|degrees of fibres]] and [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#Recovering a complete fibre|how to recover a missing point above infinity]].

### Two repeated roots modulo two

> [!abstract] Proposition (8.3) (Neukirch, I §8) — When polynomial reduction computes prime decomposition
> In the Dedekind setting of Proposition (8.2), take an integral primitive element $\theta$ with minimal polynomial $F$. Suppose $\mathfrak p B$ is coprime to the conductor $\{b\in B:bB\subseteq A[\theta]\}$. Write $\bar F=\prod_i\bar F_i^{m_i}$ over $A/\mathfrak p$ with distinct monic irreducible factors. For monic lifts $F_i$, the primes above $\mathfrak p$ are $\mathfrak p B+F_i(\theta)B$, with $e_i=m_i$ and $f_i=\deg\bar F_i$ [S4, printed pp. 47–48, PDF pp. 66–67].

**Proof idea.** The conductor condition makes $A[\theta]$ and $B$ agree after localizing at $\mathfrak p$. Hence $B/\mathfrak pB\simeq(A/\mathfrak p)[X]/(\bar F)$. Factoring this quotient gives the prime ideals and their successive layers. This is the point in Neukirch's proof where a poorly chosen order can change the answer.

**First field.** The [[03 - Field Theory/Concepts/Quadratic Number Fields and Rings of Integers|ring of integers]] of $\mathbb Q(i)$ is $\mathbb Z[i]$. Now $X^2+1$ reduces to $(X+1)^2$ at $2$, and $2=-i(1+i)^2$ verifies $(e,f)=(2,1)$ directly.

**Second field.** With $\theta=\sqrt5$ the order $\mathbb Z[\theta]$ has index two in $\mathbb Z[\omega]$, where $\omega=(1+\sqrt5)/2$. The repetition in $X^2-5\bmod2$ is misleading. The integral basis generator satisfies
$$
\omega^2-\omega-1=0,\qquad
X^2-X-1\equiv X^2+X+1\pmod2.
$$
The latter has no root in $\mathbb F_2$. The quotient is $\mathbb F_4$, so $(2)$ stays prime, with $(e,f)=(1,2)$.

**Check the rings independently.** For $d=-1,5$, write an algebraic integer in $\mathbb Q(\sqrt d)$ as $a+b\sqrt d$ with rational $a,b$. Its trace gives $m=2a\in\mathbb Z$ and its norm gives $d(2b)^2=m^2-4N(a+b\sqrt d)\in\mathbb Z$. Squarefreeness forces $n=2b\in\mathbb Z$. The norm condition is $m^2\equiv dn^2\bmod4$, forcing both even for $d=-1$ and equal parity for $d=5$. Conversely these conditions give integral trace and norm, hence a monic integral quadratic equation. This proves the two descriptions. Compare [[03 - Field Theory/Exercises/Exercise F137 - All Valuations of Q Sqrt Five|F137]], [[03 - Field Theory/Exercises/Exercise F138 - All Valuations of the Gaussian Number Field|F138]] and [[02 - Ring Theory/Exercises/Exercise R386 - Local Polynomial Factors and Dedekinds Prime Decomposition Criterion|R386]] [S4, II §8, Exercises 1, 2 and 5, printed pp. 165–166, PDF pp. 184–185].

**A common calculation in both settings.** Compare $\mathbb Q(i)/\mathbb Q$ with $\mathbb F_5(z)/\mathbb F_5(t)$, $t=z^2$. The integral closures on the affine charts are $\mathbb Z[i]$ and $\mathbb F_5[z]$, respectively. In the second case $z$ is integral and the polynomial ring is integrally closed.

| Behaviour | Reduce $X^2+1$ at $p$ | Reduce $Z^2-t$ at $t=a$ | Pairs $(e,f)$ |
|---|---|---|---|
| Split | $p=5$, roots $2,-2$ | $a=1$, roots $1,-1$ | $(1,1),(1,1)$ |
| Inert | $p=3$, irreducible | $a=2$, irreducible | $(1,2)$ |
| Ramified | $p=2$, double root $1$ | $a=0$, double root $0$ | $(2,1)$ |

Each row accounts for degree two. On the function-field side infinity also ramifies because $1/t=(1/z)^2$. In the ramified row the indices agree but the residue characteristics differ. The Gaussian prime above $2$ is wildly ramified since the residue characteristic divides $e$. The map $z^2=t$ in characteristic five is tame since $5$ is prime to $e=2$ and the residue extensions are separable. See [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Ramification and the different in positive characteristic|why the different records more than the index]].

### Completions

The completion $K_v$ consists of Cauchy sequences for an absolute value representing $v$, modulo sequences tending to zero. Equivalent absolute values give the same Cauchy sequences by Proposition (3.3) [Neukirch, S4, II §4, Definition (4.1) and construction, printed pp. 123–124, PDF pp. 142–143].

> [!abstract] Theorem (4.2) (Neukirch, II §4, Ostrowski) — Complete Archimedean fields
> A field complete for an Archimedean absolute value is isomorphic to $\mathbb R$ or $\mathbb C$, with absolute value the usual modulus raised to a fixed power $0<s\le1$ [S4, printed pp. 124–125, PDF pp. 143–144].

**Proof status.** Neukirch identifies the closure of $\mathbb Q$ with $\mathbb R$ and proves that every element satisfies a real quadratic equation. We use the result. At a real or complex place the ordinary embedding has closure $\mathbb R$ or $\mathbb C$, respectively.

> [!abstract] Proposition (4.3) (Neukirch, II §4) — Residues survive completion
> For a field with a nontrivial non-Archimedean absolute value, completion induces an isomorphism of residue fields. For a discrete valuation it also induces
> $$
> \mathcal O_v/\mathfrak m_v^n\simeq\mathcal O_{K_v}/\mathfrak m_{K_v}^n
> \quad(n\ge1).
> $$
> The value group is unchanged, as shown immediately before the proposition [S4, printed p. 126, PDF p. 145].

**Independent proof.** Approximate any nonzero $x\in K_v$ by $a\in K$ with $|x-a|<|x|$. Then $|a|=|x|$. For integral $x$, approximation with error of positive order gives the same residue. In the discrete case require order at least $n$ instead. This proves surjectivity. The order of an element of $K$ is unchanged, giving injectivity on each quotient.

> [!abstract] Proposition (4.4) (Neukirch, II §4) — Expansions in a uniformizer
> With a discrete valuation, fix a uniformizer $\pi$ and a set of residue representatives in $\mathcal O_v$ containing zero. Every nonzero element of $K_v$ has a unique convergent expansion
> $$
> x=\pi^m(a_0+a_1\pi+a_2\pi^2+\cdots)
> $$
> with $m\in\mathbb Z$, $a_0\ne0$ and each $a_j$ a chosen representative [S4, printed pp. 126–127, PDF pp. 145–146].

**Proof.** Start with $m=v(x)$ and take the residue representative of $x/\pi^m$. Subtract it, divide by $\pi$ and repeat. The remainder after $n$ terms has order at least $m+n$. Two expansions with a first differing digit would have a difference of finite order. This is the successive reduction in the book.

| Field and place | Completion | Uniformizer | Residue representatives |
|---|---|---|---|
| $\mathbb Q$ at $p$ | $\mathbb Q_p$ | $p$ | $0,\ldots,p-1$ |
| $k(t)$ at $t=a\in k$ | $k((t-a))$ | $t-a$ | $k$ |
| $k(t)$ at infinity | $k((1/t))$ | $1/t$ | $k$ |

For example $\sum_{j\ge0}p^j=1/(1-p)$ in $\mathbb Q_p$, and $\sum_{j\ge0}u^j=1/(1-u)$ in $k((u))$. The same finite geometric identity proves both. The first expansion uses [[08 - Arithmetic Geometry/Concepts/p-adic Numbers|digits with carries]]. In the second the representatives form a coefficient field. Over $\mathbb C$ a formal Laurent series in the completion can have zero analytic radius of convergence, for instance $\sum_{n\ge0} n!u^n$.

**Which ring was completed?** At the node $y^2=x^2(1+x)$ the completion of the singular local ring is isomorphic to $\mathbb C[\![U,V]\!]/(UV)$ [Hartshorne, S15, I §5, Example 5.6.3, printed pp. 34–35, PDF pp. 49–50]. Indeed $1+x$ has a formal square root with constant coefficient one, and $U=y-x\sqrt{1+x}$, $V=y+x\sqrt{1+x}$ have independent linear parts. This ring has zero divisors. Completing each branch DVR separately gives a power series domain on each branch. Completing the *field* in the corresponding valuation gives its Laurent series field.

### Local Fields

In Neukirch's convention a **non-Archimedean local field** is complete for a nontrivial discrete valuation and has finite residue field [S4, II §5, unnumbered definition, printed p. 134, PDF p. 153].

> [!abstract] Proposition (5.1) (Neukirch, II §5) — Local compactness
> The valuation ring of a non-Archimedean local field is compact, and the field is locally compact [S4, printed p. 135, PDF p. 154].

**Proof.** Each quotient by $\mathfrak m^n$ is finite by the successive layers of the DVR. Completeness identifies the ring with the inverse limit of these finite discrete rings, a closed subset of their compact product. Its translates are compact open neighbourhoods. This is Neukirch's proof, also the problem in [[08 - Arithmetic Geometry/Exercises/Exercise AG20 - Compactness of a Complete Discrete Valuation Ring|AG20]] [Lang, S2, XII, Exercise 8, printed p. 496, PDF p. 511].

**Why the residue field matters.** The ring $\mathbb C[\![u]\!]$ has an open cover by the disjoint residue classes $a+u\mathbb C[\![u]\!]$ for $a\in\mathbb C$ with no finite subcover. Each ball $a+u^n\mathbb C[\![u]\!]$ is closed and homeomorphic to the ring, and these balls form a neighbourhood basis. Thus $\mathbb C((u))$ is complete and discretely valued but fails local compactness.

> [!abstract] Proposition (5.2) (Neukirch, II §5) — Classification
> The non-Archimedean local fields are precisely the finite extensions of $\mathbb Q_p$ and of $\mathbb F_p((t))$, as $p$ ranges over primes [S4, printed p. 135, PDF p. 154].

**Proof outline.** In characteristic zero the closure of $\mathbb Q$ is $\mathbb Q_p$, and Neukirch invokes finite dimensionality of a locally compact vector space over this field. In characteristic $p$, lift the roots of $X^q-X$ for $q=\#\kappa$ using [[08 - Arithmetic Geometry/Concepts/Henselian Fields and Henselization|Hensel's lemma]] (4.6) [S4, II §4, printed pp. 129–130, PDF pp. 148–149]. They form a coefficient field since the $q$th power fixes sums, products and inverses of its nonzero fixed elements. Expand in a uniformizer. This gives $\kappa((\pi))$. The converse uses completeness and the finite bounds on the value group and residue degree. See [[08 - Arithmetic Geometry/Concepts/Local Fields#Extensions of Local Fields|extensions of local fields]].

### How does completion detect splitting?

> [!abstract] Proposition 2.5 (Lang, XII §2) — Uniqueness over a complete field
> For a field complete under a nontrivial absolute value, every algebraic extension has a unique extending absolute value. Every finite extension is complete [S2, printed pp. 473–474, PDF pp. 488–489].

**Proof status.** Lang uses equivalence of norms in finite dimension and defers non-Archimedean existence to XII §4, Corollary 4.4 [S2, printed p. 483, PDF p. 498]. Uniqueness concerns the complete base. A place of the original field may have several extensions.

> [!abstract] Proposition (8.2) (Neukirch, II §8) — Factor over the completion
> Suppose $L=K(\alpha)$ is a finite extension with minimal polynomial $F$. For a nontrivial absolute value $v$ on $K$, the places $w\mid v$ correspond to the **distinct** monic irreducible factors $F_w$ over $K_v$, and $L_w\simeq K_v[X]/(F_w)$ [S4, printed pp. 162–163, PDF pp. 181–182].

**Proof.** A root in $\overline{K_v}$ gives an embedding. Two roots are conjugate over $K_v$ exactly when they belong to the same irreducible factor. Apply Extension Theorem (8.1) and take the closure of the image. This is Neukirch's argument.

> [!abstract] Proposition (8.3) (Neukirch, II §8) — All completions together
> For a finite separable extension $L/K$ and a nontrivial absolute value $v$,
> $$
> L\otimes_K K_v\simeq\prod_{w\mid v} L_w
> $$
> as $K_v$-algebras [S4, printed p. 164, PDF p. 183].

**Proof.** Choose a [[03 - Field Theory/Concepts/Primitive Elements|primitive element]]. Base change gives $K_v[X]/(F)$ on the left. Separability makes the factors pairwise coprime with no repetitions, so the Chinese remainder theorem gives the product. Taking dimensions yields $\sum_{w\mid v}[L_w:K_v]=[L:K]$ as in Corollary (8.4) on the same page.

> [!abstract] Proposition 6.1 (Lang, XII §6) — Degree over a complete discretely valued field
> For a finite extension $L/K$ of a complete discretely valued field, $[L:K]=ef$. Separability is unnecessary here [S2, printed pp. 489–490, PDF pp. 504–505].

**Proof idea.** Lift a residue basis to $b_1,\ldots,b_f$ and choose an upstairs uniformizer $\Pi$. The $ef$ elements $b_j\Pi^i$ for $0\le i<e$ are independent by Proposition 4.6. They span the upstairs valuation ring modulo the downstairs uniformizer, by its $e$ successive residue layers. Approximate repeatedly by these elements, dividing the remainder by the downstairs uniformizer at each stage. Completeness makes the resulting coefficients converge in the base ring. This is Lang's expansion argument.

> [!abstract] Corollary 6.3 (Lang, XII §6) — The degree formula at a discrete place
> Suppose $v$ is discrete, $L/K$ finite and $\sum_{w\mid v}[L_w:K_v]=[L:K]$ (Lang's *well behaved* condition for this extension). Then
> $$
> \sum_{w\mid v}e_w f_w=[L:K].
> $$
> Finite separability suffices. For a Galois extension the $r$ places are conjugate and $r\,e\,f=[L:K]$ [S2, printed pp. 490–491, PDF pp. 505–506].

**Proof.** Completion preserves value groups and residue fields. Apply Proposition 6.1 to each completed extension and add. Neukirch's II §8, Proposition (8.5) gives the separable case [S4, printed p. 165, PDF p. 184]. Without the equality hypothesis, Lang's XII §3, Propositions 3.3–3.4 give equality for separable extensions and the general upper bound $\sum_w[L_w:K_v]\le[L:K]$ [S2, printed pp. 477–478, PDF pp. 492–493].

**Check at three primes.** At $5$ the two roots $\pm2$ of $X^2+1$ modulo $5$ have nonzero derivative. Hensel's lemma lifts them to two roots in $\mathbb Q_5$, so $\mathbb Q(i)\otimes_{\mathbb Q}\mathbb Q_5\simeq\mathbb Q_5\times\mathbb Q_5$. At $3$ there is one quadratic field since the reduction is irreducible. At $2$ there is also one quadratic field, since an odd square is $1\bmod 4$ and cannot equal $-1$. The last two fields have residue degrees $2$ and $1$, respectively. Compare [[04 - Linear Algebra and Modules/Exercises/Exercise LA547 - Completion of the Integral Closure as a Product of Local Integer Rings|LA547]] for the integral version [S4, II §8, Exercise 4, printed p. 166, PDF p. 185].

### Product Formula

Each opening example measured one element at all places. The local degrees now explain the weights.

> [!abstract] Proposition (2.1) (Neukirch, II §2) — The rational product formula
> For $x\in\mathbb Q^\times$ with $|p|_p=p^{-1}$ and the usual absolute value at infinity,
> $$
> |x|_\infty\prod_p |x|_p=1
> $$
> [S4, printed p. 108, PDF p. 127].

**Proof.** Write $x=\pm\prod_p p^{v_p(x)}$. The positive real magnitude is the reciprocal of the product of the finite factors. This is exactly the calculation for $12$.

#### Two ways to weight a number-field place

For $v$ above a place $v_0$ of $\mathbb Q$, write $n_v=[K_v:\mathbb Q_{v_0}]$. Let $|\,\cdot\,|_v$ **extend** the given absolute value of $\mathbb Q$. Write $\|x\|_v=|x|_v^{n_v}$ for the **product factor**. Lang uses both conventions [S3, II §1, printed pp. 34–35, PDF pp. 46–47]. Neukirch uses single bars for the product factor in III §1 [S4, printed p. 184, PDF p. 203].

| Place $v$ | $n_v$ | Extending absolute value $\lvert x\rvert_v$ | Product factor $\lVert x\rVert_v$ |
|---|---|---|---|
| $\mathfrak p$ over $p$ | $e_v f_v$ | $p^{-v_{\mathfrak p}(x)/e_v}$ | $(N\mathfrak p)^{-v_{\mathfrak p}(x)}$ |
| Real embedding $\sigma$ | $1$ | $\lvert\sigma(x)\rvert$ | $\lvert\sigma(x)\rvert$ |
| Nonreal pair $\sigma,\bar\sigma$ | $2$ | $\lvert\sigma(x)\rvert$ | $\lvert\sigma(x)\rvert^2$ |

Here $N\mathfrak p=\#\kappa(\mathfrak p)=p^{f_v}$. At a complex place the square already includes both conjugates. It fails the ordinary triangle inequality since $|1+1|^2=4>2$. Use the usual modulus for the metric and count its square just once in the product.

> [!abstract] Proposition (1.3) (Neukirch, III §1) — The number-field product formula
> For a number field $K$ and $x\in K^\times$, almost all product factors are one and
> $$
> \prod_v\|x\|_v=\prod_v|x|_v^{[K_v:\mathbb Q_{v_0}]}=1
> $$
> [S4, printed p. 185, PDF p. 204].

**Proof.** Only primes dividing the numerator or denominator of $(x)$ contribute at finite places. Group the factors above a fixed $v_0$. The local norm identity gives
$$
\prod_{v\mid v_0}|x|_v^{n_v}
=\bigl|N_{K/\mathbb Q}(x)\bigr|_{v_0}.
$$
Indeed after extending scalars, multiplication by $x$ acts on the product of completions. Its determinant is the product of the local norms. Taking absolute values gives the displayed formula [S4, II §8, Corollary (8.4), printed p. 164, PDF p. 183, and III §1, Proposition (1.2)(v), printed p. 184, PDF p. 203]. Now apply the rational formula to $N_{K/\mathbb Q}(x)$.

Lang uses Corollary 2 to Theorem 2 in II §1 [S3, printed p. 39, PDF p. 51] in the unnumbered proof opening V §1 [S3, printed pp. 99–100, PDF pp. 109–110]. The same identity is assigned in [[08 - Arithmetic Geometry/Exercises/Exercise AG18 - Product Formula over Number Fields|AG18]] [S2, XII, Exercise 2, printed p. 496, PDF p. 511].

**Test both weights.** In $\mathbb Q(i)$ take $x=(1+i)/3$. The prime $(1+i)$ has norm $2$ and order $1$ on $x$. The prime $(3)$ has norm $9$ and order $-1$. There is one complex place. Hence
$$
\underbrace{\frac12}_{(1+i)}
\cdot\underbrace{9}_{(3)}
\cdot\underbrace{\frac29}_{\text{complex}}=1.
$$
The extending absolute values at the two finite places were $2^{-1/2}$ and $3$. Both local degrees are two. This also explains why [[08 - Arithmetic Geometry/Concepts/Replete Ideals and Arakelov Divisors|Arakelov divisors]] retain the infinite terms.

#### The same balance on a curve

> [!abstract] Proposition (independent formulation of Neukirch's unnumbered calculation, II §2)
> For $h\in k(t)^\times$, let $P$ run over the monic irreducible polynomials, with each finite order normalized by $v_P(P)=1$. Then
> $$
> \sum_P \deg(P)v_P(h)+v_\infty(h)=0.
> $$
> For $k=\mathbb F_q$ this gives $\prod_v(\#\kappa(v))^{-v(h)}=1$ [S4, printed pp. 108–109, PDF pp. 127–128].

**Proof.** Write $h=g/d$ in lowest terms. The finite sum is $\deg g-\deg d$, and the infinity term is its negative. This degree calculation works over arbitrary $k$. For the opening function over $\mathbb F_5$, the product is $25^{-1}\cdot5\cdot5=1$. The infinite place here comes from the local parameter $1/t$.

> [!abstract] Corollary (independent) — Product formula on a finite separable cover
> Let $K=\mathbb F_q(t)$ and let $L/K$ be finite separable. For every $h\in L^\times$, only finitely many places $w$ of $L$ have $v_w(h)\ne0$ and
> $$
> \sum_w[\kappa(w):\mathbb F_q]v_w(h)=0,\qquad
> \prod_w(\#\kappa(w))^{-v_w(h)}=1.
> $$

**Proof.** Outside finitely many base places the coefficients of monic equations for both $h$ and $h^{-1}$ are integral. Both elements then have nonnegative order at every place above them, hence order zero. At a fixed base place $v$, use the norm decomposition of Neukirch II §8, Corollary (8.4) [S4, printed p. 164, PDF p. 183]. For a finite extension of complete discretely valued fields, Lang's XII §6, Corollary 6.2 gives $v(N_{L_w/K_v}h)=f_w v_w(h)$ for normalized orders [S2, printed p. 490, PDF p. 505]. Thus
$$
v(N_{L/K}h)=\sum_{w\mid v}f_w v_w(h).
$$
Multiply by $[\kappa(v):\mathbb F_q]$ and sum over $v$. The residue degrees multiply in the tower, and the rational function formula applied to $N_{L/K}h$ gives zero. Exponentiating with base $q^{-1}$ yields the product. The weight is the residue degree because we are taking the norm of an upstairs element. The ramification index instead measures the order of a downstairs element pulled upstairs.

> [!abstract] Corollary 6.10 (Hartshorne, II §6) — Degree of a principal divisor
> On a complete nonsingular curve $X$ over an algebraically closed field, each $h\in k(X)^\times$ has
> $$
> \deg\operatorname{div}(h)=\sum_{P\in X\ \mathrm{closed}}\operatorname{ord}_P(h)=0
> $$
> [S15, printed p. 138, PDF p. 153].

**Proof.** Constants have every order zero. A nonconstant $h$ gives a finite morphism $X\to\mathbb P^1$ [S15, II §6, Proposition 6.8, printed p. 137, PDF p. 152]. Its [[08 - Arithmetic Geometry/Concepts/Divisors and Riemann-Roch on Compact Curves|principal divisor]] is the pullback of $[0]-[\infty]$. Proposition 6.9 gives both fibres degree $[k(X):k(h)]$. This is Hartshorne's proof.

**Return to the opening curves.** On the normalized cusp, $\operatorname{div}(x)=2[0]-2[\infty]$ in the $u$-coordinate. On the normalized node it is $[1]+[-1]-2[\infty]$. Both have degree zero. The individual orders distinguish the branches even when their sum agrees.

### Can we prescribe several local values?

> [!abstract] Approximation Theorem (3.4) (Neukirch, II §3)
> Given pairwise inequivalent nontrivial absolute values $|\cdot|_1,\ldots,|\cdot|_s$ on $K$, targets $a_i\in K$ and $\epsilon>0$, some $x\in K$ satisfies $|x-a_i|_i<\epsilon$ for every $i$ [S4, printed pp. 117–118, PDF pp. 136–137].

**Proof outline.** Neukirch constructs, for each $i$, an element $b_i$ of magnitude greater than one at $i$ and less than one at the other selected places. The fractions $b_i^m/(1+b_i^m)$ then approach $1$ at $i$ and $0$ at the others. Multiply by $a_i$ and add. The existence of the separating elements is the inductive part of the proof in the book.

**Why this coexists with the product formula.** For $n\ge1$, $x_n=2^n/(2^n+3^n)$ tends to $0$ at the real and $2$-adic places and to $1$ at the $3$-adic place. Indeed $v_2(x_n)=n$ and $v_3(1-x_n)=n$. The denominator introduces primes outside this finite list. The product formula constrains all places together. This distinction underlies the restricted product in [[08 - Arithmetic Geometry/Concepts/Adeles and Ideles|Adèles and Idèles]].

## Related Concepts

- [[03 - Field Theory/Concepts/Function Fields|Function Fields]] — Identify the base field, choose a parameter and recover the complete curve from its valuation rings.
- [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces|Riemann Surfaces]] — Compute local parameters and orders on individual analytic branches.
- [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy|Branch Points and Monodromy]] — Convert the order of a pulled-back parameter into a cycle length over $\mathbb C$.
- **Local algebra.** [[02 - Ring Theory/Concepts/Local Rings|Local Rings]], [[02 - Ring Theory/Concepts/Dedekind Rings and Fractional Ideals|Dedekind Rings and Fractional Ideals]], [[02 - Ring Theory/Concepts/Integral Ring Extensions and Integrally Closed Domains|Integral Ring Extensions and Integrally Closed Domains]] and [[02 - Ring Theory/Concepts/Prime Splitting in Quadratic Fields|Prime Splitting in Quadratic Fields]].
- **Completions.** [[08 - Arithmetic Geometry/Concepts/p-adic Numbers|p-adic Numbers]], [[08 - Arithmetic Geometry/Concepts/Local Fields|Local Fields]] and [[08 - Arithmetic Geometry/Concepts/Henselian Fields and Henselization|Henselian Fields and Henselization]].
- **Global information.** [[08 - Arithmetic Geometry/Concepts/Divisors and Riemann-Roch on Compact Curves|Divisors and Riemann-Roch on Compact Curves]], [[08 - Arithmetic Geometry/Concepts/Adeles and Ideles|Adèles and Idèles]] and [[08 - Arithmetic Geometry/Concepts/Local-Global Principles|Local-Global Principles]].
- [[04 - Linear Algebra and Modules/Concepts/Arithmetic Tensor Geometry#What is simultaneous about the comparison?|Arithmetic Tensor Geometry]] uses the product formula for scalars to motivate a comparison of tensor values across places.

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

- **Lang, Algebra [S2].** VII §3 defines places and extends residue maps. XII §§2–6 prove the extension, completion and degree results. The ordered-group construction includes verification left to the reader. The argument on printed p. 486 needs the maximal ideal in the contraction. XII, Exercise 19 refers to the wrong preceding problem.
- **Lang, Algebraic Number Theory [S3].** II §1 distinguishes the two finite normalizations. The product formula opening V §1 is unnumbered and follows from the norm identity in Corollary 2 to Theorem 2. The opening is printed p. 99, PDF p. 109.
- **Neukirch [S4].** I §8 gives the ideal-theoretic count and conductor test. II §§2–5, 8 prove the rational classification, approximation, completion and factorization results. III §1 supplies the normalized product formula. The constant-field restriction in the solution to II §3, Exercise 3 is explicit above.
- **Hartshorne [S15].** Theorems 6.1A and 6.2A in I §6 are cited from other texts. The centre argument expands II §4, Exercise 4.5 using the valuative criteria. II §6 gives the complete curve correspondence and the divisor degree calculation. These geometric statements use the indicated base-field hypotheses.
- **Independent calculations.** The ordered-pair example, the two quadratic integer rings, the parallel splitting table, branch orders, the finite-cover norm argument and numerical products are worked here. Exercise links identify related problems. A proof outline uses the indicated source for steps left out.
