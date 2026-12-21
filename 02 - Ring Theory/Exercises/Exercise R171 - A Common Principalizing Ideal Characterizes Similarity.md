---
title: "Exercise R171: A Common Principalizing Ideal Characterizes Similarity"
topic: ring-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - ring-theory
  - ideal-classes
  - ideal-products
source: "Michael Artin, Algebra, 2nd ed., Ch. 13, Quadratic Number Fields, Section 7, Ideal Classes, Ex. 7.2, printed p. 410, PDF p. 422"
created: 2026-08-28
---

# Exercise R171: A Common Principalizing Ideal Characterizes Similarity

## Problem Statement

> [!question] Exercise 7.2
> Prove that two nonzero ideals $A$ and $A'$ in the ring of integers in an imaginary quadratic field are similar if and only if there is a nonzero ideal $C$ such that both $AC$ and $A'C$ are principal ideals.

## Hints

> [!hint]- Hint 1
> If $A'=\lambda A$, take $C=\overline A$ and use the Main Lemma.

> [!hint]- Hint 2
> If $AC=(\alpha)$ and $A'C=(\beta)$, compare $\beta AC$ and $\alpha A'C$ and cancel $C$.

## Solution

> [!success]- Solution
> ### Approach
> Compare the two principal products after cross-multiplication and cancel their common invertible ideal.
>
> ### Proof
> Suppose first that $A$ and $A'$ are similar, so $A'=\lambda A$ for some $0\neq\lambda$ in the quadratic field. By the Main Lemma,
>
> $$
> A\overline A=(n)
> $$
>
> for a positive integer $n$. Take $C=\overline A$. Then $AC=(n)$ is principal, and
>
> $$
> A'C=\lambda A\overline A=(\lambda n)
> $$
>
> is principal as well. The element $\lambda n$ lies in $R$ because this product is an integral ideal contained in $R$.
>
> Conversely, suppose
>
> $$
> AC=(\alpha),
> \qquad
> A'C=(\beta)
> $$
>
> with $0\neq\alpha,\beta\in R$. Multiplying the first equality by $\beta$ and the second by $\alpha$ gives
>
> $$
> (\beta A)C=(\alpha\beta)=(\alpha A')C.
> $$
>
> Cancellation for nonzero ideals yields
>
> $$
> \beta A=\alpha A'.
> $$
>
> Therefore
>
> $$
> A'=\frac\beta\alpha A,
> $$
>
> so $A$ and $A'$ are similar. This proves both directions.

## Related Concepts

- [[02 - Ring Theory/Concepts/Ideal Classes and Class Groups|Ideal Classes and Class Groups]]
- [[02 - Ring Theory/Concepts/Ideals|Ideals]]
- [[03 - Field Theory/Concepts/Quadratic Number Fields and Rings of Integers|Quadratic Number Fields and Rings of Integers]]
- [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|Complex Tori and Isogenies]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]
- [[07 - Modular Forms/Concepts/Modular Group|Modular Group]]

## Related Exercises

- [[03 - Field Theory/Exercises/Exercise F61 - Automorphisms of the Rational Function Field|F61]] — The modular example explains how the invariant that distinguishes ideal classes also generates the level-one function field.
- [[08 - Arithmetic Geometry/Exercises/Exercise AG65 - Holomorphic Group Maps between Complex Tori|AG65]] — A holomorphic group isomorphism of these tori lifts to a scalar carrying one ideal lattice onto the other.
- [[02 - Ring Theory/Exercises/Exercise R173 - Class Group of Z Square Root Minus Six|R173]] — Similarity identifies the two ramified ideal representatives of the nontrivial class.
- [[02 - Ring Theory/Exercises/Exercise R178 - Four Imaginary Quadratic Class Groups and Their Lattice Shapes|R178]] — The conjugate lattices in part (c) represent distinct inverse classes, excluding a common principalizing ideal.

## Notes

> [!example] A modular coordinate for an ideal class
> Choose an embedding $K\subset\mathbb C$ of the [[03 - Field Theory/Concepts/Quadratic Number Fields and Rings of Integers|imaginary quadratic field]]. The [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|complex tori]] $\mathbb C/A$ and $\mathbb C/A'$ are isomorphic exactly when $A'=mA$ for some $m\in\mathbb C^\times$. Taking $0\ne x\in A$ shows $m=(mx)/x\in K^\times$. Hence the [[02 - Ring Theory/Concepts/Ideal Classes and Class Groups|ideal classes]] agree exactly when the [[07 - Modular Forms/Concepts/j-Invariant|modular invariant]] has the same value on their [[07 - Modular Forms/Concepts/Modular Group#Action on Upper Half-Plane|upper half-plane]] period ratios. This follows because $j$ is a coordinate on the [[07 - Modular Forms/Concepts/Modular Curves and Moduli|modular curve]] $X(1)$. The common principalizing ideal in this exercise gives an arithmetic test for that equality.
>
> Independent application of [S7, Diamond–Shurman, §1.3, printed pp. 26–27, PDF pp. 41–42. §1.3, printed p. 30, PDF p. 45. §3.2, printed pp. 72–73, PDF pp. 86–87].

- **Routing:** Ring Theory is primary because the Main Lemma and cancellation of nonzero ideals characterize similarity.
- **Source status:** The problem is from [S1, Ch. 13, §13.7, Ex. 7.2, printed p. 410, PDF p. 422]. The common-principalizer proof is independent.
