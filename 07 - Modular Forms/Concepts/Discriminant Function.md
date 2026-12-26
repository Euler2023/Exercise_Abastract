---
title: Discriminant Function
topic: modular-forms
tags:
  - concept
  - definition
  - modular-forms
created: 2026-01-19
source: "G. H. Hardy, Ramanujan (1940), IX §§9.16–9.18, printed pp. 153–156, PDF pp. 158–161. Diamond and Shurman, A First Course in Modular Forms, §§1.1–1.2, printed pp. 6–7, 20, PDF pp. 21–22, 35. Serge Lang, Algebra, rev. 3rd ed., Ch. VI, §15, printed pp. 317–319, PDF pp. 332–334"
source_status: partially-verified
status: not-started
---

# Discriminant Function

## Definition

> [!info] Definition (Modular Discriminant)
> The **normalized modular discriminant** $\Delta: \mathbb{H} \to \mathbb{C}$ has the product expansion
> $$
> \Delta(\tau) = q \prod_{n=1}^{\infty} (1 - q^n)^{24}
> $$
> where $q = e^{2\pi i \tau}$.

## Intuition

Which normalization gives a coefficient of $1$ at degree one? For $q=e^{2\pi i\tau}$ the product above begins with $q$. The elliptic discriminant of the lattice $\mathbb Z+\mathbb Z\tau$ begins with $(2\pi)^{12}q$. Keep the normalized product when reading Hardy's twenty-four-square formula.

## Alternative Formulas

> [!abstract] In terms of Eisenstein series
> $$
> \Delta = \frac{E_4^3 - E_6^2}{1728} = \frac{g_2^3 - 27g_3^2}{(2\pi)^{12}}
> $$
> where $g_2 = 60G_4$ and $g_3 = 140G_6$.

> [!abstract] Dedekind eta function
> $$
> \Delta(\tau) = \eta(\tau)^{24}
> $$
> where $\eta(\tau) = q^{1/24} \prod_{n=1}^{\infty}(1-q^n)$ is the [[07 - Modular Forms/Concepts/Eta Function|Dedekind eta function]].

The normalization follows from [S7, §1.1, printed pp. 6–7, PDF pp. 21–22](file:///E:/project/math/ant/input/A%20first%20course%20in%20modular%20forms.pdf#page=21) and the discussion after [Proposition 1.2.5, printed p. 20, PDF p. 35](file:///E:/project/math/ant/input/A%20first%20course%20in%20modular%20forms.pdf#page=35). The latter uses eta inversion to show that $\eta^{24}$ is a cusp form. Comparing leading coefficients in the one-dimensional space gives the factor $(2\pi)^{12}$. See [[07 - Modular Forms/Exercises/Exercise MF18 - Bernoulli Numbers Zeta Values and Eisenstein Coefficients#Solution|MF18(d)]].

## Key Properties

Here the group is $\mathrm{SL}_2(\mathbb Z)$, the weights are integers and $M_j=0$ for $j<0$.

1. $\Delta$ is a [[07 - Modular Forms/Concepts/Cusp Forms|cusp form]] of weight 12
2. $\Delta(\tau) \neq 0$ for all $\tau \in \mathbb{H}$
3. $\Delta$ is the unique normalized cusp form of weight 12
4. $S_k = \Delta \cdot M_{k-12}$ for all $k$

## Ramanujan Tau Function

> [!info] Definition (Ramanujan Tau Function)
> The **Ramanujan tau function** consists of the Fourier coefficients of $\Delta$.
> $$
> \Delta(\tau) = \sum_{n=1}^{\infty} \tau(n) q^n
> $$

First values:

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|-----|---|---|---|---|---|---|---|---|
| $\tau(n)$ | 1 | -24 | 252 | -1472 | 4830 | -6048 | -16744 | 84480 |

### Why the sign matters for twenty-four squares

Let $D(x)=x\prod_{m\ge1}(1-x^m)^{24}$. Then $D(q)=\Delta(\tau)$, $D(-q)=\Delta(\tau+1/2)$ and $D(q^2)=\Delta(2\tau)$. In [Hardy, IX §§9.16–9.17, (9.16.1)–(9.16.2) and (9.17.1)–(9.17.2), printed pp. 153–155, PDF pp. 158–160](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=158) the correction is
$$
-\frac{33152}{691}D(-q)-\frac{65536}{691}D(q^2).
$$
The first coefficient is positive because $D(-q)$ starts with $-q$. The second series contributes only at even indices. See [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Twenty-four squares|the full formula]], [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums#Solution|the coefficient test in MF112]] and [[07 - Modular Forms/Concepts/Theta Functions#Twenty-four squares|the half-period convention]].

## Ramanujan Conjectures

> [!abstract] Properties of Ramanujan's coefficients (external inputs)
> Let $m,n$ be positive integers and $p$ prime.
> 1. **Multiplicativity** gives $\tau(mn) = \tau(m)\tau(n)$ when $\gcd(m,n) = 1$
> 2. **The prime-power recurrence** gives $\tau(p^{n+1}) = \tau(p)\tau(p^n) - p^{11}\tau(p^{n-1})$
> 3. **Deligne’s bound** gives $|\tau(p)| \leq 2p^{11/2}$

## Connection to Elliptic Curves

Consider the Weierstrass equation $E: y^2 = 4x^3 - g_2 x - g_3$ over $\mathbb{C}$.
- The discriminant is $\Delta_E = g_2^3 - 27g_3^2$
- $E$ is nonsingular iff $\Delta_E \neq 0$
- For the Weierstrass invariants of the lattice $\mathbb Z+\mathbb Z\tau$, the relation is $\Delta_E=(2\pi)^{12}\Delta(\tau)$.

## Transformation Property

$$
\Delta\left(\frac{a\tau + b}{c\tau + d}\right) = (c\tau + d)^{12} \Delta(\tau)
$$

for all $\begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \text{SL}_2(\mathbb{Z})$.

## Examples

> [!example] Example 1: Value at $i$
> $$
> \Delta(i)=\frac{\Gamma(1/4)^{24}}{2^{24}\pi^{18}}\approx0.001785369851.
> $$

**Check of the normalization.** For the square lattice $g_3=0$ by invariance under multiplication by $i$. Use the classical inverse Weierstrass integral for the real half-period as an external input. With largest real root $a=\sqrt{g_2}/2>0$, substitution $t=a/\sqrt u$ gives
$$
\frac12=\int_a^\infty\frac{dt}{\sqrt{4t^3-g_2t}}
=\frac{B(1/4,1/2)}{4\sqrt a}.
$$
Euler's beta and reflection formulas give $a=\Gamma(1/4)^4/(8\pi)$. Thus $g_2=4a^2$ and $\Delta(i)=g_2^3/(2\pi)^{12}$. This corrects the earlier expression with an eighth power of $\Gamma(1/4)$.

> [!example] Example 2: Infinite product expansion
> $$
> \Delta = q - 24q^2 + 252q^3 - 1472q^4 + 4830q^5 - \cdots
> $$

> [!example] Example 3: No zeros
> Since $\Delta(\tau) = \eta(\tau)^{24}$ and $\eta$ has no zeros in $\mathbb{H}$, neither does $\Delta$.

## Theorems

> [!abstract] Proposition (independent coefficient recurrence)
> For $n\ge2$ one has $(n-1)\tau(n)=-24\sum_{j=1}^{n-1}\sigma_1(j)\tau(n-j)$, where $\sigma_1(j)$ sums the positive divisors of $j$.

**Proof.** Logarithmically differentiate the product to get $xD'(x)/D(x)=1-24\sum_{m\ge1}mx^m/(1-x^m)$. Grouping by exponent gives the divisor sum. Multiply by $D(x)$ and compare degree $n$. For $n=2$ this yields $\tau(2)=-24$.

## L-function

For $\operatorname{Re}s>13/2$, the prime recurrence, multiplicativity and the prime bound above give the absolutely convergent [[07 - Modular Forms/Concepts/L-functions|L-function]]
$$
L(\Delta, s) = \sum_{n=1}^{\infty} \frac{\tau(n)}{n^s} = \prod_p \frac{1}{1 - \tau(p)p^{-s} + p^{11-2s}}
$$

Indeed the local denominator factors as $(1-\alpha_p p^{-s})(1-\beta_p p^{-s})$ with $|\alpha_p|=|\beta_p|=p^{11/2}$ by the bound and reality of $\tau(p)$. Expanding the reciprocal and using the recurrence recovers the prime powers. The sum of absolute local increments converges by comparison with $\sum_p p^{11/2-\operatorname{Re}s}$.

## Related Concepts

- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]] uses both a sign change and a doubling of exponents.
- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]] compares the two nomes.

- [[07 - Modular Forms/Concepts/Cusp Forms|Cusp Forms]]
- [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein Series]]
- [[07 - Modular Forms/Concepts/Eta Function|Eta Function]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]
- [[07 - Modular Forms/Concepts/Elliptic Curves and Modularity|Elliptic Curves and Modularity]]
- [[07 - Modular Forms/Concepts/Modular Functions#Construction from Modular Forms|Weight-zero quotients]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

Hardy IX §§9.16–9.18 supply the correction and a bound for its coefficients. Diamond–Shurman use the elliptic normalization. The recurrence and the calculation at $i$ are independent deductions with the inputs stated above. Lang gives the product $\Delta(q)=q\prod_{n\geq1}(1-q^n)^{24}=\sum a_nq^n$, states that it is a modular form of weight $12$, and relates its coefficients to two-dimensional Galois representations. This verifies the product, weight, and the modular/Galois connection. The $E_4,E_6$ identities, divisor statement, Ramanujan tau properties and bounds, and the detailed $L$-function discussion are not proved in the bounded slice.
