---
title: "Exercise Rep46: Signatures of Trace Forms on Classical Lie Algebras"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - invariant-forms
  - signatures
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Miscellaneous Ex. M.12, printed p. 289, PDF p. 301"
created: 2026-08-24
---

# Exercise Rep46: Signatures of Trace Forms on Classical Lie Algebras

## Problem Statement

> [!question] Miscellaneous Exercise M.12
> Determine the signature of the Killing form (Exercise M.11) on the Lie algebra of (a) $SU_n$, (b) $SO_n$, and (c) $SL_n$.

> [!warning] Terminology
> This question uses Artin's name “Killing form” for the trace form $(A,A')=\operatorname{tr}(AA')$. Exercise M.11 asks for its invariance under $A\mapsto PAP^{-1}$ [S1, Ch. 9, printed p. 289, PDF p. 301]. The usual Killing form pairs adjoint operators instead. For example, $\mathfrak{so}_2$ is abelian, so its usual Killing form vanishes. We use the printed trace form on the indicated real Lie algebras, with $SL_n=SL_n(\mathbb R)$.

## Hints

> [!hint]- Hint 1
> For $\mathfrak{sl}_n(\mathbb R)$, split a matrix into symmetric trace-zero and skew-symmetric parts.

> [!hint]- Hint 2
> Take the transpose inside the trace of a product of a symmetric and a skew-symmetric matrix. For skew-Hermitian inputs compare the trace with its complex conjugate.

## Solution

> [!success]- Solution
> ### Approach
> Compare the trace quadratic form with signed sums of squares on orthogonal summands and count their real dimensions.
>
> ### Proof
> **(a)** For skew-Hermitian matrices $A,B$, the value $\operatorname{tr}(AB)$ is real because its conjugate is $\operatorname{tr}(B^*A^*)=\operatorname{tr}(BA)$. If $A\in\mathfrak{su}_n$ is nonzero, then $A^*=-A$ and
>
> $$
> \operatorname{tr}(A^2)=-\operatorname{tr}(A^*A)<0.
> $$
>
> There are $n$ imaginary diagonal parameters and two real parameters for each pair $i<j$. The trace condition removes one real parameter. Thus $\mathfrak{su}_n$ has real dimension $n+2\binom n2-1=n^2-1$, all negative directions. Its signature is
>
> $$
> (0,n^2-1).
> $$
>
> **(b)** For a real skew-symmetric $A\ne0$, $\operatorname{tr}(A^2)=-\operatorname{tr}(A^{\mathsf T}A)<0$. The $\binom n2$ entries above the diagonal are free and determine the entire matrix. Hence the signature on $\mathfrak{so}_n$ is
>
> $$
> \left(0,\frac{n(n-1)}2\right).
> $$
>
> **(c)** Every $A\in\mathfrak{sl}_n(\mathbb R)$ decomposes orthogonally for the trace form as
>
> $$
> A=S+K,
> \qquad S^{\mathsf T}=S,
> \qquad \operatorname{tr}S=0,
> \qquad K^{\mathsf T}=-K.
> $$
>
> Indeed $S=(A+A^{\mathsf T})/2$ and $K=(A-A^{\mathsf T})/2$. Orthogonality follows from $\operatorname{tr}(SK)=\operatorname{tr}((SK)^{\mathsf T})=-\operatorname{tr}(KS)=-\operatorname{tr}(SK)$. We have $\operatorname{tr}(S^2)=\sum_{i,j}s_{ij}^2$, whereas part (b) gives the negative sign for $K$. Their dimensions are $n(n+1)/2-1$ and $n(n-1)/2$, respectively. Therefore the signature is
>
> $$
> \left(\frac{n(n+1)}2-1,\frac{n(n-1)}2\right).
> $$
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Quadratic Forms|Quadratic Forms]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep45 - Adjoint Representation and the Invariant Trace Form|Rep45]] — Artin defines the form used in this question.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA221 - Signature of the Trace Product|LA221]] — The scalar direction accounts for one extra positive square on all real matrices.
- [[06 - Representation Theory/Exercises/Exercise Rep122 - Invariant Trace Forms and Casimir Elements|Rep122]] — Lang proves the two definite restrictions of the same trace pairing.

## Notes

- Signature is ordered as (number of positive squares, number of negative squares), consistently with the vault's convention.
- **Source status:** M.12 was visually checked at [S1, Ch. 9, Misc. Ex. M.12, printed p. 289, PDF p. 301]. The definiteness and dimension calculations are independent.
