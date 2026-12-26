---
title: Jacobi Triple Product
aliases:
  - Jacobi's Triple Product Identity
  - Ramanujan's General Theta Function
  - Jacobi's Cubic Identity
  - Gauss's Triangular Number Identity
topic: modular-forms
tags:
  - concept
  - definition
  - modular-forms
  - q-series
  - hardy-ramanujan
created: 2026-12-26
source: "G. H. Hardy, Ramanujan (Cambridge, 1940), XII §12.2, printed pp. 212–213, PDF pp. 217–218, VI §§6.2, 6.5, 6.13, printed pp. 83–85, 87–88, 95–96, PDF pp. 88–90, 92–93, 100–101. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., §10.11, Exercise 10.9, printed p. 185, PDF p. 208"
source_status: verified
status: not-started
---

# Jacobi Triple Product

Why does the coefficient of $Q^0$ decide which exponent belongs beside $z^m$? The two common conventions for the same [[07 - Modular Forms/Concepts/Theta Functions|theta function]] give different answers if only the exponent is changed. Start with [[#From Hardy to Kac]] for the variable change or [[#Where does the third product come from]] for a proof without Lie theory.

## Definition

Use the base $Q$ with $0<|Q|<1$ and a nonzero variable $z$. We write
$$
(t;Q)_N=\prod_{r=0}^{N-1}(1-tQ^r),\qquad
E(Q)=(Q;Q)_\infty,\qquad
J(z;Q)=\sum_{m\in\mathbb Z}(-1)^m z^m Q^{m(m-1)/2}.
$$
The empty product is $1$. Hardy's notation is $\Pi(t,Q)=(-t;Q)_\infty$ in XII §12.2 and $(t)_Q^N=(t;Q)_N$ in VII §7.6 [printed pp. 212, 108, PDF pp. 217, 113].

> [!info] Ramanujan's general theta function (Hardy, XII §12.2, unnumbered)
> For $|ab|<1$ put
> $$
> \begin{aligned}
> f(a,b)&=1+(a+b)+ab(a^2+b^2)+a^3b^3(a^3+b^3)+\cdots\\
> &=\sum_{m\in\mathbb Z}a^{m(m+1)/2}b^{m(m-1)/2}.
> \end{aligned}
> $$
> The first line is Hardy's expansion [printed p. 213, PDF p. 218]. Pairing $m$ and $-m$ in the second line recovers the first. For $ab\ne0$ it is $J(-a;ab)$. The expansion also gives $f(0,b)=1+b$ and $f(a,0)=1+a$ by polynomial evaluation.

## Intuition

The two indices $m=0,1$ give $1-z$. The next pairs $(-1,2)$ and $(-2,3)$ give
$$
J(z;Q)=1-z+(z^2-z^{-1})Q+(z^{-2}-z^3)Q^3+\cdots.
$$
The exponents come in pairs because $m$ and $1-m$ give the same triangular number. On the product side exactly one factor, $1-z$, survives at $Q=0$. Using $m(m+1)/2$ while keeping $z^m$ would give $1-z^{-1}$. Reversing the summation index changes both conventions together.

## Key Properties

### From Hardy to Kac

In [[06 - Representation Theory/Exercises/Exercise Rep9 - Jacobi Triple Product|Rep9]], Kac's first product comes from the affine denominator of type $A_1^{(1)}$ [S9, §10.11, Exercise 10.9, printed p. 185, PDF p. 208]. Set
$$
a=-v,\qquad b=-u,\qquad Q=uv,\qquad z=v.
$$
Then $f(-v,-u)=J(v;uv)$ because $(-1)^{m^2}=(-1)^m$. In the product the three monomials are $(uv)^n$, $v(uv)^{n-1}$ and $u(uv)^{n-1}$. This identifies the triple product term by term. Kac's second matrix has type $A_2^{(2)}$ and gives a separate quintuple product.

For the symmetric convention put $Q=t^2,z=-tw$. Then
$$
J(-tw;t^2)=f(tw,t/w)=\sum_{m\in\mathbb Z}t^{m^2}w^m.
$$
With $t=e^{\pi i\tau}$ and $w=e^{2\pi i v}$ this is $\theta_3(v,\tau)$. These substitutions avoid independent choices of square roots for $ab$ and $a/b$.

### When substitution is legitimate

On compact annuli in $z$, the series converges absolutely and locally uniformly by quadratic decay. The two product tails converge normally since the deviations of the factors from $1$ are geometrically summable. Alternatively work with [[02 - Ring Theory/Concepts/Formal Power Series|formal power series]] in $Q$ with Laurent polynomial coefficients in $z$. For $Q=q^d,z=\pm q^r$ with $0<r<d$, the product exponents are $dn,d(n-1)+r,dn-r$ for $n\ge1$, and the sum exponent grows quadratically. Thus every fixed coefficient involves finitely many choices. Arbitrary substitutions in a Laurent series need not have this property.

## Examples

| Hardy's notation | Substitution in $J(z;Q)$ | First terms |
|---|---|---|
| $\phi(q)=f(q,q)$ | $J(-q;q^2)$ | $1+2q+2q^4+2q^9+\cdots$ |
| $\psi(q)=f(q,q^3)$ | $J(-q;q^4)$ | $1+q+q^3+q^6+\cdots$ |
| $f(-q)=f(-q,-q^2)$ | $J(q;q^3)$ | $1-q-q^2+q^5+q^7+\cdots$ |

Hardy's fourth function $\chi(q)=\Pi(q,q^2)=\prod_{j\ge1}(1+q^{2j-1})$ counts partitions into distinct odd parts. In particular $\phi(q)=E(q^2)\chi(q)^2$ [XII §12.2, printed p. 213, PDF p. 218, and VI §6.3, printed p. 86, PDF p. 91]. The notation $f(-q)$ in this table has one argument by convention.

## Theorems

### Where does the third product come from

> [!abstract] Jacobi's factorization (Hardy, XII §12.2, unnumbered)
> For $|ab|<1$, Hardy records $f(a,b)=\Pi(a,ab)\Pi(b,ab)\Pi(-ab,ab)$ [printed pp. 212–213, PDF pp. 217–218]. Equivalently, for $0<|Q|<1,z\ne0$,
> $$
> J(z;Q)=E(Q)(z;Q)_\infty(Q/z;Q)_\infty.
> $$

**Independent proof by Laurent coefficients.** Put $F(z)=(z;Q)_\infty(Q/z;Q)_\infty$. Shifting by one factor gives $F(Qz)=-z^{-1}F(z)$, with removable cancellations interpreted by continuity. Write $F(z)=\sum c_m z^m$ on the punctured plane. Then $c_{m+1}=-Q^m c_m$ for every integer $m$, so $F=c_0J$. The shift equation alone leaves $c_0$ undetermined.

For $A(t)=(t;Q)_\infty$, the equation $A(t)=(1-t)A(Qt)$ gives the Taylor recurrence $(1-Q^r)a_r=-Q^{r-1}a_{r-1}$ with $a_0=1$. Consequently
$$
A(t)=\sum_{r\ge0}\frac{(-1)^r Q^{r(r-1)/2}t^r}{(Q;Q)_r},
\qquad c_0=\sum_{r\ge0}\frac{Q^{r^2}}{(Q;Q)_r^2}.
$$
The second equality pairs equal indices in $A(z)A(Q/z)$, justified by absolute convergence. In a [[07 - Modular Forms/Concepts/Partition Function|partition diagram]], take the largest square in the upper left corner. If its side is $r$, the pieces to its right and below are arbitrary partitions with at most $r$ rows and at most $r$ columns, respectively. Transposing the first piece shows that each has generating function $1/(Q;Q)_r$. Reassembly is unique, also for the empty diagram. Thus $c_0=1/E(Q)$, proving the formula. The two cases $ab=0$ follow from the definition.

For a polynomial proof with an explicit stabilization bound see [[07 - Modular Forms/Exercises/Exercise MF108 - A Finite Proof of the Jacobi Triple Product|MF108]]. For the affine proof see [[06 - Representation Theory/Exercises/Exercise Rep9 - Jacobi Triple Product|Rep9]].

### Euler and Gauss

> [!abstract] Euler's and Gauss's identities (Hardy, XII §12.2, unnumbered)
> For $|q|<1$ or as formal series,
> $$
> \begin{aligned}
> f(-q,-q^2)&=\sum_{m\in\mathbb Z}(-1)^m q^{m(3m-1)/2}=E(q),\\
> f(q,q^3)&=\sum_{r\ge0}q^{r(r+1)/2}=\frac{E(q^2)^2}{E(q)}.
> \end{aligned}
> $$
> [Printed p. 213, PDF p. 218. Euler also appears as (6.2.1), VI §6.2, printed p. 83, PDF p. 88.]

**Proof.** For Euler the three factors cover the classes $0,1,2$ modulo $3$. Hardy's bilateral exponent in (6.2.1) uses $3m+1$ in place of $3m-1$, which amounts to replacing $m$ by $-m$. [[06 - Representation Theory/Exercises/Exercise Rep10 - Euler Pentagonal Theorem|Rep10]] multiplies by the reciprocal generating series to obtain the partition recurrence. For Gauss the series exponents $m(2m-1)$ pick out triangular indices $2m-1$ if $m>0$ and $-2m$ otherwise. The product is $E(q^4)\chi(q)$. Replacing $1+q^j$ by $(1-q^{2j})/(1-q^j)$ for odd $j$ gives the stated quotient.

### Jacobi's cubic identity

> [!abstract] Formula (6.5.1) (Hardy, VI §6.5)
> For $|q|<1$ or as formal series,
> $$
> E(q)^3=\sum_{k\ge0}(-1)^k(2k+1)q^{k(k+1)/2}.
> $$
> [Printed p. 87, PDF p. 92. Hardy uses the formula in the congruence proofs on printed pp. 87–88, PDF pp. 92–93.]

**Independent deduction.** At $z=1$ the product vanishes. First pair the terms $m=-k,k+1$ and divide by $1-z$. The resulting Laurent polynomial $(z^{-k}-z^{k+1})/(1-z)$ has value $2k+1$ at $z=1$. The other factors specialize to three copies of $E(q)$. [[07 - Modular Forms/Exercises/Exercise MF109 - The Jacobi Cube and Partition Congruences|MF109]] uses the factor $2k+1$ to detect divisibility.

## Related Concepts

- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]] relates the square exponents to the theta constants.
- [[07 - Modular Forms/Concepts/Partition Function|Partition Function]] explains the constant term and the congruences.
- [[07 - Modular Forms/Concepts/Rogers-Ramanujan Identities|Rogers-Ramanujan Identities]] uses the two products left after splitting exponents modulo five.

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

Hardy, *Ramanujan* (Cambridge, 1940), [XII §12.2](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=218), printed pp. 212–213, PDF pp. 217–218, states the factorization. The notes on printed p. 230, PDF p. 235, refer readers to Hardy and Wright for proofs. VI §6.13, printed pp. 95–96, PDF pp. 100–101, expands a single product and imports the theta formula. The Laurent normalization, formal arguments and change of variables above are independent. Kac supplies an exercise with a different starting point, the affine denominator formula.
