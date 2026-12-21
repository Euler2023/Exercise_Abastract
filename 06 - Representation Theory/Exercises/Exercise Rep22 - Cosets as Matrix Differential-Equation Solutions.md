---
title: "Exercise Rep22: Cosets as Matrix Differential-Equation Solutions"
topic: representation-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - representation-theory
  - one-parameter-groups
  - differential-equations
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 5, Ex. 5.8, printed p. 285, PDF p. 297"
created: 2026-08-24
---

# Exercise Rep22: Cosets as Matrix Differential-Equation Solutions

## Problem Statement

> [!question] Exercise 5.8
> Let $\varphi(t)=e^{tA}$ be a one-parameter group in a subgroup $G$ of $GL_n$. Prove that the cosets of its image are matrix solutions of the differential equation $dX/dt=AX$.

> [!warning] Source clarification
> Artin leaves the side of the cosets unspecified. We seek $G$-valued solutions of $X'=AX$ and interpret a coset as the image of a parametrized solution. Allowing arbitrary matrix initial values would include the zero solution, which lies outside $G$.

## Hints

> [!hint]- Hint 1
> Solve the initial-value problem with $X(0)=C$.

> [!hint]- Hint 2
> Check which side of $e^{tA}$ the constant matrix $C$ must occupy.

## Solution

> [!success]- Solution
> ### Approach
> Multiply the solution on the left by $e^{-tA}$ to isolate its initial value and determine which cosets the curves trace.
>
> ### Proof
> Let $H=\{e^{tA}:t\in\mathbb R\}$. For a fixed $C\in G$, define
>
> $$
> X(t)=e^{tA}C.
> $$
>
> Then
>
> $$
> X'(t)=Ae^{tA}C=AX(t),
> \qquad X(0)=C.
> $$
>
> Its image is the right coset $HC$. Conversely, if $X'=AX$ and $X(0)=C\in G$, then
>
> $$
> \frac d{dt}\bigl(e^{-tA}X(t)\bigr)
> =-Ae^{-tA}X(t)+e^{-tA}AX(t)=0.
> $$
>
> Hence $e^{-tA}X(t)=C$ and $X(t)=e^{tA}C$. Thus the solutions with initial value in $G$ trace exactly the right cosets of $H$.
>
> The left translates $Ce^{tA}$ instead satisfy $X'=XA$. To see that the images can differ, take $G=GL_2(\mathbb R)$, $A=\operatorname{diag}(1,0)$, and let $C$ interchange the coordinates. Then
>
> $$
> e^{tA}C=\begin{pmatrix}0&e^t\\1&0\end{pmatrix},
> \qquad Ce^{tA}=\begin{pmatrix}0&1\\e^t&0\end{pmatrix}.
> $$
>
> These curves differ for every $t\ne0$. Only the first solves $X'=AX$ through $C$.
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|Cosets and Lagrange's Theorem]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep40 - Tangent Vector Field on the Punctured Complex Plane|Rep40]] — On the commutative group of nonzero complex numbers the two translations coincide.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA174 - Four Constant-Coefficient Matrix Differential Systems|LA174]] — The same differential equation governs each column of a matrix solution.
- [[06 - Representation Theory/Exercises/Exercise Rep19 - One-Parameter Groups of the Positive Affine Group|Rep19]] — The positive affine group provides a noncommutative example where the side of translation matters.

## Notes

- **Method boundary:** For the equation $X'=AX$, the relevant sets are right cosets $HC$. Left cosets $CH$ solve $X'=C A C^{-1}X$ in general. The source's unqualified word “cosets” is interpreted accordingly.
- **Source status:** Ex. 5.8 was visually checked at [S1, Ch. 9, §9.5, printed p. 285, PDF p. 297]. The initial-value calculation is independent.
