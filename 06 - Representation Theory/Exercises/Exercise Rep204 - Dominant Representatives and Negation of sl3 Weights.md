---
title: "Exercise Rep204: Dominant Representatives and Negation of sl3 Weights"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - weights
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 6, Section 6.9, Exercise 10, printed p. 166, PDF p. 174"
source_refs:
  - "S10/ch-6/sec-9/ex-10"
created: 2026-12-26
---

# Exercise Rep204: Dominant Representatives and Negation of sl3 Weights

## Problem Statement

> [!question] Original Chapter 6, Exercise 10
> Suppose $\lambda$ is an integral element, that is, one of the triangular lattice points in Figure 6.2. Show that there is an element $w$ of the Weyl group such that $w\cdot\lambda$ is dominant integral, that is, one of the black dots in Figure 6.2.
>
> (a) Regard the Weyl group as a group of linear transformations of $\mathfrak h$. Show that $-I$ is not an element of the Weyl group.
>
> (b) Which irreducible representations of $\mathfrak{sl}(3;\mathbb C)$ have the property that their weights are invariant under $-I$?

> [!info] The lattice, the Weyl action and the representations
> The Cartan subalgebra $\mathfrak h$ consists of the traceless diagonal matrices. Put $H_1=\operatorname{diag}(1,-1,0)$ and $H_2=\operatorname{diag}(0,1,-1)$. With $\langle A,B\rangle=\operatorname{tr}(A^*B)$, Hall represents a weight by $\lambda\in\mathfrak h$ with coordinates $(\langle\lambda,H_1\rangle,\langle\lambda,H_2\rangle)$. Integrality means both coordinates are integers, and dominance means both are real and nonnegative [S10, §6.2, printed p. 142, PDF p. 150, and §6.6, (6.13), Definition 6.21 and discussion, printed pp. 156–158, PDF pp. 164–166].
>
> The Weyl group $W=N/Z$ acts by all permutations of the three diagonal entries [S10, §6.6, Definitions 6.18–6.19 and Proposition 6.20, printed pp. 154–155, PDF pp. 162–163]. The representations here are finite-dimensional and complex-linear [S10, §6.2, printed p. 143, PDF p. 151]. Theorem 6.7 classifies the irreducibles by their dominant integral highest weights $(m_1,m_2)$ [S10, §6.3, printed pp. 146–147, PDF pp. 154–155].

### Source Figures

Figure 6.2 shows the integral lattice and marks its dominant sector by black dots. The rays through $\mu_1$ and $\mu_2$ bound this sector [S10, §6.6, printed p. 157, PDF p. 165, direct crop].

![[Attachments/hall-lie-groups-2e-ch06-fig-6.2.png|460]]

Figure 6.3 singles out the equilateral triangle whose symmetries give $W$ [S10, §6.6, printed p. 158, PDF p. 166, direct crop].

![[Attachments/hall-lie-groups-2e-ch06-fig-6.3.png|460]]

## Hints

> [!hint]- Printed hint
> Recall that the Weyl group is the symmetry group of the triangle in Figure 6.3.

> [!hint]- Hint 1
> Express the two coordinates as consecutive differences of the three diagonal entries. What ordering makes both differences nonnegative?

> [!hint]- Hint 2
> For (a), compare the multiset of entries of $\operatorname{diag}(2,-1,-1)$ with that of its negative. For (b), consider what negation does to a highest and a lowest weight.

> [!hint]- Hint 3
> Reversing the three diagonal entries interchanges the two simple roots up to sign. Use the dual representation to prove the converse in (b).

## Solution

> [!success]- Solution
> ### Approach
> Sort the three diagonal entries to reach the dominant sector. Then distinguish the reversal of their order from negation and compute the highest weight of the dual.
>
> ### Proof
> **A dominant representative.** Write $\lambda=\operatorname{diag}(x_1,x_2,x_3)$ with $\sum x_j=0$. Its two coordinates are $\overline{x_1-x_2}$ and $\overline{x_2-x_3}$. Since these are integers, all three imaginary parts coincide and hence vanish by the trace condition. All pairwise differences are integers, even though the entries themselves may be fractional.
>
> Pick a permutation putting the entries in order $y_1\ge y_2\ge y_3$. Proposition 6.20 realizes it in $W$. The new coordinates are $y_1-y_2$ and $y_2-y_3$, both nonnegative integers. This also handles ties, when the representative lies on a wall or at the origin.
>
> **(a) Negation.** Every Weyl element preserves the multiset of diagonal entries. The multisets $\{2,-1,-1\}$ and $\{-2,1,1\}$ differ, so no Weyl element sends $\operatorname{diag}(2,-1,-1)$ to its negative. In particular $-I\notin W$.
>
> **(b) The lowest weight.** Write $V$ for an irreducible module with highest weight $\mu=(m_1,m_2)$. Its weights are $W$-invariant with multiplicity. Indeed, Theorem 6.8 supplies an irreducible $\mathrm{SU}(3)$ representation whose associated Lie algebra module has highest weight $\mu$ [S10, §6.3, printed p. 147, PDF p. 155]. This module is irreducible by the correspondence in §6.1 [S10, printed pp. 141–142, PDF pp. 149–150], so Theorem 6.7(3) identifies it with $V$. Thus Theorem 6.22 applies, with a representative of each Weyl element carrying one weight space isomorphically onto the other [S10, §6.6, printed pp. 156–157, PDF pp. 164–165].
>
> Let $w_0$ reverse the three entries. In consecutive-difference coordinates,
> $$
> w_0(a,b)=(-b,-a),\qquad
> w_0\alpha_1=-\alpha_2,\qquad w_0\alpha_2=-\alpha_1,
> $$
> where $\alpha_1=(2,-1)$ and $\alpha_2=(-1,2)$. Hall orders weights by nonnegative linear combinations of these roots [S10, (6.4) and Definition 6.6, printed pp. 145–146, PDF pp. 153–154]. Thus $w_0$ reverses the order. For every weight $\nu$, we have $w_0\nu\preceq\mu$, so $\nu\succeq w_0\mu$. Since $w_0\mu$ occurs, it is the lowest weight.
>
> If the weight set is invariant under negation, $-\mu$ is also its lowest weight. Consequently
> $$
> (-m_1,-m_2)=w_0\mu=(-m_2,-m_1),
> $$
> forcing $m_1=m_2$.
>
> **Converse.** On $V^*$ the dual action is $\pi^*(A)=-\pi(A)^{\mathrm{tr}}$ [S10, §4.3.3, Definition 4.21, (4.10), printed p. 90, PDF p. 101]. The basis dual to a joint weight basis therefore has all the negatives of the original weights, with the same multiplicities. The dual is irreducible because a proper nonzero invariant subspace $U$ of $V^*$ would have a proper nonzero annihilator in $V$, invariant by $(\pi^*(A)f)(v)=-f(\pi(A)v)$. Its highest weight is $-w_0\mu=(m_2,m_1)$. When $m_1=m_2$, Theorem 6.7(3) gives $V^*\cong V$. Hence precisely the modules with highest weight $(m,m)$, $m\in\mathbb Z_{\ge0}$, have the required symmetry, even with multiplicities.

## Related Concepts

- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Dominant Weights|Dominant Weights]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]
- [[01 - Group Theory/Concepts/Group Actions|Group Actions]]

## Related Exercises

- [[01 - Group Theory/Exercises/Exercise G381 - Normalizer and Centralizer of the Diagonal Cartan Subalgebra|G381]] — The kernel of the normalizer action gives the quotient acting on these diagonal entries.
- [[06 - Representation Theory/Exercises/Exercise Rep198 - Weights of a Dual sl3 Representation|Rep198]] — The dual basis pairs the weight spaces at opposite weights with matching dimensions.
- [[06 - Representation Theory/Exercises/Exercise Rep199 - Lowest Weight and Dual Highest Weight for sl3|Rep199]] — The reflection interchanging the outer entries gives the same lowest weight and swaps the two highest weight coordinates under duality.
- [[06 - Representation Theory/Exercises/Exercise Rep181 - Irreducibility and the Double Dual|Rep181]] — Taking annihilators proves irreducibility of the dual used in the converse.

## Notes

- **Source and proof.** Hall gives the main question, the triangle hint and both parts on printed p. 166 / PDF p. 174. The sorting argument and the classification by negation are independent derivations using the cited highest weight and Weyl symmetry results.
- **Geometric check.** A half-turn preserves the hexagon of roots in Figure 6.2 but sends the triangle of Figure 6.3 to a different triangle. A particular module, such as the adjoint module of highest weight $(1,1)$, can still have a centrally symmetric weight diagram.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 6|Hall Chapter 6]]
