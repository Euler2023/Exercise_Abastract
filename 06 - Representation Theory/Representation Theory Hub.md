---
title: Representation Theory Hub
alias:
  - Representation Theory
  - Group Representations
tags:
  - hub
  - representation-theory
topic: representation-theory
created: 2025-01-19
---

# Representation Theory

Representation theory studies abstract algebraic structures by representing their elements as linear transformations of vector spaces. It essentially linearizes group theory, allowing us to apply the powerful tools of linear algebra to understand groups.

## Core Concepts

### Foundations
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory Definition]]
- [[06 - Representation Theory/Concepts/Group Algebra|Group Algebra]]
- [[06 - Representation Theory/Concepts/Characters|Characters]]
- [[06 - Representation Theory/Concepts/Induced Representations and Frobenius Reciprocity|Induced Representations and Frobenius Reciprocity]]
- [[06 - Representation Theory/Concepts/Isotypic Components and Clifford Theory|Isotypic Components and Clifford Theory]]
- [[06 - Representation Theory/Concepts/Character Rings and Adams Operations|Character Rings and Adams Operations]]

### Linear Algebra Prereqs
- [[Vector Spaces]]
- [[Linear Transformations]]
- [[Eigenvalues and Eigenvectors]]

### Lie Theory
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]] — Integrate infinitesimal maps and test whether the image is closed.
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]] — Lift paths and compute the kernel of a universal covering homomorphism.
- [[06 - Representation Theory/Concepts/Borel Subgroups|Borel Subgroups]]
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]]
- [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations|Fiber Bundles and Fibrations]] — Local product charts and homotopy lifting for projections of matrix groups.
- [[06 - Representation Theory/Concepts/Hopf Fibration|Hopf Fibration]] — Complex lines, circle bundles and the first column of a rotation.
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Casimir Tensors and Invariant Elements|Casimir Tensors and Invariant Elements]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[06 - Representation Theory/Concepts/Root Systems|Root Systems]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]] — Find the unique dominant point of an orbit, including on the walls.
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]
- [[06 - Representation Theory/Concepts/Weyl Character Formula|Weyl Character Formula]]

### Infinite-Dimensional & Moonshine
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras|Kac-Moody Algebras]]
- [[06 - Representation Theory/Concepts/Affine Lie Algebras|Affine Lie Algebras]]
- [[06 - Representation Theory/Concepts/Vertex Operator Algebras|Vertex Operator Algebras]]
- [[06 - Representation Theory/Concepts/Monstrous Moonshine|Monstrous Moonshine]]
- [[06 - Representation Theory/Concepts/Monster Group|Monster Group]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]

## Exercises by Difficulty

### Beginner
```dataview
TABLE status, source
FROM "06 - Representation Theory/Exercises"
WHERE difficulty = "beginner"
SORT file.name ASC
```

### Intermediate
```dataview
TABLE status, source
FROM "06 - Representation Theory/Exercises"
WHERE difficulty = "intermediate"
SORT file.name ASC
```

### Advanced
```dataview
TABLE status, source
FROM "06 - Representation Theory/Exercises"
WHERE difficulty = "advanced"
SORT file.name ASC
```

## Key Theorems

> [!abstract] Maschke's Theorem
> For finite group $G$ and field $F$ with $\text{char}(F) \nmid |G|$:
> Every representation is completely reducible (direct sum of irreducibles).

> [!abstract] Schur's Lemma
> A $G$-homomorphism between irreducibles is either zero or an isomorphism.
> Endomorphisms of a nonzero finite-dimensional irreducible representation over an algebraically closed field are scalars.

> [!abstract] Orthogonality Relations
> For a finite group the irreducible complex characters are an orthonormal basis of the complex class functions for the normalized counting measure.

> [!abstract] Weyl's Theorem (Lie Algebras)
> Every finite-dimensional complex representation of a finite-dimensional complex semisimple Lie algebra is completely reducible.

> [!abstract] Highest Weight Classification
> After choosing a Cartan subalgebra and positive roots, the finite-dimensional irreducible complex representations of a finite-dimensional complex semisimple Lie algebra are classified up to isomorphism by dominant integral weights.

> [!abstract] Weyl-Kac Character Formula
> For a symmetrizable Kac–Moody algebra, the character of an irreducible integrable highest weight module is the quotient of two Weyl alternants.

> [!abstract] Jacobi Triple Product (from Affine sl₂)
> For $0<|q|<1$ and $z\ne0$, the normalization used here gives
> $$
> \prod_{n=1}^\infty (1-q^n)(1-zq^{n-1})(1-z^{-1}q^n) = \sum_{m \in \mathbb{Z}}(-1)^m z^m q^{m(m-1)/2}.
> $$
> The constant term in $q$ on both sides is $1-z$.

> [!abstract] Monstrous Moonshine (Borcherds, 1992)
> The McKay-Thompson series $T_g(\tau)$ for each $g \in \mathbb{M}$ is a Hauptmodul for a genus-zero subgroup of $\text{SL}_2(\mathbb{R})$.

## Connection Summary

| Concept | Group Theory | Linear Algebra |
|---------|--------------|----------------|
| **Object** | Group $G$ | Vector Space $V$ |
| **Action** | Action on Set | Linear Transformation |
| **Structure** | Subgroup | Subspace |
| **Decomposition** | Simple Groups | Irreducible Representations |
| **Measurement** | Conjugacy Class | Trace (Character) |

## Related Areas

- [[01 - Group Theory/Group Theory Hub|Group Theory]] - The source of symmetry
- [[Linear Algebra and Modules Hub|Linear Algebra]] - The tool for analysis
- [[Linear Algebra and Modules Hub|Module Theory]] - Generalization to rings
