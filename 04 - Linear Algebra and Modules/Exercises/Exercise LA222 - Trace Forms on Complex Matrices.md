---
title: "Exercise LA222: Trace Forms on Complex Matrices"
topic: linear-algebra
difficulty: advanced
status: not-started
tags:
  - exercise
  - linear-algebra
  - hermitian-forms
  - trace
source: "Michael Artin, Algebra, 2nd ed., Ch. 8, Section 4, Ex. 4.13, printed p. 255, PDF p. 267"
created: 2026-08-24
---

# Exercise LA222: Trace Forms on Complex Matrices

## Problem Statement

> [!question] Exercise 4.13
> **(a)** Decide whether or not the rule $(A,B)=\operatorname{trace}(A^*B)$ defines a Hermitian form on the space $\mathbb C^{n\times n}$ of complex matrices, and if so, determine its signature.
>
> **(b)** Answer the same question for the form defined by $(A,B)=\operatorname{trace}(\overline A B)$.

> [!info] Transcription correction
> In part (b) Artin puts a bar over $A$ only [S1, §8.4, Ex. 4.13, printed p. 255, PDF p. 267]. The bar denotes entrywise conjugation. The earlier transcription omitted it and therefore tested a different, complex-bilinear form.

## Hints

> [!hint]- Hint 1
> Expand the first rule entry by entry.

> [!hint]- Hint 2
> For the second rule, compute the Gram matrix on each pair $E_{ij},E_{ji}$ with $i<j$. Try their sum and difference.

## Solution

> [!success]- Solution
> ### Approach
> Distinguish entrywise conjugation from conjugate transpose by comparing which matrix units pair, then count the signs of the resulting Hermitian blocks.
>
> ### Proof
> **(a)** We have
>
> $$
> \operatorname{trace}(A^*B)=\sum_{i,j}\overline{a_{ij}}b_{ij}.
> $$
>
> Hence the rule is conjugate-linear in $A$, linear in $B$, and satisfies
>
> $$
> (B,A)=\overline{(A,B)}.
> $$
>
> Moreover,
>
> $$
> (A,A)=\sum_{i,j}|a_{ij}|^2>0
> $$
>
> for $A\ne0$. It is therefore positive definite Hermitian. Since the complex dimension is $n^2$, its signature is
>
> $$
> \boxed{(n^2,0)}.
> $$
>
> **(b)** Write
>
> $$
> H(A,B)=\operatorname{tr}(\overline A B)=\sum_{i,j}\overline{a_{ij}}b_{ji}.
> $$
>
> This is conjugate-linear in $A$ and linear in $B$. Interchanging $i,j$ in the sum gives $H(B,A)=\overline{H(A,B)}$, so it is Hermitian.
>
> Since $H(E_{ij},E_{kl})=\delta_{jk}\delta_{il}$, each $E_{ii}$ has squared length $1$ and is orthogonal to all other matrix units. Different unordered pairs of off-diagonal indices give mutually orthogonal planes. For each $i<j$, the Gram matrix on $E_{ij},E_{ji}$ is
>
> $$
> \begin{pmatrix}0&1\\1&0\end{pmatrix}.
> $$
>
> The sum and difference of these two units are orthogonal with values $2$ and $-2$. Thus the signature, in positive and negative order, is
>
> $$
> \boxed{\left(n+\binom n2,\binom n2\right)
> =\left(\frac{n(n+1)}2,\frac{n(n-1)}2\right)}.
> $$
>
> For $n=2$ this gives $(3,1)$. The vector $E_{12}-E_{21}$ supplies the negative direction.
>
> $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation|Matrix Representation]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA221 - Signature of the Trace Product|LA221]] — The real trace product has the same matrix-unit blocks.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA469 - The Positive Definite Trace Pairing|LA469]] — Compare the positive Hermitian pairing with the opposite linearity convention.
- [[06 - Representation Theory/Exercises/Exercise Rep46 - Signatures of Trace Forms on Classical Lie Algebras|Rep46]] — Restrict the trace product to real classical Lie algebras.

## Notes

- Part (a) is the Frobenius Hermitian product on complex matrices.
- **Source status:** Both trace rules were visually verified at [S1, Ch. 8, §4, Ex. 4.13, printed p. 255, PDF p. 267]. The classification is independent.

