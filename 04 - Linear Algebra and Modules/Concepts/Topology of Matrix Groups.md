---
title: Topology of Matrix Groups
aliases:
  - Topological Properties of Matrix Groups
topic: linear-algebra
tags:
  - concept
  - definition
  - linear-algebra
  - matrix-groups
  - topology
created: 2026-08-10
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 1, printed p. 262, PDF p. 274; Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., Definitions 1.3–1.4, printed p. 4, PDF p. 16"
source_status: verified
status: not-started
---

# Topology of Matrix Groups

## Definition

### Ambient Topology

Identify $M_n(\mathbb R)$ with $\mathbb R^{n^2}$ and $M_n(\mathbb C)$ with $\mathbb R^{2n^2}$ by listing matrix entries. A [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|matrix group]] inherits the corresponding Euclidean topology. Entrywise convergence is equivalent to convergence in the [[04 - Linear Algebra and Modules/Concepts/Hilbert-Schmidt Norm|Hilbert–Schmidt norm]].

## Intuition

A [[06 - Representation Theory/Concepts/Lie Groups|matrix Lie group]] $G$ is a subgroup closed **relative to** $GL_n(\mathbb C)$. Every invertible limit of a sequence from $G$ must lie in $G$. A singular limit is allowed, as $I/m\to0$ in the ambient matrix space illustrates for $G=GL_n(\mathbb C)$. [S10, Definitions 1.3–1.4, printed p. 4, PDF p. 16]

## Key Properties

Matrix multiplication is polynomial in the entries, and inversion is continuous by the [[04 - Linear Algebra and Modules/Concepts/Determinants#Applications|adjugate formula]] on $GL_n$ because
$$
P^{-1}=\frac{\operatorname{adj}(P)}{\det P}.
$$
Thus a matrix group is naturally a topological group.

## Main Notions

> [!info] Homeomorphism
> A map $f:X\to Y$ is a **homeomorphism** if it is continuous, bijective, and has continuous inverse.

> [!info] Path-Connectedness
> A nonempty space $X$ is **[[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|path-connected]]** if for every $x,y\in X$ there is a continuous map $\gamma:[0,1]\to X$ with $\gamma(0)=x$ and $\gamma(1)=y$.

> [!info] Compactness
> In finite-dimensional Euclidean space, a subset is compact exactly when it is closed and bounded.

## Examples

### Reusable Tests

#### Closed and Bounded Matrix Groups

The group $O_n$ is closed because it is the zero locus of the entries of $P^{\mathsf T}P-I$. It is bounded because every column has Euclidean length $1$. Therefore $O_n$ is compact.

In contrast, the hyperbolic matrices
$$
\begin{pmatrix}
\cosh t&\sinh t\\
\sinh t&\cosh t
\end{pmatrix}
$$
are unbounded in [[04 - Linear Algebra and Modules/Concepts/Indefinite Bilinear Forms and Lorentz Groups#Lorentz Boosts|the indefinite orthogonal group]] $O_{1,1}$. Inserting the block on coordinates $1,4$ and fixing coordinates $2,3$ gives the same obstruction in $O_{3,1}$.

#### Continuous Invariants

If a continuous function takes values in a discrete set, it is constant along every path. For example, $\det:O_n\to\{1,-1\}$ separates components.

Likewise, if $a$ cannot vanish on a matrix group, the sign of $a$ is constant on paths. For $O_{1,1}$, the pair
$$
(\det P,\operatorname{sgn}p_{11})
$$
separates its four components.

#### Compactness Obstruction

A continuous image of a compact space is compact. Hence there is no continuous group isomorphism from a compact matrix group onto a noncompact one. In particular, $O_4$ cannot be continuously isomorphic to $O_{3,1}$.

### From a path to a loop

The [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover#The Spin Homomorphism|spin cover]] identifies a unit quaternion and its negative. Thus a path from $1$ to $-1$ among unit quaternions projects to a loop in $SO(3)$. Its lift starting at $1$ ends at $-1$, so the loop cannot contract by the homotopy lifting property.

## Theorems

### Path-Connectedness of $SP_{2n}$

> [!abstract] Proposition (independent) — Paths in the real symplectic group
> For $n\ge1$, every $P$ in the [[04 - Linear Algebra and Modules/Concepts/Symplectic Groups|real symplectic group]] $SP_{2n}(\mathbb R)$ can be joined to $I$ inside the group. In particular $\det P=1$.

**Proof.** Write $J=\begin{pmatrix}0&I\\-I&0\end{pmatrix}$. The equation $P^{\mathsf T}JP=J$ implies $PJP^{\mathsf T}=J$ by inversion, since $J^{-1}=-J$. Thus $S=P^{\mathsf T}P$ is symplectic as well as symmetric positive definite. In particular,
$$
J^{-1}SJ=S^{-1}.
$$
Define $S^r$ by raising its positive eigenvalues to $r\in\mathbb R$ in an orthonormal eigenbasis, using the [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|real spectral theorem]]. Since $J$ is orthogonal, conjugating this diagonalization gives $J^{-1}S^rJ=S^{-r}$. Thus $(S^r)^{\mathsf T}JS^r=J$ for every $r$, and $r\mapsto S^r$ is continuous.

Set $R=S^{1/2}$ and $Q=PR^{-1}$. Then $Q^{\mathsf T}Q=I$ and $Q$ is symplectic. The path $QR^t$, $0\le t\le1$, joins $Q$ to $P$. For an orthogonal matrix the symplectic condition is exactly $JQ=QJ$. Under $(x,y)\mapsto x+iy$, the operator $J$ is multiplication by $-i$, so $Q$ is complex linear. It preserves the norm, hence the Hermitian product by polarization. Conversely every unitary operator has such an orthogonal symplectic [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Realification of Complex Matrices|realification]].

By unitary diagonalization, $Q$ in complex coordinates has the form $U\operatorname{diag}(e^{i\theta_j})U^*$. Replacing $\theta_j$ by $t\theta_j$ joins $I$ to $Q$ through unitary operators. Realify and concatenate the two paths. Finally, $(\det P)^2=1$ by the defining equation, so the determinant is $1$ along every such path.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|Path Connectedness and Path Components]]
- [[08 - Arithmetic Geometry/Concepts/Compactness and Quasi-Compactness|Compactness and Quasi-Compactness]]
- [[08 - Arithmetic Geometry/Concepts/Connectedness and Connected Components|Connectedness and Connected Components]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Symplectic Groups|Symplectic Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Indefinite Bilinear Forms and Lorentz Groups|Indefinite Bilinear Forms and Lorentz Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Hilbert-Schmidt Norm|Hilbert-Schmidt Norm]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|Normal Operators and the Spectral Theorem]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin introduces the inherited geometry of classical groups and defines homeomorphism in this section. [S1, Ch. 9, §9.1, printed p. 262, PDF p. 274] The compactness, component, and polar-decomposition arguments above are independent derivations using standard finite-dimensional topology and the spectral theorem.
