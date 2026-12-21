---
title: "Exercise Gal13: An A4 Mobius Group and Its Fixed Field"
topic: galois-theory
difficulty: advanced
status: not-started
tags: [exercise, galois-theory, fixed-fields, alternating-groups]
source: "Michael Artin, Algebra, 2nd ed., Ch. 16, Section 5, Ex. 5.2, printed p. 507, PDF p. 519"
created: 2026-08-12
---

# Exercise Gal13: An $A_4$ Möbius Group and Its Fixed Field

## Problem Statement

> [!question] Exercise 5.2
> Show that $\sigma(t)=(t+i)/(t-i)$ and $\tau(t)=(it-i)/(t+1)$ generate a group isomorphic to $A_4$, and determine its fixed field.

## Hints

> [!hint]- Hint 1
> Compute the twelve fractional-linear transformations, then use an orbit sum.

## Solution

> [!success]- Solution
> ### Approach
> Identify the permutation group of the transformations and certify a fixed-field generator by its degree.
>
> ### Proof
> Matrix representatives in $\operatorname{PGL}_2(\mathbb C)$ show $\sigma^3=\tau^3=(\sigma\tau)^2=1$. The resulting presentation is the standard $\langle a,b\mid a^3=b^3=(ab)^2=1\rangle$ presentation of $A_4$; direct reduction gives twelve distinct transformations.
>
> Let $G=\langle\sigma,\tau\rangle$ and define the orbit sum
> $$
> J(t)=\sum_{g\in G}g(t)^2.
> $$
> It is explicitly
> $$
> J(t)=
> \frac{2(t^4+1)(t^2-2t-1)(t^2+2t-1)(t^4+6t^2+1)}
> {t^2(t-1)^2(t+1)^2(t-i)^2(t+i)^2}.
> $$
> It is $G$-invariant. Its numerator has degree $12$ and its denominator has degree $10$. None of $0,\pm1,\pm i$ is a numerator root, so the fraction is reduced. Its degree as a rational map is $12$, hence $[\mathbb C(t):\mathbb C(J)]=12=|G|$. Therefore $\mathbb C(t)^G=\mathbb C(J)$.

## Related Concepts

- [[05 - Galois Theory/Concepts/Fixed Fields|Fixed Fields]]
- [[01 - Group Theory/Concepts/Symmetric Groups|Symmetric and Alternating Groups]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]
- [[03 - Field Theory/Concepts/Function Fields|Function Fields]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]
- [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|Modular Curve Charts and Cusp Widths]]

## Related Exercises
- [[01 - Group Theory/Exercises/Exercise G136 - Small Projective Linear Groups|G136]] — At level three the projective quotient acts as $A_4$, giving a degree-twelve invariant.
- [[08 - Arithmetic Geometry/Exercises/Exercise AG73 - Genus of the Principal Prime Level Curve|AG73]] — The genus calculation for $p=3$ permits a rational coordinate for the tetrahedral action.
- [[03 - Field Theory/Exercises/Exercise F61 - Automorphisms of the Rational Function Field|F61]] — Two generators of the invariant field on the quotient sphere differ by a fractional linear map.

## Notes

> [!example] An order-twelve quotient at level three
> The [[07 - Modular Forms/Concepts/Modular Curves and Moduli|modular curve]] $X(3)$ has genus zero, as computed in [[08 - Arithmetic Geometry/Exercises/Exercise AG73 - Genus of the Principal Prime Level Curve|AG73]]. The [[03 - Field Theory/Concepts/Function Fields|function field]] extension over $\mathbb C(j)$ has group $\mathrm{PSL}_2(\mathbb F_3)\cong A_4$ by reduction modulo three [Diamond–Shurman, S7, §7.5, printed p. 284, PDF p. 297]. In a coordinate on $X(3)$ this gives an $A_4$ of fractional linear transformations.
>
> Here is why the comparison works up to a change of coordinate. Conjugate a nonidentity element of the normal Klein four group to $t\mapsto-t$. Another commuting involution must exchange $0$ and $\infty$, hence is $t\mapsto c/t$. Rescaling $t$ makes $c=1$. The centralizer of both involutions consists of $t\mapsto\pm t,\pm1/t$. Thus the normalizer modulo this four-group embeds in $S_3$ by permutation of its three involutions. There is only one subgroup of order three in $S_3$, so the normalized $A_4$ is unique.
>
> Consequently, after identifying the actions, the orbit sum $J(t)$ and the [[07 - Modular Forms/Concepts/j-Invariant|classical modular invariant]] $j$ generate the same fixed field. They differ by a fractional linear change of the target coordinate. The orbit sum alone imposes no normalization at the [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|cusp]].

The finite matrix enumeration is an exact computational verification of the displayed orbit; invariance and the degree argument prove the fixed-field claim.
