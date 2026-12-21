---
title: "Exercise Rep41: Conjugation Representation and PSL2 as an Algebraic Group"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - adjoint-representation
  - algebraic-groups
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 8, Ex. 8.10, printed p. 287, PDF p. 299"
created: 2026-08-24
---

# Exercise Rep41: Conjugation Representation and PSL2 as an Algebraic Group

## Problem Statement

> [!question] Exercise 8.10
> (a) Let $V$ be the space $V$ of complex $2\times2$ matrices, with the basis $(e_{11},e_{12},e_{21},e_{22})$. Write the matrix of conjugation by $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ on $V$ in block form.
>
> (b) Prove that conjugation defines a homomorphism $\varphi:SL_2(\mathbb C)\to GL_4(\mathbb C)$, and that the image of $\varphi$ is isomorphic to $PSL_2(\mathbb C)$.
>
> (c) Prove that $PSL_2(\mathbb C)$ is a complex algebraic group by finding polynomial equations in the entries $y_{ij}$ of a $4\times4$ matrix whose solutions are the matrices in the image of $\varphi$.

> [!warning] Source issue
> Part (a) prints “Let $V$ be the space $V$”; the repeated symbol is a harmless typographical duplication and is preserved above.

## Hints

> [!hint]- Hint 1
> With the basis grouped by matrix rows, conjugation has Kronecker form $A\otimes(A^{-1})^{\mathsf T}$.

> [!hint]- Hint 2
> Conjugation fixes $I$ and respects the products of the matrix units. Conversely, if $F_{ij}$ satisfy the matrix-unit relations and $F_{11}+F_{22}=I$, choose $v$ with $F_{11}v=v\ne0$ and try the basis $v,F_{21}v$.

## Solution

> [!success]- Solution
> ### Approach
> Express conjugation in the matrix-unit basis and reconstruct a determinant-one conjugating matrix from the multiplication relations of the proposed images.
>
> ### Proof
> **(a)** Put $C=(A^{-1})^{\mathsf T}$. In the ordered basis $(e_{11},e_{12},e_{21},e_{22})$, left multiplication mixes the two rows with coefficients from $A$. Right multiplication by $A^{-1}$ acts on each transposed row by $C$. Thus for invertible $A$ the matrix of $X\mapsto AXA^{-1}$ is
>
> $$
> \begin{pmatrix}aC&bC\\cC&dC\end{pmatrix}
> =A\otimes(A^{-1})^{\mathsf T}.
> $$
>
> If $A\in SL_2(\mathbb C)$, then $C=\begin{pmatrix}d&-c\\-b&a\end{pmatrix}$, so this is polynomial in $a,b,c,d$.
>
> **(b)** Composition of conjugations shows $\varphi(AB)=\varphi(A)\varphi(B)$. Its kernel consists of matrices commuting with every element of $M_2(\mathbb C)$, hence of scalar matrices. Indeed, commuting with $e_{11}$ makes a matrix diagonal and commuting with $e_{12}$ makes its entries on the diagonal equal. Intersecting with $SL_2(\mathbb C)$ gives $\ker\varphi=\{\pm I\}$. Therefore
>
> $$
> \operatorname{im}\varphi\cong SL_2(\mathbb C)/\{\pm I\}=PSL_2(\mathbb C).
> $$
>
> **(c)** Artin calls a subgroup of $GL_n(\mathbb C)$ algebraic if finitely many polynomial equations in its matrix entries cut it out [S1, §9.8, printed p. 282, PDF p. 294]. Identify the column of $Y$ indexed by $ij$ with a matrix $F_{ij}$ by filling its entries in the order $11,12,21,22$. Impose
>
> $$
> F_{11}+F_{22}=I,\qquad
> F_{ij}F_{kl}=\delta_{jk}F_{il}\quad(i,j,k,l\in\{1,2\}).
> $$
>
> Entry by entry these are linear and quadratic equations in the $y_{ij}$. Every conjugation satisfies them because it preserves the identity and the multiplication table of the matrix units.
>
> For the converse, $F_{11}$ cannot vanish. Otherwise $F_{12}=F_{11}F_{12}=0$ and $F_{22}=F_{21}F_{12}=0$, contradicting the first equation. Take a nonzero $v_1$ in the image of the idempotent $F_{11}$ and put $v_2=F_{21}v_1$. Then $F_{12}v_2=v_1$, so $v_2\ne0$. Since $F_{11}$ fixes $v_1$ and kills $v_2$, they form a basis.
>
> Now $v_k=F_{k1}v_1$, hence $F_{ij}v_k=\delta_{jk}v_i$. With $P=(v_1\ v_2)$ we obtain $F_{ij}=Pe_{ij}P^{-1}$. Choose $c\in\mathbb C$ with $c^2=(\det P)^{-1}$. The matrix $cP$ has determinant one and induces the same conjugation as $P$, so $Y=\varphi(cP)$. In particular the polynomial equations already force $Y$ to be invertible. They realize $PSL_2(\mathbb C)$ as a complex algebraic group.
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory Definition]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep47 - Complex Spin Isomorphism from the Adjoint Representation|Rep47]] — Conjugation on the trace-zero summand realizes the complex orthogonal group of determinant one.
- [[06 - Representation Theory/Exercises/Exercise Rep44 - Adjoint Map from SL2R to the Lorentz Group|Rep44]] — Over the reals the image on the trace-zero subspace is one Lorentz component.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA93 - A Complement to the Trace Zero Matrices|LA93]] — Split off the scalar line using the trace.

## Notes

- **Alternative description.** The equations $Y(I)=I$, $\operatorname{tr}(Y(X)Y(Z))=\operatorname{tr}(XZ)$ for all matrix units $X,Z$, and $\det Y=1$ also suffice. They split off the scalar line and give a determinant-one isometry on its trace-orthogonal complement $\mathfrak{sl}_2(\mathbb C)$. Rep47 proves directly that every such isometry is induced by conjugation. The matrix-unit proof above is independent of that result.
- Artin states Ex. 8.10 at [S1, Ch. 9, §9.8, printed p. 287, PDF p. 299]. The block matrix calculation and both implications for the matrix-unit equations are independent.
