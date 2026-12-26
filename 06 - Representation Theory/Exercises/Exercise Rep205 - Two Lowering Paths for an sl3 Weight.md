---
title: "Exercise Rep205: Two Lowering Paths for an sl3 Weight"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - weights
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 6, Section 6.9, Exercise 11, printed p. 166, PDF p. 174"
source_refs:
  - "S10/ch-6/sec-9/ex-11"
created: 2026-12-26
---

# Exercise Rep205: Two Lowering Paths for an sl3 Weight

## Problem Statement

> [!question] Original Chapter 6, Exercise 11
> Suppose $(\pi,V)$ is an irreducible representation of $\mathfrak{sl}(3;\mathbb C)$ with highest weight $\mu$ and highest weight vector $v_0$. Show that the weight space with weight $\mu-\alpha_1-\alpha_2$ has multiplicity at most $2$ and is spanned by the vectors
> $$
> \pi(Y_1)\pi(Y_2)v_0,\qquad \pi(Y_2)\pi(Y_1)v_0.
> $$

> [!info] Lowering operators and weight coordinates
> Hall works with finite-dimensional complex-linear representations. In terms of matrix units, $H_1=E_{11}-E_{22}$, $H_2=E_{22}-E_{33}$, $Y_1=E_{21}$, $Y_2=E_{32}$, $Y_3=E_{31}$ and $X_j=Y_j^{\mathrm{tr}}$. A weight records the two joint eigenvalues of $\pi(H_1),\pi(H_2)$, and its multiplicity is the dimension of the corresponding joint eigenspace [S10, §6.2, basis and Definition 6.1, printed pp. 142–144, PDF pp. 150–152].
>
> The simple roots are $\alpha_1=(2,-1)$ and $\alpha_2=(-1,2)$. The operators $\pi(Y_1),\pi(Y_2),\pi(Y_3)$ lower weights by $\alpha_1,\alpha_2,\alpha_1+\alpha_2$, respectively, whenever the output is nonzero [S10, §6.2, (6.3)–(6.4) and Lemma 6.5, printed p. 145, PDF p. 153].

## Hints

> [!hint]- Hint 1
> Start with all products of basis operators applied to $v_0$. Which factors vanish or become scalars if moved all the way to the right?

> [!hint]- Hint 2
> Count the occurrences of each lowering operator in a word. The total drop in each simple root direction must be exactly one.

> [!hint]- Hint 3
> The operator $\pi(Y_3)$ makes the required drop in one step. Determine its sign in terms of the commutator of the other two operators.

## Solution

> [!success]- Solution
> ### Approach
> Span $V$ by lowering words, select the words with total drop $\alpha_1+\alpha_2$, and use a bracket to remove the apparent third generator.
>
> ### Proof
> Put $F_j=\pi(Y_j)$, $R_j=\pi(X_j)$ and $D_i=\pi(H_i)$. If $\mu=(m_1,m_2)$ then $D_iv_0=m_iv_0$. All three $R_j$ annihilate $v_0$, since a nonzero result would have a weight strictly higher than $\mu$ by Lemma 6.5 and Definition 6.6 [S10, printed pp. 145–146, PDF pp. 153–154].
>
> **Span by lowering words.** The span of all products of basis operators applied to $v_0$, including the empty product, is nonzero and invariant under each basis operator by left multiplication. Irreducibility makes it all of $V$. Order the factors from left to right in three groups, first $F$, then $D$, then $R$. Swapping adjacent factors out of order uses
> $$
> \pi(A)\pi(B)=\pi(B)\pi(A)+\pi([A,B]).
> $$
> The swapped word has fewer inversions of the three groups. Expanding $[A,B]$ in the basis gives shorter words. Induction on length and then on the inversion count therefore expresses each word as a linear combination in the required order. Any ordered word with an $R$ factor annihilates $v_0$. Otherwise its $D$ factors act on $v_0$ as scalars. Thus the vectors $F_{j_1}\cdots F_{j_k}v_0$ span $V$.
>
> **Select the weight.** Write $n_j$ for the number of $F_j$ factors in such a word. Successive weight shifts show that each nonzero result has weight
> $$
> \mu-(n_1+n_3)\alpha_1-(n_2+n_3)\alpha_2.
> $$
> By Proposition 6.9 [S10, §6.4, printed p. 148, PDF p. 156], $V$ is the direct sum of its weight spaces. Projecting the spanning family onto the requested space therefore keeps only the words of the requested weight. Since the two simple roots have coordinate determinant $4-1=3$, those words must satisfy
> $$
> n_1+n_3=1,\qquad n_2+n_3=1.
> $$
> The nonnegative solutions are $(1,1,0)$ and $(0,0,1)$. The first yields $F_1F_2v_0$ and $F_2F_1v_0$, and the second yields $F_3v_0$.
>
> **Eliminate the one-step term.** Matrix multiplication gives $Y_2Y_1=E_{31}$ and $Y_1Y_2=0$, so $[Y_2,Y_1]=Y_3$. Passing the bracket through $\pi$ gives
> $$
> F_3v_0=(F_2F_1-F_1F_2)v_0.
> $$
> Thus the two displayed vectors span the entire joint eigenspace. Its dimension is at most two, including when either or both vectors vanish.

## Related Concepts

- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Highest Weight|Highest Weight]]
- [[06 - Representation Theory/Concepts/Root Systems#Simple Roots and Positive Roots|Simple Roots and Positive Roots]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep178 - The Raising Operator on an sl2 Weight String|Rep178]] — The rank-one calculation also moves a raising operator past lowering operators and evaluates the remaining diagonal action.
- [[06 - Representation Theory/Exercises/Exercise Rep206 - Gram Matrix of Two sl3 Lowering Paths|Rep206]] — The Gram matrix decides when these two spanning vectors are independent.

## Notes

- **Source and proof.** Hall sets this problem on printed p. 166 / PDF p. 174. The reordering step specializes the argument of Lemma 6.12 and the proof of Proposition 6.11, (6.8) [S10, §6.4, printed pp. 149–150, PDF pp. 157–158]. The count and elimination give an independent solution without assuming the multiplicities in Exercise 12.
- **Zero space.** For the trivial module all three $F_j$ vanish. The joint eigenspace at $\mu-\alpha_1-\alpha_2$ is zero, so the specified pair is absent from the weight set in the strict sense of Definition 6.1.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 6|Hall Chapter 6]]
