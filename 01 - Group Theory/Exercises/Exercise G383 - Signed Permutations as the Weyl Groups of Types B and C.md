---
title: "Exercise G383: Signed Permutations as the Weyl Groups of Types B and C"
topic: group-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - group-theory
  - permutations
  - root-systems
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 11, printed p. 195, PDF p. 202"
source_refs:
  - "S10/ch-7/sec-8/ex-11"
created: 2026-12-26
---

# Exercise G383: Signed Permutations as the Weyl Groups of Types B and C

## Problem Statement

> [!question] Original Chapter 7, Exercise 11
> Let $E=\mathbb R^n$ and consider the $B_n$ root system, consisting of the vectors of the form $\pm e_j\pm e_k$, with $j<k$, together with the vectors of the form $\pm e_j$, $j=1,\ldots,n$. Show that the Weyl group of $B_n$ is the group of transformations of $\mathbb R^n$ expressible as a composition of a permutation of the entries and an *arbitrary* number of sign changes.
>
> *Note:* Since each root in $C_n$ is a multiple of a root in $B_n$, and vice versa, the reflections for $C_n$ are the same as the reflections for $B_n$. Thus, the Weyl group of $C_n$ is the same as that of $B_n$.

> [!info] Which reflections generate the group?
> In the real Euclidean model, Definition 7.25 and (7.14) give
> $$
> W(R)=\langle s_\alpha:\alpha\in R\rangle,\qquad
> s_\alpha(x)=x-\frac{2\langle\alpha,x\rangle}{\langle\alpha,\alpha\rangle}\alpha.
> $$
> Here $e_1,\ldots,e_n$ is the standard orthonormal basis. The root lists at the ends of §§7.7.3–7.7.4 differ only on the coordinate axes. Type $B_n$ contains $\pm e_j$ and type $C_n$ contains $\pm2e_j$ [S10, §7.4, printed p. 182, PDF p. 189, and §§7.7.3–7.7.4, printed pp. 192–193, PDF pp. 199–200].

> [!warning] Source issue in the derivation of the type $C_n$ list
> The text immediately after (7.25) prints $a_k-a_l$ for the block matrix with diagonal blocks $E_{jk}$ and $-E_{kj}$ [S10, §7.7.4, printed p. 193, PDF p. 200]. For $D=\operatorname{diag}(a_1,\ldots,a_n)$ one has
> $$
> [D,E_{jk}]=(a_j-a_k)E_{jk},\qquad
> [-D,-E_{kj}]=(a_j-a_k)(-E_{kj}).
> $$
> Thus the eigenvalue for this matrix is $a_j-a_k$. The final list of root directions and the printed note in Exercise 11 are correct.

## Hints

> [!hint]- Hint 1
> Compare what $s_{e_j}$ and $s_{e_j-e_k}$ do to the standard basis. Which one changes exactly one sign?

> [!hint]- Hint 2
> Factor a signed permutation into a diagonal sign matrix and a permutation matrix. To check Hall's note, replace $\alpha$ by $c\alpha$ in the reflection formula.

## Solution

> [!success]- Solution
> ### Approach
> Read off all three kinds of reflections, then build an arbitrary signed permutation from the coordinate swaps and individual sign changes.
>
> ### Proof
> Denote by $T_{jk}$ the swap of coordinates $j,k$ and by $F_j$ the sign change at $j$. The reflection formula gives
> $$
> \begin{aligned}
> s_{e_j}(x)&=x-2x_je_j=F_jx,\\
> s_{e_j-e_k}(x)&=x-(x_j-x_k)(e_j-e_k)=T_{jk}x,\\
> s_{e_j+e_k}(x)&=x-(x_j+x_k)(e_j+e_k)=F_jF_kT_{jk}x.
> \end{aligned}
> $$
> Replacing a root by its negative leaves the reflection unchanged. Thus every generating reflection sends the standard basis to a permutation of the basis with signs attached. This property is preserved by composition and inversion, so every Weyl element is a signed permutation.
>
> Conversely, let $A$ be any signed permutation. Write $Ae_i=\eta_i e_{\sigma(i)}$, where $\eta_i=\pm1$ and $\sigma\in S_n$. With $P_\sigma e_i=e_{\sigma(i)}$ we have
> $$
> A=P_\sigma\prod_{\{i:\eta_i=-1\}}F_i .
> $$
> Every $F_i$ is a root reflection. Every permutation is a product of swaps, since a cycle $(i_1\,\ldots\,i_r)$ equals $(i_1\,i_r)\cdots(i_1\,i_2)$ and each permutation splits into disjoint cycles by following its orbits. Therefore $A$ belongs to $W(B_n)$. The images of the basis recover $\sigma$ and the signs uniquely, giving $|W(B_n)|=2^n n!$.
>
> **The printed note.** For any nonzero real $c$,
> $$
> s_{c\alpha}(x)
> =x-\frac{2c\langle\alpha,x\rangle}{c^2\langle\alpha,\alpha\rangle}c\alpha
> =s_\alpha(x).
> $$
> In particular $s_{2e_j}=F_j$. The two-coordinate roots already agree in the two lists, so $W(C_n)=W(B_n)$ as subgroups of $O(n)$.

## Related Concepts

- [[01 - Group Theory/Concepts/Symmetric Groups#Cycle Notation|Cycle Notation]]
- [[01 - Group Theory/Concepts/Symmetric Groups#Permutation Matrices|Permutation Matrices]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Orthogonal Matrices|Orthogonal Matrices]]
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[01 - Group Theory/Exercises/Exercise G382 - Even Signed Permutations as the Weyl Group of Type D|G382]] — Removing the axial roots leaves the subgroup with an even number of negative signs for $n\ge2$.
- [[01 - Group Theory/Exercises/Exercise G190 - Symmetry Group of the n-Dimensional Hypercube|G190]] — Permuting the opposite facet pairs of the hypercube gives the same group of signed permutations.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA184 - Integer Orthogonal Matrices Are Signed Permutations|LA184]] — The same matrices are characterized by integral entries and orthonormal columns.

## Notes

- **Source and proof.** Hall supplies the observation about type $C_n$. The reflection calculations and the construction of every signed permutation above are independent derivations.
- **Low ranks.** For $n=1$ only the axial roots occur and the group is $\{1,-1\}$. For $n=2$ there are eight elements, twice the order of $W(D_2)$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
