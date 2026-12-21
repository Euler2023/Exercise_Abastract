---
title: "Exercise Rep35: Lie Algebra of an Orthogonal Group of a Bilinear Form"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - bilinear-forms
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 6, Ex. 6.11, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep35: Lie Algebra of an Orthogonal Group of a Bilinear Form

## Problem Statement

> [!question] Exercise 6.11
> Let $B$ be a real $n\times n$ matrix, and let $\langle\ ,\ \rangle$ be the bilinear form $X^{\mathsf T}BY$. The orthogonal group $G$ of this form is defined to be the group of matrices $P$ such that $P^{\mathsf T}BP=B$. Determine the one-parameter groups in $G$, and the Lie algebra of $G$.

> [!warning] Source clarification about invertibility
> The exercise allows arbitrary $B$. As in Artin's convention for linear groups [S1, §9.1, printed p. 261, PDF p. 273], take $G=\{P\in GL_n(\mathbb R):P^{\mathsf T}BP=B\}$. If $B$ is singular the equation alone need not force invertibility. For instance, $B=\operatorname{diag}(1,0)$ and $P=B$ satisfy the equation although $P$ has rank one.

> [!info] One-parameter groups and tangent vectors
> By Artin's Theorem 9.5.2, every differentiable homomorphism $\phi$ from $(\mathbb R,+)$ to $GL_n(\mathbb R)$ has the form $\phi(t)=e^{tA}$ with $A=\phi'(0)$, and every real square matrix gives such a homomorphism [S1, §9.5, printed pp. 272–273, PDF pp. 284–285]. For $\operatorname{Lie}(G)$ we must also consider arbitrary differentiable paths through the identity [S1, §9.6, printed p. 275, PDF p. 287].

## Hints

> [!hint]- Hint 1
> Differentiate $P(t)^{\mathsf T}BP(t)=B$ at $P(0)=I$ for an arbitrary path in $G$.

> [!hint]- Hint 2
> If $A$ satisfies the resulting linear equation, differentiate $(e^{tA})^{\mathsf T}Be^{tA}$ at every $t$.

## Solution

> [!success]- Solution
> ### Approach
> Prove the tangent criterion and closure under commutators directly from the form equation without inverting $B$.
>
> ### Proof
> Let $P(t)$ be a path in $G$ with $P(0)=I$ and $P'(0)=A$. By the product rule,
> $$
> 0=\left.\frac{d}{dt}\big(P(t)^{\mathsf T}BP(t)\big)\right|_{t=0}
> =A^{\mathsf T}B+BA.
> $$
> Conversely, suppose $A$ satisfies this equation. Then $P(t)=e^{tA}$ is invertible with inverse $e^{-tA}$ and satisfies $P'(t)=AP(t)$. Hence
> $$
> \frac{d}{dt}\big(P(t)^{\mathsf T}BP(t)\big)
> =P(t)^{\mathsf T}(A^{\mathsf T}B+BA)P(t)=0.
> $$
> The constant product equals $B$ at zero. Theorem 9.5.2 therefore gives exactly the one-parameter groups $t\mapsto e^{tA}$ with $A^{\mathsf T}B+BA=0$. Each realizes $A$ as a tangent vector, so
> $$
> \operatorname{Lie}(G)=\{A\in M_n(\mathbb R):A^{\mathsf T}B+BA=0\}.
> $$
> For $A,C$ in this space, substitute $A^{\mathsf T}B=-BA$ and $C^{\mathsf T}B=-BC$ to get
> $$
> [A,C]^{\mathsf T}B
> =C^{\mathsf T}A^{\mathsf T}B-A^{\mathsf T}C^{\mathsf T}B
> =BCA-BAC=-B[A,C].
> $$
> This proves closure under the matrix commutator even for singular or nonsymmetric $B$. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep31 - Lie Algebras of Four Classical Groups|Rep31]] — Specialize the form to Lorentz signature in part (c).
- [[06 - Representation Theory/Exercises/Exercise Rep32 - Lie Algebra of the Symplectic Group|Rep32]] — Specialize the form to a nondegenerate alternating matrix.
- [[06 - Representation Theory/Exercises/Exercise Rep45 - Adjoint Representation and the Invariant Trace Form|Rep45]] — Compare preservation of a form on the defining space with preservation of a trace form on the Lie algebra.

## Notes

- **Boundary case.** When $B=0$ the group is $GL_n(\mathbb R)$ and every $A\in M_n(\mathbb R)$ is allowed.
- **Source status.** Exercise 6.11 is stated at [S1, Ch. 9, §9.6, printed p. 286, PDF p. 298]. The criterion for this group and the commutator computation are independent.
