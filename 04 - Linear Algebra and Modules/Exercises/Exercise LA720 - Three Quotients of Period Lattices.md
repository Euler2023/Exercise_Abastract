---
title: "Exercise LA720: Three Quotients of Period Lattices"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - lie-groups
  - lattices
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 5, printed p. 405, PDF p. 409"
source_refs:
  - "S10/ch-13/sec-9/ex-5"
created: 2026-12-26
---

# Exercise LA720: Three Quotients of Period Lattices

## Problem Statement

> [!question] Original Chapter 13, Exercise 5
> Verify the claims in Example 13.19.

> [!info] The three claims and the lattices
> For the Lie algebra $\mathfrak t$ of a maximal torus of a connected compact matrix Lie group $K$, write
> $$
> \Gamma=\{H\in\mathfrak t:\exp_K(2\pi H)=1_K\},
> \qquad
> I=\sum_{\alpha\in R}\mathbb Z H_\alpha,
> \qquad H_\alpha=\frac{2\alpha}{\langle\alpha,\alpha\rangle}.
> $$
> Here $R$ consists of the nonzero real roots, characterized by $[H,X]=i\langle\alpha,H\rangle X$ for all $H\in\mathfrak t$ and some nonzero $X\in\mathfrak k_{\mathbb C}$. Hall uses an invariant inner product [S10, §11.7, Definition 11.34, printed p. 335, PDF p. 340, §12.1, Definition 12.3, printed p. 346, PDF p. 350, and §13.4, Definition 13.16, printed p. 381, PDF p. 385].
>
> Example 13.19 asserts that $\Gamma/I$ is $\mathbb Z/2$ for $\mathrm{SO}(5)$, trivial for $\mathrm{SU}(3)$ and $\mathbb Z/3$ for $\mathrm{PSU}(3)$. With $\omega=e^{2\pi i/3}$, equation (13.4) identifies $\mathrm{PSU}(3)$ with $\mathrm{SU}(3)/\{I_3,\omega I_3,\omega^2 I_3\}$. Hall identifies their Lie algebras via the adjoint representation [S10, §13.4, printed p. 382, PDF p. 386].
>
> The proof of Example 12.13 uses $H(a,b)=\operatorname{diag}(aJ,bJ,0)$ with $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$. In the coordinates $(a,b)$, the real roots for $\mathrm{SO}(5)$ are $\pm e_1,\pm e_2,\pm e_1\pm e_2$, and $e^{2\pi H(a,b)}=I_5$ exactly when both coordinates are integers [S10, §12.2, (12.6) and the proof of Example 12.13, printed pp. 352–353, PDF pp. 356–357].

> [!warning] Source issue — references after Example 13.19
> The first sentence after the example assigns its verification to Exercise 5. The next calls it “Example 5” and cites Proposition 13.10 for comparison [S10, §13.4, printed p. 382, PDF p. 386]. The intended calculation is Example 13.19 verified in Exercise 5. The earlier fundamental group results are Proposition 13.10 for $\mathrm{SO}(5)$ and Proposition 13.11 for $\mathrm{SU}(3)$ [S10, §13.2, printed pp. 377–378, PDF pp. 381–382].

## Hints

> [!hint]- Printed hints
> In the case of $\mathrm{SO}(5)$, make use of the calculations in the proof of Example 12.13. In the case of $\mathrm{PSU}(3)$, note that $X\in\mathfrak{psu}(3)=\mathfrak{su}(3)$ exponentiates to the identity in $\mathrm{PSU}(3)$ if and only if $X$ exponentiates in $\mathrm{SU}(3)$ to a constant multiple of the identity.

> [!hint]- Hint 1
> For $\mathrm{SO}(5)$, compare the two root lengths. What parity condition do all the resulting coroots satisfy?

> [!hint]- Hint 2
> Write a diagonal element of $\mathfrak{su}(3)$ as $i\operatorname{diag}(x_1,x_2,x_3)$ with $\sum_j x_j=0$. A scalar exponential makes all three $x_j$ congruent modulo $\mathbb Z$. Which common residues are possible?

## Solution

> [!success]- Solution
> ### Approach
> Describe the period lattice $\Gamma$ by exponentiating a block diagonal matrix. In each case find a residue map on $\Gamma$ whose kernel is the coroot lattice $I$.
>
> ### Proof
> **The orthogonal group.** Since $J^2=-I_2$, the exponential of $sJ$ is $(\cos s)I_2+(\sin s)J$. This gives $\Gamma=\mathbb Z^2$ in the coordinates of Example 12.13. For the Euclidean inner product, the roots on the axes have squared length $1$ and the diagonal roots have squared length $2$. The coroots are therefore
> $$
> \pm2e_1,\quad \pm2e_2,\quad \pm e_1\pm e_2.
> $$
> Each has even coordinate sum. Conversely, if $u,v\in\mathbb Z$ and $u+v$ is even, then
> $$
> (u,v)=u(e_1-e_2)+\frac{u+v}{2}(2e_2)\in I.
> $$
> The sum modulo $2$ thus has kernel $I$ and takes the value $1$ at $e_1$. It induces $\Gamma/I\cong\mathbb Z/2$.
>
> **The two unitary groups.** Work on the plane $V=\{x\in\mathbb R^3:\sum_j x_j=0\}$ via $H(x)=i\operatorname{diag}(x_1,x_2,x_3)$. The invariant inner product $-\operatorname{tr}(AB)$ induces the dot product on $V$. For $j\ne k$,
> $$
> [H(x),E_{jk}]=i(x_j-x_k)E_{jk}.
> $$
> Both $E_{jk}-E_{kj}$ and $i(E_{jk}+E_{kj})$ are in $\mathfrak{su}(3)$, so the complexification contains every off-diagonal matrix unit. Together with the complex span of the $H(x)$, these span all traceless matrices. The diagonal matrices have weight zero, so the real roots are precisely $e_j-e_k$. They have squared length $2$ and are their own coroots. For both groups this gives
> $$
> I=\mathbb Z(e_1-e_3)+\mathbb Z(e_2-e_3)=V\cap\mathbb Z^3,
> $$
> since $(a,b,-a-b)=a(e_1-e_3)+b(e_2-e_3)$.
>
> In $\mathrm{SU}(3)$ the diagonal entries $e^{2\pi i x_j}$ must all equal $1$. Thus $\Gamma=V\cap\mathbb Z^3=I$ and the quotient is trivial.
>
> In $\mathrm{PSU}(3)$ the exponential is the image of the same diagonal matrix under the quotient map. It is the identity exactly when the entries are equal, since their product is $1$ and their common value must then be a cube root of unity. Hence
> $$
> \Gamma=\{x\in V:x_j-x_k\in\mathbb Z\text{ for all }j,k\}.
> $$
> On this lattice $3x_1=(x_1-x_2)+(x_1-x_3)\in\mathbb Z$. The homomorphism $x\mapsto 3x_1\bmod 3$ has kernel $I$, since $x_1\in\mathbb Z$ forces every coordinate to be integral. The element $(1/3,1/3,-2/3)$ lies in $\Gamma$ and maps to $1$, proving surjectivity. Thus $\Gamma/I\cong\mathbb Z/3$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]
- [[06 - Representation Theory/Concepts/Lie Groups#Periods and Fundamental Groups|Periods and Fundamental Groups]]
- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]
- [[06 - Representation Theory/Concepts/Root Systems#Root Space Decomposition|Root Space Decomposition]]
- [[01 - Group Theory/Concepts/Group Homomorphisms#First Isomorphism Theorem|First Isomorphism Theorem]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]
- [[01 - Group Theory/Concepts/Isomorphism Theorems|Isomorphism Theorems]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA716 - Coroots and Periods for SU(n)|LA716]] — The traceless integer lattice calculation works in every dimension for $\mathrm{SU}(n)$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA718 - Coroots and Periods for SO(2n+1)|LA718]] — The parity map for $\mathrm{SO}(5)$ extends to all odd orthogonal groups in the exercise.
- [[06 - Representation Theory/Exercises/Exercise Rep244 - The Nontrivial Loop in SO(n)|Rep244]] — A single plane rotation represents the odd coset in the period lattice.

## Notes

- **Source and proof.** Hall states the three quotients and supplies the printed hints. The independent verification uses the real roots in the proof of Example 12.13 and the central quotient (13.4). It does not assume the fundamental groups of these groups.
- **Effect of the quotient.** Passing from $\mathrm{SU}(3)$ to $\mathrm{PSU}(3)$ leaves all coroots unchanged and adds two cosets of periods to the diagonal lattice.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
