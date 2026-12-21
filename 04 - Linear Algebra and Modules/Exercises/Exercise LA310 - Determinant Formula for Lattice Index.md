---
title: "Exercise LA310: Determinant Formula for Lattice Index"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - lattices
  - determinants
source: "Michael Artin, Algebra, 2nd ed., Ch. 13, Quadratic Number Fields, Section 10, About Lattices, Ex. 10.2, printed p. 411, PDF p. 423"
created: 2026-08-28
---

# Exercise LA310: Determinant Formula for Lattice Index

## Problem Statement

> [!question] Exercise 10.2 — printed statement
> Let $L\subset M$ be lattices with bases $B$ and $C$, respectively, and let $A$ be the integer matrix such that $BA=C$. Prove that $[M:L]=|\det A|$.

> [!warning] Source issue
> Read literally with basis matrices written in columns, “respectively” makes $B$ a basis of $L$ and $C$ a basis of $M$. Then $BA=C$ says $M\subseteq L$, opposite to the displayed inclusion. The intended consistent formulation is: **$C$ is a basis matrix of $M$, $B$ is a basis matrix of $L$, and $CA=B$**. Equivalently, interchange the roles of $B$ and $C$ in the printed assignment.

## Hints

> [!hint]- Hint 1
> Apply the linear isomorphism with matrix $C^{-1}$ and reduce to the sublattice $A\mathbb Z^2\subset\mathbb Z^2$.

## Solution

> [!success]- Solution
> ### Approach
> Change to a basis of the ambient lattice and compute the index from the integral coordinate matrix.
>
> ### Proof
> **Proof scope:** Solution of the intended statement
>
> Let the columns of $C$ be a basis of $M$ and the columns of $B$ a basis of $L$. Because $L\subset M$, there is an integer matrix $A$ such that
>
> $$
> B=CA.
> $$
>
> The invertible real-linear map $C^{-1}$ sends $M$ to $\mathbb Z^2$ and $L$ to $A\mathbb Z^2$. It preserves the number of additive cosets, so
>
> $$
> [M:L]=[\mathbb Z^2:A\mathbb Z^2].
> $$
>
> By integer row and column operations, $A$ has Smith normal form
>
> $$
> UAV=\begin{pmatrix}d_1&0\\0&d_2\end{pmatrix},
> $$
>
> where $U,V\in\operatorname{GL}_2(\mathbb Z)$. Unimodular changes do not alter the index. The diagonal sublattice has $|d_1d_2|$ cosets, and
>
> $$
> |d_1d_2|=|\det(UAV)|=|\det A|.
> $$
>
> Hence
>
> $$
> \boxed{[M:L]=|\det A|.}
> $$
>
> Under the literal printed relation $BA=C$ with $B$ assigned to $L$ and $C$ to $M$, the valid conclusion would instead be $[L:M]=|\det A|$ whenever $M\subseteq L$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation|Matrix Representation]]
- [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|Complex Tori and Isogenies]]
- [[07 - Modular Forms/Concepts/Hecke Operators|Hecke Operators]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA618 - Invertible Lattice Maps and Isogenies of Complex Tori|LA618]] — An invertible complex-linear map of covering spaces induces an isogeny when the source lattice maps into the target lattice.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA414 - Index of a Full Rank Sublattice by Determinant|LA414]] — Both index formulas use the determinant of the integer change-of-basis matrix.
- [[02 - Ring Theory/Exercises/Exercise R158 - Lattice Bases and Conjugate Ideal Products|R158]] — A determinant computes the index of the given integer span, which can exceed the index of the generated ideal.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA311 - Picks Theorem and the Lattice Area Index Formula|LA311]] — In rank two the sublattice index is the area of a fundamental parallelogram in unit lattice coordinates.

## Notes

> [!example] Which way does the isogeny go?
> For [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|lattices]] $L\subseteq M$ in $\mathbb C$, the corrected equation $B=CA$ expresses the periods of $L$ in a basis of $M$. The identity induces an [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|isogeny]] $\phi:\mathbb C/L\to\mathbb C/M$ with kernel $M/L$ of order $n=|\det A|$. The reverse map $z+M\mapsto nz+L$ is well defined because $nM\subseteq L$. Its composite with $\phi$ is multiplication by $n$, as required of the dual isogeny. For instance, taking $L=\mathbb Z+2i\mathbb Z$ and $M=\mathbb Z[i]$ gives one of the degree-two quotients in the level-one [[07 - Modular Forms/Concepts/Hecke Operators|Hecke correspondence]] at two, together with its dual.
>
> Independent application of [S7, Diamond–Shurman, §1.3, printed pp. 27–28, PDF pp. 42–43. §5.2, printed pp. 174–175, PDF pp. 188–189].

- **Routing:** Linear Algebra and Modules is primary because the proof reduces lattice inclusion to an integer change-of-basis matrix.
- **Source issue status:** The printed wording and equation were both preserved above. The direction conflict was verified on the source exercise page and was not silently repaired.
- **Source status:** [S1, Ch. 13, §13.10, Ex. 10.2, printed p. 411, PDF p. 423]. The corrected proof is independent.
