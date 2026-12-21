---
title: "Exercise Rep36: Dimensions of Five Classical Groups"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
  - dimensions
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 7, Ex. 7.2, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep36: Dimensions of Five Classical Groups

## Problem Statement

> [!question] Exercise 7.2
> Determine the dimensions of the following groups.
>
> (a) $U_n$, (b) $SU_n$, (c) $SO_n(\mathbb C)$, (d) $O_{3,1}$, (e) $SP_{2n}$.

> [!info] Artin's dimension convention
> In §9.7 the dimension $d$ counts real local coordinates. Artin obtains such coordinates on $O_n$ by restricting the matrix exponential near zero to the skew-symmetric matrices, then translating the chart to other points [S1, Lemma 9.7.5 and Proposition 9.7.8, printed pp. 278–279, PDF pp. 290–291]. We use the same argument below. In part (e), $SP_{2n}$ denotes the real symplectic group [S1, §9.1, (9.1.4), printed p. 261, PDF p. 273].

## Hints

> [!hint]- Hint 1
> Start with a small matrix $A$ and the local coordinate $P=e^A$. Express each form-preservation equation as an equality between two exponentials.

> [!hint]- Hint 2
> Count real parameters. The trace of a skew-Hermitian matrix is imaginary, while each free entry of a complex skew-symmetric matrix contributes two real parameters.

## Solution

> [!success]- Solution
> ### Approach
> Use local injectivity of the exponential to obtain linear coordinates on each group and count their independent real parameters.
>
> ### Proof
> **Local coordinates.** Near $I$, write $P=e^A$ with $A$ small and unique, using Lemma 9.7.5. Its proof by the convergent logarithm series also works for complex matrices, with $\log(I+X)=\sum_{k\ge1}(-1)^{k+1}X^k/k$ for $\|X\|<1$ in a submultiplicative norm.
>
> For a nonsingular form matrix $B$ write $\dagger$ for the relevant transpose or conjugate transpose. Then
> $$
> P^\dagger BP=B
> \quad\Longleftrightarrow\quad
> e^{B^{-1}A^\dagger B}=e^{-A}
> \quad\Longleftrightarrow\quad
> A^\dagger B+BA=0.
> $$
> The last equivalence holds after shrinking the neighborhood so both exponents lie in the region of injectivity. For the special groups, $\det(e^A)=e^{\operatorname{tr}A}$ [S1, §9.5, Lemma 9.5.9, printed p. 274, PDF p. 286]. Near zero this equals $1$ exactly when $\operatorname{tr}A=0$, since the other possible traces are nonzero multiples of $2\pi i$. Thus the linear equations give actual local coordinates, and left translation carries this chart to any group element.
>
> **(a) $U_n$.** With $B=I$ and $\dagger=*$ the condition is $A^*=-A$. The $n$ diagonal entries are imaginary. Each of the $n(n-1)/2$ entries above the diagonal contributes two real parameters and determines its partner below. Thus $\dim_{\mathbb R}U_n=n+n(n-1)=n^2$.
>
> **(b) $SU_n$.** The sum of the imaginary diagonal entries must vanish, removing one real parameter. Hence $\dim_{\mathbb R}SU_n=n^2-1$.
>
> **(c) $SO_n(\mathbb C)$.** Here $A^{\mathsf T}=-A$ uses ordinary transpose. The diagonal vanishes, so the trace condition is automatic. There are $n(n-1)/2$ free complex entries. Consequently
> $$
> \dim_{\mathbb R}SO_n(\mathbb C)=n(n-1),\qquad
> \dim_{\mathbb C}SO_n(\mathbb C)=\frac{n(n-1)}2.
> $$
>
> **(d) $O_{3,1}$.** The condition $A^{\mathsf T}J+JA=0$ with $J=\operatorname{diag}(1,1,1,-1)$ [S1, §8.2, (8.2.2), printed p. 231, PDF p. 243] says that $JA$ is a real skew-symmetric matrix. Since multiplication by $J$ is invertible, $\dim_{\mathbb R}O_{3,1}=\binom{4}{2}=6$.
>
> **(e) $SP_{2n}$.** Here $B=\begin{pmatrix}0&I_n\\-I_n&0\end{pmatrix}$ and $B^{\mathsf T}=-B$. Thus $A^{\mathsf T}B+BA=0$ is equivalent to $(BA)^{\mathsf T}=BA$. Multiplication by $B$ identifies the space of solutions with the real symmetric $2n\times2n$ matrices. Hence $\dim_{\mathbb R}SP_{2n}=2n(2n+1)/2=n(2n+1)$. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[04 - Linear Algebra and Modules/Concepts/Symplectic Groups|Symplectic Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep31 - Lie Algebras of Four Classical Groups|Rep31]] — Derive the tangent equations for the first four groups by differentiation.
- [[06 - Representation Theory/Exercises/Exercise Rep32 - Lie Algebra of the Symplectic Group|Rep32]] — Obtain the same count in (e) by decomposing the symplectic Lie algebra into blocks.

## Notes

- **Source status.** Artin states Exercise 7.2 at [S1, Ch. 9, §9.7, printed p. 286, PDF p. 298]. The local coordinate argument adapts his proof for $O_n$ to these five groups. It does not require a general closed subgroup theorem.

