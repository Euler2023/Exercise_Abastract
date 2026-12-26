---
title: "Exercise Rep224: The Nonreduced Root System BCn"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - root-systems
  - reflections
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 8, Section 8.12, Exercise 13, printed p. 240, PDF p. 247"
source_refs:
  - "S10/ch-8/sec-12/ex-13"
created: 2026-12-26
---

# Exercise Rep224: The Nonreduced Root System BCn

## Problem Statement

> [!question] Original Chapter 8, Exercise 13
> Let $E=\mathbb R^n$ and let $R$ denote the collection of vectors of the following three forms:
> $$
> \begin{aligned}
> \pm e_j\pm e_k&\qquad j<k\\
> \pm e_j&\qquad j=1,\ldots,n\\
> \pm 2e_j&\qquad j=1,\ldots,n
> \end{aligned}.
> $$
> Show that $R$ satisfies all the properties of a root system in Definition 8.1 except Condition 2. The collection $R$ is a “nonreduced root system” and is known as $BC_n$, since it is the union of $B_n$ and $C_n$. (Compare Figure 7.1 in the $n=2$ case.)

> [!info] The four conditions
> Definition 8.1 starts with a finite set of nonzero vectors in a finite-dimensional real inner product space. Write
> $$
> m(\beta,\alpha)=\frac{2\langle\beta,\alpha\rangle}{\langle\alpha,\alpha\rangle},
> \qquad s_\alpha\beta=\beta-m(\beta,\alpha)\alpha.
> $$
> The conditions are (1) $R$ spans $E$, (2) $\alpha,c\alpha\in R$ with $c\in\mathbb R$ implies $c=\pm1$, (3) $s_\alpha\beta\in R$ for all $\alpha,\beta\in R$, and (4) $m(\beta,\alpha)\in\mathbb Z$ for every such pair. Hall calls a system satisfying (1), (3) and (4) but failing (2) nonreduced [S10, §8.1, printed p. 198, PDF p. 205].

### Source Figures

Figure 7.1 marks a hypothetical pair $\beta=2\alpha$. In the proof of Theorem 7.23, $\mathfrak s^\alpha$ is the copy of $\mathfrak{sl}(2;\mathbb C)$ attached to $\alpha$. The larger space $V^\alpha$ is spanned by $H_\alpha$ and the root spaces for multiples of $\alpha$. Theorem 7.23(1) excludes such a double root for a complex semisimple Lie algebra with Hall's Cartan subalgebra [S10, §7.3, printed pp. 180–182, PDF pp. 187–189]. The figure itself is a direct crop from printed p. 181 / PDF p. 188.

![[Attachments/hall-lie-groups-2e-ch07-fig-7.1.png|460]]

## Hints

> [!hint]- Hint 1
> Compare the reflecting hyperplanes for $e_j$ and $2e_j$. How does doubling the normal affect the coefficient $m(\beta,\alpha)$?

> [!hint]- Hint 2
> Test the normals $e_j$, $2e_j$ and $e_j\pm e_k$ on a general vector. Check that the transformations preserve the three possible patterns of absolute coordinate values.

## Solution

> [!success]- Solution
> ### Approach
> Compute the reflections and the Cartan integers separately. Doubling an axial root leaves its reflection unchanged, while halving the associated coefficient still gives an integer.
>
> ### Proof
> Use the standard orthonormal basis of $\mathbb R^n$, with $n\ge1$ and independent signs. The two-coordinate roots have distinct indices. Thus all vectors are nonzero, and the three families are disjoint, giving $4\binom n2+4n=2n(n+1)$ vectors.
>
> **Conditions 1 and 2.** The vectors $e_1,\ldots,e_n$ belong to $R$ and span $E$. Both $e_1$ and $2e_1$ belong to $R$, so Condition 2 fails even for $n=1$.
>
> **Condition 3.** Reversing the sign of $\alpha$ leaves $s_\alpha$ unchanged. For the remaining representatives the only affected coordinates are
> $$
> \begin{aligned}
> s_{e_j}=s_{2e_j}&:\quad x_j\longmapsto -x_j,\\
> s_{e_j-e_k}&:\quad(x_j,x_k)\longmapsto(x_k,x_j),\\
> s_{e_j+e_k}&:\quad(x_j,x_k)\longmapsto(-x_k,-x_j).
> \end{aligned}
> $$
> Indeed the last two reflections subtract $(x_j-x_k)(e_j-e_k)$ and $(x_j+x_k)(e_j+e_k)$ respectively. Each operation permutes coordinates and changes signs, preserving every family in $R$.
>
> **Condition 4.** The squared lengths of $e_j,2e_j,e_j\pm e_k$ are $1,4,2$. Hence
> $$
> m(\beta,e_j)=2\beta_j,\qquad
> m(\beta,2e_j)=\beta_j,\qquad
> m(\beta,e_j\pm e_k)=\beta_j\pm\beta_k.
> $$
> Every coordinate of $\beta$ is an integer. Negating the normal merely negates $m$, so every ordered pair satisfies the integrality condition.
>
> **Comparison with Figure 7.1.** In rank two, rotate and scale by sending $e_1$ to $(1,1)$ and $e_2$ to $(-1,1)$. These images are orthogonal and of equal length. The eight axial roots now lie on the diagonals, at two distances from the origin. The four remaining roots become $(\pm2,0)$ and $(0,\pm2)$. This accounts for all twelve arrows. The labeled pair on the upper right is the image of $e_1,2e_1$. The central dot represents zero and is excluded from $R$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Root Systems#Definition|Root System Axioms]]
- [[06 - Representation Theory/Concepts/Root Systems#Classical Root Systems|Classical Root Systems]]
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[01 - Group Theory/Concepts/Symmetric Groups#Action on Coordinates|Action on Coordinates]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[01 - Group Theory/Exercises/Exercise G383 - Signed Permutations as the Weyl Groups of Types B and C|G383]] — The two reduced systems have identical reflections, so their union generates the same signed permutation group.
- [[06 - Representation Theory/Exercises/Exercise Rep212 - A Nonsemisimple Extension of sl2 by Its Standard Module|Rep212]] — The four nonzero weights of that adjoint action give the rank-one pattern $\{\pm1,\pm2\}$ when semisimplicity is dropped.

## Notes

- **Source and proof.** Hall gives the exercise and the comparison with Figure 7.1. The coordinate proof is independent of the Lie algebra argument in Chapter 7.
- **Computational check.** For $1\le n\le6$, exact integer arithmetic verified divisibility in the formula for $m$ and membership of $s_\alpha\beta$ for every ordered pair in $R$. The formulas above prove the claims for all $n\ge1$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 8|Hall Chapter 8]]
