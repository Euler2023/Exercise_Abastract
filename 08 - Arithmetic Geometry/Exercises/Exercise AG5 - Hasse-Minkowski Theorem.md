---
title: "Exercise AG5: Hasse-Minkowski Theorem"
topic: arithmetic-geometry
difficulty: intermediate
status: not-started
tags:
  - exercise
  - arithmetic-geometry
  - local-global
source: "Classical number theory"
created: 2026-01-19
---

# Exercise AG5: Hasse-Minkowski Theorem

## Problem Statement

> [!question]
> The **Hasse-Minkowski theorem** states that a quadratic form over $\mathbb{Q}$ represents zero nontrivially if and only if it does so over $\mathbb{R}$ and over $\mathbb{Q}_p$ for all primes $p$.
>
> Consider the quadratic form $Q(x, y, z) = x^2 + y^2 - 3z^2$.
>
> **(a)** Show that $Q$ represents zero over $\mathbb{R}$ (i.e., has a non-trivial real solution).
>
> **(b)** Show that $Q$ represents zero over $\mathbb{Q}_3$ by finding a solution modulo $9$.
>
> **(c)** Conclude that $Q$ has a nontrivial rational solution. Find one explicitly.
>
> **(d)** Now consider $R(x, y, z) = x^2 + y^2 + z^2$. Show that $R$ does NOT represent zero over $\mathbb{R}$. What does this tell us about rational solutions?

> [!warning] Statement clarification
> Parts (b) and (c) are false as stated. The corrected task is to exhibit the obstruction over $\mathbb Q_3$ and deduce that no nontrivial rational solution exists.

## Hints

> [!hint]- Hint 1
> For (a): Can you find real numbers with $x^2 + y^2 = 3z^2$? Try $z = 1$.

> [!hint]- Hint 2
> For (b), scale a proposed solution into $\mathbb Z_3^3$ with at least one unit coordinate. Reduce first modulo $3$ and then modulo $9$.

> [!hint]- Hint 3
> What would a rational solution give under the inclusion of $\mathbb Q$ into $\mathbb Q_3$?

## Solution

> [!success]- Solution
> ### Approach
> Normalize a hypothetical local solution to have a unit coordinate. Two successive reductions force all three coordinates to be divisible by $3$.
>
> ### Proof
> **(a)** Over $\mathbb{R}$: Set $z = 1$. We need $x^2 + y^2 = 3$.
>
> Take $x = 1, y = \sqrt{2}$. Then $1 + 2 = 3$ ✓
>
> So $(1, \sqrt{2}, 1)$ is a real solution.
>
> **(b)** Multiply a proposed nonzero solution by $3^{-m}$ where $m$ is the minimum valuation of its nonzero coordinates. All coordinates are now integral at $3$, and at least one is a unit. Modulo $3$, $x^2+y^2=0$ forces $3\mid x$ and $3\mid y$ because squares have residues $0,1$. Modulo $9$ the equation then forces $3z^2\equiv0$, so $3\mid z$ too. This contradicts the unit condition.
>
> **(c)** A nonzero rational solution would give such a solution over $\mathbb Q_3$ by inclusion. The obstruction is consistent with Hasse-Minkowski, whose sufficiency direction requires solubility at every place. For comparison, the different equation $x^2+y^2=5z^2$ has solution $(2,1,1)$.
>
> **(d)** $R(x, y, z) = x^2 + y^2 + z^2$ over $\mathbb{R}$:
>
> For real numbers, $x^2 \geq 0$, $y^2 \geq 0$, $z^2 \geq 0$.
>
> So $x^2 + y^2 + z^2 = 0$ implies $x = y = z = 0$.
>
> No nontrivial real solution exists, so by Hasse-Minkowski, no nontrivial rational solution exists.

## Related Concepts

- [[08 - Arithmetic Geometry/Concepts/Local-Global Principles|Local-Global Principles]]
- [[08 - Arithmetic Geometry/Concepts/p-adic Numbers|p-adic Numbers]]
- [[08 - Arithmetic Geometry/Concepts/Rational Points|Rational Points]]

## Notes

- A nonzero residue triple modulo $9$ may have all coordinates divisible by $3$. Such a triple does not give the required primitive local solution.
