---
title: "Exercise Rep178: The Raising Operator on an sl2 Weight String"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-theory
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 3, printed p. 105, PDF p. 116"
source_refs:
  - "S10/ch-4/sec-9/ex-3"
created: 2026-12-21
---

# Exercise Rep178: The Raising Operator on an sl2 Weight String

## Problem Statement

> [!question] Original Chapter 4, Exercise 3
> Using the commutation relation $[\pi(X),\pi(Y)]=\pi(H)$ and induction on $k$, verify the relation (4.15).

> [!info] The highest weight vector and identity (4.15)
> In the proof of Theorem 4.32, $\pi$ is a finite-dimensional irreducible complex representation of $\mathfrak{sl}(2;\mathbb C)$. The basis $H,X,Y$ satisfies $[H,X]=2X$, $[H,Y]=-2Y$, $[X,Y]=H$. Choose $u_0\ne 0$ with $\pi(H)u_0=\lambda u_0$ and $\pi(X)u_0=0$, and set $u_k=\pi(Y)^k u_0$ for $k\geq 0$. The required identity is
> $$
> \pi(X)u_k=k[\lambda-(k-1)]u_{k-1}\qquad(k\geq 1).
> \tag{4.15}
> $$
> [S10, §4.6, (4.11)–(4.15), printed pp. 96–98, PDF pp. 107–109].

## Hints

> [!hint]- Hint 1
> First compute $\pi(H)u_k$ by moving $\pi(H)$ past one copy of $\pi(Y)$ at a time.

> [!hint]- Hint 2
> Write $\pi(X)u_{k+1}=\pi(Y)\pi(X)u_k+\pi(H)u_k$. How much does the second term add to the coefficient from the induction hypothesis?

## Solution

> [!success]- Solution
> ### Approach
> Track the weight lost at each lowering step and use it to update the raising coefficient by induction without dividing by a possibly zero scalar.
>
> ### Proof
> Put $E=\pi(X)$, $F=\pi(Y)$, $D=\pi(H)$. We have $EF=FE+D$ and $DF=FD-2F$. Starting from $Du_0=\lambda u_0$, the implication
> $$
> Du_j=(\lambda-2j)u_j
> \quad\Longrightarrow\quad
> Du_{j+1}=(FD-2F)u_j=(\lambda-2j-2)u_{j+1}
> $$
> proves $Du_j=(\lambda-2j)u_j$ for every $j\geq 0$.
>
> For $k=1$, use $Eu_0=0$ to obtain
> $$
> Eu_1=EFu_0=FEu_0+Du_0=\lambda u_0.
> $$
> Now let $k\geq 1$ and assume $Eu_k=k(\lambda-k+1)u_{k-1}$. Then
> $$
> \begin{aligned}
> Eu_{k+1}
> &=FEu_k+Du_k\\
> &=k(\lambda-k+1)Fu_{k-1}+(\lambda-2k)u_k\\
> &=[k(\lambda-k+1)+\lambda-2k]u_k\\
> &=(k+1)(\lambda-k)u_k.
> \end{aligned}
> $$
> This proves (4.15) by induction. No step divides by a coefficient or assumes $u_k\ne 0$, so the identity also holds when the sequence reaches zero.

## Related Concepts

- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep179 - The sl2 Relations on a Weight Basis|Rep179]] — Check the raising coefficients against the commutator relations on a weight basis.

## Notes

- Hall states (4.15) and assigns the induction to Exercise 3 [S10, printed p. 98, PDF p. 109]. This independent derivation needs only the bracket relations and the two equations for $u_0$.
- The endpoint matters. If $u_m\ne 0$ and $u_{m+1}=0$, substituting $k=m+1$ gives $0=(m+1)(\lambda-m)u_m$, forcing $\lambda=m$. This explains the coefficient in (4.16).
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]]
