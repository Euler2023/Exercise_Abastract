---
title: Representation Theory
topic: representation-theory
tags:
  - concept
  - definition
  - linear-algebra
  - representation-theory
  - group-theory
created: 2025-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 10, §§10.1–10.8, printed pp. 290–311, PDF pp. 302–323; Serge Lang, Algebra, rev. 3rd ed., Ch. XVIII, §§1–8, printed pp. 663–702, PDF pp. 678–717; Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., §§4.4–4.5, 12.3, 12.5 and 12.7, printed pp. 92–95, 354, 356, 367–368, 371–372, PDF pp. 103–106, 358, 360, 371–372, 375–376"
source_status: partially-verified
status: not-started
---

# Representation Theory

Representation theory studies abstract algebraic structures by representing their elements as linear transformations of vector spaces. It bridges [[01 - Group Theory/Group Theory Hub|Group Theory]] and [[04 - Linear Algebra and Modules/Linear Algebra and Modules Hub|Linear Algebra]].

## Definition

> [!info] Definition (Group Representation)
> A **representation** of a group $G$ on a vector space $V$ over a field $F$ is a [[01 - Group Theory/Concepts/Group Homomorphisms|group homomorphism]]
> $$
> \rho: G \to GL(V),
> $$
> where $GL(V)$ is the group of invertible linear transformations of $V$.

> [!info] Definition (Degree/Dimension)
> The **degree** (or dimension) of a representation is $\dim_F V$.

In finite dimension, choosing a basis gives a [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Definition|matrix for each linear map]] $\rho(g)$. A [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Change of Basis|change of basis]] conjugates all these matrices by the same invertible matrix.

## Intuition

A representation is a [[01 - Group Theory/Concepts/Group Actions|group action]] in which every symmetry acts linearly. On $\mathbb C^n$ permutations of coordinates preserve the constant line and the sum-zero hyperplane. Restricting to either subspace gives a smaller representation.

## Equivalent Formulations

A representation $\rho: G \to GL(V)$ makes $V$ into a **$G$-module** (or $FG$-module):
- Action: $g \cdot v = \rho(g)(v)$
- This is a module over the [[06 - Representation Theory/Concepts/Group Algebra|group algebra]] $FG$

## Key Properties

The kernel of an intertwiner is invariant in the source and its image is invariant in the target. A change of basis preserves both dimensions. These tests apply also to [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Lie algebra representations]], where the bracket replaces the group law. In the [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|adjoint representation]] of a Lie algebra, the invariant subspaces are exactly its ideals.

## Key Concepts

### Subrepresentations

> [!info] Definition (Subrepresentation)
> A **subrepresentation** is the restricted action on a subspace $W\subseteq V$ satisfying
> $$
> \rho(g)(W) \subseteq W \quad \text{for all } g \in G.
> $$

### Irreducibility

> [!info] Definition (Irreducible Representation)
> A representation is **irreducible** (or simple) if $V\ne0$ and its only invariant subspaces are $\{0\}$ and $V$.

### Morphisms

> [!info] Definition (Intertwining Operator)
> A **$G$-homomorphism** (or intertwining operator) between representations $(\rho_1,V_1)$ and $(\rho_2,V_2)$ is a linear map $\phi:V_1\to V_2$ satisfying
> $$
> \phi\circ\rho_1(g)=\rho_2(g)\circ\phi\quad\text{for every }g\in G.
> $$

**Why a fixed space appears in character orthogonality.** For finite-dimensional representations $(\Pi,V)$ and $(\Sigma,W)$, let $g$ act on the [[04 - Linear Algebra and Modules/Concepts/Hom Functor|space]] $\operatorname{Hom}(V,W)$ by $A\mapsto\Sigma(g)A\Pi(g)^{-1}$. Multiplying the fixed-point equation on the right by $\Pi(g)$ gives exactly the intertwining condition. The linear map
$$
V^*\otimes W\longrightarrow\operatorname{Hom}(V,W),
\qquad \xi\otimes w\longmapsto(v\mapsto\xi(v)w)
$$
sends the [[04 - Linear Algebra and Modules/Concepts/Tensor Product|tensor basis]] of a dual basis and a basis to the matrix units. It respects the action because $g$ takes $\xi$ to $\xi\circ\Pi(g)^{-1}$. Thus the invariant tensors correspond to intertwiners. Hall uses this identification after (12.8) in the proof of Theorem 12.15 [S10, §12.3, printed p. 356, PDF p. 360]. See [[06 - Representation Theory/Concepts/Characters#Compact Groups and Matrix Entries|character orthogonality by averaging]].

> [!warning] Source issue — domain in (12.25)
> The line after (12.25) prints $A\in\operatorname{Hom}(W,V)$ [S10, §12.7, Exercise 3, printed p. 371, PDF p. 375]. The displayed composition requires $A:V\to W$. Exercises 3 and 4 request the two steps above [printed pp. 371–372, PDF pp. 375–376].

## Examples

> [!example] Example 1: Trivial Representation
> $\rho: G \to GL_1(F)$ with $\rho(g) = 1$ for all $g$.
> - Degree 1, always irreducible

> [!example] Example 2: Regular Representation
> For a finite group $G$, take $V=FG$ with $G$ acting by left multiplication.
> - Degree $|G|$
> - Contains every irreducible representation

To verify containment over any field, identify $FG$ with functions on $G$ by coefficients. For an irreducible $V$ choose $0\ne\ell\in V^*$. The map $v\mapsto(g\mapsto\ell(\rho(g^{-1})v))$ intertwines $\rho$ with left translation. It is nonzero at the identity for some $v$, so its invariant kernel is zero. This uses finiteness of $G$ to put every function in $FG$.

**Right translations for compact groups.** For a connected compact matrix Lie group $K$, let $R_xf(y)=f(yx)$ on $\mathcal C(K)$. If $(\Pi,V)$ is an irreducible finite-dimensional complex representation, fix $v_0\ne0$ and take the Hermitian inner product conjugate-linear in the first slot, as in Hall. The map
$$
v\longmapsto f_v,\qquad f_v(y)=\langle v_0,\Pi(y)v\rangle
$$
intertwines $\Pi$ and $R$ because $R_xf_v=f_{\Pi(x)v}$. Its kernel is invariant and misses $v_0$, so it is zero. This realizes $V$ inside the right regular representation [S10, §12.5, (12.24) and Conclusion 12.28, printed pp. 367–368, PDF pp. 371–372]. Hall assigns injectivity to [[06 - Representation Theory/Exercises/Exercise Rep242 - Recovering a Vector from a Matrix Coefficient|Rep242]], which also explains the printed $\mathcal C(X)$ in place of $\mathcal C(K)$.

> [!example] Example 3: Permutation Representation
> Over $\mathbb C$ take $G=S_n$ acting on $\{1,\ldots,n\}$, $n\ge2$.
> $\rho: S_n \to GL_n(\mathbb C)$ where $\rho(\sigma)e_i = e_{\sigma(i)}$
> - Decomposes into trivial + standard representation

> [!example] Example 4 — $S_3$ over $\mathbb{C}$
> The permutation character counts fixed letters. Removing the constant line subtracts one from each count and gives the standard character.
>
> | Name | Degree | Character values on $(e), (12), (123)$ |
> |------|--------|----------------------------------------|
> | Trivial | 1 | $1, 1, 1$ |
> | Sign | 1 | $1, -1, 1$ |
> | Standard | 2 | $2, 0, -1$ |
>
> The squared norm of the last row is $(4+3\cdot0+2\cdot1)/6=1$. Thus the standard plane is irreducible by [[06 - Representation Theory/Concepts/Characters#Orthogonality Relations|character orthogonality]] and complete reducibility. These three rows exhaust the three conjugacy classes.



## Theorems

### Fundamental Theorems

> [!abstract] Maschke's Theorem
> Let $G$ be a finite group and $F$ a field with $\text{char}(F) \nmid |G|$.
> Then every representation of $G$ over $F$ is **completely reducible** (decomposes as a direct sum of irreducibles).

**Finite-dimensional proof.** For an invariant subspace $U$ take any projection $P$ onto it and average $\rho(g)P\rho(g)^{-1}$ over $G$. The average has image in $U$, fixes $U$ and commutes with every $\rho(g)$ by reindexing. Its kernel is an invariant complement. Induct on dimension. For arbitrary modules the same projection argument gives complements, and the conclusion uses the general characterization of semisimple modules.

> [!abstract] Schur's Lemma
> Let $\rho_1,\rho_2$ be finite-dimensional irreducible representations over an algebraically closed field.
> 1. Any $G$-homomorphism $\phi: V_1 \to V_2$ is either zero or an isomorphism
> 2. If $\rho_1 = \rho_2$, then $\phi = \lambda \cdot \text{id}$ for some scalar $\lambda$

**Proof.** A nonzero intertwiner has proper invariant kernel and nonzero invariant image, hence is bijective. An endomorphism has an eigenvalue $\lambda$ under the stated assumptions, so subtracting $\lambda I$ gives an intertwiner with nonzero kernel, necessarily zero. This proves the scalar conclusion. If $\phi_1,\phi_2:V_1\to V_2$ are both nonzero intertwiners then $\phi_2^{-1}\phi_1$ is scalar, giving uniqueness up to scale. Hall gives the corresponding statements for real and complex representations of groups and Lie algebras, with the scalar and proportionality conclusions restricted to complex representations, in Theorem 4.29(1)–(3) [S10, §4.5, printed pp. 94–95, PDF pp. 105–106]. Over $\mathbb R$ the quarter-turn commutes with every planar rotation and fails to be scalar on the irreducible real plane, as in [[06 - Representation Theory/Exercises/Exercise Rep182 - Real Irreducibility and the Commutant of SO2|Rep182]].

### Haar Averaging

> [!abstract] Theorem 4.28 (Hall, §4.4)
> Every finite-dimensional continuous real or complex representation of a compact matrix Lie group is completely reducible [S10, printed pp. 92–94, PDF pp. 103–105].

**Proof.** Use normalized Haar measure $dx$, invariant on both sides for compact groups. For any positive definite inner product set
$$
(v,w)_K=\int_K(\rho(x)v,\rho(x)w)_0\,dx.
$$
For $v\ne0$ the continuous integrand at $(v,v)$ is everywhere positive and has positive minimum. Right invariance gives invariance of the averaged form by substituting $xg$ for $x$. Every invariant subspace then has an invariant orthogonal complement, so induction splits $V$ into irreducibles. Hall constructs the right-invariant integral from a volume form. Existence of Haar probability for general compact groups is an external input.

A second average $P=\int_K\rho(x)\,dx$ projects onto the fixed space. Left invariance gives $\rho(g)P=P$, and normalization gives $Pv=v$ on fixed vectors. Applying this to the action on $\operatorname{Hom}(V,W)$ yields the character inner product [S10, §12.3, Lemma 12.16, printed p. 354, PDF p. 358].

> [!abstract] Character Theory
> The character of a finite-dimensional representation is
> $$
> \chi_\rho(g)=\operatorname{tr}(\rho(g)).
> $$
> Characters determine finite-dimensional complex representations of finite groups, and continuous finite-dimensional complex representations of compact groups, up to isomorphism.

**Reason.** Complete reducibility gives a finite sum of irreducible characters. Pairing with each irreducible character recovers its multiplicity by [[06 - Representation Theory/Concepts/Characters#Orthogonality Relations|orthogonality]]. The two representations have the same constituents with the same multiplicities.

## Character Table

For finite group $G$ over $\mathbb{C}$:
- Rows: irreducible representations
- Columns: conjugacy classes
- Entry: $\chi_i(g_j)$

> [!tip] Orthogonality Relations
> $$
> \frac{1}{|G|}\sum_{g\in G}\overline{\chi_i(g)}\chi_j(g)=\delta_{ij}.
> $$
> $$
> \sum_i\overline{\chi_i(g)}\chi_i(h)=\begin{cases}|C_G(g)| & g\sim h,\\0 & \text{otherwise}.\end{cases}
> $$

The column relation follows by weighting each character-table column by $\sqrt{|C|/|G|}$ for the corresponding conjugacy class $C$. The resulting square matrix has orthonormal rows and hence orthonormal columns. Squareness uses the finite complex character theorem.

## Applications

1. **Counting** - Burnside's lemma, Pólya enumeration
2. **Quantum mechanics** - Symmetry groups, selection rules
3. **Number theory** - Artin $L$-functions, modularity
4. **Chemistry** - Molecular symmetry, spectroscopy
5. **Coding theory** - Group codes

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]] describes the vector space in which the intertwiner equations are linear.
- [[01 - Group Theory/Concepts/Group Actions|Group Actions]] explains the underlying action and its kernel.
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]] supplies the compact-group setting.
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]] gives the infinitesimal version of intertwiners.
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]] identifies invariant subspaces with ideals.
- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product]] and [[04 - Linear Algebra and Modules/Concepts/Hom Functor|Hom Functor]] identify invariant tensors with intertwiners.
- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[04 - Linear Algebra and Modules/Concepts/Vector Spaces|Vector Spaces]]
- [[04 - Linear Algebra and Modules/Concepts/Module Definition|Module Definition]]
- [[06 - Representation Theory/Concepts/Characters|Characters]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

The finite-group material retains its earlier partial verification against Artin and Lang. Hall supplies the compact-group applications of the tensor identification and right translations. The fixed-point, basis and kernel arguments above are independent derivations of steps left to Exercises 3, 4 and 8. The finite-dimensional Maschke and Schur arguments and regular embedding are independent proofs. The averaging argument follows Hall's Theorem 4.28 with normalized measure. Existence of Haar probability and completeness of the finite complex character table are imported.
