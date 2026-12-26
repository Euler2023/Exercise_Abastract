---
title: Hom Functor
topic: module-theory
tags:
  - concept
  - definition
  - module-theory
created: 2026-01-19
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. III, §2, printed pp. 122–127, PDF pp. 137–142; Ch. III, Exercises 22–23 and 26, printed p. 171, PDF p. 186; Ch. XX, §§6–8, printed pp. 790–814, PDF pp. 805–829"
source_status: partially-verified
status: not-started
---

# Hom Functor

## Definition

> [!info] Definition (Hom Set)
> For $R$-[[04 - Linear Algebra and Modules/Concepts/Module Definition|modules]] $M$ and $N$:
> $$
> \text{Hom}_R(M, N) = \{f: M \to N \mid f \text{ is an } R\text{-module homomorphism}\}
> $$

> [!info] Definition (Module Structure)
> $\text{Hom}_R(M, N)$ is an abelian group under:
> - $(f + g)(m) = f(m) + g(m)$
>
> If $R$ is commutative, $\text{Hom}_R(M, N)$ is an $R$-module via $(rf)(m) = r \cdot f(m)$.

## Intuition

A map $A:M\to N$ has two places to compose another map. Changing the target acts on the left, and changing the source acts on the right in reverse order. For representations $\rho$ on $V$ and $\sigma$ on $W$, the action on [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Space of Linear Transformations|linear maps]] $A:V\to W$ is
$$
g\cdot A=\sigma(g)A\rho(g)^{-1}.
$$
The inverse makes this a left action. Fixed points are exactly the [[06 - Representation Theory/Concepts/Representation Theory#Morphisms|intertwiners]] since $g\cdot A=A$ is equivalent to $\sigma(g)A=A\rho(g)$.

## Functorial Properties

> [!info] Covariant Functor
> For fixed $M$, $\text{Hom}_R(M, -)$ is a **covariant functor**:
> - If $f: N \to N'$, then $f_* : \text{Hom}(M, N) \to \text{Hom}(M, N')$
> - $f_*(\phi) = f \circ \phi$

> [!info] Contravariant Functor
> For fixed $N$, $\text{Hom}_R(-, N)$ is a **contravariant functor**:
> - If $g: M \to M'$, then $g^* : \text{Hom}(M', N) \to \text{Hom}(M, N)$
> - $g^*(\phi) = \phi \circ g$

## Exactness Properties

> [!abstract] Left Exactness
> $\text{Hom}_R(M, -)$ is **left exact**: if $0 \to A \to B \to C \to 0$ is exact, then
> $$
> 0 \to \text{Hom}(M, A) \to \text{Hom}(M, B) \to \text{Hom}(M, C)
> $$
> is exact (but not necessarily on the right).

> [!abstract] Left Exactness (Contravariant)
> $\text{Hom}_R(-, N)$ is **left exact**: if $0 \to A \to B \to C \to 0$ is exact, then
> $$
> 0 \to \text{Hom}(C, N) \to \text{Hom}(B, N) \to \text{Hom}(A, N)
> $$
> is exact.

**Proof of both assertions.** Identify $A$ with the kernel of $B\to C$. A map $M\to B$ with zero composite into $C$ factors uniquely through $A$. Dually a map $B\to N$ vanishing on $A$ factors uniquely through $B/A\cong C$. This proves injectivity at the first term and exactness at the middle in each sequence.

## Projective and Injective Modules

> [!info] Definition (Projective)
> $P$ is **projective** if $\text{Hom}(P, -)$ is exact, i.e., preserves surjections.

> [!info] Definition (Injective)
> $I$ is **injective** if $\text{Hom}(-, I)$ is exact. Equivalently, every monomorphism $A\hookrightarrow B$ induces a surjection $\operatorname{Hom}_R(B,I)\twoheadrightarrow\operatorname{Hom}_R(A,I)$: every map $A\to I$ extends across $B$.

## Key Properties

1. $\text{Hom}_R(R, M) \cong M$ (via $f \mapsto f(1)$)
2. $\text{Hom}_R(M \oplus N, P) \cong \text{Hom}(M, P) \times \text{Hom}(N, P)$
3. $\text{Hom}_R(M, N \times P) \cong \text{Hom}(M, N) \times \text{Hom}(M, P)$

For an arbitrary family $(M_i)$, the corresponding [[04 - Linear Algebra and Modules/Concepts/Direct Sum|sum and product]] formulas are

$$
\operatorname{Hom}_R\left(\bigoplus_iM_i,N\right)
\cong
\prod_i\operatorname{Hom}_R(M_i,N)
$$

and

$$
\operatorname{Hom}_R\left(N,\prod_iM_i\right)
\cong
\prod_i\operatorname{Hom}_R(N,M_i).
$$

The products on the right are essential when the index set is infinite.

## Hom and Limits

The functor $\operatorname{Hom}_R(N,-)$ preserves inverse limits:

$$
\operatorname{Hom}_R\left(N,\varprojlim_iM_i\right)
\cong
\varprojlim_i\operatorname{Hom}_R(N,M_i).
$$

For directed limits there is a natural comparison map

$$
\varinjlim_i\operatorname{Hom}_R(E,M_i)
\longrightarrow
\operatorname{Hom}_R\left(E,\varinjlim_iM_i\right).
$$

It is injective when $E$ is finitely generated and an isomorphism when $E$ is finitely presented. See [[04 - Linear Algebra and Modules/Concepts/Direct and Inverse Limits|Direct and Inverse Limits]] and [[04 - Linear Algebra and Modules/Concepts/Finitely Generated Modules|Finitely Generated Modules]].

## Examples

> [!example] Example 1: Dual space
> For [[04 - Linear Algebra and Modules/Concepts/Vector Spaces|vector space]] $V$: $V^* = \text{Hom}_F(V, F)$ is the **dual space**. For finite-dimensional $V$, alternating $r$-forms are the dual of its [[04 - Linear Algebra and Modules/Concepts/Exterior Algebra|exterior power]] $\bigwedge^r V$.

> [!example] Example 2: Endomorphisms
> $\text{End}_R(M) = \text{Hom}_R(M, M)$ is a ring under composition.

> [!example] Example 3 — Cyclic groups of positive orders $m,n$
> $\text{Hom}_{\mathbb{Z}}(\mathbb{Z}/m\mathbb{Z}, \mathbb{Z}/n\mathbb{Z}) \cong \mathbb{Z}/\gcd(m,n)\mathbb{Z}$

> A map is determined by the image of $1$. This can be any class killed by $m$ modulo $n$, precisely a multiple of $n/\gcd(m,n)$.

> [!example] Example 4: Zero Hom
> $\text{Hom}_{\mathbb{Z}}(\mathbb{Q}, \mathbb{Z}) = 0$.
> For each rational $x$ and each positive integer $n$, the integer $f(x)=nf(x/n)$ is divisible by $n$, forcing it to vanish.

## Theorems

### Adjunction with Tensor

> [!abstract] Tensor-Hom Adjunction
> For modules $L,M,N$ over a **commutative** ring $R$, the [[04 - Linear Algebra and Modules/Concepts/Tensor Product|tensor product]] satisfies
> $$
> \text{Hom}_R(L \otimes_R M, N) \cong \text{Hom}_R(L, \text{Hom}_R(M, N))
> $$
> This is a natural isomorphism.

**Proof.** A map $F$ on the tensor product gives $\ell\mapsto(m\mapsto F(\ell\otimes m))$. Conversely, evaluation of a map $G$ on the right gives the bilinear map $(\ell,m)\mapsto G(\ell)(m)$, hence a unique linear map on the tensor product. The constructions undo each other on elementary tensors. Commutativity supplies the displayed inner Hom with its $R$-module structure.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Module Definition|Module Definition]]
- [[04 - Linear Algebra and Modules/Concepts/Module Homomorphisms|Module Homomorphisms]]
- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product]]
- [[04 - Linear Algebra and Modules/Concepts/Exact Sequences|Exact Sequences]]
- [[04 - Linear Algebra and Modules/Concepts/Free Modules|Free Modules]] (projective)
- [[04 - Linear Algebra and Modules/Concepts/Direct and Inverse Limits|Direct and Inverse Limits]]
- [[04 - Linear Algebra and Modules/Concepts/Finitely Generated Modules|Finitely Generated Modules]]

- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

This note has a named source with printed-page and physical-PDF-page provenance, and the cited bounded slice was checked for the core definitions or results used here. The arbitrary sum/product, inverse-limit, and finite-presentation criteria were additionally checked against Lang, Chapter III, Exercises 22-23 and 26, printed p. 171 / PDF p. 186; complete proofs are supplied independently in the linked exercise notes. Because the note also contains independent exposition beyond those slices, its overall status remains partially verified.
