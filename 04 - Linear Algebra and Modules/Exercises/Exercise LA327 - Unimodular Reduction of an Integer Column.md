---
title: "Exercise LA327: Unimodular Reduction of an Integer Column"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - bezout
  - integer-matrices
source: "Michael Artin, Algebra, 2nd ed., Ch. 14, Linear Algebra in a Ring, Section 4, Diagonalizing Integer Matrices, Ex. 4.7, printed p. 438, PDF p. 450"
created: 2026-08-28
---

# Exercise LA327: Unimodular Reduction of an Integer Column

## Problem Statement

> [!question] Exercise 4.7
> Let $A=(a_1,\ldots,a_n)^{\mathsf T}$ be an integer column vector, and let $d$ be the greatest common divisor of $a_1,\ldots,a_n$. Prove that there is a matrix $P\in\operatorname{GL}_n(\mathbb Z)$ such that
>
> $$
> PA=(d,0,\ldots,0)^{\mathsf T}.
> $$

## Hints

> [!hint]- Hint 1
> Apply the extended Euclidean algorithm successively to pairs of coordinates.

## Solution

> [!success]- Solution
> ### Approach
> Encode successive gcd reductions as invertible integer row operations.
>
> ### Proof
> For two integers $a,b$, let $g=\gcd(a,b)$ and choose $u,v$ with $ua+vb=g$. Then
>
> $$
> E=\begin{pmatrix}u&v\\-b/g&a/g\end{pmatrix}
> $$
>
> has determinant $1$ and satisfies
>
> $$
> E(a,b)^{\mathsf T}=(g,0)^{\mathsf T}.
> $$
>
> Embed such a $2\times2$ unimodular block into the first and $j$th coordinates. Starting with $(a_1,a_2)$, replace them by $(\gcd(a_1,a_2),0)$; then combine the first coordinate successively with $a_3,\ldots,a_n$. The product $P$ of these embedded blocks lies in $\operatorname{GL}_n(\mathbb Z)$ and sends $A$ to
>
> $$
> (\gcd(a_1,\ldots,a_n),0,\ldots,0)^{\mathsf T}.
> $$
>
> Multiplying the first row by $-1$ if needed makes the first entry the positive gcd $d$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation|Matrix Representation]]
- [[02 - Ring Theory/Concepts/Euclidean Domains|Euclidean Domains]]
- [[07 - Modular Forms/Concepts/Modular Group|Modular Group]]
- [[07 - Modular Forms/Concepts/Fundamental Domain|Fundamental Domain]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA607 - Primitive Columns and the Action on Cusps|LA607]] — Track primitive integer columns under the fractional linear action on cusps.
- [[01 - Group Theory/Exercises/Exercise G356 - Finiteness of Cusps from Coset Representatives|G356]] — Start from transitivity at level one and use coset representatives to prove finiteness at higher level.

## Notes

> [!example] A single cusp at level one
> For the [[07 - Modular Forms/Concepts/Modular Group|modular group]], a [[07 - Modular Forms/Concepts/Fundamental Domain#Cusps|cusp]] is an orbit in $\mathbb Q\cup\{\infty\}$ under fractional linear transformations [Diamond–Shurman, S7, §2.4, printed p. 57, PDF p. 72].
>
> Apply this exercise to $A=(a,c)^{\mathsf T}$ for a reduced fraction $a/c$. Then $PA=(1,0)^{\mathsf T}$. If $\det P=-1$, multiply $P$ on the left by $\operatorname{diag}(1,-1)$ to keep this identity and obtain determinant $1$. Now $P^{-1}$ has first column $A$, so $P^{-1}(\infty)=a/c$. This proves that the [[07 - Modular Forms/Concepts/Modular Curves and Moduli|modular curve]] $X(1)$ has only one cusp.

- **Routing:** Linear Algebra is primary because the extended Euclidean algorithm is encoded as unimodular row operations.
- **Source status:** [S1, Ch. 14, §14.4, Ex. 4.7, printed p. 438, PDF p. 450]. The construction is independent.
