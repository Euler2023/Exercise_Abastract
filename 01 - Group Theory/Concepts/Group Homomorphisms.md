---
title: Group Homomorphisms
topic: group-theory
tags:
  - concept
  - definition
  - group-theory
created: 2025-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 2, §2.5, printed pp. 47–51, PDF pp. 59–63"
source_status: partially-verified
status: not-started
---

# Group Homomorphisms

## Definition

> [!info] Definition (Group Homomorphism)
> Let $(G, \cdot)$ and $(H, *)$ be groups. A function $\phi: G \to H$ is a **group homomorphism** if:
> $$
> \phi(a \cdot b) = \phi(a) * \phi(b) \quad \text{for all } a, b \in G
> $$

## Intuition

The determinant forgets most entries of a matrix, yet still records how products behave. Knowing which matrices become $1$ determines precisely when two matrices have the same determinant.

### Types of Homomorphisms

| Type | Definition | Notation |
|------|------------|----------|
| **Monomorphism** | Injective homomorphism | $G \hookrightarrow H$ |
| **Epimorphism** | Surjective homomorphism | $G \twoheadrightarrow H$ |
| **Isomorphism** | Bijective homomorphism | $G \cong H$ |
| **Endomorphism** | Homomorphism $G \to G$ | $\text{End}(G)$ |
| **Automorphism** | Isomorphism $G \to G$ | $\text{Aut}(G)$ |

## Key Properties

> [!abstract] Properties of Homomorphisms
> Let $\phi: G \to H$ be a homomorphism. Then:
>
> 1. $\phi(e_G) = e_H$
> 2. $\phi(g^{-1}) = \phi(g)^{-1}$
> 3. $\phi(g^n) = \phi(g)^n$ for all $n \in \mathbb{Z}$
> 4. If $K \leq G$, then $\phi(K) \leq H$
> 5. If $L \leq H$, then $\phi^{-1}(L) \leq G$

**Proof.** Cancel one factor in $\phi(e_G)=\phi(e_G)^2$. Applying $\phi$ to $gg^{-1}=e_G$ gives the inverse identity. Repeated multiplication and inversion give all integer powers. Images and inverse images of subgroups contain the identity and are closed under $ab^{-1}$ by the same identities.

### Kernel and Image

> [!info] Definition (Kernel)
> The **kernel** of $\phi: G \to H$ is:
> $$
> \ker(\phi) = \{g \in G : \phi(g) = e_H\} = \phi^{-1}(\{e_H\})
> $$

The kernel is the [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|fiber over the identity]]. Once $\phi(g)=h$, the identity $\phi(g^{-1}x)=\phi(g)^{-1}\phi(x)$ shows that all solutions of $\phi(x)=h$ form the [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|left coset]] $g\ker(\phi)$ [S1, Artin, Ch. 2, §2.7, Proposition 2.7.15, printed p. 56, PDF p. 68].

> [!info] Definition (Image)
> The **image** of $\phi: G \to H$ is:
> $$
> \text{im}(\phi) = \{\phi(g) : g \in G\} = \phi(G)
> $$

> [!tip] Key Facts
> - $\ker(\phi) \trianglelefteq G$ (kernel is a [[01 - Group Theory/Concepts/Normal Subgroups|normal subgroup]])
> - $\text{im}(\phi) \leq H$ (image is a [[01 - Group Theory/Concepts/Subgroups|subgroup]])
> - $\phi$ is injective $\iff$ $\ker(\phi) = \{e_G\}$

## Examples

> [!example] Example 1: Determinant
> $\det: GL_n(\mathbb{R}) \to \mathbb{R}^*$ is a homomorphism.
> - $\det(AB) = \det(A)\det(B)$
> - $\ker(\det) = SL_n(\mathbb{R})$

> [!example] Example 2: Sign Homomorphism
> The [[01 - Group Theory/Concepts/Symmetric Groups#Determinant and Sign|sign of a permutation]] gives the following map.
> $\text{sgn}: S_n \to \{1, -1\}$ is a homomorphism.
> - $\text{sgn}(\sigma\tau) = \text{sgn}(\sigma)\text{sgn}(\tau)$
> - $\ker(\text{sgn}) = A_n$ (alternating group)

> [!example] Example 3: Exponential
> $\exp: (\mathbb{R}, +) \to (\mathbb R_{>0},\cdot)$ is an isomorphism.
> - $e^{a+b} = e^a \cdot e^b$
> - Inverse: $\ln$

> [!example] Periods of a circle homomorphism
> The map $t\mapsto e^{it}$ from $\mathbb R$ onto the unit circle has kernel $2\pi\mathbb Z$. Each fiber is $t+2\pi\mathbb Z$. More generally, an additive map followed by $u\mapsto e^{iu}$ descends through a quotient exactly when it sends the subgroup being factored out into $2\pi\mathbb Z$.

## Theorems

### First Isomorphism Theorem

> [!abstract] Corollary 2.12.11 (Artin, §2.12) — Image form of the first isomorphism theorem
> If $\phi: G \to H$ is a homomorphism, then:
> $$
> G / \ker(\phi) \cong \text{im}(\phi)
> $$
> The isomorphism is given by $g \cdot \ker(\phi) \mapsto \phi(g)$.

**Proof.** Set $K=\ker\phi$. The identity $\phi(gkg^{-1})=e_H$ for $k\in K$ gives normality. The fiber calculation proves that the map on the [[01 - Group Theory/Concepts/Quotient Groups|quotient]] is well defined and injective. It is onto its stated image by definition and preserves products because $\phi$ does. Artin first treats a surjection in Theorem 2.12.10 and then restricts the codomain to the image [S1, printed pp. 68–69, PDF pp. 80–81].

An abstract homomorphism need not preserve topology. Even a continuous homomorphism can have a proper [[01 - Group Theory/Concepts/Discrete and Dense Subgroups|dense image]]. The quotient above describes the underlying group and makes no assertion that the induced bijection is a homeomorphism.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]] gives determinant homomorphisms with special linear or special orthogonal kernels.
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Why Linear Transformations Have Matrices|Matrix Representation]] — Coordinate permutations are linear maps.
- [[01 - Group Theory/Concepts/Group Definition|Group Definition]]
- [[01 - Group Theory/Concepts/Normal Subgroups|Normal Subgroups]]
- [[01 - Group Theory/Concepts/Quotient Groups|Quotient Groups]]
- [[01 - Group Theory/Concepts/Isomorphism Theorems|Isomorphism Theorems]]
- [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|Cosets and Lagrange Theorem]]
- [[01 - Group Theory/Concepts/Cyclic Groups|Cyclic Groups]]
- [[01 - Group Theory/Concepts/Discrete and Dense Subgroups|Discrete and Dense Subgroups]]
- [[01 - Group Theory/Concepts/Group Actions|Group Actions]]
- [[01 - Group Theory/Concepts/Heisenberg Group|Heisenberg Group]]
- [[01 - Group Theory/Concepts/Symmetric Groups|Symmetric Groups]]
- [[02 - Ring Theory/Concepts/Ring Homomorphisms|Ring Homomorphisms]]
- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]]
- [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|Conjugacy Classes Centralizers and the Class Equation]]
- [[06 - Representation Theory/Concepts/Representation Theory#Definition|Representation Theory]] — A group representation is a homomorphism into $\mathrm{GL}(V)$. Its kernel consists of the elements acting trivially on all vectors.
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover#The Spin Homomorphism|SU2, Quaternions, and the Spin Cover]] — Conjugation gives a surjection $\mathrm{SU}(2)\to\mathrm{SO}(3)$ with kernel $\{\pm I\}$, so every rotation has exactly two lifts.

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin introduces homomorphisms in (2.5.1), gives Examples 2.5.2, proves Proposition 2.5.3 and gives the kernel test in Proposition 2.5.8 [S1, §2.5, printed pp. 47–49, PDF pp. 59–61]. In Example 2.5.2(c) the codomain is all nonzero reals. Here it is restricted to the positive image to give an isomorphism. The circle and topology discussions are independent.
