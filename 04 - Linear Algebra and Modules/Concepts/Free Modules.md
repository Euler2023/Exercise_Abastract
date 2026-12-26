---
title: Free Modules
topic: module-theory
tags:
  - concept
  - definition
  - module-theory
created: 2026-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 14, §14.2, printed pp. 414–417, PDF pp. 426–429"
source_status: partially-verified
status: not-started
---

# Free Modules

## Definition

Here $R$ is a nonzero ring with identity and modules are unital. Use left coefficients unless right modules are specified.

> [!info] Definition (Free Module)
> An $R$-[[04 - Linear Algebra and Modules/Concepts/Module Definition|module]] $F$ is **free** if it has a [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|basis]], i.e., a subset $B \subseteq F$ such that:
> 1. $B$ is linearly independent, meaning that for distinct $b_i\in B$, $\sum r_i b_i = 0 \Rightarrow$ all $r_i = 0$
> 2. $B$ spans $F$: every element is a finite $R$-linear combination of elements of $B$

> [!info] Definition (Rank)
> If $R$ is commutative, the **rank** of a free module is the cardinality of any basis (well-defined by the Invariant Basis Number property).

## Intuition

Specifying the images of basis vectors determines a homomorphism, because every element has a unique expansion with finite support. For a right module the order is essential. If $x=\sum_b b r_b$, its image is $\sum_b f(b)r_b$, even when the coefficient ring is noncommutative.

## Characterizations

> [!abstract] Theorem
> The following are equivalent for an $R$-module $F$:
> 1. $F$ is free
> 2. $F \cong R^{(I)}$ for some index set $I$ ([[04 - Linear Algebra and Modules/Concepts/Direct Sum|direct sum]] of copies of $R$)
> 3. There is a set $X$ and a map $X\to F$ with the universal property below

> [!abstract] Universal Property
> For a set $X$, the free $R$-module on $X$ satisfies: for any $R$-module $M$ and function $f: X \to M$, there exists a unique homomorphism $\tilde{f}: F(X) \to M$ extending $f$.

**Proof.** Sending the coordinate vectors to a basis gives an isomorphism from $R^{(I)}$. A function on the coordinate vectors extends uniquely by finite sums. If another pair has this property, the maps in both directions carrying corresponding generators to each other compose to the identity by uniqueness.

## Key Properties

1. Every [[04 - Linear Algebra and Modules/Concepts/Vector Spaces|vector space]] is a free module
2. Submodules of free modules need not be free (unlike subspaces)
3. Over a [[02 - Ring Theory/Concepts/Principal Ideal Domains|PID]], submodules of free modules are free
4. $R^n \cong R^m \Rightarrow n = m$ for commutative rings with IBN

## Examples

> [!example] Example 1: $R^n$
> $R^n$ is free with standard basis $\{e_1, \ldots, e_n\}$.

> [!example] Example 2: Polynomial ring
> $R[x]$ is free as an $R$-module with basis $\{1, x, x^2, \ldots\}$.

> [!example] Example 3: Vector spaces
> Every vector space is a free module over its field.

> [!example] Example 4: Not free
> For $n\ge2$, $\mathbb Z/n\mathbb Z$ contains nonzero torsion, impossible in a direct sum of copies of $\mathbb Z$. For $n=1$ the zero module is free on the empty basis.

A [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|lattice]] of rank $r$ is free over $\mathbb Z$ on any lattice basis. Over a commutative ring, increasing wedges of a basis of a finite free module give bases of its [[04 - Linear Algebra and Modules/Concepts/Exterior Algebra|exterior powers]].

## Free vs Projective

| Property | Free | Projective |
|----------|------|------------|
| Has basis | Yes | Not necessarily |
| Direct summand of free | Yes | Yes |
| Over PID | Same | Same |
| Over a commutative local ring | Same | Same by Kaplansky’s theorem |

## Theorems

> [!abstract] Proposition (independent) — Rank over a nonzero commutative ring
> Any two bases of a free module over a nonzero commutative ring $R$ have the same cardinality.

**Proof.** Choose a maximal ideal $\mathfrak m$ and pass to $F/\mathfrak mF$. Each basis identifies this quotient with a direct sum of copies of $R/\mathfrak m$ indexed by that basis. Apply uniqueness of vector-space dimension.

## Structure Theorem Connection

> [!abstract] Fundamental Theorem (Modules over PID)
> Every [[04 - Linear Algebra and Modules/Concepts/Finitely Generated Modules|finitely generated]] module over a [[02 - Ring Theory/Concepts/Principal Ideal Domains|PID]] decomposes as:
> $$
> M \cong R^r \oplus R/(a_1) \oplus \cdots \oplus R/(a_k)
> $$
> where $R^r$ has rank $r$ and the $a_i$ are nonzero nonunits with $a_i\mid a_{i+1}$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Beyond Finite-Dimensional Vector Spaces|Matrix Representation — Maps Between Free Modules]]
- [[04 - Linear Algebra and Modules/Concepts/Module Definition|Module Definition]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Basis and Dimension]]
- [[04 - Linear Algebra and Modules/Concepts/Finitely Generated Modules|Finitely Generated Modules]]
- [[04 - Linear Algebra and Modules/Concepts/Vector Spaces|Vector Spaces]] (free modules over fields)
- [[02 - Ring Theory/Concepts/Principal Ideal Domains|Principal Ideal Domains]]
- [[04 - Linear Algebra and Modules/Concepts/Perfect Pairings over Finite Local Rings|Perfect Pairings over Finite Local Rings]]

- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]]
- [[04 - Linear Algebra and Modules/Concepts/Hom Functor|Hom Functor]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin describes bases and finite linear combinations in §14.2 around (14.2.4) [S1, printed p. 415, PDF p. 427]. The characterizations and rank argument above are independent. They use existence of maximal ideals and uniqueness of vector-space dimension. The PID submodule and structure theorems and Kaplansky’s theorem for projectives over local rings are imported results, with no proof claimed here.
