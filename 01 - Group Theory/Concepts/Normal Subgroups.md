---
title: Normal Subgroups
topic: group-theory
tags:
  - concept
  - definition
  - group-theory
created: 2025-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 2, §2.12, printed pp. 66–69, PDF pp. 78–81"
source_status: partially-verified
status: not-started
---

# Normal Subgroups

## Definition

> [!info] Definition (Normal Subgroup)
> A [[01 - Group Theory/Concepts/Subgroups|subgroup]] $N$ of $G$ is **normal**, written $N \trianglelefteq G$, if for all $g \in G$:
> $$
> gNg^{-1} = N
> $$
> Equivalently: $gN = Ng$ for all $g \in G$ ([[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|left and right cosets]] agree).

## Intuition

Conjugating a product changes every factor by the same change of coordinates. A normal subgroup is stable under all these changes. Equivalently it is a union of whole [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|conjugacy classes]].

## Key Properties

### Equivalent Conditions

> [!tip] Equivalent Characterizations
> For $N \leq G$, the following are equivalent:
>
> 1. $N \trianglelefteq G$
> 2. $gNg^{-1} = N$ for all $g \in G$
> 3. $gNg^{-1} \subseteq N$ for all $g \in G$
> 4. $gng^{-1} \in N$ for all $g \in G$, $n \in N$
> 5. $gN = Ng$ for all $g \in G$
> 6. $N$ is a union of conjugacy classes
> 7. $N = \ker(\phi)$ for some [[01 - Group Theory/Concepts/Group Homomorphisms|homomorphism]] $\phi$

### Closure properties

1. **Trivial normal subgroups**: $\{e\} \trianglelefteq G$ and $G \trianglelefteq G$ for any group $G$
2. **Subgroups of [[01 - Group Theory/Concepts/Abelian Groups|abelian groups]]**: If $G$ is [[01 - Group Theory/Concepts/Abelian Groups|abelian]], then every subgroup is normal
3. **Kernel is normal**: $\ker(\phi) \trianglelefteq G$ for any [[01 - Group Theory/Concepts/Group Homomorphisms|homomorphism]] $\phi: G \to H$
4. **Index 2**: Any subgroup of index 2 is normal
5. **Intersection**: If $N_i \trianglelefteq G$ for all $i$, then $\bigcap_i N_i \trianglelefteq G$

## Examples

> [!example] Example 1: $A_n \trianglelefteq S_n$
> The alternating group is the kernel of [[01 - Group Theory/Concepts/Symmetric Groups#Determinant and Sign|sign]]. Its index is two for $n\ge2$. For $n=1$ it is the whole group.

> [!example] Example 2: $SL_n(F) \trianglelefteq GL_n(F)$
> $SL_n(F) = \ker(\det)$, so it's normal as a kernel.

> [!example] Example 3: Center
> The center $Z(G) = \{z \in G : zg = gz \text{ for all } g \in G\}$ is always normal.

### Non-Examples

> [!warning] Non-Example: $\langle (12) \rangle$ in $S_3$
> $H = \{e, (12)\}$ is **not** normal in $S_3$:
> - $(23)(12)(23)^{-1} = (23)(12)(23) = (13) \notin H$

### Simple Groups

> [!info] Definition (Simple Group)
> A nontrivial group $G$ is **simple** if its only normal subgroups are $\{e\}$ and $G$.

Examples of simple groups:
- $\mathbb{Z}/p\mathbb{Z}$ for prime $p$
- $A_n$ for $n \geq 5$
- The classification of finite simple groups is an external theorem. The simplicity of $A_n$ for $n\ge5$ is used here without proof.

## Theorems

> [!abstract] Proposition 2.8.17 (Artin, §2.8) — Conjugation and cosets
> A subgroup $N\le G$ is normal exactly when $gN=Ng$ for all $g\in G$ [S1, printed p. 59, PDF p. 71].

**Proof.** If $gNg^{-1}\subseteq N$ for every $g$, apply the same inclusion to $g^{-1}$ and conjugate back to get the reverse inclusion. Multiplying the equality on the right by $g$ gives the coset criterion. This is also the condition that every conjugate of every member belongs to $N$. For index two, the left and right cosets of an element outside $N$ are both $G\setminus N$.

Every kernel is normal since $\phi(gng^{-1})=\phi(g)e\phi(g)^{-1}=e$ when $\phi(n)=e$. Conversely, a normal subgroup is the kernel of the [[01 - Group Theory/Concepts/Quotient Groups|quotient projection]] [S1, §2.12, Theorem 2.12.2, printed p. 66, PDF p. 78]. If the homomorphism is continuous and its target is Hausdorff, the kernel is also closed. Normality alone does not imply closedness.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|Path Connectedness and Path Components]] explains why the path component of the identity is invariant under conjugation.
- [[01 - Group Theory/Concepts/Subgroups|Subgroups]]
- [[01 - Group Theory/Concepts/Quotient Groups|Quotient Groups]]
- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|Cosets and Lagrange's Theorem]]
- [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|Conjugacy Classes Centralizers and the Class Equation]]
- [[01 - Group Theory/Concepts/Dihedral Groups|Dihedral Groups]]
- [[01 - Group Theory/Concepts/Heisenberg Group|Heisenberg Group]]
- [[01 - Group Theory/Concepts/Isomorphism Theorems|Isomorphism Theorems]]
- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]]
- [[08 - Arithmetic Geometry/Concepts/Connectedness and Connected Components|Connectedness and Connected Components]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

The coset criterion and quotient construction are from Artin as cited. The kernel test, index-two argument and examples are independent applications. Simplicity of the prime-order groups follows from Lagrange's theorem. No classification theorem is needed.
