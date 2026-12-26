---
title: "Exercise Rep217: Root Strings and Their Maximum Length"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - root-systems
  - root-strings
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 8, Section 8.12, Exercise 1, printed p. 238, PDF p. 245"
source_refs:
  - "S10/ch-8/sec-12/ex-1"
created: 2026-12-26
---

# Exercise Rep217: Root Strings and Their Maximum Length

## Problem Statement

> [!question] Original Chapter 8, Exercise 1
> (a) Suppose that $\alpha$ and $\beta$ are linearly independent elements of $R$ and that for some positive integer $k$, the vector $\alpha+k\beta$ belongs to $R$. Show that $\alpha+l\beta$ also belongs to $R$ for all integers $l$ with $0<l<k$.
>
> (b) A collection of roots of the form $\alpha,\alpha+\beta,\ldots,\alpha+k\beta$ for which neither $\alpha-\beta$ nor $\alpha+(k+1)\beta$ is a root is called a **root string**. What is the maximum number of roots that can occur in a root string?

> [!info] Root systems and the angle criterion
> In §8.12, $(E,R)$ is a root system with Weyl group $W$. The fixed base $\Delta=\{\alpha_1,\ldots,\alpha_r\}$ determines the positive roots $R^+$ and the open fundamental chamber $C$ [S10, printed p. 238, PDF p. 245].
>
> The finite set $R$ of nonzero vectors spans the real inner product space $E$. The only roots proportional to a root $y$ are $\pm y$. For roots $x,y$, the integer $2\langle x,y\rangle/\lVert y\rVert^2$ is the coefficient of $y$ subtracted from $x$ by the reflection $s_y$, which preserves $R$ [S10, §8.1, Definition 8.1, printed p. 198, PDF p. 205].
>
> For two independent roots at an obtuse angle their sum is a root. At an acute angle both differences are roots [S10, §8.1, Corollary 8.7, printed p. 201, PDF p. 208]. In the rank-two system $G_2$ successive root directions differ by $\pi/6$, and the lengths alternate in the ratio $1:\sqrt3$ [S10, §8.2, discussion and Proposition 8.8 with its proof, printed pp. 202–203, PDF pp. 209–210].

## Hints

> [!hint]- Printed hint for (a)
> If $F=\operatorname{span}(\alpha,\beta)$, then $R\cap F$ is a rank-two root system in $F$.

> [!hint]- Hint 1
> If a term is missing, look at the last root before a gap and the first root after it. What sign must each inner product with $\beta$ have?

> [!hint]- Hint 2
> The integer $2\langle x,\beta\rangle/\lVert\beta\rVert^2$ increases by two at each step. Bound it by multiplying by the corresponding integer with $x$ and $\beta$ interchanged. In $G_2$, take a short step along a line through two long roots.

## Solution

> [!success]- Solution
> ### Approach
> Along the line of the string, the inner product with $\beta$ increases strictly. The angle criterion rules out a gap, and the integrality condition bounds the distance between the endpoints.
>
> ### Proof
> **(a) Reduction to a plane.** Put $F=\operatorname{span}(\alpha,\beta)$. The roots in $F$ span it, and each $s_y$ with $y\in R\cap F$ preserves $F$ because $s_yx-x$ is a multiple of $y$. Thus these reflections preserve $R\cap F$. Finiteness, the restriction on proportional roots and integrality pass to this subset, proving the printed hint.
>
> Write $x_j=\alpha+j\beta$. All the $x_j$ are independent of $\beta$. If there is a gap, choose consecutive indices $i<j$ in the ordered set $\{t\in\{0,\ldots,k\}:x_t\in R\}$ with $j-i\ge2$. Since $x_i+\beta$ is missing, Corollary 8.7 implies $\langle x_i,\beta\rangle\ge0$. Since $x_j-\beta$ is missing, it also implies $\langle x_j,\beta\rangle\le0$. This contradicts
> $$
> \langle x_j,\beta\rangle-\langle x_i,\beta\rangle
> =(j-i)\lVert\beta\rVert^2>0.
> $$
> As $0$ and $k$ both occur, every intervening index occurs.
>
> **(b) Upper bound.** Keep $\beta\in R$ as in (a). For any root $x$ independent of $\beta$ the two integers
> $$
> m(x)=\frac{2\langle x,\beta\rangle}{\lVert\beta\rVert^2},
> \qquad n(x)=\frac{2\langle x,\beta\rangle}{\lVert x\rVert^2}
> $$
> satisfy $0\le m(x)n(x)<4$ by strict Cauchy–Schwarz. They vanish together, and otherwise $|n(x)|\ge1$, so $|m(x)|\le3$. Now $m(x_k)-m(x_0)=2k\le6$. The number of roots is $k+1\le4$. Even if proportional starting roots are allowed, $\alpha=\pm\beta$ gives $\alpha+\beta=2\beta$ or $0$, neither a root.
>
> **Attainment.** Orient $G_2$ with the short root $\beta=(1,0)$ and take the long root $\alpha=(-3/2,\sqrt3/2)$. The successive points are
> $$
> \left(-\tfrac32,\tfrac{\sqrt3}{2}\right),\quad
> \left(-\tfrac12,\tfrac{\sqrt3}{2}\right),\quad
> \left(\tfrac12,\tfrac{\sqrt3}{2}\right),\quad
> \left(\tfrac32,\tfrac{\sqrt3}{2}\right).
> $$
> Their angles are $5\pi/6,2\pi/3,\pi/3,\pi/6$ and their lengths are $\sqrt3,1,1,\sqrt3$, as required in $G_2$. The values of $m$ run from $-3$ to $3$ in steps of two. A neighbor beyond either endpoint would have $|m|=5$. Thus this is a full string, and the maximum is **four roots**.

## Related Concepts

- [[06 - Representation Theory/Concepts/Root Systems|Root Systems]]
- [[06 - Representation Theory/Concepts/Root Systems#Cartan Matrix|Cartan Matrix]]
- [[06 - Representation Theory/Concepts/Root Systems#Exceptional Root Systems|Exceptional Root Systems]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces#Theorems|Cauchy–Schwarz Inequality]]
- [[04 - Linear Algebra and Modules/Concepts/Subspaces|Subspaces]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep197 - The Six Roots of sl3|Rep197]] — The two simple roots of $A_2$ and their sum give a two-term string starting at one simple root and stepping by the other.
- [[06 - Representation Theory/Exercises/Exercise Rep213 - Simplicity of Complex so5|Rep213]] — Its $B_2$ root list contains the three-term string $e_1-e_2,e_1,e_1+e_2$.
- [[01 - Group Theory/Exercises/Exercise G384 - Negation in Rank-Two Weyl Groups|G384]] — The same rank-two classification determines the rotations generated by the root reflections.

## Notes

- **Source and proof.** Hall supplies the plane reduction as a hint. The argument excluding gaps, the endpoint bound and the coordinates realizing equality are independent derivations using the cited root data.
- **Counting convention.** The longest string has three steps and four terms. The endpoint conditions in (b) ensure that the string cannot be extended in either direction.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 8|Hall Chapter 8]]
