---
title: "Exercise R173: Class Group of Z[sqrt(-6)]"
topic: ring-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - ring-theory
  - class-groups
  - prime-ideals
source: "Michael Artin, Algebra, 2nd ed., Ch. 13, Quadratic Number Fields, Section 7, Ideal Classes, Ex. 7.4, printed p. 410, PDF p. 422"
created: 2026-08-28
---

# Exercise R173: Class Group of Z[sqrt(-6)]

## Problem Statement

> [!question] Exercise 7.4
> Let $R=\mathbb Z[\delta]$, where $\delta^2=-6$.
>
> **(a)** Prove that the lattices $P=(2,\delta)$ and $Q=(3,\delta)$ are prime ideals of $R$.
>
> **(b)** Factor the principal ideal $(6)$ into prime ideals explicitly in $R$.
>
> **(c)** Determine the class group of $R$.

## Hints

> [!hint]- Hint 1
> Identify $R/P$ and $R/Q$ with $\mathbb F_2$ and $\mathbb F_3$.

> [!hint]- Hint 2
> Use $P^2=(2)$, $Q^2=(3)$, and $PQ=(\delta)$, then invoke the two lattice shapes classified in Exercise 3.4.

## Solution

> [!success]- Solution
> ### Approach
> Factor the small ramified ideals and their product to relate their classes before applying the class bound.
>
> ### Proof
> **(a)** Evaluation at $\delta=0$ gives surjective homomorphisms
>
> $$
> R\longrightarrow\mathbb F_2
> \quad\text{and}\quad
> R\longrightarrow\mathbb F_3
> $$
>
> with kernels $P=(2,\delta)$ and $Q=(3,\delta)$, respectively. The quotients are fields, so both ideals are maximal and hence prime.
>
> **(b)** Direct multiplication gives
>
> $$
> P^2=(4,2\delta,-6)=(2),
> \qquad
> Q^2=(9,3\delta,-6)=(3).
> $$
>
> Therefore
>
> $$
> \boxed{(6)=(2)(3)=P^2Q^2.}
> $$
>
> Also $PQ=(6,2\delta,3\delta,-6)=(6,\delta)=(\delta)$, so this factorization agrees with $(6)=(\delta)^2$ up to the unit $-1$.
>
> **(c)** Exercise 3.4's shortest-vector classification shows that every ideal lattice in $R$ is similar either to $R$ or to $P=(2,\delta)$. Thus the class group has at most two elements. The ideal $P$ is not principal: a principal ideal of index $2$ would have a generator satisfying
>
> $$
> a^2+6b^2=2,
> $$
>
> which has no integer solution. Hence $[P]$ is nontrivial. Since $P^2=(2)$, it has order two. Finally $PQ=(\delta)$ shows $[Q]=[P]^{-1}=[P]$. Therefore
>
> $$
> \boxed{\operatorname{Cl}(R)\cong\mathbb Z/2\mathbb Z.}
> $$

## Related Concepts

- [[02 - Ring Theory/Concepts/Ideal Classes and Class Groups|Ideal Classes and Class Groups]]
- [[02 - Ring Theory/Concepts/Prime Splitting in Quadratic Fields|Prime Splitting in Quadratic Fields]]
- [[07 - Modular Forms/Concepts/Modular Group|Modular Group]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]
- [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|Complex Tori and Isogenies]]

## Related Exercises

- [[02 - Ring Theory/Exercises/Exercise R156 - Ideal Lattice Shapes in Five Quadratic Orders|R156]] — Compare the ideal lattices with those representing the classes of this quadratic order.
- [[02 - Ring Theory/Exercises/Exercise R171 - A Common Principalizing Ideal Characterizes Similarity|R171]] — Similarity of the two ramified prime ideals is exactly the equality detected here by the modular invariant.

## Notes

> [!example] Two different periods of the same nonprincipal class
> Set $\delta=i\sqrt6$. Dividing $P$ by $2$ and $Q$ by $3$ gives the period ratios $\tau_P=\delta/2$ and $\tau_Q=\delta/3$. The [[07 - Modular Forms/Concepts/Modular Group|modular substitution]] $S(\tau)=-1/\tau$ sends $\tau_P$ to $\tau_Q$, so their [[07 - Modular Forms/Concepts/j-Invariant|modular invariant]] satisfies $j(\delta/2)=j(\delta/3)$. This value differs from $j(\delta)$, since equality would identify the [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|complex tori]] of $P$ and $R$ by a complex scaling and make $P$ principal. The two distinct values therefore label the two [[02 - Ring Theory/Concepts/Ideal Classes and Class Groups|ideal classes]].
>
> Independent application of [S7, Diamond–Shurman, §1.3, printed pp. 26–27, PDF pp. 41–42. §3.2, printed pp. 72–73, PDF pp. 86–87].

- **Routing:** Ring Theory is primary because residue fields, prime-ideal products, and ideal similarity determine the class group.
- **Source status:** The problem is from [S1, Ch. 13, §13.7, Ex. 7.4, printed p. 410, PDF p. 422]. The quotient, product, and class-group computations are independent.
