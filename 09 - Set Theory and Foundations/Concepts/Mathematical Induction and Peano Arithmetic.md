---
title: Mathematical Induction and Peano Arithmetic
aliases:
  - Peano Axioms
  - Complete Induction
  - Strong Induction
topic: set-theory
tags:
  - concept
  - set-theory
  - induction
  - peano-arithmetic
created: 2026-08-28
source: "Michael Artin, Algebra, 2nd ed., Appendix, §§A.1–A.2, printed pp. 514–518, PDF pp. 526–530"
source_status: verified
status: not-started
---

# Mathematical Induction and Peano Arithmetic

## Definition

The Peano description used by Artin starts with a set $\mathbb N$, a distinguished element $1$, and an injective successor map $n\mapsto n'$ for which $1$ is not a successor. Its induction axiom says that if $S\subseteq\mathbb N$ contains $1$ and contains $n'$ whenever it contains $n$, then $S=\mathbb N$.

To prove propositions $P(n)$ for every natural number, ordinary induction therefore requires:

1. a base case $P(1)$;
2. an implication $P(n)\Rightarrow P(n')$ for every $n\ge1$.

> [!warning] Source issue in (A.1.2)(ii)
> For positive indices with base $P_1$, Artin prints $k>1$ for the step $P_k\Rightarrow P_{k+1}$ and $k\ge0$ for the shifted version $P_{k-1}\Rightarrow P_k$ [S1, §A.1, printed p. 514, PDF p. 526]. The first range misses $P_1\Rightarrow P_2$. The second invokes indices outside the sequence. The required ranges are **every** $k\ge1$ and **every** $k\ge2$, respectively. They agree with the induction axiom [S1, §A.2, printed p. 516, PDF p. 528].

## Intuition

For a statement about the size of a finite set, the empty set may be the natural base case. To start at $0$ using Artin's positive indices, apply induction to $Q(n)=P(n-1)$ for $n\ge1$.

## Key Properties

### Intuition and Key Properties

- Induction formalizes the fact that repeated successor operations reach every natural number.
- Recursive definitions and induction are paired: the recursion constructs an operation, and induction proves its laws.
- Complete induction is useful when the reduction of $P(n)$ may involve several smaller indices rather than only $n-1$.
- The successor lemma says every $n\ne1$ has the form $m'$; it is itself a consequence of induction.

### Recursive Arithmetic

Addition and multiplication are defined recursively by

$$
m+1=m',
\qquad
m+n'=(m+n)',
$$

and

$$
m1=m,
\qquad
mn'=mn+m.
$$

These are the recursions in (A.2.2) [S1, §A.2, printed p. 517, PDF p. 529]. Artin assumes recursive definitions are available and proves associativity of addition as a sample. Commutativity, distributivity and cancellation require further arguments.

## Examples

### Example

**Sum of consecutive odd integers.**

Let $S_n=1+3+\cdots+(2n+1)$. At $n=1$ we have $S_1=1+3=4$. The identity $S_n=(n+1)^2$ is preserved because

$$
(n+1)^2+(2n+3)=(n+2)^2.
$$

### Induction on cardinality

A second application is to order a finite [[09 - Set Theory and Foundations/Concepts/Partially Ordered Sets and Zorns Lemma|partially ordered set]]. Remove a minimal element, order the remainder by induction on the cardinality, and restore that element at the beginning. The empty list supplies the base case.

## Theorems

### Complete Induction

> [!abstract] Complete induction (Artin, §A.1, unnumbered)
> To prove $P(n)$ for all $n\ge1$, it suffices to establish $P(n)$ assuming $P(m)$ for all positive $m<n$ [S1, printed p. 515, PDF p. 527].

**Independent proof.** Let $Q(n)$ assert all the claims up to $n$. The complete-induction step at $1$ has no hypotheses and proves $Q(1)$. Given $Q(n)$, the step at $n+1$ proves $P(n+1)$, hence $Q(n+1)$. Conversely an ordinary induction step uses just the immediate predecessor among the earlier claims, with the base case proved separately.

For the successor lemma, take $S=\{1\}\cup\{n':n\in\mathbb N\}$. It contains $1$ and is closed under successor. Induction gives $S=\mathbb N$, and injectivity gives uniqueness of a predecessor whenever one exists.

## Related Concepts

- [[02 - Ring Theory/Concepts/Ring Definition|Ring Definition]]
- [[02 - Ring Theory/Concepts/Integral Domains|Integral Domains]]
- [[09 - Set Theory and Foundations/Concepts/Partially Ordered Sets and Zorns Lemma|Partially Ordered Sets and Zorn's Lemma]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin gives induction and complete induction on printed pp. 514–515, PDF pp. 526–527. His Peano axioms and arithmetic recursions appear on printed pp. 516–517, PDF pp. 528–529 [S1, §§A.1–A.2]. The correction of the index bounds, equivalence proof, predecessor argument and examples are independent.
