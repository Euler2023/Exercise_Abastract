---
title: "Exercise AG8: Schemes and Spec"
topic: arithmetic-geometry
difficulty: advanced
status: not-started
tags:
  - exercise
  - arithmetic-geometry
  - schemes
source: "Algebraic geometry foundations"
created: 2026-01-19
---

# Exercise AG8: Schemes and Spec

## Problem Statement

> [!question]
> **(a)** Describe $\text{Spec}(\mathbb{Z})$ as a topological space:
> - What are the points?
> - What is the generic point?
> - What are the closed points?
> - Draw a picture.
>
> **(b)** For $\text{Spec}(\mathbb{Z}[x]/(x^2 - 5))$:
> - Identify this ring and describe its prime ideals.
> - What is the structure of fibers over points of $\text{Spec}(\mathbb{Z})$?
>
> **(c)** Consider the morphism $\text{Spec}(\mathbb{F}_p) \to \text{Spec}(\mathbb{Z})$ induced by $\mathbb{Z} \to \mathbb{F}_p$.
> - Which point of $\text{Spec}(\mathbb{Z})$ does this map to?
>
> **(d)** Describe $\text{Spec}(\mathbb{Z}[1/6])$. How does it differ from $\text{Spec}(\mathbb{Z})$?

## Hints

> [!hint]- Hint 1
> Prime ideals of $\mathbb{Z}$ are $(0)$ and $(p)$ for primes $p$.

> [!hint]- Hint 2
> $\mathbb{Z}[x]/(x^2 - 5) \cong \mathbb{Z}[\sqrt{5}]$, an order in $\mathbb{Q}(\sqrt{5})$. Reduce its defining polynomial modulo each prime.

> [!hint]- Hint 3
> A ring map $A \to B$ induces $\text{Spec}(B) \to \text{Spec}(A)$ sending $\mathfrak{q}$ to its preimage.

## Solution

> [!success]- Solution
> ### Approach
> Use contraction of prime ideals to identify the image of a point. For each fiber, extend scalars to the residue field and factor the defining polynomial there.
>
> ### Proof
> **(a)** $\text{Spec}(\mathbb{Z})$:
>
> **Points** = Prime ideals of $\mathbb{Z}$:
> - $(0)$ — the generic point $\eta$
> - $(2), (3), (5), (7), (11), \ldots$ — one for each prime $p$
>
> **Topology** (Zariski):
> - Closed sets = $V(I) = \{\mathfrak{p} : \mathfrak{p} \supseteq I\}$
> - For $n\ne0$, $V((n))=\{(p):p\mid n\}$ is finite.
> - The closure of $(0)$ is all of $\text{Spec}(\mathbb{Z})$
> - Each $(p)$ is a closed point
>
> **Picture**:
> ```
>           (0) = η [generic point, dense]
>            |
>    --------+--------+--------+--------
>    |       |        |        |
>   (2)     (3)      (5)      (7)  ...  [closed points]
> ```
>
> The topology is non-Hausdorff because every nonempty open set contains the generic point.
>
> **(b)** $R = \mathbb{Z}[x]/(x^2 - 5) \cong \mathbb{Z}[\sqrt{5}]$
>
> The order $R$ is strictly smaller than the full ring of integers, since $(1+\sqrt5)/2$ satisfies $X^2-X-1=0$ but is absent from $R$. The generic fiber is $\operatorname{Spec}\mathbb Q(\sqrt5)$, a single point corresponding to $(0)$. Over $(p)$ the fiber has coordinate ring $\mathbb F_p[x]/(x^2-5)$, so its points correspond to ideals $(p,g(x))$ for the distinct monic irreducible factors $g$.
>
> - At $5$ the polynomial is $x^2$ and at $2$ it is $(x-1)^2$. Each fiber is one nonreduced point.
> - For odd $p\ne5$, quadratic reciprocity gives $(5/p)=(p/5)$. If $p\equiv\pm1\pmod5$, two distinct linear factors give two rational points.
> - If $p$ is odd and $p\equiv\pm2\pmod5$, the irreducible quadratic gives one point with residue field $\mathbb F_{p^2}$.
>
> **(c)** The map $\mathbb{Z} \to \mathbb{F}_p = \mathbb{Z}/(p)$ has kernel $(p)$.
>
> The induced map $\text{Spec}(\mathbb{F}_p) \to \text{Spec}(\mathbb{Z})$:
>
> $\text{Spec}(\mathbb{F}_p) = \{(0)\}$ (one point, since $\mathbb{F}_p$ is a field).
>
> This maps to the preimage of $(0) \subseteq \mathbb{F}_p$, which is $(p) \subseteq \mathbb{Z}$.
>
> So $\text{Spec}(\mathbb{F}_p) \to \text{Spec}(\mathbb{Z})$ **maps to the point $(p)$**.
>
> **(d)** $\mathbb{Z}[1/6] = \mathbb{Z}[1/2, 1/3]$
>
> Prime ideals: $(0)$ and $(p)$ for primes $p \neq 2, 3$.
>
> $$
> \text{Spec}(\mathbb{Z}[1/6]) = \text{Spec}(\mathbb{Z}) \setminus \{(2), (3)\}
> $$
>
> We have "removed" the primes 2 and 3 by inverting them!
>
> This is the **open subscheme** of $\text{Spec}(\mathbb{Z})$ where $6$ is invertible.

## Related Concepts

- [[08 - Arithmetic Geometry/Concepts/Schemes|Schemes]]
- [[08 - Arithmetic Geometry/Concepts/Algebraic Varieties|Algebraic Varieties]]
- [[02 - Ring Theory/Concepts/Prime and Maximal Ideals|Prime and Maximal Ideals]]

## Notes

- **Correction.** The fiber at $2$ is governed by the repeated factor $(x-1)^2$ in this order. The splitting rule for odd unramified primes does not apply there.
