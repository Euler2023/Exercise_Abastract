---
title: Partially Ordered Sets and Zorn's Lemma
aliases:
  - Posets and Zorn's Lemma
  - Zorn's Lemma
topic: set-theory
tags:
  - concept
  - set-theory
  - partially-ordered-sets
  - zorns-lemma
created: 2026-08-28
source: "Michael Artin, Algebra, 2nd ed., Appendix, §A.3, printed pp. 518–519, PDF pp. 530–531"
source_status: verified
status: not-started
---

# Partially Ordered Sets and Zorn's Lemma

## Definition

A **partially ordered set** or **poset** is a set $S$ with a relation $\le$ that is reflexive, transitive, and antisymmetric. It is **totally ordered** if every pair of elements is comparable.

An element $m\in S$ is **maximal** if $m\le s$ implies $s=m$. For a subset $A\subseteq S$, an **upper bound** is an element $b\in S$ such that $a\le b$ for all $a\in A$. A poset is **inductive** if every totally ordered subset has an upper bound.

A **chain** is a totally ordered subset. The empty chain is included, so an inductive poset is nonempty. Dually, $m$ is **minimal** if $s\le m$ implies $s=m$.

## Intuition

In the poset of proper subsets of $\{1,2,3\}$, each two-element subset is maximal. There is no greatest element because it would have to contain all three elements.

## Key Properties

### Maximal versus Greatest

- A greatest element $g\in S$ satisfies $s\le g$ for **every** $s\in S$. Antisymmetry gives uniqueness and maximality.
- A poset may have many incomparable maximal elements.
- In a total order, every maximal element is greatest, because it is comparable with every element.

## Examples

### Example: Maximal Ideals

For a commutative ring with identity and a proper [[02 - Ring Theory/Concepts/Ideals|ideal]] $I\subsetneq R$, order the proper ideals containing $I$ by inclusion. The empty chain is bounded by $I$. The union of a nonempty chain contains $I$. Any two elements lie in a common member, so the union is closed under subtraction, and each member absorbs multiplication by elements of $R$. The union is proper because otherwise one member would contain $1$. Zorn's Lemma gives a maximal member, which is a maximal ideal of $R$ containing $I$.

## Theorems

### Linear extensions of finite posets

> [!abstract] Proposition — Ordering a finite poset
> Any finite poset can be listed as $x_1,\ldots,x_n$ so that $x_i\le x_j$ implies $i\le j$.

**Independent proof.** The empty poset has the empty list. In a nonempty finite poset, a strict descent cannot repeat a term, so it must end at a minimal element. Place it first and apply [[09 - Set Theory and Foundations/Concepts/Mathematical Induction and Peano Arithmetic|induction]] to the remaining poset. No remaining element is strictly below the one removed, so all comparisons are respected. Incomparable elements may be ordered either way.

The hint to [[09 - Set Theory and Foundations/Exercises/Exercise ST18 - Linear Extensions of Finite Partially Ordered Sets|ST18]] needs the nonempty hypothesis for existence of a minimal element [S10, §10.9, Exercise 6, printed p. 305, PDF p. 311]. The exercise itself includes the empty case.

### Zorn's Lemma

> [!abstract] Lemma A.3.2 (Artin, §A.3) — Zorn's lemma
> Every inductive partially ordered set has a maximal element [S1, printed p. 518, PDF p. 530].

**Proof status.** Artin states Zorn's lemma and its equivalence to the axiom of choice without proof. The chain bound is essential. For instance, $\mathbb N$ in its usual order is itself an unbounded chain and has no maximal element.

## Related Concepts

- [[02 - Ring Theory/Concepts/Ideals|Ideals]]
- [[02 - Ring Theory/Concepts/Prime and Maximal Ideals|Prime and Maximal Ideals]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Basis and Dimension]]
- [[09 - Set Theory and Foundations/Concepts/Mathematical Induction and Peano Arithmetic|Mathematical Induction and Peano Arithmetic]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin's order axioms (A.3.1) and Lemma A.3.2 appear on printed p. 518, PDF p. 530. He proves Proposition A.3.3 on bases and states Proposition A.3.5 on maximal ideals [S1, §A.3, printed pp. 518–519, PDF pp. 530–531]. The ideal argument is supplied here. The finite-ordering argument is independent and does not use Zorn's lemma.
