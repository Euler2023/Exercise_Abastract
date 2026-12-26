---
title: "Exercise LA716: Coroots and Periods for SU(n)"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - root-systems
  - lattices
  - matrix-exponential
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 1, printed p. 405, PDF p. 409"
source_refs:
  - "S10/ch-13/sec-9/ex-1"
created: 2026-12-26
---

# Exercise LA716: Coroots and Periods for SU(n)

## Problem Statement

> [!question] Original Chapter 13, Exercise 1
> In Exercises 1–4, we consider the maximal commutative subalgebra $\mathfrak t$ of the relevant Lie algebra $\mathfrak k$ given in Sects. 7.7.1–7.7.4. In each case, we identify the Cartan subalgebra $\mathfrak h=\mathfrak t_{\mathbb C}$ with $\mathbb C^n$ by the map given in those sections, *except* that we adjust the map by a factor of $i$, so that $\mathfrak t$ maps to $\mathbb R^n$. We also consider the *real* roots and coroots, which differ by a factor of $i$ from the roots and coroots in Chapter 7.
>
> For the group $\mathrm{SU}(n)$, $n\ge1$, show that coroot lattice $I$ consists of all integer $n$-tuples $(k_1,\ldots,k_n)$ for which $k_1+\cdots+k_n=0$. Show that the kernel $\Gamma$ of the exponential is the same as the coroot lattice.

> [!warning] Source issue — the trace-zero condition in the common setup
> For $\mathrm{SU}(n)$ the $n$ diagonal coordinates are dependent. In §7.7.1 Hall uses $n+1$ entries for rank $n$. With $n$ entries as in this exercise, (7.19)–(7.20) identify $\mathfrak h$ with the **sum-zero subspace** of $\mathbb C^n$, of dimension $n-1$. The real coordinates of $\mathfrak t$ likewise satisfy $\sum_j x_j=0$ [S10, printed pp. 188–189, PDF pp. 195–196]. The common setup on printed p. 405 / PDF p. 409 must be restricted to these subspaces in Exercise 1.

> [!info] Coordinates for the diagonal algebra
> Write $H(x)=i\operatorname{diag}(x_1,\ldots,x_n)$ and use $H(x)\mapsto x$, dividing the original diagonal entries by $i$. The form $\operatorname{tr}(H(x)^*H(y))$ is the Euclidean dot product $x\cdot y$ on the real sum-zero subspace. Equation (7.21) computes the action on the matrix units $E_{jk}$ [S10, §7.7.1, printed p. 189, PDF p. 196].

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
> For $j\ne k$, compute $[H(x),E_{jk}]$. Which vector in the sum-zero subspace pairs with $x$ to give $x_j-x_k$?

> [!hint]- Hint 2
> To express an integral vector of sum zero, use the differences $e_j-e_n$ for $j<n$. What forces the last coordinate?

> [!hint]- Hint 3
> Exponentiate the diagonal matrix entry by entry. Keep the trace condition on the input when solving the period equations.

## Solution

> [!success]- Solution
> ### Approach
> The off-diagonal matrix units give coordinate differences of squared length two. Show that their integer span and the diagonal period equations impose the same two conditions on a vector.
>
> ### Proof
> **The real roots.** Assume $n\ge2$. For $j\ne k$,
> $$
> [H(x),E_{jk}]=i(x_j-x_k)E_{jk}
> =i\langle e_j-e_k,x\rangle E_{jk}.
> $$
> The diagonal subalgebra has eigenvalue zero, and together with these matrix units it spans $\mathfrak{sl}(n;\mathbb C)$. Thus the real roots in our coordinates are exactly $e_j-e_k$, with $j\ne k$. Each belongs to the sum-zero subspace and has squared length two, so each is its own coroot.
>
> **Integer span.** Every coroot has integral entries of sum zero. Conversely, if $k\in\mathbb Z^n$ and $\sum_j k_j=0$, then
> $$
> k=\sum_{j=1}^{n-1}k_j(e_j-e_n).
> $$
> Indeed, the first $n-1$ entries agree and the last entry on the right is $-\sum_{j<n}k_j=k_n$. These generators are independent by their first $n-1$ entries, so they form a lattice basis.
>
> **Periods.** The powers of a diagonal matrix are computed entry by entry. The exponential series gives
> $$
> e^{2\pi H(x)}=\operatorname{diag}(e^{2\pi i x_1},\ldots,e^{2\pi i x_n}).
> $$
> Each diagonal entry is one exactly when the corresponding $x_j$ is an integer. The input already satisfies $\sum_j x_j=0$. Therefore in these coordinates
> $$
> \Gamma=\{k\in\mathbb Z^n:\textstyle\sum_j k_j=0\}=I.
> $$
> For $n=1$ the Lie algebra is zero and the root set is empty. The integer span of the empty set and the period lattice are both $\{0\}$, in agreement with the formula.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]
- [[06 - Representation Theory/Concepts/Root Systems#Classical Root Systems|Classical Root Systems]]
- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]
- [[06 - Representation Theory/Concepts/Exponential Map#Examples|Diagonal and Rotation Exponentials]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Unitary Matrices|Unitary Matrices]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA468 - Coordinate Differences and Dual Bases on Trace Zero Diagonals|LA468]] — Lang's partial sums give another integral expansion, using consecutive differences in place of $e_j-e_n$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA709 - The Normalizer of the Diagonal Torus in SU(n)|LA709]] — Permuting the diagonal coordinates preserves this lattice and gives the type $A_{n-1}$ Weyl action.
- [[06 - Representation Theory/Exercises/Exercise Rep238 - Algebraic and Analytic Integrality for SU(2)|Rep238]] — In rank one the common generator $(1,-1)$ makes the two integrality tests coincide.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA720 - Three Quotients of Period Lattices|LA720]] — Passing from $\mathrm{SU}(3)$ to $\mathrm{PSU}(3)$ adds periods while preserving the sum-zero coroot lattice.

## Notes

- **Source and proof.** The shared introduction and Exercise 1 are transcribed from the same page. The independent proof uses Hall's matrix coordinates and computes both lattices directly.
- **Scale.** For the unscaled map $H\mapsto e^H$ the kernel on $\mathfrak t$ is $2\pi\Gamma$. For instance in $\mathrm{SU}(2)$, $H(1,-1)$ exponentiates to the identity after multiplication by $2\pi$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
