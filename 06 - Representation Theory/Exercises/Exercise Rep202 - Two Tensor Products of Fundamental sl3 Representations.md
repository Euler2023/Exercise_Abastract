---
title: "Exercise Rep202: Two Tensor Products of Fundamental sl3 Representations"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - highest-weight
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 6, Section 6.9, Exercise 7, printed p. 165, PDF p. 173"
source_refs:
  - "S10/ch-6/sec-9/ex-7"
created: 2026-12-26
---

# Exercise Rep202: Two Tensor Products of Fundamental sl3 Representations

## Problem Statement

> [!question] Original Chapter 6, Exercise 7
> Consider the nine-dimensional representation of $\mathfrak{sl}(3;\mathbb C)$ considered in Sect. 6.5, namely the tensor product of the representations with highest weights $(1,0)$ and $(0,1)$. Decompose this representation as a direct sum of irreducibles. Do the same for the tensor product of two copies of the irreducible representation with highest weight $(1,0)$. (Compare Exercise 6.)

> [!info] The tensor factors
> Write $\mathfrak g=\mathfrak{sl}(3;\mathbb C)$ and $V_{(a,b)}$ for its irreducible representation of highest weight $(a,b)$. For $V=\mathbb C^3$ with basis $e_i$ and dual basis $e^i$, Hall takes $V_{(1,0)}=V$ and $V_{(0,1)}=V^*$. The action on $V^*$ is $Z\cdot\lambda=-\lambda\circ Z$, with matrix $-Z^{\mathsf T}$ in the dual basis [S10, §6.4, proof of Proposition 6.17, (6.10), printed p. 152, PDF p. 160].
>
> On either tensor product $Z$ acts on one factor at a time and the two terms are added [S10, §4.3.2, Definition 4.20, printed p. 89, PDF p. 100]. Section 6.5 obtains an eight-dimensional adjoint summand from $e_1\otimes e^3$ inside $V\otimes V^*$ [S10, printed pp. 153–154, PDF pp. 161–162]. Exercise 6 asks for the highest weight $(2,0)$ subrepresentation of $V\otimes V$ and its weight multiplicities [S10, §6.9, printed p. 165, PDF p. 173].

> [!warning] Source issue in the weight list in §6.5
> On printed p. 154 / PDF p. 162, the list places $(1,-2)$ and $(-2,1)$ opposite $e_2\otimes f_3$ and $e_3\otimes f_2$, respectively. Hall uses $f_1=e^3$, $f_2=-e^2$, $f_3=e^1$ in dual coordinates. Adding the weights given on the same page yields the reverse order
> $$
> \begin{aligned}
> \operatorname{wt}(e_2\otimes f_3)&=(-1,1)+(-1,0)=(-2,1),\\
> \operatorname{wt}(e_3\otimes f_2)&=(0,-1)+(1,-1)=(1,-2).
> \end{aligned}
> $$
> The weight multiplicities are unchanged.

## Hints

> [!hint]- Hint 1
> Identify $v\otimes\lambda$ with the operator $u\mapsto\lambda(u)v$. What is the resulting action on $\operatorname{End}(V)$? Which line is fixed?

> [!hint]- Hint 2
> In the second product, split tensors according to their sign under the flip. How does a choice of volume form identify an alternating pair of vectors with a linear functional?

> [!hint]- Hint 3
> To check irreducibility of the adjoint summand, take a nonzero ideal and commute with a traceless diagonal matrix whose six ordered differences are distinct. Treat a diagonal element of the ideal separately.

## Solution

> [!success]- Solution
> ### Approach
> Split endomorphisms by trace and the tensor square by the flip. The determinant identifies the alternating summand with the dual standard representation.
>
> ### Proof
> **The standard representation times its dual.** Define $T(v\otimes\lambda)(u)=\lambda(u)v$. This is an isomorphism onto $\operatorname{End}(V)$ because it sends the tensor basis $e_i\otimes e^j$ to the matrix units $E_{ij}$. For $Z\in\mathfrak g$ the action becomes
> $$
> T(Zv\otimes\lambda-v\otimes(\lambda\circ Z))
> =ZT(v\otimes\lambda)-T(v\otimes\lambda)Z.
> $$
> Commutators have trace zero and scalar matrices commute with every $Z$. Thus
> $$
> A=\tfrac{\operatorname{tr}A}{3}I+
> \left(A-\tfrac{\operatorname{tr}A}{3}I\right)
> $$
> splits the space into the trivial line and the adjoint module $\mathfrak g$. The intersection is zero because $\operatorname{tr}(cI)=3c$.
>
> **Irreducibility of the adjoint module.** An invariant subspace $J\subseteq\mathfrak g$ is an ideal. Suppose $J\ne0$. The restriction of $\operatorname{ad}_D$ to $J$ for $D=\operatorname{diag}(1,2,-3)$ has an eigenvector over $\mathbb C$. The diagonal subspace has eigenvalue zero and the off-diagonal units have distinct nonzero eigenvalues $D_{ii}-D_{jj}$, namely $\pm1,\pm4,\pm5$. A nonzero eigenvalue therefore gives an $E_{ij}\in J$. In the zero case a nonzero traceless diagonal $B\in J$ has $B_{ii}\ne B_{jj}$ for some $i,j$, so $[B,E_{ij}]=(B_{ii}-B_{jj})E_{ij}$ gives the same conclusion.
>
> Now $[E_{ij},E_{ji}]=E_{ii}-E_{jj}\in J$. Its three diagonal entries $1,-1,0$ are distinct, so commuting it with the off-diagonal units puts every one of them in $J$. Bracketing opposite units supplies the traceless diagonal space. Hence $J=\mathfrak g$.
>
> With $H_1=\operatorname{diag}(1,-1,0)$ and $H_2=\operatorname{diag}(0,1,-1)$, the vector $E_{13}=T(e_1\otimes e^3)$ has weight $(1,1)$. The other weights, computed by diagonal differences, are $\pm(2,-1),\pm(-1,2),(-1,-1)$ and $(0,0)$ twice. They all lie below $(1,1)=(2,-1)+(-1,2)$ in Hall's order [S10, §6.3, Definition 6.6, printed p. 146, PDF p. 154]. This proves
> $$
> V_{(1,0)}\otimes V_{(0,1)}\cong V_{(0,0)}\oplus V_{(1,1)}.
> $$
>
> **Two standard factors.** The flip $F(u\otimes v)=v\otimes u$ commutes with the diagonal action. The complementary projections $(I+F)/2$ and $(I-F)/2$ give invariant summands $\operatorname{Sym}^2 V$ and $\bigwedge^2 V$. The first is the six-dimensional irreducible $V_{(2,0)}$ by the lowering and raising calculation in [[06 - Representation Theory/Exercises/Exercise Rep201 - The Symmetric Square of the Standard sl3 Representation|Rep201]].
>
> Write $u\wedge v$ for $u\otimes v-v\otimes u$ in the alternating summand. Define $L(u\wedge v)(w)=\det(u,v,w)$. The determinant is alternating and bilinear in $u,v$, so this agrees with linear extension from the three basis vectors $e_2\wedge e_3,e_3\wedge e_1,e_1\wedge e_2$. They map to $e^1,e^2,e^3$, proving bijectivity.
>
> Compare the coefficients of $t$ in
> $$
> \det((I+tZ)u,(I+tZ)v,(I+tZ)w)
> =\det(I+tZ)\det(u,v,w).
> $$
> The linear coefficient in $\det(I+tZ)$ is the sum of the diagonal entries of $Z$ by multilinearity in the columns. It vanishes here. Hence
> $$
> \det(Zu,v,w)+\det(u,Zv,w)=-\det(u,v,Zw),
> $$
> exactly the dual action $L(Z\cdot(u\wedge v))=Z\cdot L(u\wedge v)$. The dual is irreducible since the operators $-Z^{\mathsf T}$ include all off-diagonal matrix units. From any nonzero coordinate these produce a basis vector and then all other basis vectors. We obtain
> $$
> V_{(1,0)}\otimes V_{(1,0)}\cong V_{(2,0)}\oplus V_{(0,1)}.
> $$
> Each summand occurs once. The two dimensions check as $1+8=9$ and $6+3=9$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Dual Representation|Dual Representation]]
- [[04 - Linear Algebra and Modules/Concepts/Exterior Algebra|Exterior Algebra]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]
- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep201 - The Symmetric Square of the Standard sl3 Representation|Rep201]] — Exercise 6 constructs the symmetric summand and proves its irreducibility directly.
- [[06 - Representation Theory/Exercises/Exercise Rep186 - Diagonal and Independent Actions on a Tensor Square|Rep186]] — The flip splits a diagonal tensor action, but it need not commute with two independently acting Lie algebras.

## Notes

- **Source and proof.** The question is on printed p. 165 / PDF p. 173. The endomorphism, ideal and determinant arguments are independent. Hall's Proposition 6.15 identifies irreducibles with the same highest weight up to isomorphism [S10, §6.4, printed p. 151, PDF p. 159].
- **Dimension dependence.** The determinant on three vectors turns two input vectors into a covector because $\dim V=3$. The trace-zero hypothesis removes the infinitesimal determinant factor.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 6|Hall Chapter 6]]
