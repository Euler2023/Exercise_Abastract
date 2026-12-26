---
title: Polynomial Rings
topic: ring-theory
tags:
  - concept
  - definition
  - ring-theory
created: 2026-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 11, §11.2, printed pp. 325–328, PDF pp. 337–340"
source_status: partially-verified
status: not-started
---

# Polynomial Rings

## Definition

> [!info] Definition (Polynomial Ring)
> Let $R$ be a commutative [[02 - Ring Theory/Concepts/Ring Definition|ring]] with $1\ne0$. The **polynomial ring** $R[x]$ consists of formal expressions:
> $$
> f(x) = a_0 + a_1 x + a_2 x^2 + \cdots + a_n x^n
> $$
> where $a_i \in R$ and only finitely many $a_i$ are nonzero.
>
> Operations are defined by:
> - $(f + g)(x) = \sum_i (a_i + b_i) x^i$
> - $(f \cdot g)(x) = \sum_k \left(\sum_{i+j=k} a_i b_j\right) x^k$

> [!info] Terminology
> - **Degree**: $\deg(f) = \max\{i : a_i \neq 0\}$ (undefined for $f = 0$)
> - **Leading coefficient**: $a_n$ where $n = \deg(f)$
> - **Monic**: Leading coefficient is $1$

## Intuition

Equality compares coefficients. Evaluation can conceal the difference between two polynomials. For instance, $x^2-x$ and $0$ agree at each element of $\mathbb F_2$ although their coefficients differ.

## Key Properties

1. If $R$ is commutative, so is $R[x]$
2. If $R$ has identity $1$, so does $R[x]$
3. If $R$ is an integral domain, so is $R[x]$, and $\deg(fg) = \deg(f) + \deg(g)$ for nonzero $f,g$
4. If $R$ is a UFD, so is $R[x]$ (Gauss's Lemma)
5. Units of $R[x]$ are exactly the units of $R$ (when $R$ is an integral domain)
6. $R[x]$ is a PID if and only if $R$ is a field

## Examples

> [!example] Example 1: $\mathbb{Z}[x]$
> Polynomials with integer coefficients:
> - UFD but not PID
> - $(2, x)$ is not principal

> [!example] Example 2: $\mathbb{R}[x]$
> Polynomials over the reals:
> - PID and Euclidean domain
> - Irreducibles: linear and quadratics with negative discriminant

> [!example] Example 3: $\mathbb{C}[x]$
> Polynomials over the complex numbers:
> - PID and Euclidean domain
> - Irreducibles: only linear polynomials (Fundamental Theorem of Algebra)

> [!example] Example 4: $\mathbb{F}_p[x]$
> Polynomials over finite field:
> - PID and Euclidean domain
> - Used in coding theory and cryptography

## Theorems

> [!abstract] Corollary 11.2.10 (Artin, §11.2) — Division over a field
> If $F$ is a field and $f, g \in F[x]$ with $g \neq 0$, then there exist unique $q, r \in F[x]$ such that:
> $$
> f = gq + r
> $$
> with $r = 0$ or $\deg(r) < \deg(g)$.

**Proof.** A unit leading coefficient of $g$ suffices. Subtract the multiple of $g$ with the same leading term as the current dividend until its degree drops below $\deg g$ or it vanishes. For uniqueness, any nonzero multiple $gh$ has degree $\deg g+\deg h$ because a unit cannot annihilate a nonzero leading coefficient. Two possible remainders cannot differ by such a multiple [S1, §11.2, Proposition 11.2.9 and Corollary 11.2.10, printed p. 327, PDF p. 339].

> [!abstract] Corollary 11.2.11 (Artin, §11.2) — Remainder theorem
> For $f \in R[x]$ and $a \in R$:
> $$
> f(x) = (x - a)q(x) + f(a)
> $$
> Thus $a$ is a root of $f$ iff $(x-a) | f$.

**Proof.** The divisor $x-a$ is monic. Apply the [[02 - Ring Theory/Concepts/Ring Homomorphisms|evaluation homomorphism]] at $a$ to identify the constant remainder [S1, §11.2, printed p. 327, PDF p. 339].

> [!abstract] Proposition — Number of roots
> If $R$ is an integral domain and $f \in R[x]$ has degree $n$, then $f$ has at most $n$ roots in $R$.

**Independent proof.** A nonzero constant has no roots. If $a$ is a root, factor out $x-a$. Each distinct remaining root must annihilate the other factor because $R$ has no zero divisors. Induction on degree gives the bound.

### Principal ideals and degree

For a domain the product of nonzero leading coefficients is nonzero, so degrees add and units are constant. Over a field, division by a member of least degree in a nonzero ideal proves that the ideal is principal. Conversely, if $R[x]$ is a PID, $R$ is a domain. For $0\ne a\in R$, a generator of $(a,x)$ divides $a$, hence is constant, and divides $x$, hence is a unit. Evaluating $1=au+xv$ at zero shows $a$ is a unit. This also explains why $(2,x)$ in $\mathbb Z[x]$ fails to be principal.

### Multivariate Polynomials

> [!info] Definition
> $R[x_1, \ldots, x_n] = R[x_1][x_2]\cdots[x_n]$
>
> This is a UFD if $R$ is a UFD, but never a PID for $n \geq 2$ (even over fields).

A homogeneous polynomial of degree $d$ is a sum of monomials $x_1^{i_1}\cdots x_n^{i_n}$ with $\sum_j i_j=d$. Include the zero polynomial in every homogeneous component. The decomposition by total degree is the [[02 - Ring Theory/Concepts/Filtered and Graded Algebras|grading]] of the polynomial ring. For $n\ge2$ the coefficient ring $R[x_1,\ldots,x_{n-1}]$ is not a field since $x_1$ has no inverse. The preceding criterion applies to the final variable.

**Hyperplane test.** Over an infinite field, a polynomial vanishing on the hyperplane $x_1=0$ is divisible by $x_1$. Indeed, its constant coefficient in $x_1$ vanishes as a function of the remaining variables, hence as a polynomial by iterating the univariate root bound one variable at a time. An invertible linear change of coordinates gives the same result for any nonzero linear form.

## Related Concepts

- [[02 - Ring Theory/Concepts/Irreducible Polynomials|Irreducible Polynomials]]
- [[02 - Ring Theory/Concepts/Ring Definition|Ring Definition]]
- [[02 - Ring Theory/Concepts/Euclidean Domains|Euclidean Domains]]
- [[02 - Ring Theory/Concepts/Unique Factorization Domains|Unique Factorization Domains]]
- [[03 - Field Theory/Concepts/Field Extensions|Field Extensions]]
- [[02 - Ring Theory/Concepts/Filtered and Graded Algebras|Filtered and Graded Algebras]]
- [[02 - Ring Theory/Concepts/Formal Power Series|Formal Power Series]]
- [[02 - Ring Theory/Concepts/Ring Homomorphisms|Ring Homomorphisms]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin states the coefficient operations in (11.2.4)–(11.2.7) and omits the proof of Proposition 11.2.8 [S1, §11.2, printed pp. 326–327, PDF pp. 338–339]. The division algorithm is detailed here from his sketch. The root bound, PID criterion and hyperplane test are independent. The UFD assertions use Gauss's lemma and factorization over the fraction field. Real and complex irreducibility use the fundamental theorem of algebra.
