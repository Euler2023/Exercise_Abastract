---
title: Cusp Forms
topic: modular-forms
tags:
  - concept
  - definition
  - modular-forms
created: 2026-01-19
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. VI, §15, printed pp. 318–319, PDF pp. 333–334"
source_status: partially-verified
status: not-started
---

# Cusp Forms

## Definition

> [!info] Definition (Cusp Form)
> A **cusp form** of weight $k$ for $\text{SL}_2(\mathbb{Z})$ is a [[07 - Modular Forms/Concepts/Modular Forms Definition|modular form]] $f \in M_k$ that vanishes at all cusps.
>
> Equivalently, in the $q$-expansion $f(\tau) = \sum_{n=0}^{\infty} a_n q^n$:
> $$
> a_0 = 0
> $$

> [!info] Definition (Space of Cusp Forms)
> $$
> S_k = S_k(\text{SL}_2(\mathbb{Z})) = \{f \in M_k : a_0 = 0\}
> $$

## Key Properties

1. $S_k$ is a subspace of $M_k$
2. $\dim S_k = \dim M_k - 1$ (for $k \geq 4$ even, since there's one Eisenstein series)
3. Cusp forms decay rapidly as $\text{Im}(\tau) \to \infty$
4. $S_k \cdot S_l \subseteq S_{k+l}$ (product of cusp forms is a cusp form)

## Dimension Formula

> [!abstract] Theorem
> For $k \geq 2$ even:
> $$
> \dim S_k = \begin{cases}
> 0 & \text{if } k < 12 \\
> 1 & \text{if } k = 12 \\
> \lfloor k/12 \rfloor-1 & \text{if } k \geq 14 \text{ and } k \equiv 2 \pmod{12} \\
> \lfloor k/12 \rfloor & \text{otherwise for } k \geq 14
> \end{cases}
> $$

| $k$ | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 | 22 | 24 |
|-----|---|---|---|---|----|----|----|----|----|----|----|----|
| $\dim S_k$ | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 | 2 |

## The First Cusp Form: $\Delta$

> [!example] The Discriminant
> The [[07 - Modular Forms/Concepts/Discriminant Function|discriminant function]] $\Delta(\tau)$ is the unique (up to scalar) cusp form of weight 12:
> $$
> \Delta(\tau) = q \prod_{n=1}^{\infty}(1-q^n)^{24} = \sum_{n=1}^{\infty} \tau(n) q^n
> $$
> where $\tau(n)$ is the **Ramanujan tau function**.

## Structure of Cusp Forms

> [!abstract] Theorem
> Every cusp form is divisible by $\Delta$:
> $$
> S_k = \Delta \cdot M_{k-12}
> $$
> for $k \geq 12$.

This gives another proof of $\dim S_k$:
$$
\dim S_k = \dim M_{k-12} \text{ for } k \geq 12
$$

## Petersson Inner Product

> [!info] Definition
> The [[07 - Modular Forms/Concepts/Petersson Inner Product|Petersson inner product]] on $S_k$ is:
> $$
> \langle f, g \rangle = \iint_{\mathcal{F}} f(\tau) \overline{g(\tau)} y^k \, \frac{dx \, dy}{y^2}
> $$
> where $\tau = x + iy$ and $\mathcal{F}$ is the fundamental domain.

This makes $S_k$ a finite-dimensional Hilbert space.

## Hecke Eigenforms

> [!tip] Eigenforms
> Cusp forms that are simultaneous eigenfunctions of all [[07 - Modular Forms/Concepts/Hecke Operators|Hecke operators]] are called **eigenforms** (or **Hecke eigenforms**).
>
> After normalization by $a_1=1$, their Fourier coefficients are multiplicative and their [[07 - Modular Forms/Concepts/L-functions|L-functions]] have Euler products.

## Examples

> [!example] Example 1: $\Delta(\tau)$
> The unique normalized cusp form of weight 12:
> $$
> \Delta = q - 24q^2 + 252q^3 - 1472q^4 + \cdots
> $$

> [!example] Example 2: Weight 16
> $S_{16}$ is 1-dimensional, spanned by $\Delta \cdot E_4$.

> [!example] Example 3: Weight 24
> $S_{24}$ is two-dimensional, spanned by $\Delta^2$ and $\Delta E_4^3$. Their first nonzero terms have degrees two and one, respectively. The previous second vector $\Delta E_4E_6$ has weight $22$.

**Twenty-four squares have weight twelve.** In [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Twenty-four squares|Ramanujan's formula]] the number of coordinates is $24$, so the theta power has weight $12$ at level four. Its cusp contribution is a linear combination of $\Delta(z+1/2)$ and $\Delta(2z)$. Vanishing only at infinity would not suffice at this level, as [[07 - Modular Forms/Exercises/Exercise MF87 - A Basis at Level Four and the Four Squares Series|MF87]] illustrates.

## Related Concepts

- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]] proves cuspidality of the two substituted discriminants at every cusp.

- [[07 - Modular Forms/Concepts/Modular Forms Definition|Modular Forms Definition]]
- [[07 - Modular Forms/Concepts/Discriminant Function|Discriminant Function]]
- [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein Series]]
- [[07 - Modular Forms/Concepts/Hecke Operators|Hecke Operators]]
- [[07 - Modular Forms/Concepts/L-functions|L-functions]]
- [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces#Why weight two gives holomorphic differentials|Riemann Surfaces]] — The constant Fourier coefficient detects the possible pole of a weight-two differential at a cusp.

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

Lang defines holomorphy at every cusp through the transformed Fourier expansion and calls a modular form cuspidal when the corresponding power series has zero constant term. The same slice identifies the discriminant product as a weight-$12$ modular form and discusses normalized Hecke eigenforms. Dimension formulas, Petersson theory, basis assertions, and detailed examples are not proved there and remain external.
