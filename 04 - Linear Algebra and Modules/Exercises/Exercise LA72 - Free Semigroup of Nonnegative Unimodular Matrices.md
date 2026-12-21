---
title: "Exercise LA72: Free Semigroup of Nonnegative Unimodular Matrices"
topic: linear-algebra
difficulty: advanced
status: not-started
tags:
  - exercise
  - linear-algebra
  - semigroups
  - elementary-matrices
  - unimodular-matrices
source: "Michael Artin, Algebra, 2nd ed., Ch. 2, Miscellaneous Problems, Ex. M.15, printed p. 77, PDF p. 89"
created: 2026-08-23
---

# Exercise LA72: Free Semigroup of Nonnegative Unimodular Matrices

## Problem Statement

> [!question] Exercise M.15
> Determine the semigroup $S$ of matrices expressible as a product, of arbitrary length, whose factors are
> 
> $$
> U=\begin{pmatrix}1&1\\0&1\end{pmatrix}
> \quad\text{or}\quad
> L=\begin{pmatrix}1&0\\1&1\end{pmatrix}.
> $$
> 
> Show that every element of $S$ has exactly one such expression.

> [!info] The convention in Artin M.4
> Artin includes an identity in a [[01 - Group Theory/Concepts/Semigroups Monoids and Units|semigroup]] and requires associativity. Inverses and cancellation are optional [S1, Ch. 2, Misc. M.4, printed p. 75, PDF p. 87]. Thus the empty word represents $I$ here.

## Hints

> [!hint]- Hint 1
> Products have nonnegative integer entries and determinant $1$.

> [!hint]- Hint 2
> For a nonidentity nonnegative unimodular matrix, one column dominates the other componentwise; subtract the smaller column to recover the last factor.

## Solution

> [!success]- Solution
> ### Approach
> Recover the final generator by subtracting the smaller column from the larger and iterate on the decreasing entry sum.
>
> ### Proof
> The semigroup is
>
> $$
> S=SL_2(\mathbb Z)\cap M_2(\mathbb Z_{\ge0}).
> $$
>
> Every word in $U,L$ lies in this set. Conversely, let $A$ be a nonidentity matrix in this set. Its two columns are comparable componentwise: otherwise the inequalities would cross, forcing the positive determinant to have absolute value greater than $1$ or the opposite sign. If the second column dominates the first, then $A=BU$, where $B$ is obtained by subtracting the first column from the second. If the first dominates the second, then $A=BL$, subtracting the second from the first. In either case $B$ again has nonnegative integer entries and determinant $1$, and its sum of entries is smaller. Induction reduces to $I$ and yields a word in $U,L$.
>
> The dominating column also determines the last letter uniquely: second dominates for a last $U$, first dominates for a last $L$. Removing that last letter and inducting proves uniqueness. Thus $S$ is the free monoid on $U$ and $L$, with the empty word representing $I$.

## Related Concepts

- [[01 - Group Theory/Concepts/Semigroups Monoids and Units|Semigroups, Monoids, and Units]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[07 - Modular Forms/Concepts/Modular Group|Modular Group]]
- [[07 - Modular Forms/Concepts/Congruence Subgroups|Congruence Subgroups]]

## Related Exercises
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA71 - Generators of SL2 over the Integers|LA71]] — The nonnegative generators give the full integral determinant-one group once their inverses are allowed.
- [[01 - Group Theory/Exercises/Exercise G101 - Classification of Monogenic Semigroups|G101]] — The identity in Artin's semigroup convention corresponds to the empty word in the two generators.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA607 - Primitive Columns and the Action on Cusps|LA607]] — Adding adjacent primitive columns produces the mediant cusp while preserving determinant one.

## Notes

> [!example] The two elementary moves on rational cusps
> In the [[07 - Modular Forms/Concepts/Modular Group|modular group]] write $T(z)=z+1$ and $S_0(z)=-1/z$. The two generators act as $U=T$ and $L=S_0T^{-1}S_0^{-1}$. A nonnegative matrix with columns $(a,c)^t,(b,d)^t$ and $ad-bc=1$ sends the [[07 - Modular Forms/Concepts/Congruence Subgroups#Cusps|cusps]] $\infty,0$ to $a/c,b/d$, using infinity for a zero denominator.
>
> Right multiplication by $U$ or $L$ replaces one column by the sum of the two, so one endpoint becomes the mediant $(a+b)/(c+d)$. This fraction is reduced because the new matrix still has determinant one. The column subtraction in the proof reverses this step. Uniqueness here concerns nonnegative words, while the full group also allows inverses.

- **Source status:** The problem statement is transcribed from [S1, Ch. 2, Misc. Problems, Ex. M.15, printed p. 77, PDF p. 89]. The solution is an independent derivation for this vault, not a solution printed in Artin.
