---
title: "Exercise LA717: Coroots and Periods for SO(2n)"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - root-systems
  - lattices
  - matrix-exponential
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 2, printed p. 405, PDF p. 409"
source_refs:
  - "S10/ch-13/sec-9/ex-2"
created: 2026-12-26
---

# Exercise LA717: Coroots and Periods for SO(2n)

## Problem Statement

> [!question] Original Chapter 13, Exercise 2
> In Exercises 1–4, we consider the maximal commutative subalgebra $\mathfrak t$ of the relevant Lie algebra $\mathfrak k$ given in Sects. 7.7.1–7.7.4. In each case, we identify the Cartan subalgebra $\mathfrak h=\mathfrak t_{\mathbb C}$ with $\mathbb C^n$ by the map given in those sections, *except* that we adjust the map by a factor of $i$, so that $\mathfrak t$ maps to $\mathbb R^n$. We also consider the *real* roots and coroots, which differ by a factor of $i$ from the roots and coroots in Chapter 7.
>
> For the group $\mathrm{SO}(2n)$, $n\ge2$, show that the coroot lattice $I$ is the set of integer linear combinations of vectors of the form $\pm e_j\pm e_k$, with $j\ne k$. Conclude that the coroot lattice consists of all integer $n$-tuples $(k_1,k_2,\ldots,k_n)$ for which $k_1+\cdots+k_n$ is even. Show that the kernel $\Gamma$ of the exponential consists of all integer $n$-tuples and that $\Gamma/I\cong\mathbb Z/2$.

> [!info] Type $D_n$ coordinates
> In §7.7.2 the compact Cartan coordinates come from
> $$
> J=\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
> H(x)=\operatorname{diag}(x_1J,\ldots,x_nJ),\qquad x\in\mathbb R^n.
> $$
> The map in Chapter 7 sends $H(x)$ to $ix$. Dividing by $i$ gives the coordinates $x$ here. Each block contributes $x_jy_j$ to $\operatorname{tr}(H(x)^*H(y))/2$, so these coordinates are Euclidean. Hall's roots in (7.23) are $\pm e_j\pm e_k$ for $j<k$, with independent signs [S10, §7.7.2, (7.22)–(7.23), printed p. 190, PDF p. 197].

> [!info] Real coroots and the scaled exponential
> A real root is a nonzero $\alpha\in\mathfrak t$ for which some nonzero $X\in\mathfrak k_{\mathbb C}$ satisfies $[H,X]=i\langle\alpha,H\rangle X$ for every $H\in\mathfrak t$. Its real coroot is $H_\alpha=2\alpha/\langle\alpha,\alpha\rangle$ [S10, §11.7, Definition 11.34, printed p. 335, PDF p. 340].
>
> Hall uses $I$ for the integer span of the real coroots and $\Gamma$ for the kernel of the **scaled** exponential. Writing $\mathbf 1$ for the identity matrix distinguishes it from the lattice $I$.
> $$
> I=\sum_{\alpha\in R}\mathbb Z H_\alpha,\qquad
> \Gamma=\{H\in\mathfrak t:e^{2\pi H}=\mathbf 1\},
> $$
> where $R$ is the set of real roots [S10, §12.1, Definition 12.3, printed p. 346, PDF p. 350 and §13.4, convention before Proposition 13.14 and Definition 13.16, printed pp. 380–381, PDF pp. 384–385].

## Hints

> [!hint]- Hint 1
> What is the squared length of each root? Compare the coordinate sums of a difference and a sum of distinct basis vectors.

> [!hint]- Hint 2
> Express $2e_n$ using $e_1+e_n$ and $e_1-e_n$. Subtract multiples of $e_j-e_n$ from an integer vector until only its last coordinate remains.

> [!hint]- Hint 3
> Use $J^2=-\mathbf 1_2$ to exponentiate each block. On the resulting lattice of periods, test the sum of the coordinates modulo two.

## Solution

> [!success]- Solution
> ### Approach
> A full turn in any one coordinate plane gives a period. The coroots involve two planes at a time, and the sum of their coordinates is even. A double step along one axis will suffice to prove the converse.
>
> ### Proof
> **Real coroots.** To check the signs in the real root convention, put $u_\epsilon=(1,\epsilon i)^{\mathsf T}$ for $\epsilon=\pm1$. Then $Ju_\epsilon=\epsilon i u_\epsilon$. For $j<k$ take a skew-symmetric matrix whose only nonzero blocks are $C=u_\epsilon u_\delta^{\mathsf T}$ in position $(j,k)$ and $-C^{\mathsf T}$ in position $(k,j)$, where $\delta=\pm1$. The $(j,k)$ block of the commutator with $H(x)$ is
> $$
> x_jJC-x_kCJ=i(\epsilon x_j+\delta x_k)C,
> $$
> since $u_\delta^{\mathsf T}J=-\delta i u_\delta^{\mathsf T}$. The opposite block is the negative transpose of this one. The two $u_\epsilon$ form a basis of $\mathbb C^2$, so the four choices of $C$ span the full $2\times2$ block space. The diagonal skew-symmetric blocks are multiples of $J$ and commute with $H(x)$. This accounts for all of $\mathfrak{so}(2n;\mathbb C)$.
>
> The real roots are therefore $\epsilon e_j+\delta e_k$. Their squared length is two, so $H_\alpha=\alpha$. It follows that $I$ is exactly the integer span in the question.
>
> **Parity.** Each generator has coordinate sum $0$ or $\pm2$, so every element of $I$ has even sum. Since $n\ge2$,
> $$
> 2e_n=(e_1+e_n)-(e_1-e_n)\in I.
> $$
> Conversely, suppose $k\in\mathbb Z^n$ has even sum $s=\sum_j k_j$. Then
> $$
> k=\sum_{j=1}^{n-1}k_j(e_j-e_n)+\frac{s}{2}(2e_n).
> $$
> The last coordinate of the right side is $s-\sum_{j<n}k_j=k_n$, and all coefficients are integers. This proves the reverse inclusion.
>
> **Periods and quotient.** Since $J^2=-\mathbf 1_2$, the even and odd powers in the exponential series give
> $$
> e^{2\pi x_jJ}=\cos(2\pi x_j)\mathbf 1_2+\sin(2\pi x_j)J.
> $$
> This is the identity exactly for $x_j\in\mathbb Z$. All blocks must be the identity independently, so $\Gamma=\mathbb Z^n$. The additive map $k\mapsto\sum_j k_j\bmod 2$ sends $e_1$ to $1$ and has kernel $I$. Thus it identifies $\Gamma/I$ bijectively with $\mathbb Z/2$, with cosets $I$ and $e_1+I$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]
- [[06 - Representation Theory/Concepts/Root Systems#Classical Root Systems|Classical Root Systems]]
- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]
- [[06 - Representation Theory/Concepts/Exponential Map#Examples|Diagonal and Rotation Exponentials]]
- [[01 - Group Theory/Concepts/Quotient Groups|Quotient Groups]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA664 - Rotation Blocks for Special Orthogonal Matrices|LA664]] — Part (c) puts special orthogonal matrices into the plane rotation blocks used to compute $\Gamma$.
- [[01 - Group Theory/Exercises/Exercise G382 - Even Signed Permutations as the Weyl Group of Type D|G382]] — The same type $D_n$ vectors generate reflections that preserve the parity of an integral coordinate sum.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA718 - Coroots and Periods for SO(2n+1)|LA718]] — The additional coroots $\pm2e_j$ in odd dimension already lie in this lattice for $n\ge2$.
- [[06 - Representation Theory/Exercises/Exercise Rep244 - The Nontrivial Loop in SO(n)|Rep244]] — The winding vector $-e_1$ of the displayed rotation belongs to the nonzero coset of $\Gamma/I$.

## Notes

- **Source and proof.** Hall gives the root coordinates. The independent block calculation verifies them with the real-root convention and computes the two lattices without using the fundamental group.
- **Low rank.** For $n=2$ the two orthogonal directions $e_1-e_2$ and $e_1+e_2$ still give the even-sum lattice. For the excluded $n=1$ there are no roots, so $I=0$ and $\Gamma=\mathbb Z$.
- **Orientation.** Hall's block $e^{\theta J}$ rotates by $-\theta$ in the usual plane coordinates. The opposite choice of orientation exchanges $e_1$ and $-e_1$, which differ by $2e_1\in I$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
