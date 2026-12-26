---
title: "Exercise Rep179: The sl2 Relations on a Weight Basis"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-theory
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 4, printed p. 105, PDF p. 116"
source_refs:
  - "S10/ch-4/sec-9/ex-4"
created: 2026-12-21
---

# Exercise Rep179: The sl2 Relations on a Weight Basis

## Problem Statement

> [!question] Original Chapter 4, Exercise 4
> Define a vector space with basis $u_0,u_1,\ldots,u_m$. Now, define operators $\pi(H)$, $\pi(X)$, and $\pi(Y)$ by formula (4.16). Verify by direct computation that the operators defined by (4.16) satisfy the commutation relations (4.11) for $\mathfrak{sl}(2;\mathbb C)$.

> [!info] Operators in (4.16) and commutation relations in (4.11)
> For an integer $m\geq 0$, take $V=\bigoplus_{k=0}^m\mathbb C u_k$. The operators in [S10, §4.6, printed p. 98, PDF p. 109] are
> $$
> \begin{aligned}
> \pi(H)u_k&=(m-2k)u_k,\\
> \pi(Y)u_k&=
> \begin{cases}
> u_{k+1}&k<m,\\
> 0&k=m,
> \end{cases}\\
> \pi(X)u_k&=
> \begin{cases}
> k(m-(k-1))u_{k-1}&k>0,\\
> 0&k=0.
> \end{cases}
> \end{aligned}
> \tag{4.16}
> $$
> For the standard basis $H=\operatorname{diag}(1,-1)$, $X=E_{12}$, $Y=E_{21}$, where $E_{ij}$ denotes a matrix unit, the relations in [S10, §4.6, printed p. 96, PDF p. 107] are
> $$
> [H,X]=2X,\qquad [H,Y]=-2Y,\qquad [X,Y]=H.
> \tag{4.11}
> $$

## Hints

> [!hint]- Printed hint
> When dealing with $\pi(Y)$, treat the case of $u_k$, $k<m$, separately from the case of $u_m$, and similarly for $\pi(X)$.

> [!hint]- Hint 1
> For the two commutators involving $\pi(H)$, compare the weights before and after applying a shift. Check the vector killed by each shift separately.

> [!hint]- Hint 2
> Set $a_k=k(m-k+1)$. The products $\pi(X)\pi(Y)$ and $\pi(Y)\pi(X)$ both act diagonally. Compare $a_{k+1}$ with $a_k$ and check what $a_0$ and $a_{m+1}$ mean at the endpoints.

## Solution

> [!success]- Solution
> ### Approach
> Reduce the bracket identities to differences of adjacent weights and shift coefficients, including the vectors at both ends of the string.
>
> ### Proof
> Write $D=\pi(H)$, $E=\pi(X)$, $F=\pi(Y)$, $d_k=m-2k$ and $a_k=k(m-k+1)$. Since $u_0,\ldots,u_m$ form a basis, the displayed assignments define unique linear operators. For $m=0$ all three operators vanish, so all three identities hold. Suppose $m\geq 1$.
>
> **The lowering operator.** For $0\leq k<m$,
> $$
> [D,F]u_k=(d_{k+1}-d_k)u_{k+1}=-2u_{k+1}=-2Fu_k.
> $$
> At $k=m$, $DFu_m=D0=0$ and $FDu_m=d_mFu_m=0$. Thus $[D,F]=-2F$.
>
> **The raising operator.** For $1\leq k\leq m$,
> $$
> [D,E]u_k=a_k(d_{k-1}-d_k)u_{k-1}=2a_ku_{k-1}=2Eu_k.
> $$
> At $k=0$, $DEu_0=0$ and $EDu_0=d_0Eu_0=0$. Hence $[D,E]=2E$.
>
> **The mixed commutator.** If $k<m$, then $EFu_k=Eu_{k+1}=a_{k+1}u_k$. For $k=m$, $EFu_m=0=a_{m+1}u_m$ since $a_{m+1}=0$. If $k>0$, then $FEu_k=a_kFu_{k-1}=a_ku_k$. For $k=0$, $FEu_0=0=a_0u_0$. Thus for every $0\leq k\leq m$,
> $$
> \begin{aligned}
> [E,F]u_k
> &=(a_{k+1}-a_k)u_k\\
> &=\big((k+1)(m-k)-k(m-k+1)\big)u_k\\
> &=(m-2k)u_k=Du_k.
> \end{aligned}
> $$
> This proves $[E,F]=D$ on the whole basis. Bilinearity and skew-symmetry of the bracket now imply that the linear map sending $H,X,Y$ to $D,E,F$ preserves every bracket.

## Related Concepts

- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep178 - The Raising Operator on an sl2 Weight String|Rep178]] — Use the raising formula to compute both compositions in the commutator.

## Notes

- Hall leaves the verification of (4.16) to Exercise 4 [S10, §4.6, printed pp. 98–99, PDF pp. 109–110]. The calculation above is independent and includes the boundary cases from the printed hint.
- Hall's polynomial model $V_m$ has degree $m$ and dimension $m+1$ [S10, Example 4.10, printed p. 82, PDF p. 93]. The linked sl₂ concept page indexes the corresponding representation by its dimension $n=m+1$, so its coefficient $k(n-k)$ agrees with $a_k$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]]
