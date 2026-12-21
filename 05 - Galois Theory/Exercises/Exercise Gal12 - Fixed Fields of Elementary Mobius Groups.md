---
title: "Exercise Gal12: Fixed Fields of Elementary Mobius Groups"
topic: galois-theory
difficulty: advanced
status: not-started
tags: [exercise, galois-theory, fixed-fields]
source: "Michael Artin, Algebra, 2nd ed., Ch. 16, Section 5, Ex. 5.1, printed p. 506, PDF p. 518"
created: 2026-08-12
---

# Exercise Gal12: Fixed Fields of Elementary Möbius Groups

## Problem Statement

> [!question] Exercise 5.1
> For automorphisms of $\mathbb C(t)$, determine the generated group and fixed field:
> (a) $t\mapsto t^{-1}$; (b) $t\mapsto it$; (c) $t\mapsto-t,\ t\mapsto t^{-1}$; (d) $t\mapsto\omega t,\ t\mapsto t^{-1}$.

## Hints

> [!hint]- Hint 1
> Average a simple monomial over each orbit.

## Solution

> [!success]- Solution
> ### Approach
> Find an invariant rational function whose degree equals the number of transformations.
>
> ### Proof
> In (a) the group is $C_2$, and $t$ satisfies $X^2-(t+t^{-1})X+1$, so the fixed field is $\mathbb C(t+t^{-1})$.
>
> In (b) the group is $C_4$, and the fixed field is $\mathbb C(t^4)$.
>
> In (c) the commuting involutions generate $C_2\times C_2$; the invariant $t^2+t^{-2}$ has orbit-degree $4$, hence the fixed field is $\mathbb C(t^2+t^{-2})$.
>
> In (d) the relations $r^3=s^2=1,\ srs=r^{-1}$ give $D_3\cong S_3$; the invariant $t^3+t^{-3}$ has degree $6$, so the fixed field is $\mathbb C(t^3+t^{-3})$.

## Related Concepts

- [[05 - Galois Theory/Concepts/Fixed Fields|Fixed Fields]]
- [[05 - Galois Theory/Concepts/Fundamental Theorem|Galois Correspondence]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]

## Related Exercises
- [[05 - Galois Theory/Exercises/Exercise Gal117 - Automorphisms of C(x) of Order Six|Gal117]] — Part (d) has the same order-six action and the same generator for its fixed field.
- [[07 - Modular Forms/Exercises/Exercise MF29 - Forgetting Torsion Data|MF29]] — Forgetting all but one of the nonzero two-torsion points leaves the involution exchanging the other two.
- [[08 - Arithmetic Geometry/Exercises/Exercise AG11 - Branch Points and Gluing Data|AG11]] — Substituting $x=3/(s-1)$ identifies the cubic in (d) with the map from $X_0(2)$ to $X(1)$.
- [[05 - Galois Theory/Exercises/Exercise Gal87 - Galois Groups of Six Rational Function Cubics|Gal87]] — The involution fixing one of the three marked points gives the cubic subfield in Lang's part (d).

## Notes

> [!example] One marked point of order two
> In part (a) take $t$ to be the [[07 - Modular Forms/Concepts/j-Invariant#The Legendre parameter and level two|Legendre parameter]] $\lambda$. Inversion fixes the root labelled $0$ and exchanges the other two by rescaling $x$. Thus $s=\lambda+\lambda^{-1}$ remembers one distinguished nonzero point of order two. This point generates a cyclic subgroup of order two, the level structure on the [[07 - Modular Forms/Concepts/Modular Curves and Moduli|modular curve]] $X_0(2)$ [Diamond–Shurman, S7, §1.5, printed pp. 38–39, PDF pp. 53–54].
>
> Since $1-\lambda+\lambda^2=\lambda(s-1)$ and $(1-\lambda)^2=\lambda(s-2)$, the [[07 - Modular Forms/Concepts/j-Invariant|modular invariant]] becomes
> $$
> j=256\,\frac{(s-1)^3}{s-2}.
> $$
> The remaining degree three counts the three possible marked points on a generic curve. Part (d) gives the full permutation group in a different coordinate, as the calculation in [[05 - Galois Theory/Exercises/Exercise Gal117 - Automorphisms of C(x) of Order Six|Gal117]] shows.

Degree comparison proves each displayed invariant generates the full fixed field.
