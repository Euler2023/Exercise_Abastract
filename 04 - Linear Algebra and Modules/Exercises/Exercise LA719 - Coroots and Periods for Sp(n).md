---
title: "Exercise LA719: Coroots and Periods for Sp(n)"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - root-systems
  - lattices
  - matrix-exponential
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 4, printed p. 405, PDF p. 409"
source_refs:
  - "S10/ch-13/sec-9/ex-4"
created: 2026-12-26
---

# Exercise LA719: Coroots and Periods for Sp(n)

## Problem Statement

> [!question] Original Chapter 13, Exercise 4
> In Exercises 1–4, we consider the maximal commutative subalgebra $\mathfrak t$ of the relevant Lie algebra $\mathfrak k$ given in Sects. 7.7.1–7.7.4. In each case, we identify the Cartan subalgebra $\mathfrak h=\mathfrak t_{\mathbb C}$ with $\mathbb C^n$ by the map given in those sections, *except* that we adjust the map by a factor of $i$, so that $\mathfrak t$ maps to $\mathbb R^n$. We also consider the *real* roots and coroots, which differ by a factor of $i$ from the roots and coroots in Chapter 7.
>
> For the group $\mathrm{Sp}(n)$, $n\ge1$, show that the coroot lattice $I$ is the set of integer linear combinations of vectors of the form $\pm e_j$ and $\pm e_j\pm e_k$, with $j\ne k$. Conclude that both the coroot lattice and the kernel $\Gamma$ of the exponential consist of all integer $n$-tuples.

> [!info] The compact symplectic group and type $C_n$
> Hall's $\mathrm{Sp}(n)=\mathrm{Sp}(n;\mathbb C)\cap\mathrm U(2n)$ is the compact symplectic group [S10, §1.2.8, printed p. 12, PDF p. 24]. Its complexified Lie algebra and the chosen real diagonal subalgebra have the forms
> $$
> X=\begin{pmatrix}A&B\\C&-A^{\mathsf T}\end{pmatrix},
> \quad B^{\mathsf T}=B,\quad C^{\mathsf T}=C,
> \qquad
> H(x)=\operatorname{diag}(ix_1,\ldots,ix_n,-ix_1,\ldots,-ix_n).
> $$
> In §7.7.4 the first $n$ diagonal entries are $a_j=ix_j$, with $x_j$ real. Dividing these coordinates by $i$ gives $x\in\mathbb R^n$, and the inner product $\operatorname{tr}(H(x)^*H(y))/2$ becomes $x\cdot y$. Hall lists the roots $\pm e_j\pm e_k$ for $j<k$ and $\pm2e_j$ for all $j$ [S10, §7.7.4, (7.24)–(7.26) and surrounding discussion, printed pp. 192–193, PDF pp. 199–200].

> [!warning] Source issue — the indices after (7.25)
> The line after (7.25) prints $a_k-a_l$ for the root of the matrix with diagonal blocks $E_{jk}$ and $-E_{kj}$ [S10, printed p. 193, PDF p. 200]. Its eigenvalue is **$a_j-a_k$**, since left and right multiplication of $E_{jk}$ by $\operatorname{diag}(a_1,\ldots,a_n)$ multiply it by $a_j$ and $a_k$, respectively. The final list of roots on that page is unchanged.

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
> Compute the squared lengths of $2e_j$ and $e_j+e_k$ separately. Which coroots give the standard basis?

> [!hint]- Hint 2
> Check both inclusions in $\mathbb Z^n$ for the integer span of the coroots. For the exponential, compare positions $j$ and $n+j$.

> [!hint]- Hint 3
> In rank one the only roots are $\pm2e_1$. Test a half-integer and an integer in the two diagonal entries of the scaled exponential.

## Solution

> [!success]- Solution
> ### Approach
> The long roots $2e_j$ give unit coordinate coroots. The corresponding diagonal entries of the exponential occur in reciprocal pairs, with one free phase per pair.
>
> ### Proof
> **Real root coordinates.** Put $D=i\operatorname{diag}(x_1,\ldots,x_n)$. Since $H(x)=\operatorname{diag}(D,-D)$, the commutator with $X$ above is
> $$
> [H(x),X]=
> \begin{pmatrix}
> [D,A]&DB+BD\\
> -DC-CD&-[D,A]^{\mathsf T}
> \end{pmatrix}.
> $$
> In the $A$ block the matrix unit $E_{jk}$ has eigenvalue $i(x_j-x_k)$. Its paired block $-E_{kj}$ has the same eigenvalue. For $j<k$, the symmetric unit $E_{jk}+E_{kj}$ in the $B$ block has eigenvalue $i(x_j+x_k)$, and in the $C$ block it has the opposite eigenvalue. Using $E_{jj}$ in those two blocks gives $2ix_j$ and $-2ix_j$. These units span all three independent blocks. Discarding the zero eigenvalues from the diagonal of $A$ gives precisely the real roots in Hall's list.
>
> **Coroots.** A root $\pm e_j\pm e_k$ with $j\ne k$ has squared length two, so it is its own coroot. The axial roots have squared length four, giving
> $$
> H_{\pm2e_j}=\frac{2(\pm2e_j)}4=\pm e_j.
> $$
> All these coroots have integral coordinates, proving $I\subseteq\mathbb Z^n$. Since each $e_j$ is a coroot, every $k=\sum_j k_je_j$ with $k_j\in\mathbb Z$ belongs to $I$. Thus $I=\mathbb Z^n$.
>
> **Periods.** Exponentiating the diagonal entries gives
> $$
> e^{2\pi H(x)}
> =\operatorname{diag}(z_1,\ldots,z_n,z_1^{-1},\ldots,z_n^{-1}),
> \qquad z_j=e^{2\pi i x_j}.
> $$
> This is the identity if and only if $z_j=1$ for each $j$, equivalently $x\in\mathbb Z^n$. Hence $\Gamma=\mathbb Z^n=I$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]
- [[06 - Representation Theory/Concepts/Root Systems#Classical Root Systems|Classical Root Systems]]
- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]
- [[06 - Representation Theory/Concepts/Exponential Map#Examples|Diagonal and Rotation Exponentials]]
- [[04 - Linear Algebra and Modules/Concepts/Symplectic Groups#Notation Warning|Compact and Real Symplectic Groups]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA657 - Paths and Determinants in the Compact Symplectic Group|LA657]] — The same reciprocal phases give paths to the identity and force the determinant to be one.
- [[01 - Group Theory/Exercises/Exercise G383 - Signed Permutations as the Weyl Groups of Types B and C|G383]] — Rescaling an axial root preserves its reflection but changes the length of its coroot.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA718 - Coroots and Periods for SO(2n+1)|LA718]] — The axial roots in type $B_n$ give only double steps, so the coroot lattice there has index two in $\mathbb Z^n$.

## Notes

- **Source and proof.** The independent block computation checks Hall's type $C_n$ list and then compares the two lattices directly. All matrices here refer to the compact real form or its complexification. The noncompact real symplectic matrix group $\mathrm{Sp}(n;\mathbb R)$ is a different group.
- **Rank one.** There are no two-coordinate roots for $n=1$. The roots $\pm2e_1$ still give coroots $\pm e_1$, and $x_1=1/2$ gives $-\mathbf 1_2$ while $x_1=1$ gives $\mathbf 1_2$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
