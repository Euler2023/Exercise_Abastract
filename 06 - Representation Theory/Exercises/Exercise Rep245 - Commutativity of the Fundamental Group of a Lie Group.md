---
title: "Exercise Rep245: Commutativity of the Fundamental Group of a Lie Group"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
  - fundamental-group
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 7, printed pp. 405–406, PDF pp. 409–410"
source_refs:
  - "S10/ch-13/sec-9/ex-7"
created: 2026-12-26
---

# Exercise Rep245: Commutativity of the Fundamental Group of a Lie Group

## Problem Statement

> [!question] Original Chapter 13, Exercise 7
> Let $G$ be a connected matrix Lie group. Using the following outline, show that $\pi_1(G)$ is commutative. Let $A(\cdot)$ and $B(\cdot)$ be any two loops in $G$ based at the identity. Construct two families of loops $\alpha_s(\cdot)$ (defined in terms of $A(\cdot)$) and $\beta_s(\cdot)$ (defined in terms of $B(\cdot)$) with the property that $\alpha_0(t)\beta_0(t)$ is the concatenation of $A$ with $B$ and $\alpha_1(t)\beta_1(t)$ is the concatenation of $B$ with $A$. (Here the product of, say, $\alpha_0(t)\beta_0(t)$ is computed in the group $G$.)

> [!info] Two products of loops
> Hall's concatenation traverses the first loop and then the second. With $A(0)=A(1)=B(0)=B(1)=I$, the formula is
> $$
> (A\cdot B)(t)=
> \begin{cases}
> A(2t),&0\le t\le 1/2,\\
> B(2t-1),&1/2\le t\le 1.
> \end{cases}
> $$
> The multiplication in $\pi_1(G)$ is $[A][B]=[A\cdot B]$. A based homotopy is continuous in both variables and keeps the two endpoints at $I$ [S10, §13.1, unnumbered definitions, printed pp. 373–374, PDF pp. 377–378]. Pointwise multiplication instead takes the value $A(t)B(t)$ at each $t$. Hall refers the general commutativity assertion to this exercise [S10, §13.2, opening discussion, printed p. 375, PDF p. 379].

## Hints

> [!hint]- Hint 1
> Find a continuous function $p$ that runs from $0$ to $1$ on the first half of the interval and stays at $1$ afterward. Find $q$ that waits at $0$ and then runs from $0$ to $1$ on the second half.

> [!hint]- Hint 2
> Change the parameter for $A$ continuously from $p$ to $q$ and the parameter for $B$ from $q$ to $p$. Keep the matrix factors in the same order throughout.

## Solution

> [!success]- Solution
> ### Approach
> At the start of the homotopy only $A$ moves on the first half of the interval. At the end only $B$ moves there. Interpolate the two time parameters linearly and multiply the resulting loops pointwise.
>
> ### Proof
> For $0\le t\le1$ define
> $$
> p(t)=\min(2t,1),\qquad q(t)=\max(2t-1,0).
> $$
> Both functions are continuous, take values in $[0,1]$, and satisfy $p(0)=q(0)=0$ and $p(1)=q(1)=1$. For $0\le s\le1$ put
> $$
> \begin{aligned}
> \alpha_s(t)&=A\big((1-s)p(t)+s q(t)\big),\\
> \beta_s(t)&=B\big((1-s)q(t)+s p(t)\big),\\
> H(s,t)&=\alpha_s(t)\beta_s(t).
> \end{aligned}
> $$
> The convex combinations stay in $[0,1]$ and preserve both endpoints. Thus $\alpha_s$ and $\beta_s$ are based loops, and $H(s,0)=H(s,1)=I$. Continuity of the parameters, the loops and multiplication in $G$ makes $H$ continuous on the entire square.
>
> At $s=0$ and $s=1$ the products are
> $$
> \begin{aligned}
> H(0,t)&=
> \begin{cases}
> A(2t)B(0),&t\le1/2,\\
> A(1)B(2t-1),&t\ge1/2,
> \end{cases}
> \\
> H(1,t)&=
> \begin{cases}
> A(0)B(2t),&t\le1/2,\\
> A(2t-1)B(1),&t\ge1/2.
> \end{cases}
> \end{aligned}
> $$
> At the midpoint the two branches in each expression agree at $I$. Substituting the endpoint values gives $H(0,t)=(A\cdot B)(t)$ and $H(1,t)=(B\cdot A)(t)$. Consequently
> $$
> [A][B]=[A\cdot B]=[B\cdot A]=[B][A].
> $$
> The loops were arbitrary, so $\pi_1(G)$ is commutative.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Fundamental Groups|Fundamental Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components#Topological Groups and the Identity Path Component|Topological Groups and the Identity Path Component]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep189 - Multiplicativity of the Path Extension|Rep189]] — A concatenation with a translated second path relates path composition to multiplication in the group.
- [[06 - Representation Theory/Exercises/Exercise Rep244 - The Nontrivial Loop in SO(n)|Rep244]] — For $\mathrm{SO}(n)$ with $n\ge3$, adding winding vectors gives a concrete description of this commutative group.

## Notes

- **Source and proof.** Hall supplies the outline. The independent construction uses only the identity and continuity of multiplication, so it applies to the fundamental group at the identity of any topological group.
- **Midpoint check.** Since $p(t)+q(t)=2t$, the intermediate loop $H(1/2,t)$ is $A(t)B(t)$. This proves that the pointwise product also represents $[A][B]$ without interchanging any matrix factors.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
