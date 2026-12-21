---
title: "Exercise F39: Finite-Dimensional Domains over a Field Are Fields"
topic: field-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - field-theory
  - integral-domains
  - finite-dimensional-algebras
source: "Michael Artin, Algebra, 2nd ed., Ch. 15, Fields, Section 1, Examples of Fields, Ex. 1.1, printed p. 472, PDF p. 484; Serge Lang, Algebra, rev. 3rd ed., Ch. III, Modules, Exercise 3, printed p. 165, PDF p. 180"
created: 2026-08-28
---

# Exercise F39: Finite-Dimensional Domains over a Field Are Fields

## Problem Statement

> [!question] Exercise 1.1
> Let $R$ be an integral domain that contains a field $F$ as subring and that is finite-dimensional when viewed as vector space over $F$. Prove that $R$ is a field.

> [!question] Lang, Chapter III, Exercise 3
> Let $R$ be an entire ring containing a field $k$ as a subring. Suppose that $R$ is a finite-dimensional vector space over $k$ under the ring multiplication. Show that $R$ is a field.

## Hints

> [!hint]- Hint 1
> For $0\ne a\in R$, consider the $F$-linear map $m_a:R\to R$ given by multiplication by $a$.
>
> [!hint]- Hint 2
> An injective endomorphism of a finite-dimensional vector space is surjective.

## Solution

> [!success]- Solution
> ### Approach
> Injectivity of multiplication by a nonzero element becomes surjectivity by finite dimensionality.
>
> ### Proof
> Fix $0\ne a\in R$. The map
>
> $$
> m_a:R\longrightarrow R,
> \qquad r\longmapsto ar,
> $$
>
> is $F$-linear. Since $R$ is an integral domain, $ar=0$ implies $r=0$, so $m_a$ is injective. Because $R$ is finite-dimensional over $F$, injectivity implies surjectivity. Hence $1$ lies in the image: there is some $b\in R$ with $ab=1$.
>
> Thus every nonzero element of $R$ has an inverse in $R$, and therefore $R$ is a field.

## Related Concepts

- [[03 - Field Theory/Concepts/Field Definition|Field Definition]]
- [[03 - Field Theory/Concepts/Field Extensions|Field Extensions]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Basis and Dimension]]

## Notes

- **Routing:** Field Theory is primary because the conclusion characterizes when a finite-dimensional algebra is a field.
- **Hypothesis boundary:** The domain assumption is essential; a finite-dimensional $F$-algebra may have zero divisors.
- **Source status:** [S1, Ch. 15, §15.1, Ex. 1.1, printed p. 472, PDF p. 484]. The proof is independent.
- **Lang source:** [S2, Ch. III, Ex. 3, printed p. 165, PDF p. 180]. Lang's term “entire ring” means integral domain; the independent multiplication-map proof above applies verbatim.
