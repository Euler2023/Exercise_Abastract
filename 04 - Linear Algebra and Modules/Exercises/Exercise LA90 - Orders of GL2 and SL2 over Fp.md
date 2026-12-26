---
title: "Exercise LA90: Orders of $GL_2(\\mathbb F_p)$ and $SL_2(\\mathbb F_p)$"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - finite-fields
  - general-linear-group
  - special-linear-group
source: "Michael Artin, Algebra, 2nd ed., Ch. 3, Section 4, Ex. 4.4, printed p. 100, PDF p. 112"
created: 2026-08-23
---

# Exercise LA90: Orders of $GL_2(\mathbb F_p)$ and $SL_2(\mathbb F_p)$

## Problem Statement

> [!question] Exercise 4.4
> Let $V=\mathbb F_p^2$.
> 
> **(a)** Prove that the number of bases of $V$ equals $|GL_2(\mathbb F_p)|$.
> 
> **(b)** Prove
> 
> $$
> |GL_2(\mathbb F_p)|=p(p+1)(p-1)^2,
> \qquad |SL_2(\mathbb F_p)|=p(p+1)(p-1).
> $$

## Hints

> [!hint]- Hint 1
> Choose the first basis vector, then the second outside its span.

> [!hint]- Hint 2
> Use the surjective determinant map onto $\mathbb F_p^\times$.

## Solution

> [!success]- Solution
> ### Approach
> Count the choices of two independent columns and divide by the number of nonzero determinant values.
>
> ### Proof
> An ordered basis is exactly the ordered pair of columns of an invertible $2\times2$ matrix, proving (a). There are $p^2-1$ choices for the first nonzero column and $p^2-p$ choices for the second column outside its $p$-element span. Hence
>
> $$
> |GL_2(\mathbb F_p)|=(p^2-1)(p^2-p)=p(p+1)(p-1)^2.
> $$
>
> The determinant homomorphism $GL_2(\mathbb F_p)\to\mathbb F_p^\times$ is surjective, since $\operatorname{diag}(a,1)$ has determinant $a$. Its kernel is $SL_2(\mathbb F_p)$ and its image has $p-1$ elements, so
>
> $$
> |SL_2(\mathbb F_p)|=\frac{|GL_2(\mathbb F_p)|}{p-1}=p(p+1)(p-1).
> $$

## Related Concepts

- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]] — The determinant has $p-1$ nonempty fibers on $GL_2(\mathbb F_p)$, each a coset of $SL_2(\mathbb F_p)$.
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Basis and Dimension]]
- [[03 - Field Theory/Concepts/Finite Fields|Finite Fields]]
- [[07 - Modular Forms/Concepts/Congruence Subgroups|Congruence Subgroups]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA99 - Fibers of the Determinant over Fp|LA99]] — Extend the count to all matrices and compare the fiber over $0$ with the one over $1$.
- [[01 - Group Theory/Exercises/Exercise G347 - Orders and Indices of Congruence Subgroups|G347]] — Extend both index computations from prime level to arbitrary level.
- [[06 - Representation Theory/Exercises/Exercise Rep87 - Character Theory of PSL2 over F7|Rep87]] — Use the eight lines at $p=7$ to compute a permutation character.

## Notes

> [!example] Counting lines and nonzero vectors at prime level
> Under reduction onto $SL_2(\mathbb F_p)$ the [[07 - Modular Forms/Concepts/Congruence Subgroups#Important Congruence Subgroups|congruence subgroups]] $\Gamma_0(p)$ and $\Gamma_1(p)$ are the inverse images of the upper triangular and upper unitriangular subgroups [Diamond–Shurman, S7, §1.2, printed p. 13, PDF p. 28].
>
> The former subgroup fixes the line spanned by the first basis vector and has order $p(p-1)$, since its diagonal is $(a,a^{-1})$ and its upper right entry is arbitrary. The latter fixes the vector itself and has order $p$. Dividing the order $p(p^2-1)$ from part (b) by these orders gives the respective indices $p+1$ and $p^2-1$ in $SL_2(\mathbb Z)$.

- **Source status:** The problem statement is transcribed from [S1, Ch. 3, §4, Ex. 4.4, printed p. 100, PDF p. 112]. The solution is an independent derivation for this vault, not a solution printed in Artin.
