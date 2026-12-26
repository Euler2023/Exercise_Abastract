---
title: "Exercise LA700: Unitary Invariance of the Hilbert-Schmidt Inner Product"
topic: linear-algebra
difficulty: beginner
status: not-started
tags:
  - exercise
  - linear-algebra
  - inner-products
  - lie-algebras
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 3, printed p. 194, PDF p. 201"
source_refs:
  - "S10/ch-7/sec-8/ex-3"
created: 2026-12-26
---

# Exercise LA700: Unitary Invariance of the Hilbert-Schmidt Inner Product

## Problem Statement

> [!question] Original Chapter 7, Exercise 3
> Show that the Hilbert–Schmidt inner product on $\mathfrak{sl}(n;\mathbb C)$, given by $\langle X,Y\rangle=\operatorname{trace}(X^*Y)$, is invariant under the adjoint action of $\mathrm{SU}(n)$ and is real on $\mathfrak{su}(n)$.

> [!info] The action and the two spaces
> The space $\mathfrak{sl}(n;\mathbb C)$ consists of traceless complex matrices. Its real subalgebra $\mathfrak{su}(n)$ also requires $X^*=-X$, where $X^*$ is the conjugate transpose [S10, §3.4, Propositions 3.23–3.24, printed p. 58, PDF p. 70]. Hall's adjoint action is $\operatorname{Ad}_U(X)=UXU^{-1}$ on the Lie algebra of the group [S10, §3.5, Definition 3.32, printed p. 63, PDF p. 75]. The same formula acts on its complexification $\mathfrak{sl}(n;\mathbb C)$ [S10, §3.6, (3.17), printed p. 66, PDF p. 78].
>
> The Hilbert–Schmidt product is conjugate-linear in the first variable and linear in the second [S10, §A.6, Definition A.9 and (A.8), printed p. 415, PDF p. 419].

## Hints

> [!hint]- Hint 1
> Compute the adjoint of $UXU^{-1}$. Which property of $U$ allows the same conjugation to appear again?

> [!hint]- Hint 2
> Use cyclicity of trace to remove the outer factors. For the reality assertion, compare $\operatorname{tr}(XY)$ with its complex conjugate when both inputs are skew-Hermitian.

## Solution

> [!success]- Solution
> ### Approach
> Unitary conjugation commutes with taking the adjoint. On the real subalgebra, taking the adjoint reverses a product and contributes two minus signs.
>
> ### Proof
> For square matrices of the same size,
> $$
> \operatorname{tr}(AB)=\sum_{j,k}A_{jk}B_{kj}=\operatorname{tr}(BA).
> $$
> Thus conjugation preserves trace, so it preserves $\mathfrak{sl}(n;\mathbb C)$. For $U\in\mathrm{SU}(n)$ we have $U^{-1}=U^*$, whence
> $$
> (UXU^{-1})^*=(U^{-1})^*X^*U^*=UX^*U^{-1}.
> $$
> In particular this conjugation preserves $\mathfrak{su}(n)$ as well. For any $X,Y\in\mathfrak{sl}(n;\mathbb C)$,
> $$
> \begin{aligned}
> \langle\operatorname{Ad}_U X,\operatorname{Ad}_U Y\rangle
> &=\operatorname{tr}(UX^*U^{-1}UYU^{-1})\\
> &=\operatorname{tr}(UX^*YU^{-1})\\
> &=\operatorname{tr}(X^*Y)=\langle X,Y\rangle.
> \end{aligned}
> $$
>
> If $X,Y\in\mathfrak{su}(n)$, then $\langle X,Y\rangle=-\operatorname{tr}(XY)$. Since the trace of the adjoint is the conjugate trace,
> $$
> \overline{\operatorname{tr}(XY)}
> =\operatorname{tr}(Y^*X^*)
> =\operatorname{tr}(YX)
> =\operatorname{tr}(XY).
> $$
> This proves reality for every pair of inputs. The restriction is a real inner product since $\langle X,X\rangle=\sum_{j,k}|X_{jk}|^2$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Hilbert-Schmidt Norm|Hilbert-Schmidt Norm]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms#Transpose and Conjugate Transpose|Transpose and Conjugate Transpose]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA222 - Trace Forms on Complex Matrices|LA222]] — Part (a) proves positivity of this Hermitian product on the full matrix space.
- [[06 - Representation Theory/Exercises/Exercise Rep45 - Adjoint Representation and the Invariant Trace Form|Rep45]] — The bilinear trace pairing also survives conjugation, with no adjoint on the first input.
- [[06 - Representation Theory/Exercises/Exercise Rep46 - Signatures of Trace Forms on Classical Lie Algebras|Rep46]] — On $\mathfrak{su}(n)$ the negative definite pairing in part (a) is the negative of the product here.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA701 - A Real Form and Trace Inner Product for Adjoint-Stable Matrix Lie Algebras|LA701]] — The commutator calculation gives the corresponding infinitesimal invariance for a larger class of matrix Lie algebras.

## Notes

- **Source and proof.** Hall states the question on printed p. 194 / PDF p. 201. The proof is an independent trace computation.
- **Scope of invariance.** The argument works for all $U\in\mathrm U(n)$. Determinant one alone is insufficient. For $P=\operatorname{diag}(2,1/2)\in\mathrm{SL}(2;\mathbb C)$ we have $PE_{12}P^{-1}=4E_{12}$, so the squared norm changes from $1$ to $16$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
