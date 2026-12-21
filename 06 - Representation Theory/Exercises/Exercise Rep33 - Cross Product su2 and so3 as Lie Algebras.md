---
title: "Exercise Rep33: Cross Product, su2, and so3 as Lie Algebras"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - cross-product
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 6, Ex. 6.9, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep33: Cross Product, su2, and so3 as Lie Algebras

## Problem Statement

> [!question] Exercise 6.9
> (a) Show that the vector cross product makes $\mathbb R^3$ into a Lie algebra $L_1$.
>
> (b) Let $L_2=\operatorname{Lie}(SU_2)$ and $L_3=\operatorname{Lie}(SO_3)$. Prove that $L_1,L_2,L_3$ are isomorphic.

> [!info] Matrix model for the quaternions
> Artin writes a point on the equator of $SU_2$ in three real coordinates. Allowing all triples in (9.3.7) gives the space of traceless skew-Hermitian matrices [S1, §9.3, printed p. 267, PDF p. 279]. We use that order of coordinates so that the signs in the cross product are fixed.

## Hints

> [!hint]- Hint 1
> Evaluate the Jacobi sum on triples of standard basis vectors. What happens when all three are different?

> [!hint]- Hint 2
> For $SU_2$, compare the cyclic brackets of the three quaternion matrices with the cross product. For $SO_3$, use the operator $x\mapsto a\times x$.

## Solution

> [!success]- Solution
> ### Approach
> Use the cross product as the common bracket, matching its normalization in the quaternion basis and using Jacobi for the skew-symmetric operators.
>
> ### Proof
> **(a)** The coordinate formula for the cross product gives bilinearity and skew-symmetry. The Jacobi sum is trilinear, so it suffices to test triples of standard basis vectors. When two entries agree, one summand vanishes and the other two cancel. When all three differ, the inner cross product of each summand is a multiple of the outer vector, so each summand is zero. This proves Jacobi.
>
> **(b) The map to $L_2$.** The group $SU_2$ is defined by $P^*P=I$ and $\det P=1$. Put $P(t)=I+tA+o(t)$. The linear terms in $P(t)^*P(t)$ and $\det P(t)$ are $t(A^*+A)$ and $t\operatorname{tr}A$, respectively, so $A^*=-A$ and $\operatorname{tr}A=0$. Conversely, for such $A$ the path $e^{tA}$ is unitary since $(e^{tA})^*=e^{-tA}$, and has determinant $e^{t\operatorname{tr}A}=1$ [S1, §9.5, Lemma 9.5.9, printed p. 274, PDF p. 286]. The resulting real vector space is parametrized bijectively by
> $$
> Q(a)=\begin{pmatrix}
> ia_1&a_2+ia_3\\
> -a_2+ia_3&-ia_1
> \end{pmatrix},\qquad a=(a_1,a_2,a_3)\in\mathbb R^3.
> $$
> For $Q_j=Q(e_j)$, matrix multiplication gives $Q_1Q_2=Q_3$, $Q_2Q_3=Q_1$, $Q_3Q_1=Q_2$. Reversing each product takes its conjugate transpose and hence negates it. Bilinearity now gives $[Q(a),Q(b)]=2Q(a\times b)$. Thus
> $$
> [Q(a)/2,Q(b)/2]=Q(a\times b)/2,
> $$
> so $a\mapsto Q(a)/2$ is the required isomorphism.
>
> **The map to $L_3$.** The Lie algebra of $O_3$ consists of real skew-symmetric matrices [S1, §9.6, Proposition 9.6.1, printed p. 275, PDF p. 287]. Any path in $O_3$ through $I$ has determinant $1$ near zero by continuity, so $SO_3$ has the same Lie algebra. Write
> $$
> C(a)=\begin{pmatrix}0&-a_3&a_2\\a_3&0&-a_1\\-a_2&a_1&0\end{pmatrix}.
> $$
> This gives each skew-symmetric matrix exactly once and $C(a)x=a\times x$. By part (a),
> $$
> [C(a),C(b)]x=a\times(b\times x)-b\times(a\times x)
> =(a\times b)\times x=C(a\times b)x.
> $$
> Hence $a\mapsto C(a)$ is a second Lie algebra isomorphism, proving $L_2\cong L_1\cong L_3$ over $\mathbb R$. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA288 - Orbits of Skew-Symmetric Three by Three Matrices|LA288]] — Conjugation transports the cross-product matrix by rotating its axis.
- [[06 - Representation Theory/Exercises/Exercise Rep172 - The Cross Product Model of su2|Rep172]] — Compare the normalization in Hall's map from $\mathfrak{su}(2)$ to $\mathbb R^3$.
- [[06 - Representation Theory/Exercises/Exercise Rep177 - The Adjoint and Standard Representations of SO3|Rep177]] — Use $C(a)$ to intertwine the standard and adjoint actions of $SO_3$.
- [[06 - Representation Theory/Exercises/Exercise Rep173 - Distinct Real Forms of sl2|Rep173]] — Contrast this compact real form with $\mathfrak{sl}_2(\mathbb R)$.

## Notes

- The factor $1/2$ is required because the quaternion commutator is twice the cross product.
- **Source status.** Ex. 6.9 was visually checked at [S1, Ch. 9, §9.6, printed p. 286, PDF p. 298]. The explicit isomorphisms are independent.
