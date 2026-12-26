---
title: Isomorphism Theorems
topic: group-theory
tags:
  - concept
  - definition
  - group-theory
created: 2025-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 2, §§2.10–2.12, printed pp. 61–69, PDF pp. 73–81"
source_status: partially-verified
status: not-started
---

# Isomorphism Theorems

## Definition

For a [[01 - Group Theory/Concepts/Group Homomorphisms|homomorphism]] $\phi:G\to H$, put $N=\ker\phi$. The [[01 - Group Theory/Concepts/Quotient Groups|quotient]] projection is $\pi:G\to G/N$, $g\mapsto gN$. The induced map to $\phi(G)$ must send $gN$ to $\phi(g)$.

## Intuition

Two inputs give the same output precisely when they lie in the same coset of $N$. The quotient records each possible output once.

## Key Properties

- The first theorem identifies a quotient by computing a kernel and an image.
- Restricting the projection to a subgroup gives the second theorem. Passing to a larger kernel gives the third.
- The correspondence theorem keeps track of all subgroups containing the kernel.

## Examples

> [!example] Example 1: $\det: GL_n(\mathbb{R}) \to \mathbb{R}^*$
> For $n\ge1$, $\operatorname{diag}(t,1,\ldots,1)$ has determinant $t$. Thus the determinant is onto with kernel $SL_n(\mathbb R)$.
> $$
> GL_n(\mathbb{R}) / SL_n(\mathbb{R}) \cong \mathbb{R}^*
> $$

> [!example] Example 2: $\text{sgn}: S_n \to \{\pm 1\}$
> For $n\ge2$ a transposition has sign $-1$, so the image has order two. For $n=1$ the quotient is trivial.
> $$
> S_n / A_n \cong \mathbb{Z}/2\mathbb{Z}\quad(n\ge 2).
> $$

> [!example] Example 3: Third Isomorphism Theorem
> $\mathbb{Z} \supset 2\mathbb{Z} \supset 6\mathbb{Z}$
> Reduction modulo $2$ on the six residue classes has kernel $\{0,2,4\}$ modulo $6$. Hence
> $$
> (\mathbb{Z}/6\mathbb{Z}) / (2\mathbb{Z}/6\mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}
> $$

## Theorems

### First Isomorphism Theorem

> [!abstract] Corollary 2.12.11 (Artin, §2.12) — First isomorphism theorem for the image
> If $\phi: G \to H$ is a [[01 - Group Theory/Concepts/Group Homomorphisms|homomorphism]], then:
> $$
> G / \ker(\phi) \cong \text{im}(\phi)
> $$
> The isomorphism is $\bar{\phi}: g \ker(\phi) \mapsto \phi(g)$.

**Proof.** Equality $\phi(a)=\phi(b)$ is equivalent to $a^{-1}b\in\ker\phi$, exactly equality of the corresponding cosets. Thus $\bar\phi$ is well defined and injective. It preserves products and every element of the image has a representative [S1, Theorem 2.12.10 and Corollary 2.12.11, printed pp. 68–69, PDF pp. 80–81].

```mermaid
graph LR
    G -->|φ| H
    G -->|π| Q["G / ker φ"]
    Q -->|φ̄| im["im φ"]
    im -.->|⊆| H
```

### Second Isomorphism Theorem

> [!abstract] Second Isomorphism Theorem (Diamond Theorem)
> Let $H \leq G$ and $N \trianglelefteq G$. Then:
> 1. $HN \leq G$
> 2. $H \cap N \trianglelefteq H$
> 3. $HN/N \cong H/(H \cap N)$

**Independent proof.** Under $\pi:G\to G/N$, the preimage of $\pi(H)$ is $HN$, a subgroup. The restriction to $H$ has kernel $H\cap N$ and image $\pi(H)=HN/N$. Apply the first theorem.

```mermaid
graph TD
    HN --> H
    HN --> N
    H --> HcapN["H ∩ N"]
    N --> HcapN
```

### Third Isomorphism Theorem

> [!abstract] Third Isomorphism Theorem
> Let $N \trianglelefteq G$ and $K \trianglelefteq G$ with $N \subseteq K$. Then:
> 1. $K/N \trianglelefteq G/N$
> 2. $(G/N)/(K/N) \cong G/K$

**Independent proof.** The map $gN\mapsto gK$ is well defined since $N\subseteq K$. It is a surjective homomorphism with kernel $K/N$. The first theorem gives both assertions.

> [!tip] Mnemonic
> "Cancel the $N$'s": $\frac{G/N}{K/N} \cong \frac{G}{K}$

### Fourth Isomorphism Theorem (Correspondence)

> [!abstract] Theorem 2.10.5 (Artin, §2.10) — Correspondence for the quotient projection
> Let $N \trianglelefteq G$. There is a bijection:
> $$
> \{\text{subgroups of } G \text{ containing } N\} \longleftrightarrow \{\text{subgroups of } G/N\}
> $$
> given by $H \mapsto H/N$ with inverse $\bar{H} \mapsto \pi^{-1}(\bar{H})$.
>
> This preserves:
> - Inclusion order
> - Normality
> - Index

**Proof.** Surjectivity gives $\pi(\pi^{-1}(B))=B$ for every subgroup $B$ downstairs. Conversely $\pi^{-1}(\pi(H))=HN=H$ for $H\supseteq N$. Both operations preserve inclusion. Conjugation commutes with taking images, and every conjugating element downstairs lifts. Hence normality corresponds. For $N\le H\le K\le G$, $kH\mapsto(kN)(H/N)$ bijects the left cosets and gives equality of indices.

## Related Concepts

- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[01 - Group Theory/Concepts/Normal Subgroups|Normal Subgroups]]
- [[01 - Group Theory/Concepts/Quotient Groups|Quotient Groups]]
- [[02 - Ring Theory/Concepts/Isomorphism Theorems for Rings|Isomorphism Theorems for Rings]]
- [[01 - Group Theory/Concepts/Heisenberg Group|Heisenberg Group]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin gives the correspondence for arbitrary surjections [S1, §2.10, Theorem 2.10.5, printed pp. 62–63, PDF pp. 74–75]. The quotient specialization, index argument and examples are derived here. The text proves the first theorem and mentions the second and third without stating or proving them in this passage [S1, §2.12, printed pp. 68–69, PDF pp. 80–81].
