---
title: "Exercise LA405: Orders of Special and Projective Special Linear Groups"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - finite-fields
  - matrix-groups
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. XIII, Exercise 16, printed p. 546, PDF p. 561"
created: 2026-09-26
---

# Exercise LA405: Orders of Special and Projective Special Linear Groups

## Problem Statement

> [!question] Lang, Chapter XIII, Exercise 16
> Again let $F$ be a finite field with $q$ elements. Show that the order of $SL_n(F)$ is
>
> $$
> q^{n(n-1)/2}\prod_{i=2}^{n}(q^i-1),
> $$
>
> and that the order of $PSL_n(F)$ is
>
> $$
> \frac1d q^{n(n-1)/2}\prod_{i=2}^{n-1}(q^i-1),
> $$
>
> where $d$ is the greatest common divisor of $n$ and $q-1$.

> [!warning] Source issue: missing final factor
> The printed $PSL_n(F)$ product ends at $n-1$; it must end at $n$. For example, at $n=2$ the printed expression is $q/d$, whereas $|PSL_2(F)|=q(q^2-1)/d$. The solution proves the corrected formula while preserving the source expression above.

## Hints

> [!hint]- Hint 1
> The determinant map $GL_n(F)\to F^\times$ is surjective.

> [!hint]- Hint 2
> A central element of $SL_n(F)$ is scalar. Count scalars $\lambda I_n$ with $\lambda^n=1$ in the cyclic group $F^\times$.

## Solution

> [!success]- Solution
> ### Approach
> Divide the general linear group order first by the determinant image and then by the scalar center.
>
> ### Proof
> **Proof scope:** Independently derived corrected solution
>
> The determinant is a surjective homomorphism $GL_n(F)\to F^\times$: $\operatorname{diag}(a,1,\ldots,1)$ has determinant $a$ for every $a\in F^\times$. Its kernel is $SL_n(F)$. Because $|F^\times|=q-1$, Exercise 15 gives
>
> $$
> |SL_n(F)|=\frac{|GL_n(F)|}{q-1}
> =q^{n(n-1)/2}\prod_{i=2}^{n}(q^i-1).
> $$
>
> For $n\ge2$, a matrix commuting with every elementary transvection $I+tE_{ij}\in SL_n(F)$ commutes with every $E_{ij}$. Comparing entries in $ZE_{ij}=E_{ij}Z$ for all $i\ne j$ forces all off-diagonal entries of $Z$ to vanish and all diagonal entries to coincide. Thus the center of $SL_n(F)$ consists of the scalar matrices $\lambda I_n$ for which $\lambda^n=1$. The multiplicative group $F^\times$ is cyclic of order $q-1$ (the standard finite-field theorem), so exactly $d=\gcd(n,q-1)$ of its elements satisfy this equation. Dividing by the center yields
>
> $$
> |PSL_n(F)|=\frac1d q^{n(n-1)/2}\prod_{i=2}^{n}(q^i-1).
> $$
>
> At $n=1$ both groups are trivial and the corrected empty-product formula remains valid.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[01 - Group Theory/Concepts/Quotient Groups|Quotient Groups]]
- [[07 - Modular Forms/Concepts/Congruence Subgroups|Congruence Subgroups]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA404 - Counting General Linear Groups over Finite Fields|LA404]] — Divide the general linear group order first by the determinant image and then by the scalar center.
- [[08 - Arithmetic Geometry/Exercises/Exercise AG73 - Genus of the Principal Prime Level Curve|AG73]] — Use this projective group order as the degree in the genus calculation at prime level.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA406 - Upper Unitriangular Sylow Subgroups|LA406]] — The determinant image and the scalar centre have order prime to the characteristic, so the Sylow order is unchanged.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA408 - Order of SL2 Modulo an Integer|LA408]] — Compare the prime-power count with the finite-field order at the first level.

## Notes

> [!example] A geometric check on the missing factor
> For a prime $p$, reduction onto $SL_2(\mathbb F_p)$ has kernel the [[07 - Modular Forms/Concepts/Congruence Subgroups|principal congruence subgroup]] $\Gamma(p)$. The projection of [[07 - Modular Forms/Concepts/Modular Curves and Moduli|modular curves]] $X(p)\to X(1)$ has degree $[SL_2(\mathbb Z):\{\pm I\}\Gamma(p)]$ because the two signs act identically [Diamond–Shurman, S7, §1.2, printed p. 13, PDF p. 28 and §3.1, printed p. 66, PDF p. 80].
>
> This is exactly the corrected order $|PSL_2(\mathbb F_p)|=p(p^2-1)/\gcd(2,p-1)$ from this exercise. At $p=5$ the degree is $60$. Omitting the factor $p^2-1$ would give the impossible degree $5/2$.

- **Source and proof status:** Both displayed source formulas and $d$ were checked against [S2, Ch. XIII, Ex. 16, printed p. 546, PDF p. 561]. The corrected $PSL_n$ formula and proof are independent.
- **External standard input:** The multiplicative group of a finite field is cyclic. Equivalently, its number of $n$-th roots of unity is $\gcd(n,q-1)$.
