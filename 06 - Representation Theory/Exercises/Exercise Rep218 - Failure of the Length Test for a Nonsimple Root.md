---
title: "Exercise Rep218: Failure of the Length Test for a Nonsimple Root"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - root-systems
  - weyl-group
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 8, Section 8.12, Exercise 4, printed p. 239, PDF p. 246"
source_refs:
  - "S10/ch-8/sec-12/ex-4"
created: 2026-12-26
---

# Exercise Rep218: Failure of the Length Test for a Nonsimple Root

## Problem Statement

> [!question] Original Chapter 8, Exercise 4
> Show that Lemma 8.26 fails (even with $u=e$) if $\beta$ is not assumed to be an element of $\Delta_C$.

> [!info] Chambers and minimal expressions
> In §8.12, $(E,R)$ is a root system with Weyl group $W$. The fixed base $\Delta=\{\alpha_1,\ldots,\alpha_r\}$ determines the positive roots $R^+$ and the open fundamental chamber $C$ [S10, printed p. 238, PDF p. 245].
>
> Write $V_\gamma=\gamma^\perp$. The open chambers are the components of the complement of the root hyperplanes. The base $\Delta_C$ is the unique base for which $C$ is given by $\langle x,\gamma\rangle>0$ for every $\gamma\in\Delta_C$. Its members are the positive simple roots [S10, §8.4, Definition 8.12, printed p. 206, PDF p. 213, and Definition 8.20 and Proposition 8.21, printed pp. 210–211, PDF pp. 217–218].
>
> The simple reflections $s_\gamma$ with $\gamma\in\Delta_C$ generate $W$. Write $\ell(w)$ for the least number of these reflections expressing $w$ [S10, §8.5, Proposition 8.24 and the discussion before Lemma 8.26, printed pp. 213–214, PDF pp. 220–221].
>
> **Lemma 8.26.** For a base $\Delta$ and its fundamental chamber $C$, let $w\ne I$ have a minimal expression $w=s_{\alpha_1}\cdots s_{\alpha_k}$ with each $\alpha_j\in\Delta$. Then $C$ and $w\cdot C$ lie on opposite sides of $V_{\alpha_1}$ [S10, §8.5, printed p. 214, PDF p. 221].

> [!warning] Source issue — the variables occur in the proof
> The statement of Lemma 8.26 contains neither $u$ nor $\beta$. In its proof $u=s_{\alpha_1}\cdots s_{\alpha_{k-1}}$ is the prefix, and $\beta\in R$ indexes a hyperplane separating $C$ from $s_{\alpha_k}C$. Hall asserts that the only such hyperplane is $V_{\alpha_k}$ [S10, §8.5, printed p. 214, PDF p. 221]. The simple root in this step is $\alpha_k$. The normal of a given hyperplane can have either sign.
>
> At $u=e$ a single reflection always separates the two chambers by its own hyperplane. Thus the requested failure at the identity cannot literally concern the conclusion of the printed lemma. Two precise questions are answered below. Does reflecting in an arbitrary root still cross just one hyperplane and change simple length by one? Does the lemma's conclusion hold for shortest words in all root reflections?

## Hints

> [!hint]- Hint 1
> In $A_2$ take $C$ to be the region $x_1>x_2>x_3$ of the sum-zero plane. Examine the reflection interchanging the outer entries.

> [!hint]- Hint 2
> Count the pairwise inequalities reversed by that reflection. Compare its length in adjacent swaps with its length when all swaps are allowed.

> [!hint]- Hint 3
> To test the conclusion about the first factor, follow the outer swap by the swap of positions $1,2$. Check the sign of the first coordinate difference in the result.

## Solution

> [!success]- Solution
> ### Approach
> Use the same nonsimple reflection in two different words. A single factor tests the uniqueness step at the identity. A product of two factors tests the separation conclusion with a larger generating set.
>
> ### Proof
> In the $A_2$ model take $E=\{x\in\mathbb R^3:x_1+x_2+x_3=0\}$ with roots $e_i-e_j$ for $i\ne j$ and base
> $$
> \Delta_C=\{\alpha_1=e_1-e_2,\ \alpha_2=e_2-e_3\},
> \qquad C=\{x\in E:x_1>x_2>x_3\}.
> $$
> This specializes the type $A_n$ description [S10, §8.10.1, printed pp. 232–233, PDF pp. 239–240]. The reflection formula gives $s_{e_i-e_j}x=x-(x_i-x_j)(e_i-e_j)$, which swaps the indicated entries [S10, §8.1, Definition 8.1, printed p. 198, PDF p. 205]. Set $s_i=s_{\alpha_i}$ and choose the positive nonsimple root $\beta=\alpha_1+\alpha_2=e_1-e_3$.
>
> **Uniqueness at $u=e$.** The reflection $s_\beta$ sends $(x_1,x_2,x_3)$ to $(x_3,x_2,x_1)$. Thus $s_\beta C=-C$. Every one of the three differences $x_1-x_2,x_2-x_3,x_1-x_3$ changes sign. The three distinct hyperplanes $V_{\alpha_1},V_{\alpha_2},V_\beta$ all separate $C$ and $s_\beta C$. This disproves the uniqueness step when the reflecting root can be nonsimple.
>
> **Simple length at $u=e$.** For a simple reflection $s$, appending $s$ to expressions for $u$ and $us$ gives $|\ell(us)-\ell(u)|\le1$. The two lengths have opposite parity because each reflection has determinant $-1$ on $E$. Hence the difference has absolute value one. Here
> $$
> s_\beta=(1\,3)=s_1s_2s_1.
> $$
> Its simple length is odd, and neither single adjacent swap exchanges the outer entries. Therefore $\ell(es_\beta)-\ell(e)=3$. This length calculation is a separate consequence of the example.
>
> **The first hyperplane.** For every root $\gamma$ we have $\langle s_\gamma x,\gamma\rangle=-\langle x,\gamma\rangle$, and the sign on $C$ is constant and nonzero. Thus the separation by $V_\gamma$ itself always holds for a single factor. A minimal expression with identity prefix can have only one factor, since any nonempty identity prefix could be deleted.
>
> Now take **all root reflections** as generators and read products from right to left. The word
> $$
> w=s_1s_\beta=s_2s_1,\qquad
> wx=(x_2,x_3,x_1)
> $$
> is minimal for these generators. It is nonidentity and has determinant $+1$ on $E$, ruling out both zero and one factor. For $x\in C$ the first difference of $wx$ is $x_2-x_3>0$. Hence $wC$ and $C$ lie on the same side of $V_{\alpha_1}$, the hyperplane of the first factor of $s_1s_\beta$. This disproves the enlarged statement. The simple expression $s_2s_1$ starts with $s_2$, and the second difference of $wx$ is $x_3-x_1<0$, in agreement with Lemma 8.26.

## Related Concepts

- [[06 - Representation Theory/Concepts/Root Systems#Simple Roots and Positive Roots|Simple Roots and Positive Roots]]
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[01 - Group Theory/Concepts/Symmetric Groups#Permutation Matrices|Permutation Matrices]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA472 - A Fundamental Domain for Coordinate Permutations|LA472]] — Sorting diagonal entries gives the closed chamber whose strict inequalities are used here.
- [[06 - Representation Theory/Exercises/Exercise Rep199 - Lowest Weight and Dual Highest Weight for sl3|Rep199]] — The same outer swap reverses the positive system in the lowest weight calculation.
- [[01 - Group Theory/Exercises/Exercise G385 - Negation in the Weyl Group of Type A|G385]] — Sending $C$ to $-C$ by reversing the entries does not imply that the resulting operator is $-I$.

## Notes

- **Source and proof.** The two counterexamples and the comparison of lengths are independent derivations. The printed reference leaves the role of $\beta$ ambiguous. Hall's lemma remains valid under its stated hypotheses.
- **Choice of root.** Taking the negative of a simple root would leave the reflection unchanged. The example uses a root for which neither sign is simple.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 8|Hall Chapter 8]]
