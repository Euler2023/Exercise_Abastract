---
title: "Exercise Rep255: Multiplicity Two in Bidegree Two Three"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - root-multiplicities
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 1, Section 1.8, Exercise 1.6, printed p. 12, PDF p. 35"
source_refs:
  - "S9/ch-1/sec-8/ex-6"
created: 2026-12-26
---

# Exercise Rep255: Multiplicity Two in Bidegree Two Three

## Problem Statement

> [!question] Original Exercise 1.6
> Let $A=\begin{pmatrix}2&-3\\-3&2\end{pmatrix}$. Show that $\operatorname{mult}(2\alpha_1+3\alpha_2)=2$ in $\mathfrak g(A)$. Show that for an arbitrary $2\times2$-matrix $A$, $\operatorname{mult}(2\alpha_1+3\alpha_2)\leq2$; find the conditions when it is $=2$.

> [!info] Multiplicities in the quotient
> Kac starts with an arbitrary complex matrix $A=(a_{ij})$ and a realization with independent simple roots $\alpha_j$ and independent coroots $h_i=\alpha_i^\vee$ satisfying $\alpha_j(h_i)=a_{ij}$ [S9, §1.1, (1.1.1)–(1.1.3), printed p. 1, PDF p. 24]. The auxiliary algebra has free positive generators $e_i$. The quotient $\mathfrak g(A)$ removes the largest ideal meeting $\mathfrak h$ trivially [S9, §1.2, Theorem 1.2(a), (b), (e), printed pp. 3–4, PDF pp. 26–27, and §1.3, printed p. 6, PDF p. 29].
>
> For $\beta$ in the root lattice, $\operatorname{mult}\beta=\dim\mathfrak g_\beta$. At positive degree the spanning brackets have exactly the letters specified by the simple-root coefficients. The zero-weight space is $\mathfrak g_0=\mathfrak h$, mixed signs give zero, and (1.3.3) gives the simple root lines and vanishing of higher multiples of one simple root [S9, §1.3, (1.3.1)–(1.3.3), printed pp. 6–7, PDF pp. 29–30].

> [!info] A test for vanishing
> Write $A=\begin{pmatrix}a&b\\ c&d\end{pmatrix}$ with complex entries. Equation (1.2.1) gives $[e_i,f_j]=\delta_{ij}h_i$ and $[h_i,e_j]=a_{ij}e_j$ [S9, §1.2, printed p. 3, PDF p. 26]. Lemma 1.5 says that a vector of $\mathfrak n_+$ commuting with all $f_i$ vanishes in $\mathfrak g(A)$ [S9, §1.5, printed p. 10, PDF p. 33]. Thus the pair of lowering maps is jointly injective even for a matrix outside the generalized Cartan class.

## Hints

> [!hint]- Hint 1
> Use [[06 - Representation Theory/Exercises/Exercise Rep254 - Bounds for Two Families of Root Multiplicities|Rep254]] to bound the spaces obtained after deleting one letter from a bracket with two $e_1$'s and three $e_2$'s.

> [!hint]- Hint 2
> Apply both right brackets $D_i(Z)=[Z,f_i]$ to two candidates. First check whether the two target lines are nonzero. A determinant calculation alone cannot detect a vanished target.

## Solution

> [!success]- Solution
> ### Approach
> Reduce to a two-column calculation in the quotient. The lower-degree vanishing tests supply three factors, and the determinant of the last pair of images supplies the fourth.
>
> ### Proof
> **Spanning words.** Put $x=e_1$, $y=e_2$ and use subscripts implicitly given by the numbers of $x$'s and $y$'s. Define
> $$
> \begin{aligned}
> z&=[x,y],&u&=[x,z],&v&=[y,z],\\
> q&=[y,v],&r&=[x,v]=[y,u],\\
> X&=[x,q],&Y&=[z,v].
> \end{aligned}
> $$
> The equality for $r$ is Jacobi. In bidegree $(2,3)$ a split into one and four letters yields only $X$ and $[y,r]$ up to scalar by the spanning argument of [[06 - Representation Theory/Exercises/Exercise Rep254 - Bounds for Two Families of Root Multiplicities|Rep254]]. A split into two and three yields only $Y$, since the pair must contain different letters. As $[y,r]=X-Y$, the whole space is spanned by $X,Y$. This already gives the upper bound.
>
> **Which lower spaces survive?** Each $D_i$ is a derivation. When $w$ has bidegree $(m,n)$, its bracket with $h_i$ is
> $$
> [h_i,w]=(m a_{i1}+n a_{i2})w.
> $$
> For example $D_1z=[h_1,y]=by$, $D_2z=[x,h_2]=-cx$ and $D_1u=[h_1,z]+[x,by]=(a+2b)z$. Applying the same rule gives
> $$
> \begin{array}{c|cc}
>  w&D_1w&D_2w\\ \hline
>  z&by&-cx\\
>  u&(a+2b)z&0\\
>  v&0&(2c+d)z\\
>  q&0&3(c+d)v\\
>  r&(a+2b)v&(2c+d)u
> \end{array}
> $$
> In particular $D_2q=(c+2d)v+(2c+d)v$. By Lemma 1.5 each row vanishes as a vector precisely when both entries on its right vanish. Thus $z\ne0$ precisely when $(b,c)\ne(0,0)$, and $v\ne0$ precisely when $2c+d\ne0$ and $z\ne0$. If $v=0$, then $q=r=0$. If $v\ne0$, then $q\ne0$ exactly when $c+d\ne0$, and $r\ne0$ exactly when $a+2b\ne0$. For the latter converse, $a+2b=0$ also kills $u$.
>
> **Test the last two columns.** The image of the target space under $(D_1,D_2)$ lies in $\mathbb C q\oplus\mathbb C r$. If either vector is zero, joint injectivity bounds the multiplicity by one. Otherwise compute
> $$
> \begin{aligned}
> D_1X&=(a+3b)q,&D_2X&=3(c+d)r,\\
> D_1Y&=[by,v]=bq,&D_2Y&=[-cx,v]+[z,(2c+d)z]=-cr.
> \end{aligned}
> $$
> The two image columns are independent exactly when
> $$
> \det\begin{pmatrix}a+3b&b\\3(c+d)&-c\end{pmatrix}
> =-(ac+6bc+3bd)\ne0.
> $$
> This last condition already excludes $b=c=0$. Combining all the tests gives the full criterion
> $$
> \boxed{\operatorname{mult}(2\alpha_1+3\alpha_2)=2
> \iff (a+2b)(2c+d)(c+d)(ac+6bc+3bd)\ne0.}
> $$
> For the printed matrix the four factors are $-4,-4,-1,30$. None vanishes, so the multiplicity is two.

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras|Kac-Moody Algebras]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Definition|Lie Brackets]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Multiplicity|Multiplicity]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Independence|Linear Independence]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep254 - Bounds for Two Families of Root Multiplicities|Rep254]] — The one-dimensional spanning estimates reduce all shorter words in the calculation.
- [[06 - Representation Theory/Exercises/Exercise Rep258 - Derivations Preserving Root Spaces up to Inner Derivations|Rep258]] — The derivation identity used for the two inner lowering operators also controls how a general derivation moves root spaces.

## Notes

- Independent derivation using Kac's Lemma 1.5. Right brackets fix the signs in the table, and the first index of $a_{ij}$ specifies the coroot.
- **Exact check.** For all $625$ integer matrices with entries in $\{-2,-1,0,1,2\}$, expand the ten left-nested words in the free associative algebra and lower four times in all orders. To apply $D_i$, delete each occurrence of $e_i$ in turn with coefficient the sum of $a_{ij}$ over its following letters $e_j$. This moves the inserted $h_i$ to the right, where the residual terms cancel for Lie words of length at least two. The ranks of the resulting coefficient arrays were zero, one and two in $121,124,380$ cases, respectively. Rank two agreed with the criterion in every case.
- For $a=d=2$ and $b=c=-2$ the last factor is $8$, but $c+d=0$. Here $q=0$ and $r\ne0$, so the multiplicity is one. This shows why the lower tests matter.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 1|Kac Chapter 1]]
