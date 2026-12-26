---
title: Lie Groups
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
created: 2026-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, §§9.5–9.7, printed pp. 272–280, PDF pp. 284–292 (matrix-group setting only). Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., §§11.1–11.5 and 13.4, selected passages on printed pp. 312–331, 379–382, PDF pp. 317–336, 383–386"
source_status: partially-verified
status: not-started
---

# Lie Groups

## Definition

> [!info] Definition (Lie Group)
> A **Lie group** is a group $G$ that is also a smooth manifold, such that the group operations are smooth maps:
> - Multiplication: $m: G \times G \to G$, $(g, h) \mapsto gh$
> - Inversion: $i: G \to G$, $g \mapsto g^{-1}$

Equivalently: a group object in the category of smooth manifolds.

## Matrix Lie Groups

The following [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|classical groups]] are matrix Lie groups.

> [!info] Definition (Matrix Lie Group)
> A **matrix Lie group** is a closed subgroup of $\text{GL}_n(\mathbb{C})$ (or $\text{GL}_n(\mathbb{R})$).

### Classical Groups

The table assumes $n\ge2$. At $n=1$ the real and complex special linear groups are both trivial and compact.

| Group | Definition | Dimension | Compact? |
|-------|------------|-----------|----------|
| $\text{GL}_n(\mathbb{R})$ | Invertible $n \times n$ real matrices | $n^2$ | No |
| $\text{GL}_n(\mathbb{C})$ | Invertible $n \times n$ complex matrices | $2n^2$ | No |
| $\text{SL}_n(\mathbb{R})$ | $\det(A) = 1$ | $n^2 - 1$ | No |
| $\text{SL}_n(\mathbb{C})$ | $\det(A) = 1$ | $2(n^2 - 1)$ | No |
| $\text{O}(n)$ | $A^T A = I$ | $\frac{n(n-1)}{2}$ | Yes |
| $\text{SO}(n)$ | $A^T A = I$, $\det = 1$ | $\frac{n(n-1)}{2}$ | Yes |
| $\text{U}(n)$ | $A^\dagger A = I$ | $n^2$ | Yes |
| $\text{SU}(n)$ | $A^\dagger A = I$, $\det = 1$ | $n^2 - 1$ | Yes |
| $\text{SP}_{2n}(\mathbb{R})$ | $P^TJP=J$ | $n(2n+1)$ | No |
| $\text{Sp}(n)$ | Compact quaternionic unitary group | $n(2n+1)$ | Yes |

> [!warning] Notation
> Artin writes $SP_{2n}$ for the noncompact real matrix group preserving a skew-symmetric form. Many Lie theory texts write $Sp(n)$ for the compact quaternionic unitary group. These are different real Lie groups; see [[04 - Linear Algebra and Modules/Concepts/Symplectic Groups|Symplectic Groups]].

### Key Examples

> [!example] Example 1: $\text{SO}(2)$ - Rotations in the Plane
> $$
> \text{SO}(2) = \left\{\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} : \theta \in \mathbb{R}\right\}
> $$
> Topologically: $\text{SO}(2) \cong S^1$ (circle).

> [!example] Example 2: $\text{SU}(2)$ - Unit Quaternions
> $$
> \text{SU}(2) = \left\{\begin{pmatrix} \alpha & -\bar{\beta} \\ \beta & \bar{\alpha} \end{pmatrix} : |\alpha|^2 + |\beta|^2 = 1\right\}
> $$
> Topologically: $\text{SU}(2) \cong S^3$ (3-sphere).

> [!example] Example 3: $\text{SO}(3)$ - Rotations in 3D
> $\dim \text{SO}(3) = 3$ (axis + angle).
> $\text{SU}(2) \to \text{SO}(3)$ is a 2-to-1 covering (spin double cover).

## Properties

### Connected Components

| Group | $\pi_0(G)$ (components) |
|-------|------------------------|
| $\text{GL}_n(\mathbb{R})$ | $\mathbb{Z}/2\mathbb{Z}$ |
| $\text{O}(n)$ | $\mathbb{Z}/2\mathbb{Z}$ |
| $\text{GL}_n(\mathbb{C})$ | Trivial (connected) |
| $\text{SL}_n$, $\text{SU}(n)$, $\text{SO}(n)$ | Trivial (connected) |

### Fundamental Groups

| Group | $\pi_1(G)$ |
|-------|------------|
| $\text{SO}(2)$ | $\mathbb{Z}$ |
| $\text{SO}(3)$ | $\mathbb{Z}/2\mathbb{Z}$ |
| $\text{SU}(2)$ | Trivial (simply connected) |
| $\text{SU}(n)$ | Trivial |
| $\text{SO}(n)$, $n \geq 3$ | $\mathbb{Z}/2\mathbb{Z}$ |

### Periods and Fundamental Groups

Why can two groups with the same Lie algebra have different fundamental groups? Passing from $\mathrm{SU}(3)$ to $\mathrm{PSU}(3)$ leaves the roots unchanged, but a path in $\mathrm{SU}(3)$ ending at a scalar cube root of unity now projects to a loop.

> [!abstract] Proposition 13.14, Definition 13.16 and Corollary 13.18 (Hall, §13.4)
> For a connected compact matrix Lie group $K$, take a [[#Maximal Tori|maximal torus]] $T$ with Lie algebra $\mathfrak t$. Write $\Gamma$ for the periods of the scaled [[06 - Representation Theory/Concepts/Exponential Map|exponential map]] on $\mathfrak t$ and $I$ for the [[06 - Representation Theory/Concepts/Root Systems#Alcoves and Affine Reflections|coroot lattice]] of its real roots $R$. Then
> $$
> \Gamma=\{H\in\mathfrak t:e^{2\pi H}=1\},\qquad
> I=\sum_{\alpha\in R}\mathbb Z\,\frac{2\alpha}{\langle\alpha,\alpha\rangle}
> \subseteq\Gamma,\qquad
> \pi_1(T)\cong\Gamma,\qquad \pi_1(K)\cong\Gamma/I.
> $$
> A period $\gamma$ represents the loop $s\mapsto e^{2\pi s\gamma}$ for $0\le s\le1$ [S10, printed pp. 380–381, PDF pp. 384–385].

**Derivation from Hall's theorems.** Lift a based torus loop to $\mathfrak t$ starting at zero. Its endpoint belongs to $\Gamma$. Paths there with the same endpoints are homotopic by linear interpolation. Concatenating two loops adds the endpoints because the second lift starts at the end of the first. This identifies $\pi_1(T)$ with $\Gamma$. Theorem 13.15 makes the inclusion map on fundamental groups surjective, and Theorem 13.17 identifies its kernel with $I$ [S10, printed p. 381, PDF p. 385]. Taking the quotient gives the result.

For $\mathrm{SU}(3)$ both lattices consist of integral triples of sum zero. For $\mathrm{PSU}(3)$ the period lattice also contains $(1,1,-2)/3$ and its double. The common fractional part of the three entries determines the coset, so there are exactly three. See [[04 - Linear Algebra and Modules/Exercises/Exercise LA720 - Three Quotients of Period Lattices|LA720]] for the calculation in Example 13.19 [S10, printed p. 382, PDF p. 386]. At the opposite extreme, a torus has no roots, so $I=0$ and no periods disappear.

### Maximal Tori

For which collections of elements of a compact group can one choose a single torus? In $\mathrm{SU}(n)$ a commuting family of unitary matrices has an orthonormal common eigenbasis. Rescaling one basis vector makes the change of basis special unitary. In $\mathrm{SO}(3)$ the four diagonal sign matrices of determinant one commute, but no torus contains them. Their common eigenspaces are the three coordinate lines, so their centralizer in $\mathrm{SO}(3)$ consists of just those four matrices. A connected subgroup of a finite group is trivial.

> [!abstract] Definitions 11.6 and 11.8 (Hall, §11.2) — Maximal torus and Weyl group
> Let $K$ be a connected compact matrix Lie group. A torus $T\subseteq K$ is isomorphic as a Lie group to $(S^1)^k$. It is maximal if no larger torus in $K$ contains it. For such a $T$ set
> $$
> N(T)=\{x\in K:xTx^{-1}=T\},\qquad W=N(T)/T.
> $$
> A coset $xT$ acts on $T$ by conjugation. This is independent of the representative because $T$ is commutative [S10, printed pp. 314–315, PDF pp. 319–320].

> [!abstract] Theorem 11.9 (Hall, §11.2) — Torus Theorem
> In a connected compact matrix Lie group, (1) any two maximal tori are conjugate and (2) each element lies in some maximal torus [S10, printed p. 316, PDF p. 321].

**Proof outline.** Fix one maximal torus $T$. Hall proves that every element is conjugate into $T$ using the [[#Mapping Degree|degree of the conjugation map]] below. Hence every element belongs to a conjugate of $T$. For another maximal torus $S$, take an element whose powers are dense in $S$. Conjugating that element into $T$ puts the closure of its powers in $T$ as well, so maximality gives equality [S10, proof following Lemma 11.12, printed pp. 316–317, PDF pp. 321–322]. Taking logarithms on each circle now gives [[06 - Representation Theory/Concepts/Exponential Map#Surjectivity|surjectivity of the exponential map]].

> [!warning] Source issue — circle coordinates in Proposition 11.4
> The statement prints $e^{2\pi\theta_j}$ for the coordinates of $t$ [S10, §11.1, printed p. 312, PDF p. 317]. For real $\theta_j$ the proof uses $e^{2\pi i\theta_j}$ [printed p. 314, PDF p. 319]. With this correction, the powers of $t$ are dense precisely when $1,\theta_1,\ldots,\theta_k$ are rationally independent. The proof uses the character calculation in [[06 - Representation Theory/Exercises/Exercise Rep234 - Continuous Characters of a Torus|Rep234]]. A nonzero exponent vector $m$ gives a character taking $t$ to $1$ exactly when $\sum_j m_j\theta_j\in\mathbb Z$.

### Quotient Manifolds

> [!abstract] Theorem 11.22 (Hall, §11.4) — Smooth structure on $G/H$
> For a matrix Lie group $G$ and a closed subgroup $H$, the space of left cosets has a smooth structure of dimension $\dim G-\dim H$. (1) The quotient map $Q$ is smooth. (2) Its differential at $I$ maps $\mathfrak g$ onto $T_{[I]}(G/H)$ with kernel $\mathfrak h$. (3) The left action is smooth [S10, printed p. 326, PDF p. 331].

Choose a vector space complement $\mathfrak f$ of $\mathfrak h$ in $\mathfrak g$. Lemma 11.21 (Slice Lemma) gives the local product coordinates $(X,h)\mapsto ge^Xh$ after left translation, for $X$ in a neighborhood of $0$ in $\mathfrak f$ [S10, printed pp. 324–325, PDF pp. 329–330]. The map $Q$ simply forgets $h$. Its local section $[ge^X]\mapsto ge^X$ lets us compute the action by multiplying in $G$ and projecting back. Hall constructs the charts and proves (1). He leaves (2) and (3) to [[06 - Representation Theory/Exercises/Exercise Rep237 - The Smooth Left Action and Quotient Differential on G Mod H|Rep237]].

### Mapping Degree

> [!abstract] Definitions 11.13 and 11.15, Theorem 11.16 and Corollary 11.17 (Hall, §11.3)
> Let $f:M\to N$ be smooth between compact connected oriented manifolds without boundary of the same positive dimension. A value $y$ is regular if $df_x$ is invertible at every preimage $x$. The sum
> $$
> \deg f=\sum_{x\in f^{-1}(y)}\operatorname{sgn}\det(df_x)
> $$
> in oriented bases is independent of the regular value. A nonzero count forces surjectivity [S10, printed pp. 317–318, PDF pp. 322–323].

A missing point would be regular with empty fiber and count zero. Conversely, a nonempty fiber can have cancelling signs, as in [[06 - Representation Theory/Exercises/Exercise Rep235 - A Surjective Circle Map of Degree Zero|Rep235]]. Hall's proof of independence moves one point to another by orientation-preserving diffeomorphisms. The local step in a coordinate rectangle is assigned to [[06 - Representation Theory/Exercises/Exercise Rep236 - Moving a Point by Diffeomorphisms of a Rectangle|Rep236]] [S10, end of the proof of Theorem 11.16, printed p. 322, PDF p. 327].

> [!abstract] Definition 11.25 and Corollary 11.29 (Hall, §11.5) — Degree of the conjugation map
> For a maximal torus $T$ of a connected compact matrix Lie group $K$ of positive dimension, consider
> $$
> \Phi:T\times(K/T)\longrightarrow K,\qquad (t,xT)\longmapsto xtx^{-1}.
> $$
> The Weyl group is finite and orientations can be chosen so that $\deg\Phi=|W|$ [S10, (11.10), printed p. 328, PDF p. 333, and printed p. 331, PDF p. 336].

Replacing $x$ by $xs$ for $s\in T$ leaves $xtx^{-1}$ unchanged. The quotient dimension formula makes the two dimensions equal. In the proof of Lemma 11.12 Hall chooses a dense generator of $T$ as a regular value. Its preimages correspond to $W$ and all local signs agree [S10, printed p. 331, PDF p. 336]. This proves surjectivity and supplies the conjugacy step in the torus theorem. For the trivial connected group that step holds directly.

## The Lie Algebra

> [!info] Key Connection
> Every Lie group $G$ has an associated [[06 - Representation Theory/Concepts/Lie Algebras|Lie algebra]] $\mathfrak{g} = T_e G$, the tangent space at the identity.
>
> For matrix groups: $\mathfrak{g} = \{X : e^{tX} \in G \text{ for all } t\}$

| Lie Group | Lie Algebra | Description |
|-----------|-------------|-------------|
| $\text{GL}_n$ | $\mathfrak{gl}_n$ | All $n \times n$ matrices |
| $\text{SL}_n$ | $\mathfrak{sl}_n$ | Traceless matrices |
| $\text{O}(n)$, $\text{SO}(n)$ | $\mathfrak{so}_n$ | Skew-symmetric: $X^T = -X$ |
| $\text{U}(n)$ | $\mathfrak{u}_n$ | Skew-Hermitian: $X^\dagger = -X$ |
| $\text{SU}(n)$ | $\mathfrak{su}_n$ | Skew-Hermitian + traceless |

## Homomorphisms

> [!info] Definition
> A **Lie group homomorphism** $\phi: G \to H$ is a smooth group homomorphism.

> [!abstract] Theorem
> Every Lie group homomorphism $\phi: G \to H$ induces a Lie algebra homomorphism $d\phi: \mathfrak{g} \to \mathfrak{h}$.
>
> If $G$ is simply connected, the converse holds: Lie algebra homomorphisms lift to Lie group homomorphisms.

## Representations

> [!info] Definition
> A **representation** of a Lie group $G$ is a smooth homomorphism $\rho: G \to \text{GL}(V)$.

Finite-dimensional complex representations of compact Lie groups are completely reducible. Averaging a positive definite Hermitian form over normalized Haar measure gives an invariant inner product, so invariant subspaces have invariant orthogonal complements. The Peter–Weyl theorem concerns the Hilbert space $L^2(G)$.

## Classification

> [!info] Compact simple Lie types — external classification
> Up to local isomorphism, the connected compact groups with simple Lie algebra have classical representatives $\mathrm{SU}(n)$ for $n\ge2$, $\mathrm{SO}(n)$ for $n=3$ or $n\ge5$, and $\mathrm{Sp}(n)$ for $n\ge1$, or exceptional type $G_2,F_4,E_6,E_7,E_8$. Some low-rank entries coincide locally. This list records Lie algebra types. Global forms can differ by a finite central quotient, as with $\mathrm{SU}(2)$ and $\mathrm{SO}(3)$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Root Systems|Root Systems]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Symplectic Groups|Symplectic Groups]]
- [[01 - Group Theory/Group Theory Hub|Group Theory]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

The Artin reference covers the matrix-group setting. The maximal torus, quotient and degree statements above use Hall's Chapter 11. The proof outlines omit the general degree argument and the full differential computation for the conjugation map. The comparison of commuting families in the two classical groups is an independent illustration. The correction to Proposition 11.4 follows its proof.

The period calculation uses the covering argument of Proposition 13.14. It takes Theorems 13.15 and 13.17 as inputs and derives Corollary 13.18. Hall states both theorems in §13.4 and defers their proofs to §13.7. The comparison of the two global forms of type $A_2$ uses the independent calculation linked above.

The page remains partially verified. The abstract Lie group results, component and fundamental group tables, Haar averaging, Peter–Weyl theory and the compact classification are standard inputs outside this chapter check. The classification concerns local isomorphism and excludes the abelian case $\mathrm{SO}(2)$ and the nonsimple Lie algebra of $\mathrm{SO}(4)$.
