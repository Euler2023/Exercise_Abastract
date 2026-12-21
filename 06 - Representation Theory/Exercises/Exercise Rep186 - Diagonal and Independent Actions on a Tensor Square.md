---
title: "Exercise Rep186: Diagonal and Independent Actions on a Tensor Square"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 4, Section 4.9, Exercise 12, printed p. 106, PDF p. 117"
source_refs:
  - "S10/ch-4/sec-9/ex-12"
created: 2026-12-21
---

# Exercise Rep186: Diagonal and Independent Actions on a Tensor Square

## Problem Statement

> [!question] Original Chapter 4, Exercise 12
> Recall the spaces $V_m$ introduced in Sect. 4.2, viewed as representations of the Lie algebra $\mathfrak{sl}(2;\mathbb C)$. In particular, consider the space $V_1$ (which has dimension 2).
>
> (a) Regard $V_1\otimes V_1$ as a representation of $\mathfrak{sl}(2;\mathbb C)$, as in Definition 4.20. Show that this representation is not irreducible.
>
> (b) Now, view $V_1\otimes V_1$ as a representation of $\mathfrak{sl}(2;\mathbb C)\oplus\mathfrak{sl}(2;\mathbb C)$, as in Definition 4.19. Show that this representation is irreducible.

> [!info] The polynomial model in §4.2
> For $m\ge0$, Hall takes $V_m=\operatorname{span}_{\mathbb C}\{z_1^{m-k}z_2^k:0\le k\le m\}$ and lets $U\in\mathrm{SU}(2)$ act by $(\Pi_m(U)f)(z)=f(U^{-1}z)$. Differentiation followed by complex-linear extension gives the action of $A\in\mathfrak{sl}(2;\mathbb C)$,
> $$
> (\pi_m(A)f)(z)=-\sum_{j=1}^2(Az)_j\frac{\partial f}{\partial z_j}(z).
> $$
> Thus $V_1$ has basis $z_1,z_2$ [S10, Example 4.10, (4.2)–(4.4), printed pp. 82–83, PDF pp. 93–94].

> [!info] The two tensor actions in Definitions 4.19 and 4.20
> Write $\mathfrak g=\mathfrak{sl}(2;\mathbb C)$ and $\rho=\pi_1$. Definition 4.19 lets the two summands of $\mathfrak g\oplus\mathfrak g$ act independently. Definition 4.20 uses one copy of $\mathfrak g$ acting diagonally. On $V_1\otimes V_1$ the formulas are
> $$
> \begin{aligned}
> R(A,B)&=\rho(A)\otimes I+I\otimes\rho(B),\\
> D(A)&=R(A,A)=\rho(A)\otimes I+I\otimes\rho(A).
> \end{aligned}
> $$
> Part (a) uses $D$ and part (b) uses $R$ [S10, §4.3.2, printed p. 89, PDF p. 100].

## Hints

> [!hint]- Hint 1
> In part (a), interchange the tensor factors. Does the resulting map commute with $D(A)$? Find a nonzero tensor that changes sign under the interchange.

> [!hint]- Hint 2
> In part (b), differentiate $f(e^{-tA}z)$ for linear $f$. Which $2\times2$ matrices occur as $\rho(A)$ in the basis $z_1,z_2$?

> [!hint]- Hint 3
> The two copies of $\mathfrak g$ act independently. A subspace stable under all traceless operators in one factor is also stable under scalar operators in that factor. Use matrix units in both factors to isolate a coefficient of a nonzero tensor.

## Solution

> [!success]- Solution
> ### Approach
> Use the flip to isolate a proper diagonal subrepresentation and independent matrix units to generate the entire tensor basis for the direct sum action.
>
> ### Proof
> Write $e_1=z_1$ and $e_2=z_2$ for the coordinate functions in $V_1$. The four tensors $e_i\otimes e_j$ form a basis by the tensor product basis theorem [S10, Theorem 4.14, printed p. 86, PDF p. 97]. See the proof in [[04 - Linear Algebra and Modules/Exercises/Exercise LA692 - Existence and Uniqueness of Tensor Products|Exercise 7]].
>
> **(a)** The flip $F(u\otimes v)=v\otimes u$ satisfies
> $$
> F D(A)(u\otimes v)
> =v\otimes\rho(A)u+\rho(A)v\otimes u
> =D(A)F(u\otimes v).
> $$
> Thus $\ker(F+I)$ is invariant. On the tensor basis the flip fixes both $e_i\otimes e_i$ and exchanges $e_1\otimes e_2$ with $e_2\otimes e_1$. Its $-1$ eigenspace is precisely
> $$
> \mathbb C(e_1\otimes e_2-e_2\otimes e_1).
> $$
> This is a line in a four-dimensional space, proving reducibility.
>
> **(b)** For $A\in\mathfrak{su}(2)$ and a linear polynomial $f$, the derivative of the group action is
> $$
> (\rho(A)f)(z)=\left.\frac{d}{dt}f(e^{-tA}z)\right|_{t=0}=-f(Az).
> $$
> Both sides extend complex linearly to all of $\mathfrak g$. Indeed, each traceless complex matrix $A$ is the sum $(A-A^*)/2+i(A+A^*)/(2i)$, whose two coefficients of $1$ and $i$ are traceless skew-Hermitian matrices. Since $\rho(A)e_i=-\sum_j A_{ij}e_j$, the matrix of $\rho(A)$ in this basis is $-A^{\mathsf T}$. As $A$ varies, these are all traceless $2\times2$ matrices.
>
> Let $W\neq0$ be invariant under $R$. Setting $B=0$ and then $A=0$ shows that $W$ is stable under $T\otimes I$ and $I\otimes T$ for every traceless $T$. Every endomorphism $T$ of $V_1$ is the sum of the traceless operator $T-\tfrac12\operatorname{tr}(T)I$ and a scalar operator. Thus both stability statements hold for **every** $T$.
>
> Choose $w=\sum_{i,j}c_{ij}e_i\otimes e_j\in W$ with $c_{pq}\ne0$. Define $E_{ab}e_j=\delta_{bj}e_a$. For arbitrary $r,s\in\{1,2\}$, two successive operators preserving $W$ give
> $$
> (E_{rp}\otimes I)(I\otimes E_{sq})w=c_{pq}\,e_r\otimes e_s\in W.
> $$
> Dividing by $c_{pq}$ gives every basis tensor in $W$. Hence $W=V_1\otimes V_1$, proving irreducibility for the direct sum action.

## Related Concepts

- [[06 - Representation Theory/Concepts/sl2 Representations|Two-dimensional representations of sl₂]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Tensor products of Lie algebra representations]]
- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor products and their bases]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA692 - Existence and Uniqueness of Tensor Products|LA692]] — Apply the tensor-product basis theorem to compare the diagonal and independent actions on a common basis.

## Notes

- **Source and proof.** Both parts are from [S10, §4.9, printed p. 106, PDF p. 117]. The flip and matrix-unit arguments are independent derivations. The differential and its extension use Hall's Proposition 4.4 and Proposition 4.6 [S10, printed pp. 79–80, PDF pp. 90–91].
- **Index convention.** Hall indexes $V_m$ by polynomial degree, so $\dim V_m=m+1$. The linked sl₂ concept page indexes irreducibles by dimension. Hall's $V_1$ therefore corresponds to the two-dimensional $V_2$ there. The inverse in the polynomial action accounts for the negative transpose in this basis.
- **Archive navigation.** [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Hall Chapter 4]]
