---
title: Linear Independence
topic: linear-algebra
tags:
  - concept
  - definition
  - linear-algebra
created: 2026-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 3, §3.4, printed pp. 86–91, PDF pp. 98–103"
source_status: partially-verified
status: not-started
---

# Linear Independence

## Definition

> [!info] Definition (Linear Independence)
> An indexed family $(v_1,\ldots,v_n)$ in a [[04 - Linear Algebra and Modules/Concepts/Vector Spaces|vector space]] $V$ is **linearly independent** if:
> $$
> \alpha_1 v_1 + \alpha_2 v_2 + \cdots + \alpha_n v_n = 0 \implies \alpha_1 = \alpha_2 = \cdots = \alpha_n = 0
> $$

> [!info] Definition (Linear Dependence)
> A set is **linearly dependent** if it is not linearly independent, i.e., there exist scalars $\alpha_i$, not all zero, such that $\sum \alpha_i v_i = 0$.

## Intuition

The coefficients of any expansion in the family are unique, because subtracting two expansions gives a relation. For an infinite family every relation is required to have finite support. Repetitions in an indexed family matter even if the underlying set forgets them.

## Key Properties

1. The empty set is linearly independent
2. A set containing $\mathbf{0}$ is linearly dependent
3. A single non-zero vector is linearly independent
4. Subsets of linearly independent sets are linearly independent
5. Supersets of linearly dependent sets are linearly dependent

## Characterizations

> [!tip] Equivalent Conditions
> For $\{v_1, \ldots, v_n\}$ in $V$, the following are equivalent:
> 1. The set is linearly dependent
> 2. Some $v_i$ is a linear combination of the others
> 3. The coordinate matrix with columns $[v_i]$ in a fixed [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|basis]] of the finite-dimensional span has nontrivial null space
> 4. The [[04 - Linear Algebra and Modules/Concepts/Determinants|determinant]] of the column matrix in a basis of $V$ is zero (if $n=\dim V$)

## Testing Linear Independence

For vectors in $F^n$:
1. Form matrix $A$ with vectors as columns
2. Row reduce to echelon form
3. Linearly independent iff every column has a pivot

## Examples

> [!example] Example 1: Standard basis vectors
> $\{e_1, e_2, e_3\}$ in $\mathbb{R}^3$ are linearly independent.

> [!example] Example 2: Dependent set
> $\{(1,2), (2,4)\}$ is dependent since $(2,4) = 2(1,2)$.

> [!example] Example 3: Polynomials
> $\{1, x, x^2\}$ is linearly independent in the space of polynomials.

> [!example] Example 4: Functions
> $\{e^x, e^{2x}, e^{3x}\}$ is linearly independent as a family of functions on $\mathbb R$. A relation would give a polynomial of degree at most three vanishing at every $t=e^x>0$, hence the zero polynomial.

In a positive-definite inner product space, the [[04 - Linear Algebra and Modules/Concepts/Gram Determinants|Gram determinant]] is positive precisely for an independent finite list. With an indefinite form even a nonzero singleton can have Gram determinant zero.

## Theorems

> [!abstract] Theorem
> In an $n$-dimensional vector space:
> - Any set of more than $n$ vectors is linearly dependent
> - Any linearly independent set has at most $n$ vectors

**Proof.** For $n+1$ vectors, their coordinate matrix has $n$ rows and $n+1$ columns. At most $n$ columns can carry pivots, so the homogeneous system has a nonzero solution. Every larger family contains such a subfamily.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Vector Spaces|Vector Spaces]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Basis and Dimension]]
- [[04 - Linear Algebra and Modules/Concepts/Subspaces|Subspaces]]
- [[04 - Linear Algebra and Modules/Concepts/Rank and Nullity|Rank and Nullity]]

- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin gives Definition 3.4.8 and explains the role of repetitions [S1, printed p. 87, PDF p. 99]. The pivot argument and polynomial verification are independent. They use Gaussian elimination and the root bound for a nonzero polynomial over a field.
