---
title: "Exercise Rep201: The Symmetric Square of the Standard sl3 Representation"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - highest-weight
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 6, Section 6.9, Exercise 6, printed p. 165, PDF p. 173"
source_refs:
  - "S10/ch-6/sec-9/ex-6"
created: 2026-12-26
---

# Exercise Rep201: The Symmetric Square of the Standard sl3 Representation

## Problem Statement

> [!question] Original Chapter 6, Exercise 6
> Following the method of Sect. 6.5, work out the representation of $\mathfrak{sl}(3;\mathbb C)$ with highest weight $(2,0)$, acting on a subspace of $\mathbb C^3\otimes\mathbb C^3$. Determine all the weights of this representation and their multiplicity (i.e., the dimension of the corresponding weight space). Verify that the dimension formula (Theorem 6.27) holds in this case.

> [!info] The lowering method in §6.5
> For the standard basis $e_1,e_2,e_3$ of $V=\mathbb C^3$, let $E_{ij}e_k=\delta_{jk}e_i$. Weights record the two eigenvalues for $H_1=\operatorname{diag}(1,-1,0)$ and $H_2=\operatorname{diag}(0,1,-1)$. The simple lowering operators are $Y_1=E_{21}$ and $Y_2=E_{32}$, with $Y_3=E_{31}=[Y_2,Y_1]$ [S10, §6.2, printed pp. 142–143, PDF pp. 150–151, and Definition 6.1, printed p. 144, PDF p. 152].
>
> Hall starts with a highest weight tensor in $V\otimes V^*$ and follows both lowering operators to obtain an eight-dimensional subrepresentation of highest weight $(1,1)$ [S10, §6.5, (6.12) and the following chart, printed pp. 153–154, PDF pp. 161–162]. Here both factors are standard, so Definition 4.20 gives $Z\cdot(u\otimes v)=Zu\otimes v+u\otimes Zv$ [S10, §4.3.2, printed p. 89, PDF p. 100].

> [!info] The dimension to check
> For the irreducible representation $V_{(m_1,m_2)}$ of $\mathfrak{sl}(3;\mathbb C)$ with highest weight $(m_1,m_2)$, where $m_1,m_2$ are nonnegative integers, Theorem 6.27 states
> $$
> \dim V_{(m_1,m_2)}=\tfrac12(m_1+1)(m_2+1)(m_1+m_2+2).
> $$
> Hall defers the general proof to Chapter 10 [S10, §6.8, printed p. 164, PDF p. 172].

## Hints

> [!hint]- Hint 1
> Which tensor has twice the weight of $e_1$? Determine how the flip of the factors acts on that tensor and whether it commutes with the Lie algebra action.

> [!hint]- Hint 2
> Apply $Y_1$ and $Y_2$ to each new vector. When the two indices become equal, two terms can contribute the same basis tensor.

> [!hint]- Hint 3
> For irreducibility, try $D=H_1+3H_2$ to separate the weight lines. Can the raising operators return from each of those lines to the initial tensor?

## Solution

> [!success]- Solution
> ### Approach
> Generate a basis from $e_1\otimes e_1$ by lowering. Use the reverse moves to show that every nonzero invariant subspace contains the starting vector.
>
> ### Proof
> **The candidate space.** Under $H_1,H_2$ the weights of $e_1,e_2,e_3$ are $(1,0),(-1,1),(0,-1)$, respectively. The tensor action adds weights, so $d_1=e_1\otimes e_1$ has weight $(2,0)$. Each of $X_1=E_{12}$, $X_2=E_{23}$ and $X_3=E_{13}$ kills $e_1$ and hence $d_1$.
>
> The flip $F(u\otimes v)=v\otimes u$ commutes with the action, since applying it to $Zu\otimes v+u\otimes Zv$ gives $v\otimes Zu+Zv\otimes u$. Its fixed space $S$ consists of tensors whose coefficient arrays are symmetric. Thus a basis is
> $$
> d_i=e_i\otimes e_i\quad(1\le i\le3),\qquad
> s_{ij}=e_i\otimes e_j+e_j\otimes e_i\quad(i<j).
> $$
> These six vectors have disjoint supports in the tensor basis.
>
> **Lowering and weights.** For example,
> $$
> Y_1d_1=s_{12},\qquad Y_1s_{12}=2d_2,\qquad Y_2s_{12}=s_{13}.
> $$
> In each term $Y_1$ changes an index $1$ to $2$ and $Y_2$ changes an index $2$ to $3$, summing over the two positions. This gives every entry of the table.
>
> | Vector | Weight | $Y_1$ image | $Y_2$ image |
> | --- | --- | --- | --- |
> | $d_1$ | $(2,0)$ | $s_{12}$ | $0$ |
> | $s_{12}$ | $(0,1)$ | $2d_2$ | $s_{13}$ |
> | $d_2$ | $(-2,2)$ | $0$ | $s_{23}$ |
> | $s_{13}$ | $(1,-1)$ | $s_{23}$ | $0$ |
> | $s_{23}$ | $(-1,0)$ | $0$ | $2d_3$ |
> | $d_3$ | $(0,-2)$ | $0$ | $0$ |
>
> All six vectors are reached from $d_1$ up to nonzero multiples. The generated subrepresentation is therefore exactly $S=\operatorname{Sym}^2 V$. The two moves subtract $\alpha_1=(2,-1)$ and $\alpha_2=(-1,2)$, respectively. Hence every weight is below or equal to $(2,0)$ in Hall's order [S10, §6.3, Definition 6.6, printed p. 146, PDF p. 154]. The six weights are distinct, so each has multiplicity one.
>
> **Irreducibility.** Let $U\subseteq S$ be a nonzero invariant subspace. The operator induced by $D=H_1+3H_2$ has eigenvalues $2,3,4,-2,-1,-6$ in table order. Since $U$ is invariant under this operator, it contains an eigenvector of its restriction by the fundamental theorem of algebra. Simplicity of the six eigenvalues forces that vector to be a multiple of one listed basis vector. The reverse moves include
> $$
> \begin{aligned}
> X_2d_3&=s_{23},& X_2s_{23}&=2d_2,& X_1d_2&=s_{12},\\
> X_2s_{13}&=s_{12},& X_1s_{12}&=2d_1.
> \end{aligned}
> $$
> Thus $d_1\in U$, and the lowering table gives $U=S$.
>
> **Dimension check.** Theorem 6.27 predicts $\tfrac12(2+1)(0+1)(2+0+2)=6$, exactly the dimension found from the basis.

## Related Concepts

- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Symmetric and Exterior Powers|Symmetric and Exterior Powers]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]
- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep186 - Diagonal and Independent Actions on a Tensor Square|Rep186]] — Commutation with the flip also splits the diagonal tensor action in dimension two.
- [[06 - Representation Theory/Exercises/Exercise Rep202 - Two Tensor Products of Fundamental sl3 Representations|Rep202]] — The alternating tensors give the three-dimensional complement to this symmetric square.
- [[06 - Representation Theory/Exercises/Exercise Rep203 - Homogeneous Polynomials in Three Variables as an sl3 Representation|Rep203]] — Degree-two polynomial functions on $V$ carry the dual highest weight $(0,2)$.

## Notes

- **Source and proof.** The problem appears on printed p. 165 / PDF p. 173. The lowering table and irreducibility argument are independent. The dimension formula serves only as a check.
- **Weight versus vector.** Hall calls both $e_1$ and $f_1$ the “highest weight” of their respective representations on printed p. 153 / PDF p. 161. These are highest weight vectors. The corresponding weights in Definition 6.1 are the pairs $(1,0)$ for the standard representation and $(0,1)$ for its dual.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 6|Hall Chapter 6]]
