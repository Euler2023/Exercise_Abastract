---
title: "Exercise Rep222: The Alternating Product of Positive Roots"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - root-systems
  - weyl-group
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 8, Section 8.12, Exercise 9, printed p. 239, PDF p. 246"
source_refs:
  - "S10/ch-8/sec-12/ex-9"
created: 2026-12-26
---

# Exercise Rep222: The Alternating Product of Positive Roots

## Problem Statement

> [!question] Original Chapter 8, Exercise 9
> Let $P:E\to\mathbb R$ be the function given by
> $$
> P(H)=\prod_{\alpha\in R^+}\langle\alpha,H\rangle.
> $$
> Show that $P$ satisfies
> $$
> P(w\cdot H)=\det(w)P(H)
> $$
> for all $w\in W$ and all $H\in E$.

> [!info] Positive roots and simple reflections
> In §8.12, $(E,R)$ has Weyl group $W$, fixed base $\Delta=\{\alpha_1,\ldots,\alpha_r\}$ and positive roots $R^+$ [S10, printed p. 238, PDF p. 245]. A base is a vector space basis consisting of roots in which each root has integer coefficients either all nonnegative or all nonpositive. The former are the positive roots [S10, §8.4, Definition 8.12, printed p. 206, PDF p. 213].
>
> For $\gamma\in\Delta$, the reflection $s_\gamma$ fixes $\gamma^\perp$ pointwise, negates $\gamma$ and is an orthogonal involution of determinant $-1$ [S10, §8.1, discussion after Definition 8.1, printed p. 198, PDF p. 205]. Proposition 8.30 shows that it permutes $R^+\setminus\{\gamma\}$. Proposition 8.24 shows that these simple reflections generate $W$ [S10, §8.5, Proposition 8.30, printed p. 216, PDF p. 223 and Proposition 8.24 with proof, printed pp. 213–214, PDF pp. 220–221].

## Hints

> [!hint]- Hint 1
> Start with $w=s_\gamma$ for a simple root $\gamma$. Move $s_\gamma$ to the first argument in each inner product.

> [!hint]- Hint 2
> Separate the factor indexed by $\gamma$. Which of the remaining factors can change the product when you permute their indices?

> [!hint]- Hint 3
> Apply the identity successively along any expression for $w$ as a product of simple reflections. Compare with multiplicativity of the determinant.

## Solution

> [!success]- Solution
> ### Approach
> A simple reflection changes the sign of one factor and permutes all the others. Its determinant records exactly this sign, so the identity extends to every product of simple reflections.
>
> ### Proof
> Fix $\gamma\in\Delta$. Orthogonality and $s_\gamma^{-1}=s_\gamma$ imply
> $$
> \langle\alpha,s_\gamma\cdot H\rangle
> =\langle s_\gamma\cdot\alpha,H\rangle.
> $$
> Since $s_\gamma\cdot\gamma=-\gamma$ and $s_\gamma$ permutes the other positive roots by Proposition 8.30,
> $$
> \begin{aligned}
> P(s_\gamma\cdot H)
> &=\langle-\gamma,H\rangle
> \prod_{\alpha\in R^+\setminus\{\gamma\}}
> \langle s_\gamma\cdot\alpha,H\rangle\\
> &=-\langle\gamma,H\rangle
> \prod_{\beta\in R^+\setminus\{\gamma\}}\langle\beta,H\rangle\\
> &=-P(H)=\det(s_\gamma)P(H).
> \end{aligned}
> $$
> No division occurred, so this also holds when $H$ lies on a root hyperplane.
>
> By Proposition 8.24 write $w=s_{\gamma_1}\cdots s_{\gamma_m}$ with each $\gamma_j\in\Delta$. Applying the preceding identity to the leftmost reflection at each step gives $P(w\cdot H)=(-1)^mP(H)$. On the other hand,
> $$
> \det(w)=\prod_{j=1}^m\det(s_{\gamma_j})=(-1)^m.
> $$
> These formulas include the identity element with $m=0$, and show that the sign is independent of the chosen expression for $w$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Root Systems#Simple Roots and Positive Roots|Simple Roots and Positive Roots]]
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants#Key Properties|Multiplicativity of the Determinant]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA9 - Vandermonde Determinant|LA9]] — For positive roots $e_i-e_j$ with $i<j$ on the zero-sum hyperplane, the product is Artin's alternating Vandermonde product.
- [[01 - Group Theory/Exercises/Exercise G383 - Signed Permutations as the Weyl Groups of Types B and C|G383]] — The signed permutations in type $B_2$ give a direct check of both sources of the determinant sign.
- [[01 - Group Theory/Exercises/Exercise G382 - Even Signed Permutations as the Weyl Group of Type D|G382]] — In type $D_n$ the even number of sign changes leaves only the sign of the permutation in the determinant.

## Notes

- **Source and proof.** Hall states the exercise without a hint. The independent proof uses the generation and permutation results above. It applies to reducible root systems as well.
- **Check in type $B_2$.** With base $e_1-e_2,e_2$, the positive roots are $e_1-e_2,e_2,e_1,e_1+e_2$, so $P(x,y)=xy(x^2-y^2)$. Interchanging $x,y$ negates the last factor. Changing one sign negates $xy$. Both operations have determinant $-1$. As a separate computational check, expanding $P(w\cdot H)-\det(w)P(H)$ symbolically gave the zero polynomial for all eight signed permutation matrices.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 8|Hall Chapter 8]]
