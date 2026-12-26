---
title: Semisimple Lie Algebras
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
created: 2026-01-19
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., Chs. 7–10, especially Thms. 10.9 and 10.14"
source_status: partially-verified
status: not-started
---

# Semisimple Lie Algebras

## Definition

### Definitions

Work with finite-dimensional [[06 - Representation Theory/Concepts/Lie Algebras|Lie algebras]] over $\mathbb C$ unless another field is specified. Simplicity is tested over the given field. In particular, a simple real Lie algebra can have a nonsimple [[06 - Representation Theory/Concepts/Lie Algebras#Complexification and Real Forms|complexification]].

> [!info] Definition (Simple Lie Algebra)
> A Lie algebra $\mathfrak{g}$ is **simple** if:
> 1. $\dim \mathfrak{g} > 1$
> 2. The only ideals are $\{0\}$ and $\mathfrak{g}$

> [!info] Definitions 7.1–7.2 (Hall, §7.1) — Reductive and semisimple
> A complex Lie algebra $\mathfrak g$ is **reductive** if $\mathfrak g\cong\mathfrak k_{\mathbb C}$ for the Lie algebra $\mathfrak k$ of a compact matrix Lie group. It is **semisimple** if it is reductive and $Z(\mathfrak g)=0$. A **compact real form** of such a semisimple algebra is a real Lie subalgebra $\mathfrak k$ isomorphic to the Lie algebra of a compact matrix Lie group with $\mathfrak g=\mathfrak k\oplus i\mathfrak k$ as real vector spaces [S10, printed pp. 169–170, PDF pp. 176–177].

## Intuition

The center condition is essential. For example, $\mathfrak{gl}(n;\mathbb C)$ is the complexification of $\mathfrak u(n)$, by taking skew-Hermitian and Hermitian parts. Its scalar matrices are central, so it is reductive but fails the semisimplicity test for every $n\ge1$.

The converse test also needs care. For the two-dimensional algebra with $[x,y]=y$, an element commuting with both generators has both coefficients zero. Yet $\mathbb Cy$ is an abelian ideal. Thus trivial center alone does not imply semisimplicity.

## Key Properties

> [!info] Conventional definition via the radical
> A Lie algebra $\mathfrak{g}$ is **semisimple** if its radical is zero:
> $$
> \text{rad}(\mathfrak{g}) = 0
> $$
>
> The radical is the largest solvable ideal. An algebra is solvable if iterating $I\mapsto[I,I]$ eventually gives zero. Thus a vanishing radical excludes every nonzero solvable ideal.

> [!abstract] Theorem 7.8 (Hall, §7.1) — Decomposition into simple ideals
> A complex semisimple Lie algebra in the sense of Definition 7.1 decomposes as a Lie algebra direct sum $\mathfrak{g} \cong \mathfrak{g}_1 \oplus \cdots \oplus \mathfrak{g}_k$ with each $\mathfrak{g}_i$ simple [S10, printed p. 173, PDF p. 180].

Hall proves this direction by splitting off orthogonal complements of ideals using Proposition 7.5 [S10, printed pp. 172–173, PDF pp. 179–180]. The unnumbered converse immediately after Theorem 7.8 is an external input. In particular, invoking a compact real form for an arbitrary complex simple Lie algebra uses this converse.

### Characterizations

> [!abstract] Cartan's Criterion (external theorem)
> For a finite-dimensional Lie algebra $\mathfrak{g}$ over a field of characteristic zero, using the radical definition,
>
> $\mathfrak{g}$ is semisimple $\iff$ the Killing form $\kappa$ is non-degenerate.

### The Killing Form

> [!info] Definition
> The [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms#Two Different Invariant Forms|Killing form]] is the symmetric bilinear form:
> $$
> \kappa(X, Y) = \text{tr}(\text{ad}_X \circ \text{ad}_Y)
> $$

For any finite-dimensional Lie algebra, Jacobi and cyclicity of trace give $\kappa([X,Y],Z)=\kappa(X,[Y,Z])$. This is the [[06 - Representation Theory/Concepts/Lie Algebras#The Killing Form|trace pairing in the adjoint representation]].

**Why the center matters.** In Hall's setting, Proposition 7.4 gives an inner product for which $(\operatorname{ad}_X)^\dagger=\operatorname{ad}_{X^*}$, where $(A+iB)^*=-A+iB$ for $A,B\in\mathfrak k$ [S10, §7.1, (7.2)–(7.3), printed p. 171, PDF p. 178]. In an orthonormal basis this yields

$$
\kappa(X,X^*)=\operatorname{tr}\bigl(\operatorname{ad}_X(\operatorname{ad}_X)^\dagger\bigr)
=\sum_{j,k}|(\operatorname{ad}_X)_{jk}|^2.
$$

The right side vanishes precisely when $X$ is central. Thus for a reductive algebra the radical of this bilinear form is the center. For a semisimple algebra it is zero. This independent argument answers the nondegeneracy question in [[06 - Representation Theory/Exercises/Exercise Rep210 - Invariance and Nondegeneracy of the Killing Form|Rep210]] [S10, §7.8, Exercise 6(b), printed p. 194, PDF p. 201]. For a Cartan subalgebra $\mathfrak h=\mathfrak t_{\mathbb C}$ built from the compact real form, $X\in\mathfrak h$ implies $X^*\in\mathfrak h$, so the same test proves nondegeneracy on $\mathfrak h$ in the semisimple case.

> [!warning] Source issue
> Proposition 7.4, after (7.1), quantifies $X,Y\in\mathfrak g$ after fixing $X\in\mathfrak k$. The two free arguments in (7.1) are $Y,Z\in\mathfrak g$ [S10, printed p. 171, PDF p. 178]. Equation (7.3) gives the adjoint identity used here.

### Structure Theory

#### Cartan Subalgebra

> [!info] Definition 7.10 (Hall, §7.2) — Cartan subalgebra
> For a complex semisimple Lie algebra, a Cartan subalgebra $\mathfrak h$ is commutative, equals its centralizer in $\mathfrak g$, and has $\operatorname{ad}_H$ diagonalizable for every $H\in\mathfrak h$. The first two conditions say that $\mathfrak h$ is maximal commutative [S10, printed pp. 174–175, PDF pp. 181–182].

When $\mathfrak g=\mathfrak k_{\mathbb C}$ is complex semisimple with compact real form $\mathfrak k$, take any maximal commutative subalgebra $\mathfrak t\subseteq\mathfrak k$. Proposition 7.11 gives the Cartan subalgebra $\mathfrak h=\mathfrak t_{\mathbb C}$ used below [S10, §7.2, printed p. 175, PDF p. 182].

Hall also applies the three tests outside the semisimple case, where they can fail to produce any Cartan subalgebra. In the complex Heisenberg algebra every adjoint operator squares to zero. A diagonalizable one must therefore vanish, and the center alone is too small to be maximal commutative. Under the alternative definition as a nilpotent self-normalizing subalgebra, the whole Heisenberg algebra qualifies.

Properties:
- Any two Cartan subalgebras of a complex semisimple algebra are carried to one another by an automorphism [S10, §8.11, Theorem 8.50(1), printed p. 237, PDF p. 244, stated with an external reference].
- $\dim \mathfrak{h} = \text{rank}(\mathfrak{g})$
- In every finite-dimensional representation in the stated complex semisimple setting, the commuting operators from $\mathfrak h$ are simultaneously diagonalizable by the [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Weight Space Decomposition|weight space decomposition]].

#### Root Space Decomposition

> [!abstract] Proposition 7.16 (Hall, §7.3) — Root decomposition
> For a complex semisimple Lie algebra with Cartan subalgebra $\mathfrak h=\mathfrak t_{\mathbb C}$ as above, simultaneous diagonalization gives a direct sum of vector spaces [S10, Definition 7.15 and Proposition 7.16, printed p. 177, PDF p. 184].
> $$
> \mathfrak{g} = \mathfrak{h} \oplus \bigoplus_{\alpha \in \Phi} \mathfrak{g}_\alpha
> $$
>
> Here $\Phi \subset \mathfrak{h}^*$ is the [[06 - Representation Theory/Concepts/Root Systems|root system]] and
> $$
> \mathfrak{g}_\alpha = \{X \in \mathfrak{g} : [H, X] = \alpha(H)X \ \forall H \in \mathfrak{h}\}
> $$

Here we use the functional $H\mapsto\langle\alpha,H\rangle$ in place of Hall's vector $\alpha$. Each root space is one-dimensional, and the only multiples of a root that are roots are its two signs [S10, §7.3, Theorem 7.23(1)–(2), printed p. 180, PDF p. 187].

#### Bracket Relations

For $\alpha, \beta \in \Phi$:
- $[\mathfrak{g}_\alpha, \mathfrak{g}_\beta] \subset \mathfrak{g}_{\alpha+\beta}$ if $\alpha + \beta \in \Phi$
- $[\mathfrak{g}_\alpha, \mathfrak{g}_\beta] = 0$ if $\alpha + \beta \neq 0$ and $\alpha + \beta \notin \Phi$
- $[\mathfrak{g}_\alpha, \mathfrak{g}_{-\alpha}] \subset \mathfrak{h}$

These inclusions follow from Jacobi [S10, §7.3, Proposition 7.17, printed p. 177, PDF p. 184]. In the semisimple case Theorem 7.19 supplies opposite root vectors with nonzero bracket $H_\alpha$ [S10, (7.7), printed p. 178, PDF p. 185]. One-dimensionality then gives $[\mathfrak g_\alpha,\mathfrak g_{-\alpha}]=\mathbb C H_\alpha$.

These three elements span a copy of $\mathfrak{sl}_2$, with $H_\alpha$ the coroot in $\mathfrak h$. Its action on each module reduces questions of integrality to [[06 - Representation Theory/Concepts/sl2 Representations|rank one]].

> [!warning] Source issue
> Equation (7.8) prints $\langle\alpha,X_\alpha\rangle=2$ [S10, printed p. 178, PDF p. 185]. Comparing $[H_\alpha,X_\alpha]=2X_\alpha$ with the root equation gives $\langle\alpha,H_\alpha\rangle=2$.

**A boundary case.** In the semidirect product $\mathfrak{sl}(2;\mathbb C)\ltimes\mathbb C^2$ with the standard action, $H=\operatorname{diag}(1,-1)$ in the first summand acts with weights $0,\pm2$ there and $\pm1$ on the column ideal. The zero eigenspace is $\mathbb C H$, so this line meets the three Cartan tests. Yet $1$ and $2$ both occur and the opposite column lines commute. The abelian column ideal prevents semisimplicity, as proved in [[06 - Representation Theory/Exercises/Exercise Rep212 - A Nonsemisimple Extension of sl2 by Its Standard Module|Rep212]] [S10, §7.8, Exercise 8, printed pp. 194–195, PDF pp. 201–202].

## Examples

> [!example] Example 1: $\mathfrak{sl}_n(\mathbb{C})$
> - Simple for $n \geq 2$
> - Rank: $n - 1$
> - Dimension: $n^2 - 1$
> - Root system: $A_{n-1}$

> [!example] Example 2: $\mathfrak{so}_n(\mathbb{C})$
> - Simple for $n \geq 3$ (except $\mathfrak{so}_4 \cong \mathfrak{sl}_2 \oplus \mathfrak{sl}_2$)
> - $\mathfrak{so}_{2n+1}$: type $B_n$
> - $\mathfrak{so}_{2n}$: type $D_n$

> [!example] Example 3: $\mathfrak{sp}_{2n}(\mathbb{C})$
> Hall writes $\mathfrak{sp}(n;\mathbb C)$ for this complex Lie algebra of $2n\times2n$ matrices. The block model has a free $n\times n$ block and two symmetric blocks [S10, §7.7.4, printed p. 192, PDF p. 199]. Its compact real form is $\mathfrak{sp}(n)$ [S10, §7.1, proof of Example 7.3, printed p. 170, PDF p. 177]. The split real form $\mathfrak{sp}_{2n}(\mathbb R)$ is different.
> - Simple for $n \geq 1$ (note: $\mathfrak{sp}_2 \cong \mathfrak{sl}_2$)
> - Rank: $n$
> - Dimension: $n(2n+1)$

## Theorems

### Classification

> [!abstract] Theorem 8.51 (Hall, §8.11) — Classification
> Every simple complex Lie algebra is isomorphic to exactly one member of the list [S10, printed p. 238, PDF p. 245].
>
> | Type | Algebra | Description | Rank |
> |------|---------|-------------|------|
> | $A_n$ | $\mathfrak{sl}_{n+1}$ | Traceless matrices | $n \geq 1$ |
> | $B_n$ | $\mathfrak{so}_{2n+1}$ | Odd orthogonal | $n \geq 2$ |
> | $C_n$ | $\mathfrak{sp}_{2n}$ | Symplectic | $n \geq 3$ |
> | $D_n$ | $\mathfrak{so}_{2n}$ | Even orthogonal | $n \geq 4$ |
>
> **Exceptional**:
> $G_2$, $F_4$, $E_6$, $E_7$, $E_8$

The lower bounds avoid duplicates. For example, $B_2=C_2$ up to isomorphism and $D_3\cong A_3$, whereas $D_2\cong A_1\oplus A_1$. Hall invokes the classification of [[06 - Representation Theory/Concepts/Root Systems#Classification Theorem|irreducible root systems]] and the correspondence between semisimple Lie algebras and root systems [S10, §8.11, Theorems 8.49–8.50, printed p. 237, PDF p. 244]. The full classification proof is external.

### Complete Reducibility

> [!abstract] Theorem 10.9 (Hall, §10.3) — Complete reducibility
> Every finite-dimensional representation of a semisimple Lie algebra over $\mathbb{C}$ is completely reducible.
>
> Such a module decomposes as a direct sum of irreducible modules [S10, printed p. 275, PDF p. 281].

**Proof outline.** For a nonzero submodule $W\subseteq V$ consider the maps in $\operatorname{Hom}(V,W)$ restricting to a scalar on $W$. Under the [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Hom Space|induced Hom action]], maps vanishing on $W$ form a submodule of codimension one in this space. Lemma 10.10 gives an invariant complementary line, and Proposition 10.8 makes its action trivial. A generator of the line rescales to an equivariant retraction onto $W$. Its kernel splits off $W$ [S10, §10.3, printed pp. 275–277, PDF pp. 281–283]. Hall proves the codimension-one step using the Casimir operator.

### Representation Theory

#### Highest Weight Classification

> [!abstract] Theorems 9.4–9.5 (Hall, §9.1) — Highest weights
> Fix a positive root system. Finite-dimensional irreducible representations of a complex semisimple Lie algebra are classified by [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Dominant Weights|dominant integral highest weights]] [S10, printed p. 243, PDF p. 250].
>
> A weight $\lambda \in \mathfrak{h}^*$ is:
> - **Integral**: $\langle \lambda, \alpha^\vee \rangle \in \mathbb{Z}$ for all simple roots $\alpha$
> - **Dominant**: $\langle \lambda, \alpha^\vee \rangle \geq 0$ for all simple roots $\alpha$

For each dominant integral weight $\lambda$, there is a unique such representation $L(\lambda)$ up to isomorphism. The classification is cited here.

#### Weyl Character Formula

> [!abstract] Theorem 10.14 (Hall, §10.4) — Weyl character formula
> For $L(\lambda)$ as above, evaluate $e^\nu$ at $H\in\mathfrak h$ as $\exp(\nu(H))$. Wherever the denominator is nonzero [S10, printed p. 279, PDF p. 285],
> $$
> \text{ch}(L(\lambda)) = \frac{\sum_{w \in W} (-1)^{\ell(w)} e^{w(\lambda + \rho)}}{\sum_{w \in W} (-1)^{\ell(w)} e^{w(\rho)}}
> $$
>
> where $\rho = \frac{1}{2}\sum_{\alpha \in \Phi^+} \alpha$ and $(-1)^{\ell(w)}=\det(w)$ for the Weyl group $W$.

#### Weyl Dimension Formula

> [!abstract] Theorem 10.18 (Hall, §10.5) — Weyl dimension formula
> For the same finite-dimensional irreducible [S10, printed p. 284, PDF p. 290],
> $$
> \dim L(\lambda) = \prod_{\alpha \in \Phi^+} \frac{\langle \lambda + \rho, \alpha \rangle}{\langle \rho, \alpha \rangle}.
> $$

The formulas are cited here. See [[06 - Representation Theory/Concepts/Weyl Character Formula#Weyl Dimension Formula|the limit at the origin]] for why direct substitution into the character quotient fails in positive rank.

### Universal Enveloping Algebra

> [!info] Definition
> The **universal enveloping algebra** $U(\mathfrak{g})$ is the associative algebra:
> $$
> U(\mathfrak{g}) = T(\mathfrak{g}) / \langle X \otimes Y - Y \otimes X - [X, Y] \rangle
> $$

The quotient is by the two-sided ideal generated by the displayed relations for all $X,Y\in\mathfrak g$. A Lie action extends uniquely to a unital $U(\mathfrak g)$-action, since products act by composition and the relations vanish. See [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Verma Modules|Verma modules]] for an application.

#### Casimir Element

For complex semisimple $\mathfrak g$, choose bases $x_i,x^i$ dual under the Killing form. The [[04 - Linear Algebra and Modules/Concepts/Casimir Tensors and Invariant Elements|Casimir tensor]] $\sum_i x_i\otimes x^i$ corresponds to the identity endomorphism via the invariant pairing. The diagonal adjoint action therefore kills it. Multiplication intertwines that action with commutation, so $\Omega=\sum_i x_i x^i$ commutes with all generators and lies in $Z(U(\mathfrak g))$. On a finite-dimensional complex irreducible it acts by a scalar, since any nonzero eigenspace is invariant. Changing the invariant pairing can change this scalar.

### Levi Decomposition

> [!abstract] Levi decomposition (external theorem, characteristic zero)
> Every finite-dimensional Lie algebra $\mathfrak{g}$ decomposes as:
> $$
> \mathfrak{g} = \text{rad}(\mathfrak{g}) \rtimes \mathfrak{s}
> $$
>
> where $\mathfrak{s}$ is a semisimple subalgebra (the **Levi factor**).

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras|Kac-Moody Algebras]] generalizes the finite-type Cartan matrix construction.
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]] distinguishes the Killing form from the defining trace form.
- [[06 - Representation Theory/Concepts/Weyl Character Formula|Weyl Character Formula]] explains the character and dimension formulas.
- [[04 - Linear Algebra and Modules/Concepts/Casimir Tensors and Invariant Elements|Casimir Tensors and Invariant Elements]] gives the basis-independent tensor construction.
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Root Systems|Root Systems]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]
- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Hall proves the decomposition, root-space and highest-weight results cited above and Theorems 10.9, 10.14 and 10.18. The complete reducibility proof runs through printed p. 277 / PDF p. 283. Only its reduction to codimension one is outlined here. The centrality argument for the Killing-form Casimir is independent.

**Chapter 7 verification.** Definition 7.1 requires both reductivity and zero center. Hall proves the decomposition into simple ideals and cites the converse externally. The trace calculation and five-dimensional example above are independent derivations of assigned exercises. The zero-radical characterization, the full Cartan criterion, the general nilpotent self-normalizing convention and Levi decomposition are external background. Hall's classification in §8.11 relies on results given without full proof.
