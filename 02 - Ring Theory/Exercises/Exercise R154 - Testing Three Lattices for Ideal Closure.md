---
title: "Exercise R154: Testing Three Lattices for Ideal Closure"
topic: ring-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - ring-theory
  - quadratic-integers
  - ideal-lattices
source: "Michael Artin, Algebra, 2nd ed., Ch. 13, Quadratic Number Fields, Section 3, Ideals in Z[sqrt(-5)], Ex. 3.2, printed p. 408, PDF p. 420"
created: 2026-08-28
---

# Exercise R154: Testing Three Lattices for Ideal Closure

## Problem Statement

> [!question] Exercise 3.2
> Let $\delta=\sqrt{-5}$. Decide whether or not the lattice of integer combinations of the given vectors is an ideal:
>
> **(a)** $(5,1+\delta)$,
>
> **(b)** $(7,1+\delta)$,
>
> **(c)** $(4-2\delta,2+2\delta,6+4\delta)$.

## Hints

> [!hint]- Hint 1
> A lattice in $\mathbb Z[\delta]$ is an ideal exactly when it is stable under multiplication by $\delta$.

> [!hint]- Hint 2
> In part (c), form integer combinations that produce $2$ and $2\delta$.

## Solution

> [!success]- Solution
> ### Approach
> Test each proposed lattice under multiplication by a ring generator and simplify its integral spanning set.
>
> ### Proof
> **(a)** Let $L=(5,1+\delta)_{\mathbb Z}$. Although $5\delta=-5+5(1+\delta)$ lies in $L$, the other generator fails:
>
> $$
> \delta(1+\delta)=\delta-5.
> $$
>
> If this were $5m+n(1+\delta)$, comparison of $\delta$-coefficients would give $n=1$, and comparison of real parts would give $5m+1=-5$, impossible in integers. Thus $L$ is not an ideal.
>
> **(b)** The same calculation for $L=(7,1+\delta)_{\mathbb Z}$ would require
>
> $$
> 7m+1=-5,
> $$
>
> which has no integer solution. Hence this lattice is not an ideal either.
>
> **(c)** Put
>
> $$
> v_1=4-2\delta,
> \qquad v_2=2+2\delta,
> \qquad v_3=6+4\delta.
> $$
>
> The combinations
>
> $$
> -2v_2+v_3=2,
> \qquad
> 3v_2-v_3=2\delta
> $$
>
> show that the lattice contains the basis $(2,2\delta)$ of $2R$. Conversely, all three $v_i$ have even coefficients, so they lie in $2R$. Therefore the lattice is exactly
>
> $$
> 2R=(2),
> $$
>
> a principal ideal.

## Related Concepts

- [[02 - Ring Theory/Concepts/Ideals|Ideals]]
- [[03 - Field Theory/Concepts/Quadratic Number Fields and Rings of Integers|Quadratic Number Fields and Rings of Integers]]
- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]
- [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|Complex Tori and Isogenies]]
- [[07 - Modular Forms/Concepts/Hecke Operators|Hecke Operators]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]

## Related Exercises

- [[08 - Arithmetic Geometry/Exercises/Exercise AG65 - Holomorphic Group Maps between Complex Tori|AG65]] — The scalar criterion for a torus endomorphism turns the ideal test into a condition on the period lattice.
- [[02 - Ring Theory/Exercises/Exercise R158 - Lattice Bases and Conjugate Ideal Products|R158]] — Multiplication by the quadratic generator tests whether an integer span already equals the ideal.

## Notes

> [!example] When does a scalar descend to the torus?
> For each [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|lattice]] $L$ here, set $R=\mathbb Z[\delta]$. Then multiplication by $\delta$ defines an endomorphism of the [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|complex torus]] $\mathbb C/L$ exactly when $\delta L\subseteq L$. In (a) and (b) this fails, but the torus still has [[07 - Modular Forms/Concepts/j-Invariant#Complex multiplication|complex multiplication]]. Indeed, for $m=5,7$ the inclusion $mR\subseteq L\subseteq R$ implies $m\delta L\subseteq L$. In (c) scaling $2R$ to $R$ identifies the torus with the one having period ratio $i\sqrt5$. On it $\delta$ itself acts, with degree $[R:\delta R]=5$. Its kernel thus contributes a self-isogeny to the level-one [[07 - Modular Forms/Concepts/Hecke Operators|Hecke correspondence]] at five.
>
> Independent application of [S7, Diamond–Shurman, §1.3, printed pp. 26–27, PDF pp. 41–42. §1.3, printed pp. 27–28, PDF pp. 42–43. §5.2, printed pp. 174–175, PDF pp. 188–189].

- **Routing:** Ring Theory is primary because multiplication by the ring generator detects ideal closure.
- **Basis boundary:** Part (c) gives three generators for a rank-two lattice; they are not asserted to be a lattice basis.
- **Source status:** The problem is from [S1, Ch. 13, §13.3, Ex. 3.2, printed p. 408, PDF p. 420]. The closure failures and equality with $(2)$ are independently checked.
