---
title: "Exercise LA696: Termination of the BCH Series for Strictly Upper Triangular Matrices"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - matrix-exponential
  - nilpotent-matrices
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 5, Section 5.11, Exercise 4, printed p. 136, PDF p. 146"
source_refs:
  - "S10/ch-5/sec-11/ex-4"
created: 2026-12-26
---

# Exercise LA696: Termination of the BCH Series for Strictly Upper Triangular Matrices

## Problem Statement

> [!question] Original Chapter 5, Exercise 4
> Suppose that $X$ and $Y$ are upper triangular matrices with zeros on the diagonal. Show that the power series for $\log(e^X e^Y)$ is convergent. What happens to the series form of the Baker–Campbell–Hausdorff formula in this case?

> [!info] Two series
> For $P=e^Xe^Y-I$, the logarithm series is $\sum_{m\ge1}(-1)^{m+1}P^m/m$ [S10, §2.3, Definition 2.7, (2.9), printed p. 37, PDF p. 49]. The Baker–Campbell–Hausdorff (BCH) series groups the logarithm by total degree in $X,Y$. It starts with $X+Y+[X,Y]/2$ and continues with iterated brackets [S10, §5.2, (5.3), printed p. 110, PDF p. 120].
>
> For sufficiently small complex $n\times n$ matrices, Hall's Theorem 5.3 gives
> $$
> \log(e^X e^Y)=X+\int_0^1 g\bigl(e^{\operatorname{ad}_X} e^{u\operatorname{ad}_Y}\bigr)(Y)\,du,
> \qquad g(z)=\frac{\log z}{1-z^{-1}},
> $$
> where $\operatorname{ad}_A(B)=[A,B]$ and $g$ is expanded at $1$ with $g(1)=1$. Expanding the integrand gives the bracket series [S10, §5.3, (5.8), printed pp. 113–114, PDF pp. 123–124, and §5.6, printed pp. 118–119, PDF pp. 128–129].

## Hints

> [!hint]- Hint 1
> How many strict increases of the index are possible in a nonzero summand of a matrix product?

> [!hint]- Hint 2
> Apply the resulting bound to $P^m$ and also to every word in a nested commutator. Compare the two resulting polynomials after multiplying $X$ and $Y$ by a common parameter.

## Solution

> [!success]- Solution
> ### Approach
> The common triangular basis kills every sufficiently long mixed product. Both series then become polynomials, so their local equality determines them globally.
>
> ### Proof
> Let $X,Y$ be strictly upper triangular $n\times n$ matrices over $\mathbb C$, including real matrices as a special case. For strictly upper triangular factors $A_1,\ldots,A_m$, any nonzero summand of the $(i,j)$ entry of $A_1\cdots A_m$ requires
> $$
> i=i_0<i_1<\cdots<i_m=j.
> $$
> This forces $m\le j-i\le n-1$. In particular, every product of $n$ such factors vanishes, regardless of order.
>
> **Logarithm.** Each exponential is the identity plus a strictly upper triangular matrix, since all powers of order at least $n$ vanish. Multiplying shows that $P=e^Xe^Y-I$ is strictly upper triangular. Hence $P^n=0$ and
> $$
> \log(e^Xe^Y)=\sum_{m=1}^{n-1}\frac{(-1)^{m+1}}{m}P^m.
> $$
> There is no norm restriction.
>
> **Bracket series.** A bracket involving $d$ letters expands into a signed sum of products of length $d$, by repeated use of $[A,B]=AB-BA$. All terms of degree $d\ge n$ vanish. To see that this truncation gives the actual logarithm even for large $X,Y$, replace them by $tX,tY$. The finite logarithm just computed is a matrix polynomial $L(t)$ of degree at most $n-1$, since a term of degree $d$ is a linear combination of words of length $d$.
>
> For small $t$, Theorem 5.3 gives the same $L(t)$ by the displayed integral. Each occurrence of $t\operatorname{ad}_X$ or $ut\operatorname{ad}_Y$ contributes one letter and one power of $t$. The operator $e^{t\operatorname{ad}_X}e^{ut\operatorname{ad}_Y}-I$ has no constant term in $t$. Thus its $m$th power acting on $tY$ uses at least $m+1$ letters, and every contribution with $n$ or more letters vanishes. Expanding $g$ and integrating the surviving terms gives precisely the finite BCH polynomial $B(t)$ of degree at most $n-1$.
>
> For small $t$ we have $L(t)=B(t)$, so each entry of their difference is a polynomial with infinitely many zeros. Evaluating the resulting identity at $t=1$ proves the global formula. For $n=1$ both matrices vanish and both sums are zero.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Special Matrices|Special Matrices]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms|Matrix Logarithms]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA373 - Nilpotent Upper-Triangular Algebras and Exponential Coordinates|LA373]] — Lang's part (c) identifies the polynomial inverse of the exponential over a field of characteristic zero.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA679 - Nilpotence of Strictly Upper Triangular Matrices|LA679]] — Superdiagonal distance bounds the length of nonzero iterated brackets.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA695 - The Baker-Campbell-Hausdorff Formula through Third Order|LA695]] — The ordered cubic calculation gives every surviving term when $n\le4$.
- [[06 - Representation Theory/Exercises/Exercise Rep192 - Closed Subgroups from Heisenberg Subalgebras|Rep192]] — In size three the series stops after the first bracket, which explains why the exponential of a Heisenberg subalgebra is a subgroup.

## Notes

- **Source and proof.** Hall poses the problem on printed p. 136 / PDF p. 146 and proves the local integral formula in §5.5, printed pp. 117–118 / PDF pp. 127–128. The polynomial extension is independent.
- **Why a common basis matters.** For $X=E_{12}$ and $Y=E_{21}$ in size two, both squares vanish but $e^Xe^Y-I=\begin{pmatrix}1&1\\1&0\end{pmatrix}$ has eigenvalue $(1+\sqrt5)/2>1$. On its eigenvector the terms of the logarithm series fail to tend to zero.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 5|Hall Chapter 5]]
