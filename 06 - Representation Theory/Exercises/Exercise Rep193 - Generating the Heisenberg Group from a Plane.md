---
title: "Exercise Rep193: Generating the Heisenberg Group from a Plane"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
  - lie-algebras
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 5, Section 5.11, Exercise 11, printed p. 137, PDF p. 147"
source_refs:
  - "S10/ch-5/sec-11/ex-11"
created: 2026-12-26
---

# Exercise Rep193: Generating the Heisenberg Group from a Plane

## Problem Statement

> [!question] Original Chapter 5, Exercise 11
> Consider the Lie algebra $\mathfrak h$ of the Heisenberg group $H$, as computed in Proposition 3.26. Let $X$, $Y$, and $Z$ be the basis elements for $\mathfrak h$ in (4.18), which satisfy $[X,Y]=Z$ and $[X,Z]=[Y,Z]=0$. Let $V$ be the subspace of $\mathfrak h$ spanned by $X$ and $Y$ (which is *not* a subalgebra of $\mathfrak h$) and let $K$ denote the subgroup of $H$ consisting of products of exponential of elements of $V$. Show that $K=H$ and, thus, that the Lie algebra of $K$ is not equal to $V$.

> [!info] Coordinates and the two inputs to the printed hint
> The Lie algebra $\mathfrak h$ consists of all real strictly upper triangular $3\times3$ matrices [S10, §3.4, Proposition 3.26, printed p. 59, PDF p. 71]. The basis in the proof of Theorem 4.36 is $X=E_{12}$, $Y=E_{23}$, $Z=E_{13}$, where $E_{ij}$ denotes a matrix unit [S10, §4.8, (4.18), printed p. 105, PDF p. 116].
>
> Theorem 5.1 gives $e^Ae^B=e^{A+B+[A,B]/2}$ for complex square matrices of the same size when $[A,[A,B]]=[B,[A,B]]=0$ [S10, §5.2, printed p. 111, PDF p. 121]. Chapter 3, Exercise 18 asks for the bijectivity of $\exp:\mathfrak h\to H$ [S10, §3.9, printed p. 75, PDF p. 87]. Its surjectivity will also follow from the formula below.

## Hints

> [!hint]- Hint 1
> Which direction is missing from $V$? Compare the products $e^{sX}e^{tY}$ and $e^{tY}e^{sX}$.

> [!hint]- Printed hint
> Use Theorem 5.1 and the surjectivity of the exponential map for $H$ (Exercise 18 in Chapter 3).

> [!hint]- Hint 2
> Multiply the first product by the inverse of the second. The two exponents have the same $X,Y$ components and opposite central components.

## Solution

> [!success]- Solution
> ### Approach
> Produce an arbitrary central exponential by a group commutator. Multiply it by a single exponential from the given plane to reach every element of $H$.
>
> ### Proof
> Since $X,Y$ have bracket $Z$ and $Z$ commutes with both, Theorem 5.1 applies to each ordering. For $s,t\in\mathbb R$ put $U=sX+tY$. Then
> $$
> e^{sX}e^{tY}=e^{U+stZ/2},
> \qquad
> e^{tY}e^{sX}=e^{U-stZ/2}.
> $$
> The two exponents on the right commute because $[U,Z]=0$. Taking their difference gives
> $$
> e^{sX}e^{tY}e^{-sX}e^{-tY}
> =e^{U+stZ/2}e^{-U+stZ/2}=e^{stZ}.
> $$
> Each factor on the left is an exponential from $V$. Taking $s=c$ and $t=1$ puts $e^{cZ}$ in $K$ for every real $c$.
>
> Now every element of $H$ has the form $I+aX+bY+dZ$ for real $a,b,d$ [S10, §1.2.6, (1.13), printed pp. 11–12, PDF pp. 23–24]. Among the products of two basis matrices only $XY=Z$ is nonzero. Thus $(aX+bY+cZ)^2=abZ$ and the cube vanishes, giving
> $$
> e^{aX+bY+cZ}=I+aX+bY+(c+ab/2)Z.
> $$
> Choose $c=d-ab/2$. Since $Z$ commutes with $aX+bY$, we obtain
> $$
> I+aX+bY+dZ=e^{aX+bY}e^{cZ}\in K.
> $$
> This proves $H\subseteq K$. The reverse inclusion holds because all generators lie in $H$. Therefore $\operatorname{Lie}(K)=\mathfrak h$, which contains $Z\notin V$.

## Related Concepts

- [[01 - Group Theory/Concepts/Heisenberg Group#Commutators, Center, and Quotient|Heisenberg Group]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Subalgebras and Ideals|Subalgebras and Ideals]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]]

## Related Exercises

- [[01 - Group Theory/Exercises/Exercise G379 - Center and Central Quotient of the Heisenberg Group|G379]] — The commutator in group coordinates gives the same central displacement $st$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA687 - The Heisenberg Exponential is Bijective|LA687]] — This is the exercise in Hall's hint and also proves uniqueness of the logarithm.
- [[06 - Representation Theory/Exercises/Exercise Rep192 - Closed Subgroups from Heisenberg Subalgebras|Rep192]] — A Lie subalgebra absorbs the bracket correction that leaves the plane $V$ here.

## Notes

- **Source and proof.** Hall gives the problem and hint on printed p. 137 / PDF p. 147. The independent derivation uses Theorem 5.1 and verifies the required surjectivity directly.
- **Single exponential versus products.** The image $\exp(V)$ satisfies $d=ab/2$, so it misses $I+Z$. The four factors in the commutator with $s=t=1$ give precisely $I+Z$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 5|Hall Chapter 5]]
