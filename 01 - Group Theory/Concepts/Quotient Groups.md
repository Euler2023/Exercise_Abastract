---
title: Quotient Groups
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

# Quotient Groups

## Definition

> [!info] Definition (Quotient Group)
> Let $G$ be a [[01 - Group Theory/Concepts/Group Definition|group]] and $N \trianglelefteq G$ a [[01 - Group Theory/Concepts/Normal Subgroups|normal subgroup]]. The **quotient group** (or factor group) is:
> $$
> G/N = \{gN : g \in G\}
> $$
> with the operation $(aN)(bN) = (ab)N$.

## Intuition

Replace each element by its [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|left coset]]. The product rule must give the same output for every choice of representatives.

## Key Properties

### Why Normality is Required

> [!warning] Normality is Essential
> The operation $(aN)(bN) = (ab)N$ is well-defined **if and only if** $N$ is normal.
>
> **Proof:** Suppose $aN = a'N$ and $bN = b'N$. We need $(ab)N = (a'b')N$.
> - $a' = an_1$ and $b' = bn_2$ for some $n_1, n_2 \in N$
> - $a'b' = an_1 bn_2 = ab(b^{-1}n_1 b)n_2$
> - Normality puts $(b^{-1}n_1b)n_2$ in $N$, proving sufficiency.
> - Conversely, since $nN=N$ for each $n\in N$, well-defined multiplication forces $(nb)N=bN$ for all $b\in G$. Thus $b^{-1}nb\in N$ for all $b,n$, proving necessity.

### Properties

1. $G/N$ is a group with identity $N = eN$
2. Inverse of $gN$ is $g^{-1}N$
3. The natural projection $\pi: G \to G/N$ defined by $\pi(g) = gN$ is a surjective [[01 - Group Theory/Concepts/Group Homomorphisms|homomorphism]]
4. $\ker(\pi) = N$
5. $|G/N| = [G:N]$ by the definition of index, even when $G$ is infinite

## Examples

> [!example] Example 1: $\mathbb{Z}/n\mathbb{Z}$
> - $G = \mathbb{Z}$, $N = n\mathbb{Z}$ with $n\ge1$
> - $\mathbb{Z}/n\mathbb{Z} = \{0 + n\mathbb{Z}, 1 + n\mathbb{Z}, \ldots, (n-1) + n\mathbb{Z}\}$
> - This is the cyclic group of order $n$

> [!example] Example 2: $S_n / A_n$
> - Assume $n\ge2$. The [[01 - Group Theory/Concepts/Symmetric Groups#Determinant and Sign|sign map]] is onto by evaluating a transposition, with kernel $A_n$.
> - $S_n / A_n \cong \mathbb{Z}/2\mathbb{Z}$
> - Cosets: even permutations, odd permutations

> [!example] Example 3: $GL_n(\mathbb{R}) / SL_n(\mathbb{R})$
> - $SL_n(\mathbb{R}) = \ker(\det) \trianglelefteq GL_n(\mathbb{R})$
> - $GL_n(\mathbb{R}) / SL_n(\mathbb{R}) \cong \mathbb{R}^*$
> - For $n\ge1$ the determinant takes $\operatorname{diag}(t,1,\ldots,1)$ to any prescribed $t\ne0$. Apply the [[01 - Group Theory/Concepts/Isomorphism Theorems|first isomorphism theorem]].

## Theorems

### The Correspondence Theorem

> [!abstract] Theorem 2.10.5 (Artin, §2.10) — Correspondence for the quotient projection
> For $N\trianglelefteq G$ there is a bijection of [[01 - Group Theory/Concepts/Subgroups|subgroups]]
> $$
> \{H:N\le H\le G\}\longleftrightarrow\{\bar H:\bar H\le G/N\}
> $$
> given by $H \mapsto H/N$ and $\bar{H} \mapsto \pi^{-1}(\bar{H})$.
>
> This preserves:
> - Inclusion: $H_1 \leq H_2 \iff H_1/N \leq H_2/N$
> - Normality: $H \trianglelefteq G \iff H/N \trianglelefteq G/N$
> - Index: $[G:H] = [G/N : H/N]$

**Proof.** Taking the image of an inverse image returns the original subgroup by surjectivity. Taking the inverse image of $H/N$ returns $HN=H$ because $N\subseteq H$. Inclusion and conjugation correspond under these maps. The cosets $gH$ are in bijection with $(gN)(H/N)$ because both equality tests are $g^{-1}g'\in H$ [S1, §2.10, Theorem 2.10.5, printed pp. 62–63, PDF pp. 74–75].

## Related Concepts

- [[01 - Group Theory/Concepts/Normal Subgroups|Normal Subgroups]]
- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[01 - Group Theory/Concepts/Isomorphism Theorems|Isomorphism Theorems]]
- [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|Cosets and Lagrange's Theorem]]
- [[01 - Group Theory/Concepts/Dihedral Groups|Dihedral Groups]]
- [[01 - Group Theory/Concepts/Heisenberg Group|Heisenberg Group]]
- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin's Theorem 2.12.2 gives the quotient and the kernel of the projection [S1, §2.12, printed p. 66, PDF p. 78]. The two directions of the representative test and the coset argument for index are derived here. The determinant example also occurs after Corollary 2.12.11 [S1, printed p. 69, PDF p. 81].
