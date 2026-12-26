---
title: "Exercise LA707: The Type A Weyl Denominator as a Vandermonde Determinant"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - determinants
  - weyl-group
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 10, Section 10.9, Exercise 9, printed p. 306, PDF p. 312"
source_refs:
  - "S10/ch-10/sec-9/ex-9"
created: 2026-12-26
---

# Exercise LA707: The Type A Weyl Denominator as a Vandermonde Determinant

## Problem Statement

> [!question] Original Chapter 10, Exercise 9
> According to Lemma 10.28, we have the identity
> $$
> \sum_{w\in W}\det(w)e^{i\langle w\cdot\delta,H\rangle}
> =\prod_{\alpha\in R^+}\left(e^{\langle\alpha,H\rangle/2}-e^{-\langle\alpha,H\rangle/2}\right).
> \tag{10.39}
> $$
> Work out the explicit form of this identity for the case of the Lie algebra $\mathfrak{sl}(n+1;\mathbb C)$, using the Cartan subalgebra $\mathfrak h$ described in Sect. 7.7.1 and the system of positive roots described in Sect. 8.10.1. If a typical element of $\mathfrak h$ has the form $(a_0,\ldots,a_n)$, introduce the variables $z_j=e^{a_j}$. Show that after multiplying both sides by $(z_0\cdots z_n)^{n/2}$, the identity (10.39) takes the form of a Vandermonde determinant:
> $$
> \det\begin{pmatrix}
> z_0^n&z_0^{n-1}&\cdots&1\\
> z_1^n&z_1^{n-1}&\cdots&1\\
> \vdots&\vdots&&\vdots\\
> z_n^n&z_n^{n-1}&\cdots&1
> \end{pmatrix}
> =\prod_{j<k}(z_j-z_k).
> $$

> [!info] Cartan coordinates and the denominator identity
> The Cartan subalgebra consists of traceless diagonal matrices. Numbering entries from $0$ as in the exercise, write $H=\operatorname{diag}(a_0,\ldots,a_n)$ with $\sum_j a_j=0$. The relation $[H,E_{jk}]=(a_j-a_k)E_{jk}$ gives the root $e_j-e_k$ for $j\ne k$ under $\langle X,Y\rangle=\operatorname{tr}(X^*Y)$ [S10, §7.7.1, (7.20)–(7.21) and following discussion, printed pp. 188–189, PDF pp. 195–196].
>
> In the real sum-zero hyperplane the adjacent differences form a base. For $j<k$ the root $e_j-e_k$ is the sum of the adjacent differences from $j$ to $k-1$, so $R^+=\{e_j-e_k:0\le j<k\le n\}$ [S10, §8.10.1, printed pp. 232–233, PDF pp. 239–240]. Put $\delta=\tfrac12\sum_{\alpha\in R^+}\alpha$ [S10, §8.7, Definition 8.37, printed p. 220, PDF p. 227].
>
> Definition 10.15 and Lemma 10.28 give
> $$
> q(H)=\sum_{w\in W}\det(w)e^{\langle w\cdot\delta,H\rangle}
> =\prod_{\alpha\in R^+}\left(e^{\langle\alpha,H\rangle/2}-e^{-\langle\alpha,H\rangle/2}\right)
> $$
> [S10, §10.4, printed p. 279, PDF p. 285, and §10.6, Lemma 10.28, (10.25), printed p. 291, PDF p. 297].

> [!warning] Source issue — extra $i$ in (10.39)
> The exercise inserts $i$ only in the exponent on the left [S10, §10.9, printed p. 306, PDF p. 312]. For $n=1$ and $H=\operatorname{diag}(1,-1)$, the two Weyl terms on the printed left give $e^i-e^{-i}=2i\sin 1$, whereas the right gives $e-e^{-1}=2\sinh 1$. The proof uses the identity from Definition 10.15 and Lemma 10.28 above, deleting the extra $i$.

## Hints

> [!hint]- Hint 1
> In the sum of the positive roots, count how often $e_j$ occurs with each sign. What is the $j$th coordinate of $\delta$?

> [!hint]- Hint 2
> A reflection in $e_j-e_k$ swaps two coordinates. Compare the signed orbit sum with the determinant expansion in which column $k$ contributes the power $n-k$.

> [!hint]- Hint 3
> Rewrite the factor for $j<k$ as $(z_j-z_k)e^{-(a_j+a_k)/2}$. Count the pairs involving a fixed index before multiplying all factors.

## Solution

> [!success]- Solution
> ### Approach
> The coordinates of $\delta$ decrease by one. A common shift by $n/2$ converts them into the descending column powers of Hall's matrix and cancels the exponential factors in the product.
>
> ### Proof
> **The Weyl action.** The root reflection formula [S10, §8.1, Definitions 8.1–8.2, printed p. 198, PDF p. 205] gives
> $$
> s_{e_j-e_k}x=x-(x_j-x_k)(e_j-e_k).
> $$
> This exchanges coordinates $j,k$. All swaps occur and they generate all permutations by sorting, so $W$ acts by the restrictions of the coordinate permutations $P_\sigma e_j=e_{\sigma(j)}$. The line of constant vectors is fixed pointwise and complements the real sum-zero hyperplane. Thus the restriction determines $P_\sigma$ uniquely and has the full determinant $\operatorname{sgn}(\sigma)$.
>
> **Compute the exponents.** Index $j$ contributes positively to $n-j$ roots and negatively to $j$ roots. Therefore
> $$
> \delta_j=\tfrac12(n-2j)=\tfrac n2-j,\qquad
> \langle P_\sigma\delta,H\rangle
> =\sum_{j=0}^n(\tfrac n2-j)a_{\sigma(j)}.
> $$
> The first vector in the pairing has real entries. Define the multiplier using the given $a_j$ by
> $$
> M=\exp\left(\frac n2\sum_{j=0}^n a_j\right)=1.
> $$
> This implements $(z_0\cdots z_n)^{n/2}$ without choosing separate square roots of complex numbers when $n$ is odd.
>
> **The sum.** Add the exponent of $M$ to each Weyl exponent, writing $\sum_j a_j=\sum_j a_{\sigma(j)}$. The corrected sum becomes
> $$
> \begin{aligned}
> Mq(H)
> &=\sum_{\sigma\in S_{n+1}}\operatorname{sgn}(\sigma)
> \prod_{j=0}^n z_{\sigma(j)}^{\,n-j}\\
> &=\det\left(z_r^{\,n-j}\right)_{0\le r,j\le n}.
> \end{aligned}
> $$
> The last equality is the determinant expansion selecting row $\sigma(j)$ from column $j$.
>
> **The product.** Each pair $j<k$ contributes
> $$
> e^{(a_j-a_k)/2}-e^{-(a_j-a_k)/2}
> =e^{-(a_j+a_k)/2}(z_j-z_k).
> $$
> Each index occurs in exactly $n$ pairs, so the exponential factors multiply to $M^{-1}$. Thus the product side gives $Mq(H)=\prod_{j<k}(z_j-z_k)$, proving precisely the displayed determinant with descending powers.
>
> **Arbitrary complex variables.** The trace condition initially gives $\prod_j z_j=1$. For arbitrary nonzero $z_j$, choose logarithms $b_j$ and set $b=(\sum_j b_j)/(n+1)$. The entries $a_j=b_j-b$ have sum zero and exponentiate to $e^{-b}z_j$. Both the determinant and the product are homogeneous of degree $n(n+1)/2$, respectively the sum of the column powers and the number of pairs. Cancel the common nonzero scaling factor to get the identity at the original $z_j$. Continuity of the two polynomials covers zero entries as well.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[01 - Group Theory/Concepts/Symmetric Groups#Determinant and Sign|Determinant and Sign]]
- [[06 - Representation Theory/Concepts/Root Systems#Classical Root Systems|Classical Root Systems]]
- [[06 - Representation Theory/Concepts/Weyl Character Formula#The Weyl Denominator Formula|The Weyl Denominator Formula]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA9 - Vandermonde Determinant|LA9]] — Reversing the ascending powers in Artin's matrix contributes $(-1)^{n(n+1)/2}$ for $n+1$ columns and gives Hall's product orientation.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA62 - Vandermonde Determinants and Polynomial Interpolation|LA62]] — Subtracting columns and factoring differences gives a separate proof of the Vandermonde formula with ascending row powers.
- [[01 - Group Theory/Exercises/Exercise G385 - Negation in the Weyl Group of Type A|G385]] — The same root reflections realize permutations on the sum-zero hyperplane.
- [[06 - Representation Theory/Exercises/Exercise Rep230 - Alternation of the Weyl Denominator|Rep230]] — The determinant character of the Weyl action appears here as the sign of a row permutation.

## Notes

- **Source and proof.** Hall gives the product formula in Lemma 10.28 and points to this exercise for type $A$. The two expansions and the extension to arbitrary complex variables are independent derivations using the corrected identity.
- **Sign check.** For $n=1$ the determinant with first column $(z_0,z_1)^{\mathsf T}$ and second column $(1,1)^{\mathsf T}$ is $z_0-z_1$, matching the positive root $e_0-e_1$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 10|Hall Chapter 10]]
