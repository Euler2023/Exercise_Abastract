---
title: "Exercise AG7: Zeta Functions"
topic: arithmetic-geometry
difficulty: intermediate
status: not-started
tags:
  - exercise
  - arithmetic-geometry
  - zeta-functions
source: "Standard arithmetic geometry"
created: 2026-01-19
---

# Exercise AG7: Zeta Functions

## Problem Statement

> [!question]
> **(a)** Compute the zeta function $Z(\mathbb{P}^2/\mathbb{F}_q, t)$ using the fact that $\#\mathbb{P}^2(\mathbb{F}_{q^n}) = 1 + q^n + q^{2n}$.
>
> **(b)** For the elliptic curve $E: y^2 = x^3 + x$ over $\mathbb{F}_3$:
> - List all points in $E(\mathbb{F}_3)$
> - Compute $a_3 = 3 + 1 - \#E(\mathbb{F}_3)$
> - Write down $Z(E/\mathbb{F}_3, t)$
>
> **(c)** Verify the functional equation for $Z(E/\mathbb{F}_3, t)$: show that
> $$
> Z(E, 1/3t) = 3t^2 Z(E, t)
> $$
>
> **(d)** Check that the roots of the numerator have absolute value $3^{-1/2}$ (the Riemann hypothesis for curves).

> [!warning] Statement clarification
> In (c) the correct identity for the full genus-one zeta function is $Z(E,1/(3t))=Z(E,t)$. The reciprocal factor for the numerator also occurs in the denominator.

## Hints

> [!hint]- Hint 1
> For (a): Use $Z(X, t) = \exp\left(\sum_n \#X(\mathbb{F}_{q^n}) \frac{t^n}{n}\right)$ and the formula $\sum \frac{(qt)^n}{n} = -\log(1 - qt)$.

> [!hint]- Hint 2
> For (b): Check each $x \in \{0, 1, 2\}$ to see if $x^3 + x$ is a square in $\mathbb{F}_3$.

> [!hint]- Hint 3
> For an elliptic curve: $Z(E, t) = \frac{1 - a_q t + qt^2}{(1-t)(1-qt)}$.

## Solution

> [!success]- Solution
> ### Approach
> Convert the projective point counts into logarithmic series. For the elliptic curve use the base-field count in the genus-one formula and substitute directly.
>
> ### Proof
> **(a)** For $\mathbb{P}^2$: $N_n = \#\mathbb{P}^2(\mathbb{F}_{q^n}) = 1 + q^n + q^{2n}$.
>
> $$
> \sum_{n=1}^{\infty} N_n \frac{t^n}{n} = \sum_n \frac{t^n}{n} + \sum_n \frac{(qt)^n}{n} + \sum_n \frac{(q^2 t)^n}{n}
> $$
>
> $$
> = -\log(1-t) - \log(1-qt) - \log(1-q^2 t)
> $$
>
> So:
> $$
> Z(\mathbb{P}^2, t) = \exp(-\log((1-t)(1-qt)(1-q^2 t))) = \frac{1}{(1-t)(1-qt)(1-q^2 t)}
> $$
>
> **(b)** $E: y^2 = x^3 + x$ over $\mathbb{F}_3$:
>
> | $x$ | $x^3 + x$ | mod 3 | Square? | Points |
> |-----|-----------|-------|---------|--------|
> | 0 | 0 | 0 | Yes ($0^2$) | $(0, 0)$ |
> | 1 | 2 | 2 | No ($1^2=1, 2^2=1$) | — |
> | 2 | 10 | 1 | Yes ($\pm 1$) | $(2, 1), (2, 2)$ |
>
> Points: $(0, 0), (2, 1), (2, 2), \mathcal{O}$
>
> $\#E(\mathbb{F}_3) = 4$
>
> $a_3 = 3 + 1 - 4 = 0$
>
> $$
> Z(E/\mathbb{F}_3, t) = \frac{1 - 0 \cdot t + 3t^2}{(1-t)(1-3t)} = \frac{1 + 3t^2}{(1-t)(1-3t)}
> $$
>
> **(c)** Evaluate the substitution in the rational function.
>
> $$
> Z(E, 1/(3t)) = \frac{1 + 3 \cdot \frac{1}{9t^2}}{(1 - \frac{1}{3t})(1 - \frac{3}{3t})} = \frac{1 + \frac{1}{3t^2}}{(1 - \frac{1}{3t})(1 - \frac{1}{t})}
> $$
>
> Numerator: $1 + \frac{1}{3t^2} = \frac{3t^2 + 1}{3t^2}$
>
> Denominator: $\left(\frac{3t - 1}{3t}\right)\left(\frac{t - 1}{t}\right) = \frac{(3t-1)(t-1)}{3t^2}$
>
> So:
> $$
> Z(E, 1/(3t)) = \frac{3t^2 + 1}{(3t-1)(t-1)} = \frac{1 + 3t^2}{(1-3t)(1-t)} \cdot \frac{1}{(-1)(-1)}
> $$
>
> Note: $(3t - 1) = -(1 - 3t)$ and $(t - 1) = -(1 - t)$.
>
> $$
> Z(E, 1/(3t)) = \frac{1 + 3t^2}{(1-3t)(1-t)} = Z(E, t)
> $$
>
> Both numerator and denominator acquire the same factor $1/(3t^2)$, which cancels.
>
> **(d)** Roots of numerator $1 + 3t^2 = 0$:
> $$
> t^2 = -\frac{1}{3}, \quad t = \pm \frac{i}{\sqrt{3}}
> $$
>
> $$
> |t| = \frac{1}{\sqrt{3}} = 3^{-1/2}
> $$
>
> This confirms the Riemann hypothesis for this curve.

## Related Concepts

- [[08 - Arithmetic Geometry/Concepts/Zeta Functions of Varieties|Zeta Functions of Varieties]]
- [[07 - Modular Forms/Concepts/Riemann Zeta Function|Riemann Zeta Function]]
- [[08 - Arithmetic Geometry/Concepts/Reduction mod p|Reduction mod p]]
- [[08 - Arithmetic Geometry/Concepts/Galois Representations|Galois Representations]]

## Notes

- The elliptic zeta formula in Hint 3 is an input. The final calculation concerns zeros of the numerator in the variable $t$, whose reciprocals have magnitude $\sqrt 3$.
