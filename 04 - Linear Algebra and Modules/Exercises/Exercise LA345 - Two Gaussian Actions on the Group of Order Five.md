---
title: "Exercise LA345: Two Gaussian Actions on the Group of Order Five"
topic: module-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - module-theory
  - gaussian-integers
  - finite-fields
source: "Michael Artin, Algebra, 2nd ed., Ch. 14, Linear Algebra in a Ring, Miscellaneous Problem M.1, printed p. 440, PDF p. 452"
created: 2026-08-28
---

# Exercise LA345: Two Gaussian Actions on the Group of Order Five

## Problem Statement

> [!question] Miscellaneous Problem M.1
> In how many ways can the additive group $\mathbb Z/5\mathbb Z$ be given the structure of a module over the Gaussian integers?

## Hints

> [!hint]- Hint 1
> The action of $i$ must be an additive endomorphism whose square is $-1$.

## Solution

> [!success]- Solution
> ### Approach
> Identify additive endomorphisms with scalars modulo five and solve the defining quadratic relation for $i$.
>
> ### Proof
> Every additive endomorphism of $\mathbb Z/5\mathbb Z$ is multiplication by a residue $a\in\mathbb F_5$. A $\mathbb Z[i]$-module structure is determined by the image of $i$, and the defining relation $i^2=-1$ requires
>
> $$
> a^2=-1=4\pmod5.
> $$
>
> The two solutions are $a=2$ and $a=3=-2$. Each defines an action by
>
> $$
> (m+ni)\cdot v=(m+na)v.
> $$
>
> Thus there are
>
> $$
> \boxed{2}
> $$
>
> module structures on the fixed additive group. They are not isomorphic as $\mathbb Z[i]$-modules: an additive automorphism is scalar multiplication and cannot conjugate the scalar $2$ to $3$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Module Definition|Module Definition]]
- [[03 - Field Theory/Concepts/Finite Fields|Finite Fields]]
- [[02 - Ring Theory/Concepts/Ideals|Ideals]]
- [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|Modular Curve Charts and Cusp Widths]]
- [[07 - Modular Forms/Concepts/Congruence Subgroups|Congruence Subgroups]]
- [[02 - Ring Theory/Concepts/Ring Homomorphisms|Ring Homomorphisms]]

## Related Exercises

- [[02 - Ring Theory/Exercises/Exercise R147 - Residue Rings of the Gaussian Integers|R147]] — At the prime five the two actions come from projecting the split residue ring onto its two factors.
- [[02 - Ring Theory/Exercises/Exercise R431 - Gaussian Ideals and Period Two Elliptic Points|R431]] — At level five, the two scalar actions give exactly the Gaussian ideals with cyclic quotient of order five.

## Notes

> [!example] Two elliptic points at level five
> The two [[04 - Linear Algebra and Modules/Concepts/Module Definition|module structures]] come from [[02 - Ring Theory/Concepts/Ring Homomorphisms|ring homomorphisms]] $\mathbb Z[i]\to\mathbb F_5$ sending $i$ to $2$ and $-2$. Their kernels are the [[02 - Ring Theory/Concepts/Ideals|ideals]] $J_+=(5,i-2)$ and $J_-=(5,i+2)$. Conversely any ideal with additive quotient of order five gives one of these actions because the image of $1$ generates the quotient. Diamond and Shurman identify these ideals with period-two [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|elliptic points]] for the [[07 - Modular Forms/Concepts/Congruence Subgroups|congruence subgroup]] $\Gamma_0(5)$. Thus the two possible actions count points with stabilizer of order two after quotienting by $\{\pm I\}$.
>
> Independent application of [S7, Diamond–Shurman, §3.7, Proposition 3.7.1, printed p. 95, PDF p. 109].

- **Routing:** Module Theory is primary because specifying the scalar $i$ determines the action.
- **Source status:** [S1, Ch. 14, Misc. M.1, printed p. 440, PDF p. 452]. The count is independent.
