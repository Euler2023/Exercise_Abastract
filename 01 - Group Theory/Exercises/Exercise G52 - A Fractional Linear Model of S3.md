---
title: "Exercise G52: A Fractional-Linear Model of $S_3$"
topic: group-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - group-theory
  - isomorphisms
  - symmetric-groups
  - mobius-transformations
source: "Michael Artin, Algebra, 2nd ed., Ch. 2, Section 6, Ex. 6.3, printed p. 71, PDF p. 83"
created: 2026-08-23
---

# Exercise G52: A Fractional-Linear Model of $S_3$

## Problem Statement

> [!question] Exercise 6.3
> Show that $f(x)=1/x$ and $g(x)=(x-1)/x$ generate, under composition, a group isomorphic to $S_3$.

## Hints

> [!hint]- Hint 1
> Check $f^2=g^3=1$ and $fgf=g^{-1}$.

## Solution

> [!success]- Solution
> ### Approach
> Reduce compositions to six possible words and distinguish the resulting fractional linear transformations.
>
> ### Proof
> Direct composition gives
>
> $$
> f^2=1,\qquad g^2(x)=\frac1{1-x},\qquad g^3=1,
> $$
>
> and $fgf=g^{-1}$. Hence every word reduces to one of
>
> $$
> 1,\ f,\ g,\ g^2,\ fg,\ fg^2.
> $$
>
> These are the six distinct functions
>
> $$
> x,\quad \frac1x,\quad \frac{x-1}{x},\quad \frac1{1-x},
> \quad \frac{x}{x-1},\quad1-x.
> $$
>
> The relations are the standard presentation $\langle f,g\mid f^2=g^3=1,\ fgf=g^{-1}\rangle$ of $S_3$, so the generated group is isomorphic to $S_3$.

## Related Concepts

- [[01 - Group Theory/Concepts/Symmetric Groups|Symmetric Groups]]
- [[01 - Group Theory/Concepts/Isomorphism Theorems|Isomorphism Theorems]]
- [[01 - Group Theory/Concepts/Group Actions|Group Actions]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]
- [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|Complex Tori and Isogenies]]

## Related Exercises
- [[01 - Group Theory/Exercises/Exercise G136 - Small Projective Linear Groups|G136]] — The six changes of a level-two basis permute the three nonzero points of order two.
- [[07 - Modular Forms/Exercises/Exercise MF28 - Extending the Moduli Dictionary|MF28]] — At level two, an ordered basis determines an ordering of all three nonzero torsion points.
- [[05 - Galois Theory/Exercises/Exercise Gal119 - Degree of Rational Functions and Automorphisms of Rational Function Fields|Gal119]] — The six fractional transformations preserve the degree-six rational function giving $j$.
- [[05 - Galois Theory/Exercises/Exercise Gal117 - Automorphisms of C(x) of Order Six|Gal117]] — A fractional change of variable turns the order-three generator into multiplication by a cube root of unity.

## Notes

> [!example] Why six transformations occur at level two
> Choose an ordering $e_1,e_2,e_3$ of the $x$-coordinates of the three nonzero points of order two on a [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|complex elliptic curve]]. In the [[07 - Modular Forms/Concepts/j-Invariant#The Legendre parameter and level two|Legendre parameter]] $\lambda=(e_3-e_1)/(e_2-e_1)$, swapping the last two labels gives $1/\lambda$. Swapping the first two gives $1-\lambda$. Composing these involutions in one order gives $(\lambda-1)/\lambda$, exactly the second generator here.
>
> By the [[07 - Modular Forms/Concepts/Modular Curves and Moduli|moduli interpretation]] of $Y(2)$, this ordering specifies full level-two data [Diamond–Shurman, S7, §1.5, printed pp. 38–39, PDF pp. 53–54]. Forgetting it leaves the [[07 - Modular Forms/Concepts/j-Invariant|modular invariant]] $j$. The six transformations are distinct as functions. At $j=0,1728$ extra automorphisms make some of their values coincide.

- **Source status:** The problem statement is transcribed from [S1, Ch. 2, §6, Ex. 6.3, printed p. 71, PDF p. 83]. The solution is an independent derivation for this vault, not a solution printed in Artin.
