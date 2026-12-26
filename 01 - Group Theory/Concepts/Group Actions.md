---
title: Group Actions
topic: group-theory
tags:
  - concept
  - definition
  - group-theory
created: 2025-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 6, §§6.7–6.11, printed pp. 176–183, PDF pp. 188–195"
source_status: partially-verified
status: not-started
---

# Group Actions

## Definition

> [!info] Definition (Group Action)
> A **group action** of $G$ on a set $X$ is a function $G \times X \to X$, written $(g, x) \mapsto g \cdot x$, satisfying:
> 1. $e \cdot x = x$ for all $x \in X$
> 2. $(gh) \cdot x = g \cdot (h \cdot x)$ for all $g, h \in G$, $x \in X$

Each $x\mapsto g\cdot x$ is a permutation with inverse given by $g^{-1}$. The second axiom makes $g\mapsto(x\mapsto g\cdot x)$ a [[01 - Group Theory/Concepts/Group Homomorphisms|homomorphism]] into the [[01 - Group Theory/Concepts/Symmetric Groups|permutation group]] $\operatorname{Sym}(X)$. Conversely, any such homomorphism defines a left action [S1, §6.11, Corollary 6.11.3, printed p. 182, PDF p. 194].

## Intuition

A permutation can move some points and fix others. The orbit records the possible destinations of a chosen point. The stabilizer records which group elements do not move it.

## Key Properties

### Key Concepts

The orbit map $G\to X$, $g\mapsto g\cdot x$, connects the two basic objects. Its image is the orbit of $x$ and its fiber over $x$ is the stabilizer.

#### Orbits

> [!info] Definition (Orbit)
> The **orbit** of $x \in X$ is:
> $$
> G \cdot x = \text{Orb}(x) = \{g \cdot x : g \in G\}
> $$

#### Stabilizers

> [!info] Definition (Stabilizer)
> The **stabilizer** of $x \in X$ is:
> $$
> G_x = \text{Stab}(x) = \{g \in G : g \cdot x = x\}
> $$

> [!tip] Stabilizers
> $G_x$ is a [[01 - Group Theory/Concepts/Subgroups|subgroup]] of $G$ containing the kernel of the action.

For the orbit map $g\mapsto g\cdot x$, the [[09 - Set Theory and Foundations/Concepts/Fibers of a Map#Fibers of an orbit map|fiber over a point of the orbit]] is a left coset of $G_x$. Indeed, $h\cdot x=g\cdot x$ exactly when $g^{-1}h\in G_x$.

The stabilizer is closed under $ab^{-1}$ because both $a$ and $b^{-1}$ fix $x$ whenever $a,b\in G_x$. Moreover $G_{g\cdot x}=gG_xg^{-1}$, since $h$ fixes $g\cdot x$ exactly when $g^{-1}hg$ fixes $x$. The kernel of the whole action is $\bigcap_{x\in X}G_x$. It is normal even when an individual stabilizer is not.

### Types of Actions

| Type | Condition |
|------|-----------|
| **Transitive** | Only one orbit ($G \cdot x = X$) |
| **Faithful** | Trivial kernel ($g \cdot x = x$ for all $x \Rightarrow g = e$) |
| **Free** | All stabilizers trivial ($G_x = \{e\}$ for all $x$) |

## Examples

### Important Actions

> [!example] Left Multiplication
> $G$ acts on itself by $g \cdot h = gh$.
> - Transitive and free
> - Faithful, since $g\cdot e=g$. Thus $G\hookrightarrow\operatorname{Sym}(G)$.

> [!example] Conjugation
> $G$ acts on itself by $g \cdot h = ghg^{-1}$.
> - Orbits are [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|conjugacy classes]].
> - Stabilizer of $h$ = centralizer $C_G(h)$

> [!example] Action on Cosets
> $G$ acts on $G/H$ by $g \cdot (aH) = (ga)H$.
> - Always transitive
> - The stabilizer of $H$ is $H$, and that of $aH$ is $aHa^{-1}$. No normality is needed.

## Theorems

### Fundamental Theorem

> [!abstract] Proposition 6.8.4 (Artin, §6.8) — Orbit and stabilizer
> For any left action and $x\in X$, the map $G/G_x\to G\cdot x$ sending $gG_x$ to $g\cdot x$ is a $G$-equivariant bijection [S1, printed p. 179, PDF p. 191].

**Proof.** The fiber calculation above gives well-definedness and injectivity, and every orbit point has the required form. Equivariance follows from $(ag)\cdot x=a\cdot(g\cdot x)$. Thus $|G\cdot x|=[G:G_x]$ even for infinite groups. For finite $G$, counting [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|cosets]] gives $|G|=|G_x||G\cdot x|$. Artin states the counting formula for a finite set in Proposition 6.9.2 [S1, §6.9, printed p. 180, PDF p. 192].

### Counting Results

> [!abstract] Burnside's Lemma
> For finite $G$ acting on a finite set $X$, the number of orbits is
> $$
> |X/G| = \frac{1}{|G|} \sum_{g \in G} |X^g|
> $$
> where $X^g = \{x \in X : g \cdot x = x\}$.

**Independent proof.** Count pairs $(g,x)$ with $g\cdot x=x$. Summing over $g$ gives the numerator. Summing over each orbit $O$ gives $\sum_{x\in O}|G_x|=|O|(|G|/|O|)=|G|$.

> [!abstract] Class Equation
> For a finite group acting on itself by conjugation,
> $$
> |G| = |Z(G)| + \sum_{[g]} [G : C_G(g)]
> $$
> summing over noncentral conjugacy classes.

**Proof.** Partition $G$ into orbits and use the preceding bijection. The singleton orbits form the center.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]] supplies the action of the general linear group on ordered bases.
- [[04 - Linear Algebra and Modules/Concepts/Symplectic Groups|Symplectic Groups]] provides an action on ordered symplectic bases by simultaneous changes of vectors.
- [[06 - Representation Theory/Concepts/Characters|Characters]] recovers orbit counts by averaging permutation characters.
- [[01 - Group Theory/Concepts/Group Definition|Group Definition]]
- [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|Cosets and Lagrange's Theorem]]
- [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|Conjugacy Classes, Centralizers, and the Class Equation]]
- [[01 - Group Theory/Concepts/Sylow Theorems|Sylow Theorems]]
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory]]
- [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Key Properties|Branch Points and Monodromy]] — For a covering of a connected, locally path-connected base, monodromy orbits on one fiber correspond to connected components of the total space.
- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[01 - Group Theory/Concepts/Symmetric Groups|Symmetric Groups]]
- [[01 - Group Theory/Concepts/Rotations Reflections and Glide Reflections|Rotations Reflections and Glide Reflections]]
- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin prints the action axioms under Example 6.7.1 and gives orbits and stabilizers in (6.7.3)–(6.7.6) [S1, §6.7, printed pp. 176–177, PDF pp. 188–189]. The coset and permutation arguments follow the cited results. The fixed-point count and kernel calculation are independent derivations.
