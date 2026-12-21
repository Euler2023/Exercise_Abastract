---
title: "Exercise Rep120: Irreducibility of Spherical Harmonics"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - harmonic-polynomials
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. XIII, Exercises, Exercise 35, printed pp. 551-552, PDF pp. 566-567"
created: 2026-09-26
---

# Exercise Rep120: Irreducibility of Spherical Harmonics

## Problem Statement

> [!question] Lang, Chapter XIII, Exercise 35 (continuation of Exercise 34)
> Prove that the representation of $O(n)=U_n(\mathbb R)$ on $\operatorname{Har}(n,d)$ is irreducible.
>
> **Printed proof guidance.** Lang cites Helgason, Vilenkin, and Howe–Tan, then sketches the Howe–Tan route. Use the $O(n)$-invariant Hermitian product
>
> $$
> (P,Q)=\int_{S^{n-1}}P(x)\overline{Q(x)}\,d\sigma(x).
> $$
>
> Evaluation $\lambda(P)=P(e_n)$ is $O(n-1)$-invariant, where $O(n-1)$ fixes $e_n$. Its representing harmonic polynomial $Q_n$ projects nontrivially onto every nonzero $O(n)$-submodule. An $O(n-1)$-invariant homogeneous polynomial has the form $\sum_{j+2k=d}c_jx_n^j r_{n-1}^{2k}$; show the harmonic condition determines its coefficients recursively and conclude irreducibility.

> [!info] The space and action in Exercises 33–35
> The degree-$d$ harmonic space consists of homogeneous polynomials killed by $\Delta=\sum_i\partial_{X_i}^2$. For $n\ge3$ over an algebraically closed field of characteristic zero, Exercise 34 asks one to show that this space is spanned by $(\sum_i c_iX_i)^d$ with $\sum_i c_i^2=0$ [S2, Ch. XIII, Exs. 33–34, printed pp. 550–551, PDF pp. 565–566].
>
> Exercise 35 introduces the real orthogonal group, a complex Hermitian integral and the right action $P\cdot A=P\circ A$ [S2, Ch. XIII, Ex. 35, printed pp. 551–552, PDF pp. 566–567]. We use the equivalent left action $g\cdot P=P\circ g^{-1}$ and prove irreducibility first over $\mathbb C$, then over $\mathbb R$.

> [!warning] Source issue in the projection argument
> On printed p. 552 (PDF p. 567), Lang denotes the projection onto $M$ by $Q_n^M$ and then writes $Q_n^H$ without introducing $H$. We keep the same submodule $M$ throughout. The restriction of evaluation is nonzero for **nonzero** $M$. The recurrence determines an invariant harmonic polynomial only up to scale, so a further argument is needed to rule out a proper submodule.

## Hints

> [!hint]- Hint 1
> The integral defines a positive-definite inner product: a homogeneous polynomial vanishing on the real unit sphere is zero. Orthogonal complements of invariant subspaces are invariant.

> [!hint]- Hint 2
> Set $z=X_n$ and $\rho=X_1^2+\cdots+X_{n-1}^2$. Every $O(n-1)$-invariant homogeneous polynomial is a sum of $c_kz^{d-2k}\rho^k$.

> [!hint]- Hint 3
> Apply $\Delta$ to that sum. A recurrence makes the space of $O(n-1)$-invariant harmonic polynomials at most one-dimensional. Then project the representing vector for evaluation onto a putative submodule and its orthogonal complement.

## Solution

> [!success]- Solution
> ### Approach
> Show that the stabilizer fixes a single harmonic line, then project the evaluation vector onto two hypothetical invariant summands to obtain a contradiction.
>
> ### Proof
> **Proof scope:** Independently completed Howe–Tan argument
>
> Let $n\ge3$, $d\ge0$, and $\mathcal H=\operatorname{Har}_{\mathbb C}(n,d)$. For $A=g^{-1}$ the chain rule gives
> $$
> \Delta(P\circ A)(x)=
> \sum_{j,k}\left(\sum_i A_{ji}A_{ki}\right)(\partial_j\partial_kP)(Ax)
> =(\Delta P)(Ax),
> $$
> since $AA^{\mathsf T}=I$. Thus $\mathcal H$ is stable. The surface measure $d\sigma$ is invariant under every orthogonal transformation, including reflections, so substitution in the integral makes the action unitary. The Hermitian product is linear in its first argument.
>
> The product is positive definite. If $(P,P)=0$, continuity and positive measure of each nonempty open patch force $P$ to vanish on the sphere. Homogeneity gives $P(x)=\|x\|^dP(x/\|x\|)=0$ for every nonzero real $x$, and continuity gives $P(0)=0$. Successive use of the univariate root bound in each variable shows that a complex polynomial vanishing on $\mathbb R^n$ is zero. Every invariant subspace has an invariant orthogonal complement since $(g\cdot P,Q)=(P,g^{-1}\cdot Q)$.
>
> **The zonal harmonic line.** Write $z=X_n$ and $\rho=X_1^2+\cdots+X_{n-1}^2$. If a polynomial is fixed by the stabilizer $K=O(n-1)$ of $e_n$, its restriction to $(s,0,\ldots,0,z)$ is even in $s$, because a reflection sends $s$ to $-s$. Since $O(n-1)$ acts transitively on spheres in the first $n-1$ coordinates, the polynomial equals a polynomial in $\rho,z$ on all real points, hence identically. Homogeneity forces
>
> $$
> P=\sum_{k=0}^{\lfloor d/2\rfloor}c_k z^{d-2k}\rho^k.
> $$
>
> For $j\ge2$ the second $z$-derivative is $j(j-1)z^{j-2}\rho^k$, and it vanishes for $j=0,1$. For $k\ge1$, differentiating $\rho^k$ with respect to $X_i$ gives $2kX_i\rho^{k-1}$ for $i<n$. A second differentiation and summation give
>
> $$
> \Delta_{n-1}(z^j\rho^k)
> =\big(2k(n-1)+4k(k-1)\big)z^j\rho^{k-1}
> =2k(2k+n-3)z^j\rho^{k-1}.
> $$
>
> For $k=0$, $\Delta_{n-1}(z^j)=0$. Comparing the coefficient of $z^{d-2k-2}\rho^k$ in $\Delta P=0$ gives, for $0\le k<\lfloor d/2\rfloor$,
>
> $$
> (d-2k)(d-2k-1)c_k
> +2(k+1)(2k+n-1)c_{k+1}=0.
> $$
>
> These equations account for all terms of $\Delta P$. Every denominator $2(k+1)(2k+n-1)$ is nonzero, so $c_0=P(e_n)$ determines every coefficient. Conversely, setting $c_0=1$ and solving successively constructs a harmonic polynomial with value $1$ at $e_n$. For $d=0,1$ the recurrence is empty and the normalized polynomials are $1,z$. Thus $\dim\mathcal H^K=1$ and $\mathcal H\ne0$.
>
> **No proper nonzero invariant subspace.** The evaluation functional $\lambda(P)=P(e_n)$ is $K$-invariant. By finite-dimensional Hermitian duality there is a unique $Q_n\in\mathcal H$ with $\lambda(P)=(P,Q_n)$ for all $P$; its $K$-invariance follows from that of $\lambda$ and of the inner product.
>
> Suppose $0\ne M\subsetneq\mathcal H$ is $O(n)$-invariant. Both $M$ and $M^\perp$ are nonzero invariant subspaces. If evaluation vanished on either one, say $N$, then for $P\in N$ and every $g\in O(n)$ we would have $P(g e_n)=\lambda(g^{-1}\cdot P)=0$. Transitivity on the sphere and homogeneity would force $P=0$, a contradiction.
>
> For each $N=M,M^\perp$, the orthogonal projection $Q_n^N$ satisfies $(P,Q_n^N)=(P,Q_n)=\lambda(P)$ for all $P\in N$, hence $Q_n^N\ne0$. Each $k\in K$ preserves both summands of $\mathcal H=M\oplus M^\perp$. Uniqueness of the components of $k\cdot Q_n=Q_n$ makes both projections $K$-fixed. This gives two nonzero orthogonal vectors in the one-dimensional space $\mathcal H^K$, a contradiction. We conclude that $\mathcal H$ is irreducible over $\mathbb C$.
>
> Finally, $\Delta$ has real coefficients, so a complex polynomial is harmonic precisely when its real and imaginary parts are harmonic. Thus $\mathcal H$ is the complexification of $\operatorname{Har}_{\mathbb R}(n,d)$. A proper nonzero invariant real subspace would complexify to a proper nonzero invariant complex subspace, by preservation of dimensions. Hence the real representation is irreducible as well.

## Related Concepts

- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA415 - Fischer Pairing and Harmonic Decomposition|LA415]] — Computes the dimension of each harmonic space and its orthogonal complement for the Fischer pairing.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA416 - Isotropic Powers Span Harmonic Polynomials|LA416]] — Describes the same complex harmonic space by explicit spanning polynomials.

## Notes

- The proof also works for the full group $O(2)$. Its stabilizer $O(1)$ interchanges the two points of each nonzero one-dimensional sphere, and the recurrence denominators remain nonzero. For $n=1$, only degrees $0,1$ give nonzero harmonic spaces, both one-dimensional. The zero space in higher degrees is excluded by the definition of irreducibility.

- **Source and proof status:** The exercise begins at [S2, Ch. XIII, Ex. 35, printed p. 551, PDF p. 566], and its bibliography and Howe–Tan sketch continue on printed p. 552 / PDF p. 567. The recurrence and final orthogonal-projection contradiction are supplied independently; no theorem from the cited books is imported.
- **Printed references:** Helgason, *Topics in Harmonic Analysis on Homogeneous Spaces* (1981), §3, Theorem 3.1(ii); Vilenkin, *Special Functions and the Theory of Group Representations* (1968), Chapter IX, §2; and Howe–Tan, *Non-Abelian Harmonic Analysis* (1992). Their citations and the source's sketch are background context; the solution above supplies the missing derivation.
- **Notation boundary:** Lang writes $O(n)=U_n(\mathbb R)$ for the real orthogonal group; this is distinct from the complex unitary group $U(n)$. The source switches from Exercise 34's algebraically closed field to real orthogonal symmetry and a complex Hermitian inner product, so both scalar fields are made explicit above.
