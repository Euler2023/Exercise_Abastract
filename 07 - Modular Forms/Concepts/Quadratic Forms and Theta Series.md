---
title: Quadratic Forms and Theta Series
aliases:
  - Integral Quadratic Forms and Theta Series
  - Sums of Squares
  - Sums of Twenty-Four Squares
  - Ramanujan's Twenty-Four-Square Formula
topic: modular-forms
tags:
  - concept
  - definition
  - modular-forms
  - number-theory
created: 2026-01-19
source: "G. H. Hardy, Ramanujan (1940), IX §§9.1–9.2, 9.7–9.9, 9.14–9.18 and notes, printed pp. 132–135, 142–146, 151–156, 160, PDF pp. 137–140, 147–151, 156–161, 165. Diamond and Shurman, A First Course in Modular Forms, §1.2, printed pp. 11, 19, 21, PDF pp. 26, 34, 36. Serge Lang, Algebraic Number Theory, 2nd ed., Ch. XIII, §2, printed pp. 251–253, PDF pp. 254–256; Jürgen Neukirch, Algebraic Number Theory, Ch. VII, §3, printed pp. 443–452, PDF pp. 462–471"
source_status: partially-verified
status: not-started
---

# Quadratic Forms and Theta Series

There are $48$ ways to write $1$ as a sum of twenty-four integer squares. Choose a position and a sign. Why does Hardy's singular series give only $16/691$? The difference is already visible in the first term of the modular discriminant.

For small dimensions start with [[#Sums of Squares]]. For the correction go to [[#Twenty-four squares]], followed by [[#Why seven coefficients suffice]]. For forms over a field, signatures and real quadrics, see [[04 - Linear Algebra and Modules/Concepts/Quadratic Forms|Quadratic Forms]].

## Definition

### Quadratic Forms

> [!info] Positive-definite integral form
> Let $L\cong\mathbb Z^k$ and let $Q:L\to\mathbb Z$ satisfy $Q(ax)=a^2Q(x)$ for integers $a$. Require the polar form $B_Q(x,y)=Q(x+y)-Q(x)-Q(y)$ to be bilinear and the real extension of $Q$ to be positive definite. In coordinates
> $$
> Q(v)=\tfrac12 v^{\mathsf T}Bv
> $$
> with $B$ symmetric and integral with even diagonal. Indeed $B_Q(v,v)=2Q(v)$. The stronger integer-matrix convention requires every entry of $B$ to be even.

### Theta Series of Quadratic Forms

For $z$ in the upper half-plane set $q=e^{2\pi iz}$. Define
$$
r_Q(n)=\#\{v\in L:Q(v)=n\},\qquad
\Theta_Q(z)=\sum_{v\in L}q^{Q(v)}=\sum_{n\ge0}r_Q(n)q^n.
$$
The minimum of $Q$ on the Euclidean unit sphere is positive, so $Q(v)\ge c\|v\|^2$ for some $c>0$. This bounds the possible coordinates for fixed $n$ and gives absolute convergence by comparison with a product of Gaussian sums.

## Intuition

For $Q(v)=\sum_{j=1}^k v_j^2$, write $r_k(n)=r_Q(n)$. By Hardy's convention order and signs matter. The $k$ slots are independent before fixing the total. With $\vartheta(x)=\sum_{m\in\mathbb Z}x^{m^2}$ we get
$$
\Theta_Q(z)=\vartheta(q)^k=\theta_3(0,2z)^k.
$$
The argument $2z$ compensates for the $e^{\pi iz}$ convention in [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]]. Diamond and Shurman call the full power $\theta(z,k)$ and its coefficient $r(n,k)$ [S7, §1.2, printed p. 11, PDF p. 26].

## Key Properties

### Representation Numbers

An orthogonal sum gives $\Theta_{Q\perp Q'}=\Theta_Q\Theta_{Q'}$ by summing over the two lattice vectors independently. Hence $r_{i+j}=r_i*_+r_j$ by [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|additive convolution]]. In particular $r_k(0)=1$ for all $k\ge0$, and $r_0(n)=0$ for $n>0$. See [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares#Solution|MF21]] for the bijection. The signed, ordered convention differs from the one used for [[07 - Modular Forms/Concepts/Goldbach Partitions|Goldbach Partitions]].

### Modularity

> [!abstract] Theta modularity for even rank (external input)
> For positive even $k$, put $N=\min\{m\ge1:mB^{-1}\text{ is integral with even diagonal}\}$. The classical theta transformation theorem gives $\Theta_Q\in M_{k/2}(\Gamma_0(N),\chi_Q)$, with the associated quadratic character given on units by the Kronecker symbol $\chi_Q(d)=\left(\frac{(-1)^{k/2}\det B}{d}\right)$.

For $B=2I_k$ the level is four. In rank four the character is trivial. The specific input $\vartheta(q)^4\in M_2(\Gamma_0(4))$ is used in [S7, §1.2, printed p. 19, PDF p. 34] and [[07 - Modular Forms/Exercises/Exercise MF87 - A Basis at Level Four and the Four Squares Series|MF87]]. For odd rank a half-integral weight multiplier is needed. The elementary convolution formula uses none of these transformation laws.

## Examples

### Classical Examples

For $5$ in two slots there are two orders of $1,4$ and four sign choices, hence $r_2(5)=8$. In four slots there are $4\cdot3$ choices of positions for the two nonzero coordinates and four sign choices, giving $48$. For $2$ in four slots the decomposition $r_4(2)=4+16+4=24$ includes both zero-cost endpoints.

### Root Lattices

Use $Q(v)=(v,v)/2$ on these even lattices. The Leech lattice is included for comparison and has no roots.

| Lattice | Rank | Theta series |
|---|---|---|
| $A_1$ | 1 | $\vartheta(q)$ |
| $D_4$ | 4 | $\big(\theta_3(0,z)^4+\theta_4(0,z)^4\big)/2$ |
| $E_8$ | 8 | $E_4(z)$ |
| Leech | 24 | A modular form of weight $12$ with zero coefficient at $q$ |

Indeed $D_4=\{v\in\mathbb Z^4:\sum v_j\equiv0\pmod2\}$. The factor $(1+(-1)^{\sum v_j})/2$ selects precisely these vectors in the sum with exponents $\|v\|^2/2$. The first nonconstant coefficient is $24$, from the vectors with two entries $\pm1$. The $E_8$ and Leech assertions use external facts about even unimodular lattices. The lattice for $r_{24}$ below is $\mathbb Z^{24}$ with cost $\|v\|^2$, so its first coefficient is $48$.

### Binary Forms

For $Q(x,y)=ax^2+bxy+cy^2$ with $a>0$ and $b^2-4ac<0$, the polar matrix is $\left(\begin{smallmatrix}2a&b\\b&2c\end{smallmatrix}\right)$. Its theta series has weight one by [[#Modularity]]. Class numbers count equivalence classes of forms, whereas $r_Q(n)$ counts individual vectors.

## Theorems

### Sums of Squares

> [!abstract] Jacobi's formulas (Hardy, IX §9.1, (9.1.1)–(9.1.3))
> For $n\ge1$, with all divisors positive and $d_j(n)$ counting those congruent to $j\bmod4$,
> $$
> \begin{aligned}
> r_2(n)&=4(d_1(n)-d_3(n)),\\
> r_4(n)&=8\sum_{\substack{d\mid n\\4\nmid d}}d
> =\begin{cases}
> 8\sum_{d\mid n}d&n\text{ odd},\\
> 24\sum_{d\mid n,\ d\text{ odd}}d&n\text{ even}.
> \end{cases}
> \end{aligned}
> $$
> [Printed p. 132, PDF p. 137](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=137). The unified sum also occurs in [S7, §1.2, printed p. 19, PDF p. 34](file:///E:/project/math/ant/input/A%20first%20course%20in%20modular%20forms.pdf#page=34).

**Proof route.** Set $u_m=x^m/(1-x^m)$. The Gaussian norm count gives the first formula, equivalently $\vartheta(x)^2=1+4\sum_{m\ \mathrm{odd},\,m>0}(-1)^{(m-1)/2}u_m$. For the complete count and the cosine coefficient calculation see [[07 - Modular Forms/Exercises/Exercise MF113 - From Two Squares to Four by Ramanujan's Method#Solution|MF113, Parts I–III]]. Ramanujan's identity (9.2.5) at angle $\pi/2$ yields
$$
\left(\frac14+u_1-u_3+u_5-\cdots\right)^2
=\frac1{16}+\frac12\sum_{m\ge1,\ 4\nmid m}m u_m.
$$
This is (9.2.4) [Hardy, IX §9.2, printed pp. 133–135, PDF pp. 138–140]. Multiply by $16$ and take coefficients. If $n$ is even, the allowed divisors group as $d,2d$ for odd $d\mid n$, giving the factor $24$. Since $1$ always contributes, the four-square formula implies Lagrange's theorem. [[07 - Modular Forms/Exercises/Exercise MF87 - A Basis at Level Four and the Four Squares Series#Solution|MF87]] instead uses a basis of weight two.

> [!abstract] Eight squares (Hardy, IX §§9.9 and 9.16)
> For $n\ge1$, $r_8(n)=16\sum_{d\mid n}(-1)^{n+d}d^3$.

Hardy's (9.9.3) gives the singular-series coefficient $\rho_8$ [printed p. 145, PDF p. 150]. The argument ending **just before** §9.16 gives $r_8=\rho_8$ [printed p. 153, PDF p. 158]. For a second proof using a basis at level four see [[07 - Modular Forms/Exercises/Exercise MF94 - Theta Series and Sums of Two Six and Eight Squares#Solution|MF94(c)]]. Cubing $\vartheta(q)^8$ counts twenty-four squares. Does the divisor sum alone still work?

### Twenty-four squares

> [!abstract] Ramanujan's formula in Hardy's normalization (IX §9.17, (9.17.1)–(9.17.2))
> For $n\ge1$ set $\sigma_j^*(n)=\sum_{d\mid n}(-1)^{n+d}d^j$. Write
> $$
> D(x)=x\prod_{m\ge1}(1-x^m)^{24}=\sum_{n\ge1}\tau(n)x^n
> $$
> and extend $\tau(t)$ by zero when $t$ is not a positive integer. Then
> $$
> \begin{aligned}
> r_{24}(n)&=\rho_{24}(n)+e_{24}(n),\qquad
> \rho_{24}(n)=\frac{16}{691}\sigma_{11}^*(n),\\
> e_{24}(n)&=\frac{128}{691}
> \left(259(-1)^{n-1}\tau(n)-512\tau(n/2)\right).
> \end{aligned}
> $$
> [Hardy, §9.7, printed p. 142, PDF p. 147](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=147) defines the starred sum. [§9.9, (9.9.4), printed p. 146, PDF p. 151](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=151) gives $\rho_{24}$. [§9.17, printed p. 155, PDF p. 160](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=160) gives the full count.

For odd $n$ every divisor contributes positively. For even $n$ the even divisors contribute positively and the odd divisors negatively. The series $D(q)$ is the [[07 - Modular Forms/Concepts/Discriminant Function|modular discriminant]] $\Delta(z)$, written $g(x)$ in Hardy. Here $\tau(n)$ is its coefficient, and $z$ is the upper half-plane variable.

**From the generating function to the count.** Set $H(q)=1+\sum_{n\ge1}\rho_{24}(n)q^n$. Hardy proves in [IX §9.16, (9.16.1)–(9.16.2), printed pp. 153–155, PDF pp. 158–160](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=158) that
$$
\vartheta(q)^{24}=H(q)-\frac{33152}{691}D(-q)-\frac{65536}{691}D(q^2).
$$
The coefficients of the two substituted products are $(-1)^n\tau(n)$ and $\tau(n/2)$. This gives the announced formula. The first degree now gives $(16+33152)/691=48$ as required. At $n=2$ one gets $(16\cdot2047+33152\cdot24-65536)/691=1104=4\binom{24}{2}$. See [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums#Solution|MF112, Part III]] to reconstruct the constants and check degree six by hand.

> [!warning] Normalization and two source issues
> - In the [note to §9.17, printed p. 160, PDF p. 165](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=165), Hardy says that Ramanujan's $r_{24},e_{24}$ are half his and reports a sign error in an earlier table. Here $D(-q)$ starts with $-q$. This reports Hardy's comparison, without independently checking Ramanujan's table.
> - [Printed p. 142, PDF p. 147](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=147) has $(1-2^{1-s})\zeta(s)$ in the denominator of (9.7.2). The first line of p. 143 and (9.9.2) on p. 145 [PDF pp. 148, 150] give $(1-2^{-s})\zeta(s)$. Indeed at $n=1$, $c_d(1)=\mu(d)$, so terms with $4\mid d$ vanish and the other even terms have weight zero. The odd Euler product for $s>1$ is $\prod_{p>2}(1-p^{-s})=1/((1-2^{-s})\zeta(s))$.
> - In (9.16.10) and the next display [printed p. 155, PDF p. 160](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=160) the printed coefficient $2^{14}/691$ should be $2^{16}/691$. With Hardy's odd zeta sum $\eta(12)=(1-2^{-12})\zeta(12)$ [§9.14, printed p. 151, PDF p. 156] and $\zeta(12)=2^{11}\pi^{12}\cdot691/(2730\cdot12!)$ [§9.9, printed p. 146, PDF p. 151], the first line gives $(2\pi)^{12}/(11!\eta(12))=65536/691$. This $\eta$ is unrelated to Dedekind's eta function. Hardy's final constants agree with the corrected value.

### Why seven coefficients suffice

**Independent proof of the generating identity.** Use the following modular inputs. The fourth power belongs to $M_2(\Gamma_0(4))$ as above. The normalized level-one [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein series]] of weight twelve is
$$
E_{12}(z)=1+\frac{65520}{691}\sum_{n\ge1}\sigma_{11}(n)q^n,\qquad
\sigma_j(n)=\sum_{d\mid n}d^j.
$$
This uses $-24/B_{12}=65520/691$ with $B_{12}=-691/2730$ in the classical Fourier expansion [S7, Exercise 1.1.7(b), printed pp. 9–10, PDF pp. 24–25]. See [[07 - Modular Forms/Exercises/Exercise MF18 - Bernoulli Numbers Zeta Values and Eisenstein Coefficients#Solution|MF18]] for the normalization. The recursion $\sum_{j=0}^{m-1}\binom mj B_j=0$ for $m>1$, $B_0=1$, gives the value at $m=13$. Hardy's $B_6=691/2730$ in §9.9 uses the positive magnitude and a different index. Also $\Delta$ is a weight-twelve [[07 - Modular Forms/Concepts/Cusp Forms|cusp form]] for the full modular group, nonvanishing in the upper half-plane by its product. We use these level-one facts as inputs [S7, §1.2, discussion after Proposition 1.2.5, printed p. 20, PDF p. 35, for the cusp form]. The argument below replaces Hardy's cusp comparison by a finite calculation.

**1. Identify the main series.** With nonintegral indices contributing zero,
$$
\sigma_{11}^*(n)=\sigma_{11}(n)-2\sigma_{11}(n/2)+4096\sigma_{11}(n/4).
$$
For even $n$, the odd-divisor sum is $\sigma_{11}(n/2)-2^{11}\sigma_{11}(n/4)$ by removing even divisors of $n/2$. Subtracting twice this sum from $\sigma_{11}(n)$ gives the identity. Thus
$$
H(q)=\frac{E_{12}(z)-2E_{12}(2z)+4096E_{12}(4z)}{4095}.
$$

**2. Check weight and level.** The left side is $(\vartheta(q)^4)^6$. For a level-one form $f$ of weight twelve, $f(tz)$ has level dividing four for $t=1,2,4$. For $\gamma=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)\in\Gamma_0(4)$, apply the transformation of $f$ to the integral matrix with rows $(a,tb),(c/t,d)$. Likewise $D(-q)=\Delta(z+1/2)$ transforms with factor $(cz+d)^{12}$ because conjugating $\gamma$ by translation by $1/2$ gives
$$
\begin{pmatrix}
a+c/2 & b+(d-a)/2-c/4\\
c & d-c/2
\end{pmatrix}\in\mathrm{SL}_2(\mathbb Z).
$$
Here $a,d$ are odd. To check the cusps, let $A$ be any of these rational substitutions and take $\sigma\in\mathrm{SL}_2(\mathbb Z)$ sending infinity to the cusp. Choose $\delta\in\mathrm{SL}_2(\mathbb Z)$ sending infinity to $A\sigma\infty$ by completing a primitive column. Then $\delta^{-1}A\sigma$ is upper triangular with positive determinant. In the weight-twelve slash action, removing $\delta$ leaves a constant times $f(\lambda z+\mu)$ with $\lambda>0$. This is bounded at infinity and tends to zero for $\Delta$. Thus both correction terms are cuspidal.

**3. Bound the possible vanishing order.** Let $F$ be the difference of the proposed sides, a form of weight twelve on $\Gamma_0(4)$. The index is six, as in [[07 - Modular Forms/Exercises/Exercise MF87 - A Basis at Level Four and the Four Squares Series#Solution|MF87]]. Multiply $F|_{12}\gamma$ over the six left cosets $\Gamma_0(4)\backslash\mathrm{SL}_2(\mathbb Z)$, taking the identity for the trivial coset. Right translation permutes the factors. If $F\ne0$ this is a nonzero level-one form of weight $72$. If $F=O(q^7)$, the other factors are bounded at infinity, so division by $\Delta^6$ gives a holomorphic invariant function vanishing at infinity. It must be zero by the maximum principle on the compactified full modular curve, a contradiction.

**4. Check exactly the required degrees.** Both constants are one. For $1\le n\le6$ a tuple has at most one entry of magnitude two, giving
$$
r_{24}(n)=2^n\binom{24}{n}
+\begin{cases}0&n<4,\\48\cdot2^{n-4}\binom{23}{n-4}&n\ge4.\end{cases}
$$
Multiply $q\prod_{m=1}^{5}(1-q^m)^{24}$ modulo $q^7$ for the $\tau$ row. Each column satisfies $691r_{24}(n)=16\sigma_{11}^*(n)+33152(-1)^{n-1}\tau(n)-65536\tau(n/2)$.

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $r_{24}(n)$ | 48 | 1104 | 16192 | 170064 | 1362336 | 8662720 |
| $\sigma_{11}^*(n)$ | 1 | 2047 | 177148 | 4196351 | 48828126 | 362621956 |
| $\tau(n)$ | 1 | $-24$ | 252 | $-1472$ | 4830 | $-6048$ |

Consequently $F=O(q^7)$, which proves the identity. The vanishing bound is essential to this inference.

### How large is the correction

> [!abstract] Consequence of Hardy IX §9.18, (9.18.1) and the following estimate
> As $n\to\infty$, $r_{24}(n)=\rho_{24}(n)(1+O(n^{-3}))$ [printed p. 156, PDF p. 161](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=161).

**Proof.** The Jacobi cube in [[07 - Modular Forms/Exercises/Exercise MF109 - The Jacobi Cube and Partition Congruences#Solution|MF109]] expresses $D(x)$ as $x$ times the eighth power of $\sum_{j\ge0}(-1)^j(2j+1)x^{j(j+1)/2}$. To contribute to degree $n$, every $j$ must be at most $\sqrt{2n}$. The sum of the absolute weights in one factor is at most $(1+\lfloor\sqrt{2n}\rfloor)^2$. Taking the eighth power yields $\tau(n)=O(n^8)$. On the other hand the divisor $n$ contributes $n^{11}$ to $\sigma_{11}^*(n)$ and all proper divisors together have absolute contribution at most $n^{11}\sum_{m\ge2}m^{-11}<n^{11}/2$ by integral comparison. This proves the estimate without any sharp bound on $\tau$. For the parallel lower-bound problem in other dimensions see [[07 - Modular Forms/Exercises/Exercise MF94 - Theta Series and Sums of Two Six and Eight Squares#Solution|MF94(d)]].

The exact correction explains the contrast with [[07 - Modular Forms/Concepts/Goldbach Partitions#What remains conjectural|the two-prime prediction]]. The local calculation for primes does not supply an error estimate of this kind.

### Siegel-Weil Formula

For a positive definite lattice of rank at least five, the genus average of its theta series, with weights proportional to the reciprocals of the automorphism group orders and total weight one, is an Eisenstein series (Siegel's genus theorem, external input). An average need not be the theta series of a particular class. The direct argument above avoids this identification. [[07 - Modular Forms/Concepts/Hecke Operators|Hecke operators]] give another way to study the coefficients.

### Universality Criteria

> [!abstract] Conway–Schneeberger Fifteen Theorem, nine-value test
> Suppose $Q(v)=v^{\mathsf T}Av$ is positive definite and $A$ is a symmetric **integer matrix**. Then $Q$ is universal over the integers exactly when $r_Q(n)>0$ for $n\in\{1,2,3,5,6,7,10,14,15\}$.
> [Bhargava, *On the Conway–Schneeberger Fifteen Theorem*, §6, remark (ii), printed p. 31, PDF p. 40](https://webhomes.maths.ed.ac.uk/~v1ranick/books/dublin.pdf#page=40). The sufficiency is imported. Necessity follows from the definition of universality.

**Why the matrix hypothesis matters.** The more general definition at the top permits the odd cross coefficient in $Q=x^2+xy+2y^2+z^2+14w^2$. This form represents every integer from $1$ through $34$ but misses $35$. For a reproducible finite check, use $4Q=(2x+y)^2+7y^2+4z^2+56w^2$. Enumerate $|y|\le4$, $|z|\le5$, $|w|\le1$, and $|t|\le11$ with $t\equiv y\pmod2$. Taking $x=(t-y)/2$ gives exactly $\{0,\ldots,34\}$ among the values at most $35$. These bounds exhaust the possibilities. This corrects the earlier omission of the integer-matrix condition. The separate 290-theorem for integer-valued forms is beyond this note.

## Related Concepts

- [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]] gives the block convolution and the study order.
- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]] compares $e^{\pi iz}$ and $e^{2\pi iz}$.
- [[07 - Modular Forms/Concepts/Discriminant Function|Discriminant Function]] defines the coefficients in the correction.
- [[07 - Modular Forms/Concepts/Goldbach Partitions|Goldbach Partitions]] uses a related singular series for a different set of summands.
- [[04 - Linear Algebra and Modules/Concepts/Quadratic Forms|Quadratic Forms]]
- [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein Series]]
- [[07 - Modular Forms/Concepts/Modular Forms Definition|Modular Forms Definition]]
- [[07 - Modular Forms/Concepts/Hecke Operators|Hecke Operators]]

## Exercises

Follow [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution#Suggested study order|the Lecture IX study order]]. For a direct check of the correction, return to [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums#Problem Statement|MF112, Part III]] after reading [[#Twenty-four squares]].

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

- Hardy IX §§9.1–9.2 give Jacobi's formulas and Ramanujan's trigonometric deduction. [[07 - Modular Forms/Exercises/Exercise MF113 - From Two Squares to Four by Ramanujan's Method|MF113]] supplies the Gaussian proof and records the misprint on p. 135. The modular alternatives in [[07 - Modular Forms/Exercises/Exercise MF87 - A Basis at Level Four and the Four Squares Series|MF87]] and [[07 - Modular Forms/Exercises/Exercise MF94 - Theta Series and Sums of Two Six and Eight Squares|MF94]] use Diamond–Shurman. Their §1.2 gives the four-square formula in the text and assigns the convolution to Exercise 1.2.1.
- Hardy IX §§9.7–9.9, 9.14–9.18 give the singular-series formulas, the cusp calculation and the coefficient estimate. The comparison through degree six and the direct divisor lower bound above are independent. The two source issues affecting the derivation and Hardy's normalization note are recorded under [[#Twenty-four squares]]. A separate integer calculation compared the theta coefficients with the divisor formulas and the discriminant correction for two, four, eight and twenty-four squares through degree $500$.
- The general theta transformation theorem, genus theorem, level-one modular inputs, compactness of the modular curve and the unimodular lattice examples are external background. The Lang and Neukirch references in the metadata concern lattice theta transformations. Bhargava's §6(ii) supplies the universality test. The example with an odd cross term is an independent finite check.
