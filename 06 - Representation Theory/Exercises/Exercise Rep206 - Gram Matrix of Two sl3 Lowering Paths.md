---
title: "Exercise Rep206: Gram Matrix of Two sl3 Lowering Paths"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - weights
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 6, Section 6.9, Exercise 12, printed pp. 166–167, PDF pp. 174–175"
source_refs:
  - "S10/ch-6/sec-9/ex-12"
created: 2026-12-26
---

# Exercise Rep206: Gram Matrix of Two sl3 Lowering Paths

## Problem Statement

> [!question] Original Chapter 6, Exercise 12
> Let $(\pi,V)$ be the irreducible representation with highest weight $(m_1,m_2)$. As in the proof of Proposition 6.17, choose an inner product on $V$ such that $\pi(X)^*=-\pi(X)$ for all $X\in\mathfrak{su}(3)\subset\mathfrak{sl}(3;\mathbb C)$. Let $v_0$ be a highest weight vector for $V$, normalized to be a unit vector, and define vectors $u_1$ and $u_2$ in $V$ as
> $$
> u_1=\pi(Y_1)\pi(Y_2)v_0;\qquad u_2=\pi(Y_2)\pi(Y_1)v_0.
> $$
> Each of these vectors is either zero or a weight vector with weight $\mu-\alpha_1-\alpha_2$.
>
> (a) Using and the commutation relations among the basis elements of $\mathfrak{sl}(3;\mathbb C)$, show that
> $$
> \begin{aligned}
> \langle u_1,u_1\rangle&=m_2(m_1+1)\\
> \langle u_2,u_2\rangle&=m_1(m_2+1)\\
> \langle u_1,u_2\rangle&=m_1m_2.
> \end{aligned}
> $$
>
> (b) Show that if $m_1\ge1$ and $m_2\ge1$ then $u_1$ and $u_2$ are linearly independent. Conclude that the weight $\mu-\alpha_1-\alpha_2$ has multiplicity $2$.
>
> (c) Show that if $m_1=0$ and $m_2\ge1$ or $m_1\ge1$ and $m_2=0$, then the weight $\mu-\alpha_1-\alpha_2$ has multiplicity $1$.
>
> *Note:* The reader may verify the results of this exercise in the representations depicted in Figure 6.4.

> [!warning] Source issue in the setup and part (a)
> The printed text uses $\mu$ without defining it locally, and part (a) begins “Using and the commutation relations” [S10, §6.9, printed p. 166, PDF p. 174]. As in Exercise 11, take $\mu=(m_1,m_2)$ to be the highest weight. The proof below uses the adjoint identity in the printed hint together with the commutation relations. The missing words cannot be determined from the printed sentence.

> [!info] The inner product and the lowering operators
> Proposition 6.17 asserts existence of an irreducible module for each nonnegative integral pair. Its proof constructs the module inside tensor powers of the standard representation and its dual, with an inner product making $\mathfrak{su}(3)$ act by skew-adjoint operators. Restrict this product to the constructed invariant subspace and transport it to $V$ by the isomorphism of Proposition 6.15. For $(0,0)$ use the trivial module [S10, §6.4, Propositions 6.15 and 6.17 and proof of 6.17, printed pp. 151–152, PDF pp. 159–160]. Hall's inner product is conjugate-linear in the first argument and linear in the second, with $\langle x,Ay\rangle=\langle A^*x,y\rangle$ [S10, §A.6, Definition A.9 and Proposition A.10, printed pp. 415–416, PDF pp. 419–420].
>
> Hall uses $X_1=E_{12}$, $X_2=E_{23}$, $X_3=E_{13}$, $Y_j=X_j^{\mathrm{tr}}$, $H_1=E_{11}-E_{22}$ and $H_2=E_{22}-E_{33}$. For $i,j\in\{1,2\}$, $[X_i,Y_j]=\delta_{ij}H_i$ and $[H_i,Y_j]=Y_j$ when $i\ne j$. The first two $Y_j$ lower weights by $\alpha_1=(2,-1)$ and $\alpha_2=(-1,2)$ [S10, §6.2, (6.1), the following bracket table, (6.3)–(6.4) and Lemma 6.5, printed pp. 142–145, PDF pp. 150–153].
>
> The independent solution to [[06 - Representation Theory/Exercises/Exercise Rep205 - Two Lowering Paths for an sl3 Weight|Exercise 11]] proves that $u_1,u_2$ span the whole joint eigenspace of weight $\mu-\alpha_1-\alpha_2$ [S10, §6.9, printed p. 166, PDF p. 174]. This spanning assertion is needed for the upper bounds in (b) and (c).

### Source Figures

Figure 6.4 shows four weight diagrams. The circled dot gives the highest weight in each panel. A dot without a number has multiplicity one [S10, §6.7, printed pp. 158–159, PDF pp. 166–167, direct crop from printed p. 159, PDF p. 167].

![[Attachments/hall-lie-groups-2e-ch06-fig-6.4.png|580]]

## Hints

> [!hint]- Hint 1
> Which two skew-Hermitian matrices can you form from $X_j-Y_j$ and $X_j+Y_j$? Remember that taking an adjoint conjugates scalars.

> [!hint]- Printed hint for (a)
> Show that $\pi(X_j)^*=\pi(Y_j)$ for $j=1,2,3$.

> [!hint]- Hint 2
> Move the outer lowering operator across the inner product. Compute the action of $\pi(H_1)$ on $\pi(Y_2)v_0$ and that of $\pi(H_2)$ on $\pi(Y_1)v_0$.

> [!hint]- Hint 3
> Form the two-by-two Gram matrix. In the boundary cases inspect its diagonal entries to see which vector vanishes.

## Solution

> [!success]- Solution
> ### Approach
> Move lowering operators across the inner product as raising operators. The resulting Gram matrix gives the dimension of the span found in Exercise 11.
>
> ### Proof
> **(a) Adjoints.** Write $R_j=\pi(X_j)$, $F_j=\pi(Y_j)$ and $D_i=\pi(H_i)$. Since $X_j^*=Y_j$ in the matrix model, $X_j-Y_j$ and $i(X_j+Y_j)$ are traceless and skew-Hermitian for all $j=1,2,3$. The hypothesis on $\mathfrak{su}(3)$ and complex linearity yield
> $$
> R_j^*-F_j^*=-R_j+F_j,\qquad
> -i(R_j^*+F_j^*)=-i(R_j+F_j).
> $$
> Dividing the second equality by $-i$ and adding the first gives $R_j^*=F_j$, hence $F_j^*=R_j$.
>
> **Single steps.** We have $R_jv_0=0$ and $D_iv_0=m_iv_0$. For $i=1,2$,
> $$
> R_iF_iv_0=(F_iR_i+D_i)v_0=m_iv_0,\qquad
> \|F_iv_0\|^2=\langle v_0,R_iF_iv_0\rangle=m_i.
> $$
> For distinct $i,j$ in $\{1,2\}$, $R_iF_jv_0=F_jR_iv_0=0$, while
> $$
> D_iF_jv_0=(F_jD_i+F_j)v_0=(m_i+1)F_jv_0.
> $$
> Consequently
> $$
> R_iF_iF_jv_0=(F_iR_i+D_i)F_jv_0=(m_i+1)F_jv_0,
> \qquad R_iF_jF_iv_0=F_jR_iF_iv_0=m_iF_jv_0.
> $$
> Moving the first operator in each pairing now gives
> $$
> \begin{aligned}
> \langle u_1,u_1\rangle
> &=\langle F_2v_0,R_1F_1F_2v_0\rangle=(m_1+1)m_2,\\
> \langle u_2,u_2\rangle
> &=\langle F_1v_0,R_2F_2F_1v_0\rangle=(m_2+1)m_1,\\
> \langle u_1,u_2\rangle
> &=\langle F_2v_0,R_1F_2F_1v_0\rangle=m_1m_2.
> \end{aligned}
> $$
>
> **(b) Both coordinates positive.** By conjugate symmetry the other mixed entry is also $m_1m_2$. The Gram matrix and determinant are
> $$
> \begin{aligned}
> B&=\begin{pmatrix}
> m_2(m_1+1)&m_1m_2\\
> m_1m_2&m_1(m_2+1)
> \end{pmatrix},\\
> \det B&=m_1m_2\big((m_1+1)(m_2+1)-m_1m_2\big)\\
> &=m_1m_2(m_1+m_2+1).
> \end{aligned}
> $$
> If $m_1,m_2\ge1$ this is positive. Any relation $c_1u_1+c_2u_2=0$ gives $B(c_1,c_2)^{\mathrm{tr}}=0$ by pairing with $u_1,u_2$ in the first slot. Thus both coefficients vanish. Since the pair spans by Exercise 11, the multiplicity is two.
>
> **(c) One coordinate zero.** If $m_1=0$ and $m_2\ge1$, then $\|u_1\|^2=m_2>0$ and $\|u_2\|^2=0$, so only $u_1$ survives. If $m_1\ge1$ and $m_2=0$, then $\|u_1\|^2=0$ and $\|u_2\|^2=m_1>0$, so only $u_2$ survives. In either case Exercise 11 gives multiplicity one.

## Related Concepts

- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Multiplicity|Weight Multiplicity]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]] — This page takes the first argument linear. Exchange the arguments to recover Hall's convention.
- [[04 - Linear Algebra and Modules/Concepts/Gram Determinants|Gram Determinants]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep205 - Two Lowering Paths for an sl3 Weight|Rep205]] — The spanning argument supplies the upper bound that the two norms alone cannot establish.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA699 - The Inner Product on a Tensor Product|LA699]] — The product form used in the proof of Proposition 6.17 comes from this construction.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA212 - Positive Semidefinite Gram Matrix|LA212]] — Artin's real Gram matrix rank argument extends to these two complex columns by taking the adjoint.
- [[06 - Representation Theory/Exercises/Exercise Rep178 - The Raising Operator on an sl2 Weight String|Rep178]] — Commuting a raising operator through a lowering word explains the additional unit in each diagonal entry here.

## Notes

- **Source and proof.** Hall gives (a) and its hint on printed p. 166 / PDF p. 174, then (b), (c) and the figure note on printed p. 167 / PDF p. 175. The Gram calculation is independent and uses the spanning result of Exercise 11.
- **The omitted corner.** For $(m_1,m_2)=(0,0)$ both norms vanish. The target joint eigenspace is zero and the pair $(-1,-1)$ is absent from the weight set.

### Check against Figure 6.4

Subtracting $\alpha_1+\alpha_2=(1,1)$ moves one root step down and left from each circled highest weight. The three Gram entries are listed in the order $(B_{11},B_{22},B_{12})$. The ranks computed from the entries agree with all four dots.

| Panel | Highest weight | Target | Gram entries | $\det B$ | Rank | Figure multiplicity |
| --- | --- | --- | --- | ---: | ---: | ---: |
| Upper left | $(1,1)$ | $(0,0)$ | $(2,2,1)$ | 3 | 2 | 2 |
| Upper right | $(1,2)$ | $(0,1)$ | $(4,3,2)$ | 8 | 2 | 2 |
| Lower left | $(0,4)$ | $(-1,3)$ | $(4,0,0)$ | 0 | 1 | 1 |
| Lower right | $(2,2)$ | $(1,1)$ | $(6,6,4)$ | 20 | 2 | 2 |

**Independent computational check.** In the tensor product of $m_1$ standard and $m_2$ dual factors, start with $e_1^{\otimes m_1}\otimes(e^3)^{\otimes m_2}$. Apply $Y_1,Y_2$ to every new basis vector, using the negative transpose on dual factors and exact rational elimination within each weight. For the four panels in order, the generated spaces had dimensions $8,15,15,27$. The target spaces had dimensions $2,2,1,2$, respectively. This checks the examples independently of the Gram determinant.

- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 6|Hall Chapter 6]]
