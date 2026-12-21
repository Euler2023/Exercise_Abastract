---
title: "Exercise G238: A Rank-Three Free Subgroup of a Rank-Two Free Group"
topic: group-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - group-theory
source: "Michael Artin, Algebra, 2nd ed., Ch. 7, Section 9, Ex. 9.1, printed p. 225, PDF p. 237"
created: 2026-08-27
---

# Exercise G238: A Rank-Three Free Subgroup of a Rank-Two Free Group

## Problem Statement

> [!question] Exercise 9.1
> Let $F$ be the free group on $\{x,y\}$. Prove that the three elements $u=x^2$, $v=y^2$, and $z=xy$ generate a subgroup isomorphic to the free group on $u,v$, and $z$.

## Hints

> [!hint]- Hint 1
> Track the parity of the length of a word. Each of the three generators returns to even parity.

> [!hint]- Hint 2
> Use two vertices and draw an edge marked $x$ and an edge marked $y$ in each direction. Ignore the forward $x$-edge from the even vertex when recording a walk, and give the other three edges distinct names.

## Solution

> [!success]- Solution
> ### Approach
> Decode even words into a free group on three letters and construct a left inverse to the proposed map.
>
> ### Proof
> Use vertices $0,1$ to record parity. For each positive letter $x,y$, draw a directed edge with that label from each vertex to the other vertex. An inverse letter traverses the corresponding incoming edge backwards. Thus a word determines a unique walk from $0$, and every even word gives a loop.
>
> Give the $x$-edges starting at $0,1$ the respective weights $1,U$ and the $y$-edges starting at $0,1$ the respective weights $A,Z$, in the free group $F(U,A,Z)$. Backwards traversals have inverse weights. Cancellation in a word removes an edge and its reverse, so the product of weights depends only on the element represented. Concatenating loops multiplies weights. This defines a homomorphism $D$ on the subgroup of even words, with
> $$
> D(x^2)=U,\qquad D(y^2)=AZ,\qquad D(xy)=Z.
> $$
> Let $f:F(U,V,Z)\to F(x,y)$ send the three letters to $u,v,z$. Postcompose $D$ with the substitution $A\mapsto VZ^{-1}$ fixing $U$ and $Z$. The resulting map sends $u,v,z$ to $U,V,Z$, respectively, so its composite with $f$ is the identity. Thus $f$ is injective and the subgroup it generates is free on the given three elements. $\square$

## Related Concepts

- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[01 - Group Theory/Concepts/Normal Subgroups|Normal Subgroups]]
- [[01 - Group Theory/Concepts/Quotient Groups|Quotient Groups]]

## Related Exercises

- [[01 - Group Theory/Exercises/Exercise G240 - Mapping Properties of Free and Quotient Groups|G240]] — The mapping property extends the substitutions on the free generators to homomorphisms.

## Notes

- **Transcription correction.** Artin prints $v=y^2$ on p. 225 (PDF p. 237). The earlier copy lost the exponent. With $v=y$, one has $u=(zv^{-1})^2$, so that version cannot give a free basis.
- **Source status:** [S1, Ch. 7, §9, Ex. 9.1, printed p. 225, PDF p. 237]; source PDF checked; solution independently derived.

