---
title: "Exercise Rep207: Maximal Commutative Subalgebras of the Heisenberg Algebra"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - cartan-subalgebras
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 1, printed p. 193, PDF p. 200"
source_refs:
  - "S10/ch-7/sec-8/ex-1"
created: 2026-12-26
---

# Exercise Rep207: Maximal Commutative Subalgebras of the Heisenberg Algebra

## Problem Statement

> [!question] Original Chapter 7, Exercise 1
> Let $\mathfrak h_{\mathbb C}$ denote the complexification of the Lie algebra of the Heisenberg group, namely the space of all complex $3\times3$ upper triangular matrices with zeros on the diagonal.
>
> (a) Show the maximal commutative subalgebras of $\mathfrak h_{\mathbb C}$ are precisely the two-dimensional subalgebras of $\mathfrak h_{\mathbb C}$ that contain the center of $\mathfrak h_{\mathbb C}$.
>
> (b) Show that $\mathfrak h_{\mathbb C}$ does not have any Cartan subalgebras (in the sense of Definition 7.10).

> [!info] The Heisenberg basis and Hall's Cartan conditions
> The real Heisenberg algebra consists of strictly upper triangular real $3\times3$ matrices [S10, §3.4, Proposition 3.26, (3.10), printed p. 59, PDF p. 71]. Hall uses the matrix units $X=E_{12}$, $Y=E_{23}$ and $Z=E_{13}$ in the proof of Theorem 4.36 [S10, §4.8, (4.18), printed p. 105, PDF p. 116]. They form a complex basis after complexification.
>
> Definition 7.10 starts with a complex semisimple Lie algebra $\mathfrak g$. A complex subspace $\mathfrak a$ is Cartan if its elements commute, every element of $\mathfrak g$ commuting with all of $\mathfrak a$ belongs to $\mathfrak a$, and $\operatorname{ad}_A$ on $\mathfrak g$ is diagonalizable for every $A\in\mathfrak a$. The first two conditions together mean maximal commutativity. Hall explicitly applies the three conditions to other Lie algebras in the discussion following the definition [S10, §7.2, printed pp. 174–175, PDF pp. 181–182].

## Hints

> [!hint]- Hint 1
> Compute the bracket of two general elements in the basis $X,Y,Z$. Which coordinate has no effect on the bracket?

> [!hint]- Hint 2
> Adjoining a central vector preserves commutativity. Once a commutative subalgebra contains a noncentral vector $A$, compute the entire centralizer of $A$.

> [!hint]- Hint 3
> Where does $\operatorname{ad}_A$ take its values? What happens when it is applied a second time?

## Solution

> [!success]- Solution
> ### Approach
> A determinant in two coordinates detects commutativity. It determines the centralizer of every noncentral element and shows why the adjoint action on the full algebra obstructs the Cartan condition.
>
> ### Proof
> **(a) Classification of the maximal commutative subalgebras.** Of the nine products of $X,Y,Z$, only $XY=Z$ is nonzero. For
> $$
> A=aX+bY+cZ,\qquad B=uX+vY+wZ
> $$
> this gives
> $$
> [A,B]=(av-bu)Z.
> $$
> Taking $B=X$ and $B=Y$ shows that a central $A$ must have $a=b=0$. Conversely every multiple of $Z$ is central. Thus the center is $\mathfrak z=\mathbb C Z$.
>
> If $A$ is noncentral then $(a,b)\ne(0,0)$, so $av-bu=0$ precisely when $(u,v)$ is proportional to $(a,b)$. Hence
> $$
> C_{\mathfrak h_{\mathbb C}}(A)=\mathbb C A\oplus\mathfrak z.
> $$
> This plane is commutative since $Z$ is central. It is maximal because any larger commutative subalgebra containing it would still lie in the centralizer of $A$.
>
> Every maximal commutative subalgebra contains a noncentral $A$, since a subalgebra contained in $\mathfrak z$ could be enlarged to $\mathbb C X\oplus\mathfrak z$. It lies in the commutative centralizer of $A$ and therefore equals it by maximality. Conversely, every two-dimensional subalgebra containing $\mathfrak z$ has a basis $A,Z$ with $A$ noncentral, and so is exactly such a maximal commutative plane.
>
> **(b) Failure of the diagonalizability condition.** For every $A$ the image of $\operatorname{ad}_A$ lies in $\mathfrak z$ and $\operatorname{ad}_A$ kills $\mathfrak z$. Thus $(\operatorname{ad}_A)^2=0$. A diagonalizable operator whose square is zero vanishes, since each diagonal entry in an eigenbasis has square zero. This forces $A$ to be central. Every plane in (a) contains a noncentral element, so none satisfies all three conditions of Definition 7.10.

## Related Concepts

- [[01 - Group Theory/Concepts/Heisenberg Group#Commutators, Center, and Quotient|Heisenberg Group]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Subalgebras and Ideals|Subalgebras and Ideals]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Cartan Subalgebra|Cartan Subalgebra]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Diagonalization|Diagonalization]]

## Related Exercises

- [[01 - Group Theory/Exercises/Exercise G379 - Center and Central Quotient of the Heisenberg Group|G379]] — The group commutator uses the same determinant in the two noncentral coordinates.
- [[06 - Representation Theory/Exercises/Exercise Rep193 - Generating the Heisenberg Group from a Plane|Rep193]] — The plane spanned by $X,Y$ misses the center and its bracket generates the missing direction.
- [[06 - Representation Theory/Exercises/Exercise Rep208 - A Non-Cartan Line in sl2|Rep208]] — A nonzero nilpotent adjoint operator also obstructs the Cartan condition for a maximal commutative line in a semisimple algebra.
- [[06 - Representation Theory/Exercises/Exercise Rep211 - Vanishing of the Killing Form for Nilpotent Lie Algebras|Rep211]] — In the Heisenberg case every product of two adjoint operators vanishes because each first bracket is central.

## Notes

- **Source and proof.** Hall poses both parts on printed p. 193 / PDF p. 200. The centralizer calculation and the square-zero argument are independent.
- **Scope.** Part (b) uses Hall's three conditions. Under the alternative convention that a Cartan subalgebra is nilpotent and self-normalizing, the full Heisenberg algebra qualifies. Its brackets are central, and its normalizer in itself is the whole algebra.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
