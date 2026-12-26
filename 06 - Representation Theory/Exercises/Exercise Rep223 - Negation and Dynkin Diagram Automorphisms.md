---
title: "Exercise Rep223: Negation and Dynkin Diagram Automorphisms"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - root-systems
  - weyl-group
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 8, Section 8.12, Exercise 10, printed p. 239, PDF p. 246"
source_refs:
  - "S10/ch-8/sec-12/ex-10"
created: 2026-12-26
---

# Exercise Rep223: Negation and Dynkin Diagram Automorphisms

## Problem Statement

> [!question] Original Chapter 8, Exercise 10
> Show that if $-I$ is not in the Weyl of $R$, the Dynkin diagram of $R$ must have a nontrivial automorphism.

> [!warning] Source issue — missing word
> Hall prints “the Weyl of $R$.” Read this as “the Weyl group of $R$,” denoted by $W$ in the hint and the opening conventions of §8.12 [S10, printed pp. 238–239, PDF pp. 245–246].

> [!info] From a chamber to its base
> Let $(E,R)$ be a root system. The reflections in the root hyperplanes generate $W\subseteq O(E)$ and permute $R$ [S10, §8.1, Definitions 8.1–8.2, printed p. 198, PDF p. 205]. A base $\Delta$ is a vector space basis of roots in which each root has integral coefficients of one weak sign. Its open fundamental chamber is
> $$
> C=C_\Delta=\{H\in E:\langle\alpha,H\rangle>0\text{ for all }\alpha\in\Delta\}.
> $$
> Each component of the complement of the root hyperplanes is the open fundamental chamber of a unique base [S10, §8.4, Definitions 8.12 and 8.20, Proposition 8.21, printed pp. 206, 210–211, PDF pp. 213, 217–218]. Proposition 8.23 says that $W$ acts transitively on these chambers [S10, §8.5, printed p. 213, PDF p. 220].
>
> The vertices of the Dynkin diagram correspond to $\Delta$. The angles between simple roots determine the edge multiplicities. An arrow between roots of unequal lengths points toward the shorter root. A diagram automorphism permutes vertices preserving both multiplicities and arrows [S10, §8.6, Definition 8.31 and the following discussion, printed pp. 216–217, PDF pp. 223–224].

## Hints

> [!hint]- Hint 1
> Which base has $-C$ as its open fundamental chamber?

> [!hint]- Printed hint
> By Proposition 8.23, there exists an element $w$ of $W$ mapping $-C$ to $C$. Consider the map $H\mapsto -w\cdot H$, which maps $C$ to itself.

> [!hint]- Hint 2
> For an orthogonal map $T$ preserving $R$, compare $TC_\Delta$ with $C_{T\Delta}$. What would fixing every vertex tell you about $T$ on $E$?

## Solution

> [!success]- Solution
> ### Approach
> Compose negation with a Weyl element that brings the opposite chamber back to $C$. The resulting map must permute the simple roots. The hypothesis rules out the identity permutation.
>
> ### Proof
> Since $s_\alpha\alpha=-\alpha$, negation preserves $R$. Replacing $\Delta$ by $-\Delta$ reverses the signs of all expansion coefficients, so $-\Delta$ is a base and $C_{-\Delta}=-C$. By Proposition 8.23 choose $w\in W$ with $w(-C)=C$. Then $T=-w$ is orthogonal, $T(R)=R$ and $TC=C$.
>
> Applying $T$ to the expansions of all roots in $\Delta$ shows that $T\Delta$ is a base with the same coefficient condition. For $H\in E$,
> $$
> H\in C_\Delta
> \iff \langle T\alpha,TH\rangle>0\quad(\alpha\in\Delta)
> \iff TH\in C_{T\Delta}.
> $$
> Consequently $C_{T\Delta}=TC_\Delta=C_\Delta$. Uniqueness in Proposition 8.21 gives $T\Delta=\Delta$. The induced permutation preserves all angles and lengths, hence all edges and their directions.
>
> If this permutation were trivial, $T$ would fix each member of the basis $\Delta$. This forces $T=I$ on $E$ and $w=-I\in W$, contrary to the hypothesis. Thus the diagram automorphism is nontrivial.

## Related Concepts

- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[06 - Representation Theory/Concepts/Root Systems#Simple Roots and Positive Roots|Simple Roots and Positive Roots]]
- [[06 - Representation Theory/Concepts/Root Systems#Dynkin Diagrams|Dynkin Diagrams]]
- [[01 - Group Theory/Concepts/Group Actions#Stabilizers|Stabilizers]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep204 - Dominant Representatives and Negation of sl3 Weights|Rep204]] — For type $A_2$, reversing the three coordinates and then negating swaps the two simple roots.
- [[01 - Group Theory/Exercises/Exercise G382 - Even Signed Permutations as the Weyl Group of Type D|G382]] — In type $D_4$ the four simultaneous sign changes realize $-I$ inside the Weyl group.
- [[01 - Group Theory/Exercises/Exercise G386 - Automorphisms of the Classical and Exceptional Dynkin Diagrams|G386]] — The diagram of $D_4$ has six automorphisms, which together with G382 disproves the converse.

## Notes

- **Source and proof.** Hall supplies the question and the choice of $-w$. The proof is an independent derivation using the chamber correspondence and transitivity cited above.
- **Scope.** The argument works for reducible systems too. It needs no classification of root systems.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 8|Hall Chapter 8]]
