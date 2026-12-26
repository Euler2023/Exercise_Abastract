---
title: Formal Power Series
topic: ring-theory
tags:
  - concept
  - definition
  - ring-theory
  - formal-power-series
source: "Michael Artin, Algebra, 2nd ed., Ch. 11, Exercises 2.2, 3.10, 7.4, printed pp. 354–357, PDF pp. 366–369; polynomial-ring background in §11.2, printed pp. 325–328, PDF pp. 337–340"
source_status: partially-verified
status: not-started
created: 2026-08-27
---

# Formal Power Series

## Definition

> [!info] Definition
> For a commutative [[02 - Ring Theory/Concepts/Ring Definition|ring]] $R$ with identity, the formal power series ring $R[\![t]\!]$ consists of expressions
>
> $$
> \sum_{n=0}^{\infty}a_nt^n,\qquad a_n\in R,
> $$
>
> with coefficientwise addition and Cauchy-product multiplication. No convergence is required.

## Intuition

A formal series is an infinite coefficient sequence equipped with algebraic operations. The coefficient of $t^n$ in a product depends on only the finitely many pairs $i+j=n$, so multiplication is well defined without limits.

## Key Properties

- A series is a unit exactly when its constant coefficient is a unit of $R$.
- If $F$ is a field, every nonzero series is uniquely $t^n u$ with $u$ a unit.
- Consequently, the ideals of $F[\![t]\!]$ are exactly $(0)$ and $(t^n)$ for $n\ge0$.
- The fraction field of $F[\![t]\!]$ is the Laurent-series field $F((t))$, whose exponents are bounded below.

## Examples

> [!example] Geometric inverse
> In any formal series ring,
>
> $$
> (1-t)^{-1}=1+t+t^2+t^3+\cdots,
> $$
>
> because every coefficient of the product is determined by a finite cancellation.

## Theorems

> [!abstract] Proposition — Inversion by coefficients
> A formal series $f=\sum_{j\ge0}a_jt^j$ is invertible exactly when $a_0$ is a unit.

**Proof.** If $fg=1$, the constant term gives $a_0b_0=1$. Conversely set $b_0=a_0^{-1}$ and $b_n=-a_0^{-1}\sum_{j=1}^n a_jb_{n-j}$ for $n>0$. The Cauchy product gives $fg=1$. Associativity follows since the coefficient at $t^n$ in a triple product is the same finite sum over $i+j+k=n$ in either order.

For a field $F$, factor out the smallest exponent $m$ with nonzero coefficient. The remaining series has invertible constant term, so $f=t^mu$ with $u$ a unit. Both $m$ and $u$ are determined by the coefficients. A nonzero ideal contains an element of least order $m$, hence also $t^m$, and all its elements are divisible by $t^m$. This gives the listed ideals. The first nonzero terms in a product multiply to a nonzero term, so the ring is a domain. Inverting $t$ now inverts every nonzero element and produces precisely the Laurent series with exponents bounded below.

### Several variables and convergence

For finitely many variables, grouping by total degree writes a series uniquely as a sequence of [[02 - Ring Theory/Concepts/Polynomial Rings#Multivariate Polynomials|homogeneous polynomials]]. Linear substitutions preserve each degree. Substituting series with zero constant terms is also defined formally because only finitely many terms contribute in any degree.

An arbitrary translation need not be defined formally. For example, substituting $t=1+u$ into $\sum_{j\ge0}t^j$ would require an infinite sum of ones for the constant coefficient. A globally absolutely convergent analytic series can instead be translated using absolute convergence of the expanded series on bounded sets. This distinction matters when moving an affine hyperplane through the origin.

## Related Concepts

- [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]] interprets the Cauchy product as a count of ordered blocks.

- [[02 - Ring Theory/Concepts/Polynomial Rings|Polynomial Rings]]
- [[02 - Ring Theory/Concepts/Localization and Laurent Polynomials|Localization and Laurent Polynomials]]
- [[02 - Ring Theory/Concepts/Principal Ideal Domains|Principal Ideal Domains]]
- [[02 - Ring Theory/Concepts/Filtered and Graded Algebras|Filtered and Graded Algebras]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin poses the ring and unit questions over a **field**, followed by the ideal and fraction-field problems [S1, Ch. 11, Exercises 2.2, 3.10 and 7.4, printed pp. 354, 355 and 357, PDF pp. 366, 367 and 369]. The proofs and the extension of the unit criterion to commutative rings are independent. The analytic comparison uses absolute convergence, an additional hypothesis.
