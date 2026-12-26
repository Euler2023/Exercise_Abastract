---
title: "Exercise LA699: The Inner Product on a Tensor Product"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - tensor-products
  - inner-products
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 6, Section 6.9, Exercise 5, printed p. 165, PDF p. 173"
source_refs:
  - "S10/ch-6/sec-9/ex-5"
created: 2026-12-26
---

# Exercise LA699: The Inner Product on a Tensor Product

## Problem Statement

> [!question] Original Chapter 6, Exercise 5
> Suppose that $V$ and $W$ are finite-dimensional inner product spaces over $\mathbb C$. Show that there exists a unique inner product on $V\otimes W$ such that
> $$
> \langle v\otimes w,v'\otimes w'\rangle=\langle v,v'\rangle\langle w,w'\rangle
> $$
> for all $v,v'\in V$ and $w,w'\in W$.

> [!info] Convention and tensor basis
> Hall uses a positive definite Hermitian form that is conjugate-linear in the first variable and linear in the second [S10, Appendix A, §A.6, Definition A.9, printed p. 415, PDF p. 419]. The vault's [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]] page uses the opposite convention. Exchanging the arguments in all three inner products converts between them.
>
> For finite-dimensional complex spaces, any bases $\{e_j\}$ of $V$ and $\{f_k\}$ of $W$ give a basis $\{e_j\otimes f_k\}$ of $V\otimes_{\mathbb C}W$ [S10, §4.3.2, Theorem 4.14 and Notation 4.15, printed p. 86, PDF p. 97].

## Hints

> [!hint]- Hint 1
> If the two original bases are orthonormal, what must the inner product of $e_j\otimes f_k$ and $e_p\otimes f_q$ be?

> [!hint]- Printed hint
> Let $\{e_j\}$ and $\{f_k\}$ be orthonormal bases for $V$ and $W$, respectively. Take the inner product on $V\otimes W$ for which $\{e_j\otimes f_k\}$ is an orthonormal basis.

> [!hint]- Hint 2
> Write a general tensor as an array of coefficients. For a simple tensor that array has entries $a_j b_k$. Factor the sum defining its inner product with another simple tensor.

## Solution

> [!success]- Solution
> ### Approach
> Define the form using the unique coordinates in a tensor basis. Then verify the product rule and use it to show that every possible choice of bases gives the same form.
>
> ### Proof
> Choose orthonormal bases $e_1,\ldots,e_r$ and $f_1,\ldots,f_s$ by Gram–Schmidt. By Theorem 4.14, proved in [[04 - Linear Algebra and Modules/Exercises/Exercise LA692 - Existence and Uniqueness of Tensor Products|LA692]], each $x\in V\otimes W$ has unique coordinates $x_{jk}$ with $x=\sum_{j,k}x_{jk}e_j\otimes f_k$. For two such tensors define
> $$
> B(x,y)=\sum_{j=1}^r\sum_{k=1}^s\overline{x_{jk}}\,y_{jk}.
> $$
> The uniqueness of the coordinates makes this definition independent of any expression of $x,y$ as sums of simple tensors. It is linear in $y$, satisfies $B(y,x)=\overline{B(x,y)}$, and has $B(x,x)=\sum_{j,k}|x_{jk}|^2$. This is nonnegative and vanishes only if every $x_{jk}=0$, hence only if $x=0$.
>
> Write $v=\sum_j a_je_j$, $v'=\sum_j a'_je_j$, $w=\sum_k b_kf_k$ and $w'=\sum_k b'_kf_k$. Bilinearity of the tensor map gives coordinates $a_j b_k$ and $a'_j b'_k$ for the two simple tensors. Therefore
> $$
> \begin{aligned}
> B(v\otimes w,v'\otimes w')
> &=\sum_{j,k}\overline{a_jb_k}\,a'_jb'_k\\
> &=\left(\sum_j\overline{a_j}a'_j\right)
>   \left(\sum_k\overline{b_k}b'_k\right)\\
> &=\langle v,v'\rangle_V\langle w,w'\rangle_W.
> \end{aligned}
> $$
> Conversely, the required product rule forces every candidate form to take the value $\delta_{jp}\delta_{kq}$ on $(e_j\otimes f_k,e_p\otimes f_q)$. Sesquilinearity then forces the coordinate formula for all $x,y$. This proves uniqueness and independence of the chosen orthonormal bases. If either space is zero, the tensor product is zero and the empty sum gives its unique inner product.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA692 - Existence and Uniqueness of Tensor Products|LA692]] — The tensor basis theorem gives unique coordinates even though decompositions into simple tensors need not be unique.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA549 - Canonical Tensor Isometries for Metrized Modules|LA549]] — The same product rule checks the symmetry and associativity isometries after complexifying the modules.

## Notes

- **Source and proof.** The question and hint are on printed p. 165 / PDF p. 173. Hall invokes this construction in the proof of Proposition 6.17 [S10, §6.4, printed pp. 151–152, PDF pp. 159–160]. The proof here independently carries out the hint.
- **Consequence.** If $A$ and $B$ are skew-adjoint on $V$ and $W$, the product rule gives $(A\otimes I+I\otimes B)^*=A^*\otimes I+I\otimes B^*$ by testing on pairs of simple tensors and extending sesquilinearly. Thus the resulting tensor action is skew-adjoint too.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 6|Hall Chapter 6]]
