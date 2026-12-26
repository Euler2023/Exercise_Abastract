---
title: "Exercise Rep257: The Free Graded Extension of a Local Lie Algebra"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - graded-lie-algebras
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 1, Section 1.8, Exercise 1.8, printed p. 13, PDF p. 36"
source_refs:
  - "S9/ch-1/sec-8/ex-8"
created: 2026-12-26
---

# Exercise Rep257: The Free Graded Extension of a Local Lie Algebra

## Problem Statement

> [!question] Original Exercise 1.8
> A direct sum of vector spaces $\mathfrak g_{-1}\oplus\mathfrak g_0\oplus\mathfrak g_1$ is called a local Lie algebra if one has bilinear maps $\mathfrak g_i\times\mathfrak g_j\to\mathfrak g_{i+j}$ for $|i|,|j|,|i+j|\leq1$, such that anticommutativity and Jacobi identity hold whenever they make sense. Prove that there exists a unique $\mathbb Z$-graded Lie algebra $\widetilde{\mathfrak g}=\bigoplus\mathfrak g_i$ such that $\mathfrak g_{-1}\oplus\mathfrak g_0\oplus\mathfrak g_1$ is a given local Lie algebra and $\bigoplus_{i>0}\mathfrak g_{\pm i}$ are free Lie algebras on $\mathfrak g_{\pm1}$.

> [!info] Local data and the grading
> In a Lie algebra graded by $\mathbb Z$, the bracket of degrees $i,j$ has degree $i+j$. Relations homogeneous for the assigned degrees give a grading on the presented algebra [S9, §1.5, printed pp. 8–9, PDF pp. 31–32]. Here the field is $\mathbb C$. The local bracket does not prescribe brackets of two degree-one elements or of two degree-minus-one elements. A free Lie algebra on $V$ extends every linear map from $V$ to a Lie algebra uniquely to a Lie homomorphism.
>
> Theorem 1.2(a)–(b) gives a triangular decomposition and two free halves for the special local relations (1.2.1) [S9, §1.2, printed p. 3, PDF p. 26]. This exercise asks for the construction for arbitrary local brackets.

## Hints

> [!hint]- Hint 1
> Present a Lie algebra using exactly the local relations. Try moving negative letters to the left of zero and positive letters in its enveloping algebra.

> [!hint]- Hint 2
> Leave letters of equal nonzero degree in their given order. If a word of length three permits two overlapping swaps, which of its pairwise brackets are defined?

> [!hint]- Hint 3
> After proving that the two free halves inject, use Jacobi to shorten a mixed bracket. This checks that the presentation introduces no additional degree-zero elements.

## Solution

> [!success]- Solution
> ### Approach
> Use normal forms in an auxiliary associative algebra to protect the local part and the two free halves. A separate Lie bracket argument proves that these pieces span.
>
> ### Proof
> **Presentation.** Write $U=\mathfrak g_{-1}$, $H=\mathfrak g_0$, $V=\mathfrak g_1$, and $E=U\oplus H\oplus V$. Let $L$ be the free Lie algebra on $E$ modulo the relations $[a,b]_L=[a,b]_{\rm loc}$ for the defined homogeneous pairs. The right side is a generator of the indicated degree. All relations are homogeneous, so $L$ is graded. At this point the generator map $E\to L$ has yet to be proved injective.
>
> **Normal words.** In the tensor algebra $T(E)$ impose $ab-ba=[a,b]_{\rm loc}$ for those same pairs, forming an associative algebra $B$. Choose bases, order the basis of $H$, and put the blocks in order $U,H,V$. A pair $ab$ is inverted if its blocks are in decreasing order or if both are in $H$ in decreasing basis order. Replace each inverted pair by
> $$
> ab\longmapsto ba+[a,b]_{\rm loc}.
> $$
> Do not sort two letters of $U$ or two of $V$. At fixed length a swap reduces the inversion count, while a bracket shortens the word. Thus reduction terminates by the lexicographic pair (length, inversions).
>
> Disjoint swaps commute. For an overlap $abc$ with $ab$ and $bc$ inverted, the middle letter belongs to $H$. The three blocks are among $VHU,VHH,HHU,HHH$. Every bracket of two letters and every iterated bracket in Jacobi is defined. Suppress the subscript on the local bracket. Moving the three original letters into reverse order along the two paths gives respectively
> $$
> \begin{aligned}
> cba+[b,c]a+b[a,c]+[a,b]c,\\
> cba+c[a,b]+[a,c]b+a[b,c].
> \end{aligned}
> $$
> For any defined pair $r,s$, reduction of $rs-sr$ gives $[r,s]$ by the rule and antisymmetry, also for equal basis letters. The difference thus reduces to
> $$
> \bigl[ [b,c],a\bigr]+\bigl[b,[a,c]\bigr]+\bigl[ [a,b],c\bigr]=0.
> $$
> Induction on the decreasing pair now gives a unique linear normal form. Indeed, two first choices either have a common expansion or differ after the displayed swaps by terms of smaller length with zero normal form. This argument also works between fixed prefix and suffix words. The normal form kills every defining relation in every context and fixes each normal word. Consequently the normal words are a basis of $B$.
>
> **Injectivity.** All single letters survive, and arbitrary words entirely in $U$ or entirely in $V$ survive independently. The commutator algebra of $B$ receives a Lie map from $L$ by construction. The composites from the free Lie algebras on $U$ and $V$ into $B$ are injective. Here we use the Poincaré–Birkhoff–Witt theorem over a field, also for infinite-dimensional Lie algebras, to embed the free Lie algebra on a space $W$ in its enveloping algebra $T(W)$. The latter identification follows from the two universal properties. Hence the two free halves and $H$ inject into $L$, and the local data are unchanged.
>
> **Spanning.** Write $F_-,F_+$ for the images of these free Lie algebras and $S=F_-\oplus H\oplus F_+$. The sum is direct by degree. Jacobi and the local relations give $[H,F_\pm]\subset F_\pm$ by induction on word length. For a generator $u\in U$ and a word in $V$ of length one the bracket belongs to $H$. For a longer word, Jacobi expands the action of $u$ by replacing one letter by an element of $H$. Moving its action through the remaining letters shows that the result is in $F_+$. Likewise $[V,F_-]\subset H+F_-$. Thus $S$ is stable under the adjoints of all generators and contains them. Since iterated brackets of generators span $L$, we have $S=L$. Its degrees $-1,0,1$ are exactly $U,H,V$.
>
> **Uniqueness.** Every other extension as in the question receives the canonical graded homomorphism from $L$ fixing $E$. Its restrictions to the two halves are isomorphisms by freeness, and it is the identity on $H$. The direct decompositions give a graded isomorphism. Generation by $E$ forces uniqueness over the prescribed local part.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras#Universal Enveloping Algebra|Universal Enveloping Algebra and PBW]]
- [[02 - Ring Theory/Concepts/Filtered and Graded Algebras|Filtered and Graded Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]]
- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product]]
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras|Kac-Moody Algebras]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep263 - Graded Simplicity and the Central Quotient of the Derived Algebra|Rep263]] — The local presentation controls the degree-zero part of the graded algebra generated by a contragredient pair.
- [[02 - Ring Theory/Exercises/Exercise R470 - Uniqueness of the Universal Enveloping Algebra|R470]] — The same universal-property argument identifies the enveloping algebra of a free Lie algebra with its tensor algebra.
- [[06 - Representation Theory/Exercises/Exercise Rep25 - Jacobi Identity for Matrix Commutators|Rep25]] — The commutator Jacobi calculation is the cancellation in the overlapping reductions.

## Notes

- This is an independent proof. The unrestricted PBW theorem is an external input. Only finite words occur, so no finite-dimensionality or completion is needed.
- The uniqueness is up to a unique graded isomorphism restricting to the identity on the given local part. Quotienting by a homogeneous ideal away from the local part may destroy freeness.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 1|Kac Chapter 1]]
