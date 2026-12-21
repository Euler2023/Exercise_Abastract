---
title: "Exercise Rep184: Direct Sum of Two Nonisomorphic Irreducibles"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 10, printed p. 106, PDF p. 117"
source_refs:
  - "S10/ch-4/sec-9/ex-10"
created: 2026-12-21
---

# Exercise Rep184: Direct Sum of Two Nonisomorphic Irreducibles

## Problem Statement

> [!question] Original Chapter 4, Exercise 10
> Suppose that $V_1$ and $V_2$ are *nonisomorphic* irreducible representations of a group or Lie algebra, and consider the associated representation $V_1\oplus V_2$. Regard $V_1$ and $V_2$ as subspaces of $V_1\oplus V_2$ in the obvious way. Following the outline below, show that $V_1$ and $V_2$ are the only nontrivial invariant subspaces of $V_1\oplus V_2$.
>
> (a) First assume that $U$ is a nontrivial *irreducible* invariant subspace. Let $P_1:V_1\oplus V_2\to V_1$ be the projection onto the first factor and let $P_2$ be the projection onto the second factor. Show that $P_1$ and $P_2$ are intertwining maps. Show that $U=V_1$ or $U=V_2$.
>
> (b) Using Exercise 9, show that $V_1$ and $V_2$ are the only nontrivial invariant subspaces of $V_1\oplus V_2$.

> [!info] Exercise 9 as used in part (b)
> If $M$ is a finite-dimensional representation of a group or Lie algebra, every nonzero invariant subspace $W\subseteq M$ contains a nonzero irreducible invariant subspace $U$. The inclusion $U\subseteq W$ may be equality. Here take $M=V_1\oplus V_2$ [S10, §4.9, Exercise 9, printed p. 106, PDF p. 117].

## Hints

> [!hint]- Hint 1
> Write the direct sum action on a pair of vectors. What can the kernel and image of each $P_i|_U$ be if $U$ is irreducible?

> [!hint]- Hint 2
> If both restrictions are nonzero, compose one with the inverse of the other. Which hypothesis does this contradict?

> [!hint]- Hint 3
> A nonzero invariant subspace $W$ contains an irreducible one by Exercise 9. If $V_1\subseteq W$ and $(v_1,v_2)\in W$, subtract $(v_1,0)$ to isolate the second coordinate.

## Solution

> [!success]- Solution
> ### Approach
> Use the two projections to locate an irreducible subspace in a single summand, then test whether the larger subspace can meet the other summand.
>
> ### Proof
> Work with finite-dimensional representations as in Hall's §4.1, taking irreducible representations to be nonzero. We identify $V_1$ with $V_1\oplus 0$ and $V_2$ with $0\oplus V_2$. Both are nonzero proper invariant subspaces. Here *nontrivial* means nonzero and proper [S10, Definitions 4.1–4.2, printed pp. 77–78, PDF pp. 88–89].
>
> **(a)** For a group or Lie algebra element $a$, the direct sum action gives
> $$
> P_i\bigl(a\cdot(v_1,v_2)\bigr)
> =P_i(a\cdot v_1,a\cdot v_2)
> =a\cdot v_i
> =a\cdot P_i(v_1,v_2).
> $$
> Thus each $P_i$ intertwines the actions. Invariance of $U$ makes $T_i=P_i|_U:U\to V_i$ an intertwiner too. Its kernel is invariant because $T_i(a\cdot u)=a\cdot T_i(u)$ vanishes when $T_i(u)=0$. Its image is invariant by the same identity.
>
> If $T_i\neq 0$, its kernel is a proper invariant subspace of the irreducible $U$, hence zero. Its image is a nonzero invariant subspace of the irreducible $V_i$, hence all of $V_i$. Therefore $T_i$ is an isomorphism. At least one $T_i$ is nonzero because a vector with both coordinates zero is zero. If both were nonzero, $T_2T_1^{-1}:V_1\to V_2$ would be an isomorphism of representations, contrary to the hypothesis.
>
> Exactly one restriction is nonzero, say $T_i$. The other coordinate vanishes on $U$, and $T_i(U)=V_i$. These two facts give $U=V_i$.
>
> **(b)** Let $W$ be any nonzero proper invariant subspace of $V_1\oplus V_2$. By [[06 - Representation Theory/Exercises/Exercise Rep183 - Finding an Irreducible Subrepresentation|Exercise 9]], it contains a nonzero irreducible invariant subspace. Part (a) shows that $W$ contains an entire summand. Relabel the summands so that $V_1\subseteq W$.
>
> For every $(v_1,v_2)\in W$, subtraction gives $(0,v_2)=(v_1,v_2)-(v_1,0)\in W$. Consequently
> $$
> W=V_1\oplus(W\cap V_2).
> $$
> The intersection is invariant and therefore either zero or $V_2$. The latter would make $W$ the whole direct sum. Hence $W=V_1$ after the relabeling, proving the claim.

## Related Concepts

- [[06 - Representation Theory/Concepts/Representation Theory|Intertwining maps and Schur's lemma]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Morphisms of Lie algebra representations]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct sums and coordinate projections]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep185 - Subrepresentations of Two Copies of an Irreducible|Rep185]] — Compare the possible graphs of intertwiners when the two summands are isomorphic.
- [[06 - Representation Theory/Exercises/Exercise Rep183 - Finding an Irreducible Subrepresentation|Rep183]] — Extract an irreducible subrepresentation from a nonzero invariant subspace before analyzing its projections.

## Notes

- **Source and proof.** The problem and both parts of the outline are from [S10, §4.9, printed p. 106, PDF p. 117]. The independent derivation proves the needed case of Schur's lemma directly [S10, Theorem 4.29, Point 1, printed p. 94, PDF p. 105].
- **Role of finite dimension.** Part (b) uses finite dimension when invoking Exercise 9. The conclusion also holds for arbitrary nonzero simple modules. Indeed, if $W$ meets both summands only in zero, both coordinate projections on the nonzero $W$ are injective and have nonzero invariant images, so both are isomorphisms. This contradicts $V_1\not\cong V_2$. Otherwise $W$ contains a whole summand by irreducibility, and the same subtraction argument applies.
- **Archive navigation.** [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]]
