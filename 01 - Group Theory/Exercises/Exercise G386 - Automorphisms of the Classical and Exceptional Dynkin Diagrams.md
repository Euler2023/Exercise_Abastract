---
title: "Exercise G386: Automorphisms of the Classical and Exceptional Dynkin Diagrams"
topic: group-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - group-theory
  - permutations
  - root-systems
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 8, Section 8.12, Exercise 14, printed p. 240, PDF p. 247"
source_refs:
  - "S10/ch-8/sec-12/ex-14"
created: 2026-12-26
---

# Exercise G386: Automorphisms of the Classical and Exceptional Dynkin Diagrams

## Problem Statement

> [!question] Original Chapter 8, Exercise 14
> Determine which of the Dynkin diagrams in Figures 8.22 and 8.23 have a nontrivial automorphism. Show that only the Dynkin diagram of $D_4$ has an automorphism group with more than two elements.

> [!info] What must be preserved?
> Hall's vertices stand for simple roots. The number of edges between two vertices records the angle, and an arrow points from the longer root to the shorter one. An automorphism is a permutation of the vertices preserving the number of edges between every pair and the direction of each arrow. Parallel edges have no separate labels [S10, §8.6, Definition 8.31 and the discussion of isomorphism, printed pp. 216–217, PDF pp. 223–224].

### Source Figures

Figure 8.22 shows the classical families [S10, §8.10.5, printed p. 235, PDF p. 242, direct crop]. The unnumbered discussion spanning printed pp. 235–236 / PDF pp. 242–243 identifies $A_1,B_1,C_1$, identifies $B_2$ with $C_2$ and $D_3$ with $A_3$, and treats $D_2$ as disconnected. There is no $D_1$ diagram.

![[Attachments/hall-lie-groups-2e-ch08-fig-8.22.png|580]]

Figure 8.23 shows the five exceptional diagrams [S10, §8.11, printed p. 236, PDF p. 243, direct crop].

![[Attachments/hall-lie-groups-2e-ch08-fig-8.23.png|580]]

## Hints

> [!hint]- Hint 1
> On a path, choose the image of one endpoint. How much freedom remains? Check whether reversal respects a multiple edge and its arrow.

> [!hint]- Hint 2
> In a tree with one vertex of degree three, that vertex is fixed. Count the edges from it to each leaf. Which arms can be permuted?

## Solution

> [!success]- Solution
> ### Approach
> First classify symmetries of the underlying paths and trees. Then enforce the extra conditions on edge multiplicities and directions.
>
> ### Proof
> **Paths.** An automorphism preserves adjacency and hence distances, since it and its inverse take paths to paths of the same length. A path with at least two vertices has two endpoints. Once the image of one endpoint is chosen, the image of each other vertex is determined by its distance from that endpoint. The only candidates are the identity and reversal.
>
> - For $A_n$ with $n\ge2$, reversal preserves every single edge. The automorphism group is cyclic of order two. For $A_1=B_1=C_1$ there is just one vertex.
> - For $B_n$ and $C_n$ with $n\ge3$, reversal moves the unique double edge to a single edge. For $n=2$ reversal interchanges the head and tail of the arrow. The two drawings for $B_2$ and $C_2$ are isomorphic to one another, but neither admits a nonidentity self-map preserving its arrow.
> - For $F_4$ reversal fixes the middle double edge as an unordered pair and reverses its arrow. For $G_2$ the same obstruction occurs on the triple edge. Both automorphism groups are trivial.
>
> **Trees with one branch vertex.** In each remaining branched diagram, the unique vertex of degree three in the underlying tree is fixed. Removing it gives three paths. An automorphism can permute only arms of equal length, measured in edges from the branch vertex to a leaf. On each arm the distance from the branch vertex determines the image of every vertex. Conversely any permutation of equal-length arms extends by matching vertices at each distance, since all these edges are single. Thus the action on the arms gives the entire group.
>
> - For $D_n$ with $n\ge4$ the lengths are $1,1,n-3$. When $n=4$ all three arms can be permuted, giving $S_3$ of order six. For $n\ge5$ only the two short arms can be exchanged.
> - For $E_6,E_7,E_8$ the lengths are respectively $(1,2,2)$, $(1,2,3)$ and $(1,2,4)$. Only $E_6$ has a nonidentity symmetry, the exchange of its two arms of length two.
>
> **Small $D$ diagrams.** The two isolated vertices of $D_2$ can be interchanged. The three-vertex path $D_3$ has the reversal of $A_3$. Each has an automorphism group of order two.
>
> Consequently the nontrivial groups for the listed families, including Hall's low-rank cases, are
> $$
> \begin{aligned}
> S_3 &\quad\text{for }D_4,\\
> \mathbb Z/2\mathbb Z &\quad\text{for }A_n\ (n\ge2),\ D_n\ (n\ge2,\ n\ne4),\ E_6.
> \end{aligned}
> $$
> Only $D_4$ has more than two automorphisms.

## Related Concepts

- [[01 - Group Theory/Concepts/Group Actions#Stabilizers|Stabilizers]]
- [[01 - Group Theory/Concepts/Symmetric Groups|Symmetric Groups]]
- [[06 - Representation Theory/Concepts/Root Systems#Dynkin Diagrams|Dynkin Diagrams]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep223 - Negation and Dynkin Diagram Automorphisms|Rep223]] — A Weyl element carrying the opposite chamber to the fundamental one yields a nontrivial diagram symmetry when negation lies outside the Weyl group.
- [[01 - Group Theory/Exercises/Exercise G382 - Even Signed Permutations as the Weyl Group of Type D|G382]] — The even sign condition puts negation in the Weyl group of $D_4$ even though its diagram has six symmetries.
- [[01 - Group Theory/Exercises/Exercise G383 - Signed Permutations as the Weyl Groups of Types B and C|G383]] — The two families have the same reflection group despite the opposite arrows in their diagrams.

## Notes

- **Source and proof.** Hall supplies the diagrams. The permutation argument is independent and requires no proof of the classification announced in §8.11.
- **Scope.** The restriction to the displayed families matters. For example, a disjoint union of three copies of $A_1$ also admits all six permutations.
- **Computational check.** For the classical families through rank eight and all five exceptional diagrams, enumeration of vertex permutations preserving the matrix of edge multiplicities and directions gave the orders above. This finite check supplements the general argument.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 8|Hall Chapter 8]]
