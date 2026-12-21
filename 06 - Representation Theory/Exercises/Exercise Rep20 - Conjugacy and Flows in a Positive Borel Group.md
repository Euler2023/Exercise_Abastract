---
title: "Exercise Rep20: Conjugacy and Flows in a Positive Borel Group"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - conjugacy-classes
  - one-parameter-groups
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 5, Ex. 5.6, printed p. 285, PDF p. 297"
created: 2026-08-24
---

# Exercise Rep20: Conjugacy and Flows in a Positive Borel Group

## Problem Statement

> [!question] Exercise 5.6
> Let $G$ be the subgroup of $GL_2$ of matrices
>
> $$
> \begin{pmatrix}x&y\\0&x^{-1}\end{pmatrix}
> $$
>
> with $x>0$ and $y$ arbitrary. Determine the conjugacy classes in $G$, and the matrices $A$ such that $e^{tA}$ is a one-parameter group in $G$.

> [!info] Why the title says “positive Borel group”
> The [[06 - Representation Theory/Concepts/Borel Subgroups#Why positive?|standard Borel subgroup]] $B$ of $SL_2$ preserves the line spanned by $e_1$. Its real points allow any $x\ne0$ [S2, Ch. XIII, §8, printed p. 537, PDF p. 552]. Artin's condition $x>0$ selects the identity component $B(\mathbb R)^\circ$ in the usual real topology. The vault uses “positive” in the title to describe this restriction.

## Hints

> [!hint]- Hint 1
> Conjugate $(x,y)$ by $(a,b)$ and track the first diagonal entry.

> [!hint]- Hint 2
> Differentiate the condition that the two diagonal entries are reciprocal.

## Solution

> [!success]- Solution
> ### Approach
> Separate the unipotent slice where conjugation preserves a sign, then use even and odd powers of the generator to recover the flows.
>
> ### Proof
> Write a matrix as $(x,y)$. A direct multiplication gives
>
> $$
> (a,b)(x,y)(a,b)^{-1}
> =\bigl(x,\ a^2y+ab(x^{-1}-x)\bigr).
> $$
>
> Thus $x$ is a conjugacy invariant. If $x\ne1$, then $x^{-1}-x\ne0$, and varying $b$ makes the second coordinate arbitrary. Hence for each fixed $x\ne1$, all matrices $(x,y)$ form one conjugacy class.
>
> If $x=1$, conjugation sends $y$ to $a^2y$. The factor is positive, and any two nonzero $y,y'$ of the same sign are related by $a=\sqrt{y'/y}$. Thus the classes on this slice are
>
> $$
> \{(1,0)\},
> \qquad
> \{(1,y):y>0\},
> \qquad
> \{(1,y):y<0\}.
> $$
>
> For a path $e^{tA}=(x(t),y(t))$ the lower left entry is zero. Since $x(0)=1$, the derivative of $x(t)^{-1}$ at zero is $-x'(0)$. Thus the generators must have the form
>
> $$
> A=
> \begin{pmatrix}a&b\\0&-a\end{pmatrix},
> \qquad a,b\in\mathbb R.
> $$
>
> Conversely $A^2=a^2 I$. For $a\ne0$, summing the even and odd powers separately gives $\cosh(at)I+\sinh(at)A/a$. For $a=0$, the series stops at $I+tA$. Thus
>
> $$
> e^{tA}=
> \begin{cases}
> \begin{pmatrix}
> e^{at}&\dfrac{b}{a}\sinh(at)\\
> 0&e^{-at}
> \end{pmatrix},&a\ne0,\\
> \begin{pmatrix}1&bt\\0&1\end{pmatrix},&a=0,
> \end{cases}
> $$
>
> which always belongs to $G$.
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Borel Subgroups|Borel Subgroups]]
- [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|Conjugacy Classes, Centralizers, and the Class Equation]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep19 - One-Parameter Groups of the Positive Affine Group|Rep19]] — The action on projective coordinates gives the positive affine group via $(x,y)\mapsto(x^2,xy)$.
- [[06 - Representation Theory/Exercises/Exercise Rep21 - One-Parameter Groups of Upper Triangular Matrices|Rep21]] — Dropping the determinant constraint allows arbitrary triangular generators.
- [[06 - Representation Theory/Exercises/Exercise Rep43 - Topological Structure of SL2R|Rep43]] — The ray stabilizer in the decomposition of $\mathrm{SL}_2(\mathbb R)$ is the positive triangular group studied here.

## Notes

- The sign of $y$ becomes invariant only on the unipotent slice $x=1$.
- In the projective chart $[z:1]$, the action is $z\mapsto x^2z+xy$. Each transformation $z\mapsto uz+v$ with $u>0$ comes from the unique $x=\sqrt u$, $y=v/x$, giving the group isomorphism in Rep19's coordinates.
- **Source status:** The matrix form and Ex. 5.6 were visually checked at [S1, Ch. 9, §9.5, printed p. 285, PDF p. 297]. The conjugation formula and exponential classification are independent.
