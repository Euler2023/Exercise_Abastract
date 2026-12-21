---
title: "Exercise G140: Comparing PSLn with PGLn"
topic: group-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - group-theory
  - quotient-groups
  - projective-linear-groups
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 8, Ex. 8.7, printed p. 287, PDF p. 299"
created: 2026-08-24
---

# Exercise G140: Comparing PSLn with PGLn

## Problem Statement

> [!question] Exercise 8.7
> With $Z$ denoting the center of a group, is $PSL_n(\mathbb C)$ isomorphic to $GL_n(\mathbb C)/Z$? Is $PSL_n(\mathbb R)$ isomorphic to $GL_n(\mathbb R)/Z$?

## Hints

> [!hint]- Hint 1
> Ask whether every determinant has an $n$th root in the base field.

## Solution

> [!success]- Solution
> ### Approach
> Test which projective classes admit a determinant-one representative by rescaling a matrix over the given field.
>
> ### Proof
> The natural map $SL_n(F)\to GL_n(F)/Z$ has kernel $Z\cap SL_n(F)$.
>
> Over $\mathbb C$, every nonzero determinant has an $n$th root. Given $A\in GL_n(\mathbb C)$, choose $\lambda$ with $\lambda^n=\det A$; then $\lambda^{-1}A\in SL_n(\mathbb C)$ and represents the same projective class. Hence
>
> $$
> PSL_n(\mathbb C)\cong GL_n(\mathbb C)/Z.
> $$
>
> Over $\mathbb R$, the same argument works when $n$ is odd, because every nonzero real number has a real $n$th root. Thus the answer is also yes for odd $n$.
>
> If $n$ is even, multiplication by a real scalar changes the determinant by $\lambda^n>0$, so determinant sign is a well-defined nontrivial invariant on $GL_n(\mathbb R)/Z$. The image of $PSL_n(\mathbb R)$ is precisely the index-two determinant-positive subgroup. Moreover, $PSL_n(\mathbb R)$ has no quotient of order $2$: every elementary matrix satisfies $E_{ij}(t)=E_{ij}(t/2)^2$, so every homomorphism to a group of exponent $2$ kills the elementary generators of $SL_n(\mathbb R)$. In contrast, determinant sign gives such a quotient of $PGL_n(\mathbb R)$. Therefore the two groups are not isomorphic even as abstract groups when $n$ is even. Topologically, the same distinction appears as connectedness versus two components.
>
> $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|Path Connectedness and Path Components]]
- [[01 - Group Theory/Concepts/Quotient Groups|Quotient Groups]]
- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups|Topology of Matrix Groups]]
- [[07 - Modular Forms/Concepts/Modular Group|Modular Group]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]

## Related Exercises
- [[06 - Representation Theory/Exercises/Exercise Rep43 - Topological Structure of SL2R|Rep43]] — The positive determinant action identifies the upper half-plane with the orbit of $i$ under $\mathrm{SL}_2(\mathbb R)$.
- [[07 - Modular Forms/Exercises/Exercise MF39 - Holomorphic Maps Induced by Rational Matrices|MF39]] — The sign in the imaginary-part formula explains the positive determinant hypothesis for maps of modular curves.

## Notes

> [!example] Which real matrices act on the upper half-plane?
> For $n=2$ a real matrix $M=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ of nonzero determinant acts by $M\tau=(a\tau+b)/(c\tau+d)$. Subtracting its complex conjugate gives
> $$
> \operatorname{Im}(M\tau)=\frac{\det M}{|c\tau+d|^2}\operatorname{Im}\tau .
> $$
> Consequently the subgroup of $\mathrm{PGL}_2(\mathbb R)$ preserving the [[07 - Modular Forms/Concepts/Modular Group#Action on Upper Half-Plane|upper half-plane]] is precisely $\mathrm{PSL}_2(\mathbb R)$. A positive determinant can be rescaled to one, and real scalar multiplication preserves the sign. This explains the ambient group for the [[07 - Modular Forms/Concepts/Modular Group|modular group]] and the positive determinant condition on rational matrices defining maps of [[07 - Modular Forms/Concepts/Modular Curves and Moduli|modular curves]] [Diamond–Shurman, S7, §1.1, printed p. 2, PDF p. 17]. To descend from the upper half-plane to a map between quotients one also needs compatibility of the groups, for instance $M\Gamma M^{-1}\subseteq\Gamma'$.

- For even $n$, the natural map is still injective onto the identity component of $PGL_n(\mathbb R)$.
- **Source status:** Ex. 8.7 was visually checked at [S1, Ch. 9, §9.8, printed p. 287, PDF p. 299]. The scalar-root and component arguments are independent.
