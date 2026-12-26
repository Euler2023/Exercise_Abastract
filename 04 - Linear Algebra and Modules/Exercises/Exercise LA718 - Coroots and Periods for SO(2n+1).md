---
title: "Exercise LA718: Coroots and Periods for SO(2n+1)"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - root-systems
  - lattices
  - matrix-exponential
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 3, printed p. 405, PDF p. 409"
source_refs:
  - "S10/ch-13/sec-9/ex-3"
created: 2026-12-26
---

# Exercise LA718: Coroots and Periods for SO(2n+1)

## Problem Statement

> [!question] Original Chapter 13, Exercise 3
> In Exercises 1–4, we consider the maximal commutative subalgebra $\mathfrak t$ of the relevant Lie algebra $\mathfrak k$ given in Sects. 7.7.1–7.7.4. In each case, we identify the Cartan subalgebra $\mathfrak h=\mathfrak t_{\mathbb C}$ with $\mathbb C^n$ by the map given in those sections, *except* that we adjust the map by a factor of $i$, so that $\mathfrak t$ maps to $\mathbb R^n$. We also consider the *real* roots and coroots, which differ by a factor of $i$ from the roots and coroots in Chapter 7.
>
> For the group $\mathrm{SO}(2n+1)$, $n\ge1$, show that the coroot lattice $I$ is the set of integer linear combinations of vectors of the form $\pm2e_j$ and $\pm e_j\pm e_k$, with $j\ne k$. Conclude that, as for $\mathrm{SO}(2n)$, the coroot lattice consists of all integer $n$-tuples $(k_1,k_2,\ldots,k_n)$ for which $k_1+\cdots+k_n$ is even and the kernel $\Gamma$ of the exponential consists of all integer $n$-tuples.

> [!info] Type $B_n$ coordinates
> Write
> $$
> J=\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
> H(x)=\operatorname{diag}(x_1J,\ldots,x_nJ,0),\qquad x\in\mathbb R^n.
> $$
> The last block is $1\times1$. Dividing Hall's Chapter 7 coordinates $ix$ by $i$ identifies $H(x)$ with $x$, and $\operatorname{tr}(H(x)^*H(y))/2=x\cdot y$. The first $2n$ coordinates give the roots $\pm e_j\pm e_k$ for $j<k$, and the last row and column add the roots $\pm e_j$ [S10, §§7.7.2–7.7.3, (7.22)–(7.23) and the type $B_n$ calculation, printed pp. 190–192, PDF pp. 197–199].

> [!warning] Source issue — positions of the last-column blocks
> The unnumbered calculation with $B_1$ and $B_2$ in §7.7.3 places each column in rows $2k,2k+1$ of the last column [S10, printed p. 191, PDF p. 198]. For $k=n$ this would put a nonzero entry on the diagonal. Use **rows $2k-1,2k$** and the corresponding columns in the last row for the negative transpose. The final root list on printed p. 192 / PDF p. 199 is correct.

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
> Compare the squared lengths of $e_j$ and $e_j+e_k$. What happens to the shorter vector on passing to its coroot?

> [!hint]- Hint 2
> If the coordinate sum is even, use differences of basis vectors to move the entire sum into one coordinate. Which coroot can supply that remainder?

> [!hint]- Hint 3
> The last diagonal block of $H(x)$ is zero. Check what this contributes to the exponential and what conditions the other blocks impose.

## Solution

> [!success]- Solution
> ### Approach
> The extra coordinate gives a root of length one along each axis. Its coroot is a double step, so the parity restriction survives even though a single turn in any one plane is a period.
>
> ### Proof
> **Real roots and coroots.** The upper left $2n\times2n$ skew-symmetric block contributes $\pm e_j\pm e_k$ for distinct indices by (7.23). Indeed the eigenvalues on its off-diagonal blocks are $i(\pm x_j\pm x_k)$, and its diagonal blocks commute with $H(x)$. To check the remaining directions, write $D=\operatorname{diag}(x_1J,\ldots,x_nJ)$ and let
> $$
> X_b=\begin{pmatrix}0&b\\-b^{\mathsf T}&0\end{pmatrix},
> \qquad b\in\mathbb C^{2n}.
> $$
> Block multiplication gives $[H(x),X_b]=X_{Db}$ since $D^{\mathsf T}=-D$. If the only nonzero pair of $b$ is $(1,\pm i)^{\mathsf T}$ in positions $2j-1,2j$, then $Db=\pm ix_j b$. These columns span $\mathbb C^{2n}$ as $j$ and the sign vary, so the additional roots are exactly $\pm e_j$.
>
> The two-coordinate roots have squared length two and the axial roots squared length one. Therefore the real coroots are
> $$
> \pm e_j\pm e_k\quad(j<k),\qquad
> \pm2e_j\quad(1\le j\le n).
> $$
> By definition their integer span is $I$.
>
> **Determining the span.** Each displayed vector has integral entries of even sum. If $k\in\mathbb Z^n$ has sum $2m$, then
> $$
> k-\sum_{j=2}^n k_j(e_j-e_1)=2m e_1.
> $$
> The subtracted terms and $m(2e_1)$ are all in $I$, proving that $I$ consists of all integer vectors of even sum. For $n=1$ the sum on the left is empty and this says $I=2\mathbb Z$.
>
> **Periods.** The last zero block exponentiates to $1$. For each of the other blocks, $J^2=-\mathbf 1_2$ gives
> $$
> e^{2\pi x_jJ}=
> \begin{pmatrix}
> \cos(2\pi x_j)&\sin(2\pi x_j)\\
> -\sin(2\pi x_j)&\cos(2\pi x_j)
> \end{pmatrix}.
> $$
> The full exponential is the identity exactly when every $x_j\in\mathbb Z$. Thus $\Gamma=\mathbb Z^n$ in every stated rank.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]
- [[06 - Representation Theory/Concepts/Root Systems#Classical Root Systems|Classical Root Systems]]
- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]
- [[06 - Representation Theory/Concepts/Exponential Map#Examples|Diagonal and Rotation Exponentials]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Orthogonal Matrices|Orthogonal Matrices]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep213 - Simplicity of Complex so5|Rep213]] — The rank-two calculation uses these same last-column root vectors and the corrected block indices.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA717 - Coroots and Periods for SO(2n)|LA717]] — For $n\ge2$ the two-coordinate coroots alone generate the even-sum lattice.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA719 - Coroots and Periods for Sp(n)|LA719]] — Replacing each axial root $e_j$ by $2e_j$ divides its coroot by two and removes the parity constraint.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA720 - Three Quotients of Period Lattices|LA720]] — The $\mathrm{SO}(5)$ calculation uses parity in rank two to identify the quotient $\Gamma/I$.
- [[06 - Representation Theory/Exercises/Exercise Rep244 - The Nontrivial Loop in SO(n)|Rep244]] — The parity of the winding sum distinguishes the two loop classes even for $\mathrm{SO}(3)$.

## Notes

- **Source and proof.** The independent proof uses the even-dimensional root calculation in (7.23) and checks the additional root vectors directly. The description of the integer span also covers $n=1$ without invoking the even-dimensional exercise outside its range.
- **A single turn.** The period $e_1$ lies outside $I$ but $2e_1\in I$. The coordinate sum modulo two maps $\Gamma$ onto $\mathbb Z/2$ with kernel $I$, so $e_1$ represents the unique nonzero coset.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
