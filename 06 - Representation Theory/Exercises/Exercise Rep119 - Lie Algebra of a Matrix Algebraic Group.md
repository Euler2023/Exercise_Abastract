---
title: "Exercise Rep119: Lie Algebra of a Matrix Algebraic Group"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - algebraic-groups
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. XIII, Exercises, Exercise 30, printed pp. 548-549, PDF pp. 563-564"
created: 2026-09-26
---

# Exercise Rep119: Lie Algebra of a Matrix Algebraic Group

## Problem Statement

> [!question] Lang, Chapter XIII, Exercise 30
> Let $\{P_\nu(X_{ij})\}$ be polynomials over a commutative ring $R$ in the entries of an $n\times n$ matrix. For every commutative $R$-algebra $R'$, let $G(R')$ be their common zero set in $M_n(R')$. Assume $G(R')$ is a subgroup of $GL_n(R')$ for every $R'$; in Lang's terminology the equations define an algebraic group over $R$. For example, $X^{\mathsf T}X=I_n$ defines such a group. Let $R[t]$ be the free $R$-algebra with basis $\{1,t\}$ and $t^2=0$, and set
>
> $$
> \mathfrak g=\{x\in M_n(R):I_n+tx\in G(R[t])\}.
> $$
>
> Show that $\mathfrak g$ is a Lie algebra. *Hint (source):* $P_\nu(I_n+tX)=P_\nu(I_n)+t\,\operatorname{grad}P_\nu(I_n)\cdot X$. Use $R[t,u]$ with $t^2=u^2=0$ to prove closure under $[x,y]$.

> [!info] The bracket and the coefficient ring
> In Exercise 29(a) the bracket is $[x,y]=xy-yx$. It is bilinear, satisfies $[x,x]=0$ and obeys Jacobi over any commutative base ring [S2, Ch. XIII, Ex. 29(a), printed p. 548, PDF p. 563]. Here Lang's algebra $R[t]$ is free **as an $R$-module** on $1,t$, with $t^2=0$ [S2, Ch. XIII, Ex. 30, printed p. 549, PDF p. 564]. We must show that the tangent equations cut out a submodule closed under this bracket.

## Hints

> [!hint]- Hint 1: Identify the dual-number algebra
> Lang's $R[t]$ here means $R[t]/(t^2)$. The condition on $x$ is a system of homogeneous $R$-linear equations given by derivatives at the identity.

> [!hint]- Hint 2: Form a group commutator
> In $R[t,u]/(t^2,u^2)$, multiply $(I+tx)(I+uy)(I-tx)(I-uy)$ and read the $tu$ coefficient.

## Solution

> [!success]- Solution
> ### Approach
> Extract the linear and mixed coefficients of the defining equations over free truncated polynomial algebras to prove linearity and bracket closure without cancellation.
>
> ### Proof
> Write $D=R[t]/(t^2)$ for the dual-number algebra denoted $R[t]$ in the source. Because $G(R)$ is a group, $I_n\in G(R)$, so $P_\nu(I_n)=0$ for every $\nu$. In each monomial of $P_\nu(I_n+tx)$ all terms selecting two or more factors of $t$ vanish. Selecting just one factor gives the formal derivative, with no division in $R$.
>
> $$
> P_\nu(I_n+tx)=t\,dP_\nu|_{I_n}(x)
> =t\sum_{i,j}\frac{\partial P_\nu}{\partial X_{ij}}(I_n)x_{ij}.
> $$
>
> The $R$-module $D$ has free basis $\{1,t\}$, so $I_n+tx\in G(D)$ exactly when $dP_\nu|_{I_n}(x)=0$ for every $\nu$. Hence $\mathfrak g$ is the intersection of kernels of $R$-linear maps and is an $R$-submodule of $M_n(R)$.
>
> To check bracket closure, put $D_2=R[t,u]/(t^2,u^2)$. The two $R$-algebra maps $D\to D_2$ sending $t$ to $t$ and $u$, respectively, preserve the polynomial equations. Thus $I+tx,I+uy\in G(D_2)$ for $x,y\in\mathfrak g$. Their inverses are $I-tx,I-uy$ because $t^2=u^2=0$. The subgroup hypothesis for $D_2$ puts their commutator in $G(D_2)$.
>
> $$
> \begin{aligned}
> (I+tx)(I+uy)(I-tx)&=I+uy+tu(xy-yx),\\
> (I+tx)(I+uy)(I-tx)(I-uy)&=I+tu(xy-yx).
> \end{aligned}
> $$
>
> For every defining polynomial $P_\nu$, evaluation at this element is $tu\,dP_\nu|_{I_n}([x,y])$. The elements $1,t,u,tu$ form an $R$-basis of $D_2$, so its vanishing forces $dP_\nu|_{I_n}([x,y])=0$. Hence $[x,y]\in\mathfrak g$. Finally, the matrix commutator is alternating and satisfies Jacobi by Exercise 29(a); its restriction makes $\mathfrak g$ a Lie algebra.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep118 - Inner Derivations and the Adjoint Lie Map|Rep118]] — Establishes the Lie axioms for the ambient matrix algebra over $R$.
- [[06 - Representation Theory/Exercises/Exercise Rep31 - Lie Algebras of Four Classical Groups|Rep31]] — Linearizes defining equations of classical groups by differentiating paths.
- [[06 - Representation Theory/Exercises/Exercise Rep35 - Lie Algebra of an Orthogonal Group of a Bilinear Form|Rep35]] — Treats the equation $P^{\mathsf T}BP=B$ over the reals, including the case $B=I$ in Lang's example.

## Notes

- **Source and proof status:** [S2, Ch. XIII, Ex. 30, printed pp. 548–549, PDF pp. 563–564]. The opening on p. 548 and continuation on p. 549 were checked visually. The tangent calculation and group-commutator argument are independent.
- **Notation boundary:** The source writes $R[t]$ and $R[t,u]$ while imposing $t^2=0$ and $t^2=u^2=0$. These are quotient algebras, explicitly $R[t]/(t^2)$ and $R[t,u]/(t^2,u^2)$; ordinary polynomial rings would not give the stated Taylor truncation.

