---
title: "Exercise Rep31: Lie Algebras of Four Classical Groups"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - classical-groups
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 6, Ex. 6.7, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep31: Lie Algebras of Four Classical Groups

## Problem Statement

> [!question] Exercise 6.7
> Determine the Lie algebras of the following groups.
>
> (a) $U_n$, (b) $SU_n$, (c) $O_{3,1}$, (d) $SO_n(\mathbb C)$.

> [!info] Defining equations
> Artin uses $P^*P=I$ for the unitary group, $P^{\mathsf T}JP=J$ with $J=I_{3,1}=\operatorname{diag}(1,1,1,-1)$ for the real Lorentz group, and $P^{\mathsf T}P=I$ for the complex orthogonal group. The Lorentz matrix is given in [S1, §8.2, (8.2.2), printed p. 231, PDF p. 243]. The special groups impose $\det P=1$ as well [S1, §9.1, printed pp. 261–262, PDF pp. 273–274]. In (9.1.5), the printed $GL_n$ has $n=4$. Here $P^*$ is conjugate transpose. The Lie algebra records derivatives at the identity along paths with real parameter [S1, §9.6, printed p. 275, PDF p. 287].

## Hints

> [!hint]- Hint 1
> Differentiate the relevant form equation at the identity. For the special groups also differentiate the determinant.

> [!hint]- Hint 2
> For the converse, differentiate the form along $P(t)=e^{tA}$. The expression should be constant for all $t$.

## Solution

> [!success]- Solution
> ### Approach
> Treat all four groups through a single form equation, keeping track of the choice of transpose and any independent trace constraint.
>
> ### Proof
> Write the form equation as $P^\dagger BP=B$, with $\dagger$ equal to conjugate transpose in (a) and (b) and ordinary transpose in (c) and (d). Use $B=J$ in (c) and the identity matrix otherwise. Differentiating along a path with $P(0)=I$ and $P'(0)=A$ gives
> $$
> A^\dagger B+BA=0.
> $$
> For the special groups, $\det(I+tA+o(t))=1+t\operatorname{tr}A+o(t)$ by multilinearity in the columns. Thus $\operatorname{tr}A=0$. In (d) this follows already from skew-symmetry.
>
> The resulting spaces, all with bracket $[A,C]=AC-CA$, are
> $$
> \begin{aligned}
> \text{(a)}\quad \mathfrak u_n
>  &=\{A\in M_n(\mathbb C):A^*+A=0\},\\
> \text{(b)}\quad \mathfrak{su}_n
>  &=\{A\in M_n(\mathbb C):A^*+A=0,\ \operatorname{tr}A=0\},\\
> \text{(c)}\quad \mathfrak o_{3,1}
>  &=\{A\in M_4(\mathbb R):A^{\mathsf T}J+JA=0\},\\
> \text{(d)}\quad \mathfrak{so}_n(\mathbb C)
>  &=\{A\in M_n(\mathbb C):A^{\mathsf T}+A=0\}.
> \end{aligned}
> $$
> To prove sufficiency take $P(t)=e^{tA}$. Since $P'(t)=AP(t)$, one has
> $$
> \frac{d}{dt}\big(P(t)^\dagger BP(t)\big)
> =P(t)^\dagger(A^\dagger B+BA)P(t)=0.
> $$
> The constant value is $B$ at $t=0$. In both (b) and (d), Artin's determinant formula $\det(e^{tA})=e^{t\operatorname{tr}A}$ gives determinant one [S1, §9.5, Lemma 9.5.9, printed p. 274, PDF p. 286]. Thus every listed $A$ occurs as the velocity of a path in the required group. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep18 - Generators in SUn and the Lorentz Group|Rep18]] — Check the one-parameter subgroups in parts (b) and (c).
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA683 - The Matrix Form of the Lorentz Lie Algebra|LA683]] — Write the Lorentz condition in spatial and time blocks.
- [[06 - Representation Theory/Exercises/Exercise Rep36 - Dimensions of Five Classical Groups|Rep36]] — Count the real parameters in these tangent spaces.

## Notes

- $\mathfrak u_n$ and $\mathfrak{su}_n$ are real Lie algebras, whereas $\mathfrak{so}_n(\mathbb C)$ is naturally complex.
- **Source status.** Ex. 6.7 was visually checked at [S1, Ch. 9, §9.6, printed p. 286, PDF p. 298]. The equations and converse checks are independent.
