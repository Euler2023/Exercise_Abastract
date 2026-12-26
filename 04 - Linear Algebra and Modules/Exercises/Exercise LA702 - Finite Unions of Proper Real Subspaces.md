---
title: "Exercise LA702: Finite Unions of Proper Real Subspaces"
topic: linear-algebra
difficulty: beginner
status: not-started
tags:
  - exercise
  - linear-algebra
  - subspaces
  - inner-products
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 8, Section 8.12, Exercise 2, printed p. 238, PDF p. 245"
source_refs:
  - "S10/ch-8/sec-12/ex-2"
created: 2026-12-26
---

# Exercise LA702: Finite Unions of Proper Real Subspaces

## Problem Statement

> [!question] Original Chapter 8, Exercise 2
> Let $E$ be a finite-dimensional real inner product space and let $V_1,\ldots,V_k$ be subspaces of $E$ of codimension at least one. Show that the union of the $V_k$’s is not all of $E$.

> [!warning] Source wording
> Hall uses “the $V_k$’s” for the entire family. The printed hint also omits “of” after “union” [S10, §8.12, printed p. 238, PDF p. 245]. Read the union as $\bigcup_{j=1}^k V_j$ in both places.

## Hints

> [!hint]- Printed hint
> Show by induction on $k$ that the complement of the union the $V_k$’s is a *nonempty* open subset of $E$.

> [!hint]- Hint 1
> Use an orthonormal basis adapted to a single proper subspace to prove that its complement is open.

> [!hint]- Hint 2
> Inside a ball avoiding the first $k-1$ subspaces, what can you do if its center belongs to $V_k$? Move a short distance in a direction outside $V_k$.

## Solution

> [!success]- Solution
> ### Approach
> Keep a nonempty open set of possible choices after each step. Openness leaves room to move a point off the next subspace without losing any earlier avoidance condition.
>
> ### Proof
> **A single subspace.** Let $V$ have dimension $d< n=\dim E$. Extend a basis of $V$ to a basis of $E$ and apply Gram–Schmidt in that order. The first $d$ orthonormal vectors still span $V$, so for the resulting orthonormal basis $e_1,\ldots,e_n$ we have
> $$
> V=\{x\in E:\langle x,e_j\rangle=0\text{ for }d<j\le n\}.
> $$
> Each coordinate is continuous since Cauchy–Schwarz gives $|\langle x-y,e_j\rangle|\le\|x-y\|$. Hence $V$ is closed and $E\setminus V$ is open.
>
> **Induction inside an open set.** Start with any nonempty open set $U_0\subseteq E$. Define $U_j=U_{j-1}\setminus V_j$ for $1\le j\le k$. Assume $U_{j-1}$ is nonempty and open. Then $U_j$ is open by the preceding calculation.
>
> Choose $x\in U_{j-1}$ and $\rho>0$ with the open ball $B(x,\rho)\subseteq U_{j-1}$. If $x\notin V_j$, we have $x\in U_j$. Otherwise choose $y\in E\setminus V_j$, possible since $V_j$ is proper. Then $y\ne0$ and
> $$
> z=x+\frac{\rho}{2\|y\|}y
> $$
> lies in $B(x,\rho)$. If $z$ belonged to $V_j$, the difference $z-x$ would put the nonzero scalar multiple $\rho y/(2\|y\|)$ in $V_j$, forcing $y\in V_j$. Thus $z\in U_j$.
>
> The induction proves $U_k\ne\varnothing$. Taking $U_0=E$ proves the claim and the assertion of the hint. Since the argument works in every nonempty open $U_0$, the complement is also dense in $E$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Subspaces|Subspaces]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces#Orthogonal Complement|Orthogonal Complement]]
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA101 - An Infinite Field Vector Space Is Not a Finite Union of Proper Subspaces|LA101]] — Artin's version uses an affine line to prove noncoverage over any infinite field without a topology.
- [[02 - Ring Theory/Exercises/Exercise R444 - Avoiding Hyperplanes and Local Ideal Squares|R444]] — Part (a) avoids finitely many forbidden hyperplanes by taking the product of their defining linear functionals.

## Notes

- **Source and proof.** Hall gives the question and induction hint on printed p. 238 / PDF p. 245. The independent proof uses Gram–Schmidt and Cauchy–Schwarz and strengthens the conclusion to density.
- **Use in the chapter.** For each root $\alpha$, the hyperplane $\alpha^\perp$ is proper. Choosing $H$ outside all these hyperplanes makes $H^\perp$ contain no roots, as in the proof of Proposition 8.14 [S10, §8.4, printed pp. 206–207, PDF pp. 213–214]. The proof of Proposition 8.29 uses the stronger fact that every neighborhood contains such a point $H$ [S10, §8.5, printed pp. 215–216, PDF pp. 222–223].
- **Finite-field comparison.** In $\mathbb F_2^2$ the three lines spanned by $(1,0),(0,1),(1,1)$ cover the space. Each contains zero and exactly one of the three nonzero vectors.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 8|Hall Chapter 8]]
