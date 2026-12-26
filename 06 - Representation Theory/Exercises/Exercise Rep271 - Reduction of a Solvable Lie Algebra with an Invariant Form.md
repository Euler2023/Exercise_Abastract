---
title: "Exercise Rep271: Reduction of a Solvable Lie Algebra with an Invariant Form"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - solvable-lie-algebras
  - invariant-forms
  - central-extensions
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 2, Section 2.10, Exercise 2.11, printed p. 28, PDF p. 51"
source_refs:
  - "S9/ch-2/sec-10/ex-11"
created: 2026-12-26
---

# Exercise Rep271: Reduction of a Solvable Lie Algebra with an Invariant Form

## Problem Statement

> [!question] Original Exercise 2.11
> Let $\mathfrak g$ be a solvable $n$-dimensional Lie algebra with a nondegenerate invariant symmetric bilinear form. Show that either $\mathfrak g$ is an orthogonal direct sum of $(n-1)$-dimensional and $1$-dimensional Lie algebras, or $\mathfrak g$ can be constructed as in Exercise 2.10 from an $(n-2)$-dimensional Lie algebra $\mathfrak g_0$.

> [!info] The construction in Exercise 2.10
> For a finite-dimensional complex Lie algebra $(\mathfrak g_0,[\, ,\, ]_0)$ with nondegenerate symmetric invariant form $B_0$ and a $B_0$-skew derivation $D$, add two vectors $c,d$. Make $c$ central and put
> $$
> [d,x]=Dx,\qquad [x,y]=[x,y]_0+B_0(Dx,y)c\qquad(x,y\in\mathfrak g_0).
> $$
> The added vectors are isotropic, pair to $1$, and are orthogonal to $\mathfrak g_0$. Exercise 2.10 asks for the Lie algebra and form identities [S9, §2.10, printed p. 28, PDF p. 51]. See [[06 - Representation Theory/Exercises/Exercise Rep270 - Double Extension by a Skew Derivation|Rep270]] for the independent verification. Here the task is to recover the data from $\mathfrak g$.

> [!info] Dimension convention
> Work over $\mathbb C$ and take $n\ge1$ as implicit in the dimension reduction. The zero algebra is the terminal case if it is included among solvable algebras. Neither displayed reduction has nonnegative component dimensions at $n=0$.

## Hints

> [!hint]- Printed hint
> Let $\mathfrak i$ be a $1$-dimensional ideal in $\mathfrak g$. Show that $\mathfrak i$ lies in the center (using the fact that coadjoint orbits are even-dimensional). If $\mathfrak i$ is isotropic, consider $\mathfrak i^\perp$ and the Lie algebra $\mathfrak g_0=\mathfrak i^\perp/\mathfrak i$.

> [!hint]- Hint 1
> Find the center directly by taking the orthogonal complement of $[\mathfrak g,\mathfrak g]$. Why is this complement nonzero?

> [!hint]- Hint 2
> If $c$ spans an isotropic central line, start with $B(c,d_0)=1$. Add a multiple of $c$ to $d_0$ to make the new vector isotropic.

> [!hint]- Hint 3
> Take the orthogonal complement $W$ of the resulting plane. Determine the central coefficient of $[x,y]$ for $x,y\in W$ by pairing with $d$.

## Solution

> [!success]- Solution
> ### Approach
> A nonzero solvable Lie algebra with an invariant nondegenerate form has a central line. Split it off when nondegenerate. Otherwise pair it with an isotropic partner and recover the smaller bracket on the quotient of the line's orthogonal complement.
>
> ### Proof
> Write $B$ for the given form. For all $z,x,y$,
> $$
> B(z,[x,y])=B([z,x],y).
> $$
> Thus $Z(\mathfrak g)=[\mathfrak g,\mathfrak g]^\perp$ by nondegeneracy. A nonzero solvable algebra cannot equal its own derived algebra, since its derived series would then stay constant. The dimension of this orthogonal complement is the positive codimension of the derived algebra. Choose $0\ne c\in Z(\mathfrak g)$ and put $\mathfrak i=\mathbb C c$.
>
> This also explains the existence of the line in the printed hint. In fact any one-dimensional ideal is central. For a generator $a$ the map $\operatorname{ad}a$ has rank at most one. The form $B([a,x],y)=B(a,[x,y])$ is alternating and has the same rank as $\operatorname{ad}a$. If nonzero, it restricts to a nonsingular alternating matrix on the span of some two vectors with nonzero pairing, contradicting that rank bound.
>
> **A nonisotropic central vector.** The space $\mathfrak i^\perp$ is an ideal since $B([x,y],c)=B(x,[y,c])=0$ for all $x,y$. If $B(c,c)\ne0$, the line is nondegenerate, and
> $$
> \mathfrak g=\mathfrak i^\perp\oplus\mathfrak i
> $$
> is an orthogonal sum of commuting ideals of dimensions $n-1$ and $1$. Nondegeneracy on the first summand follows because a vector in its radical would be orthogonal to the whole algebra.
>
> **An isotropic central vector.** Suppose $B(c,c)=0$. By nondegeneracy choose $d_0$ with $B(c,d_0)=1$ and put
> $$
> d=d_0-\tfrac12 B(d_0,d_0)c.
> $$
> Then $B(c,d)=1$ and $B(d,d)=0$. The span of $c,d$ is nondegenerate. Set $W=(\mathbb C c+\mathbb C d)^\perp$. Thus
> $$
> \mathfrak g=W\oplus\mathbb C c\oplus\mathbb C d,\qquad
> \mathfrak i^\perp=W\oplus\mathbb C c.
> $$
> The radical of $B$ on $\mathfrak i^\perp$ is $\mathfrak i$. Consequently the quotient $\mathfrak g_0=\mathfrak i^\perp/\mathfrak i$ inherits a nondegenerate symmetric form and the quotient bracket. Invariance descends by evaluating on lifts, since both the bracket modulo $\mathfrak i$ and the pairing are independent of the lifts. The quotient is solvable as a quotient of an ideal of a solvable algebra. Identify its underlying space with $W$ via the quotient map. Its bracket $[x,y]_0$ is the $W$-component of $[x,y]$.
>
> **Recovering the derivation and extension.** For $x\in W$, $[d,x]$ is orthogonal to $c$ by centrality and to $d$ since $B(d,[d,x])=B([d,d],x)=0$. Hence $Dx=[d,x]$ lies in $W$. Jacobi says $\operatorname{ad}d$ is a derivation. It preserves $\mathfrak i^\perp$ and kills $\mathfrak i$, so it induces the derivation $D$ of the quotient. Invariance gives $B(Dx,y)=-B(x,Dy)$.
>
> Finally $[x,y]=[x,y]_0+\omega(x,y)c$ for $x,y\in W$. Pairing with $d$ gives
> $$
> \omega(x,y)=B(d,[x,y])=B([d,x],y)=B(Dx,y).
> $$
> These are exactly the brackets and form of [[06 - Representation Theory/Exercises/Exercise Rep270 - Double Extension by a Skew Derivation|Rep270]] with $\dim\mathfrak g_0=n-2$. Under the chosen identification of $\mathfrak g_0$ with $W$, addition of the three summands is a bijective linear map preserving both bracket and form. This proves the second alternative.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras#Double extension by a skew derivation|Double Extension by a Skew Derivation]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Solvable and Nilpotent|Solvable Lie Algebras]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Important Ideals|The Center and Derived Algebra]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Skew-Symmetric Bilinear Forms|Skew-Symmetric Bilinear Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep270 - Double Extension by a Skew Derivation|Rep270]] — This is the forward construction whose bracket is recovered by pairing with the isotropic partner.
- [[06 - Representation Theory/Exercises/Exercise Rep34 - Complex Lie Algebras of Dimension at Most Three|Rep34]] — The dimension of the derived algebra also controls the low-dimensional classification there.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA727 - Recovering a Symmetrizer and an Isotropic Complement|LA727]] — Adding a vector from an isotropic subspace cancels the unwanted pairing in both constructions.

## Notes

- **Proof status.** Independent reconstruction, including an elementary proof of the centrality suggested in the hint. No result about coadjoint orbits is needed.
- The alternatives can overlap. An abelian plane with a nondegenerate symmetric form admits an orthogonal splitting into two nondegenerate lines and is also a double extension of the zero algebra over $\mathbb C$.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 2|Kac Chapter 2]]
