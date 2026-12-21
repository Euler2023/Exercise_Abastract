---
title: "Exercise AG9: BSD Conjecture Verification"
topic: arithmetic-geometry
difficulty: advanced
status: not-started
tags:
  - exercise
  - arithmetic-geometry
  - bsd-conjecture
  - elliptic-curves
source: "Advanced arithmetic geometry"
created: 2026-01-19
---

# Exercise AG9: BSD Conjecture Verification

## Problem Statement

> [!question]
> Consider the elliptic curve $E: y^2 = x^3 - x$ (the "congruent number curve" for $n = 1$).
>
> **(a)** Show that $E$ has complex multiplication by $\mathbb{Z}[i]$.
> Hint: The map $(x, y) \mapsto (-x, iy)$ is an endomorphism.
>
> **(b)** Compute $\#E(\mathbb{F}_p)$ for $p = 5, 13, 17, 29$ (all $\equiv 1 \pmod 4$).
> For these primes, $a_p = 2\text{Re}(\pi)$ where $p = \pi \bar{\pi}$ in $\mathbb{Z}[i]$.
>
> **(c)** The L-function of $E$ factors through a Hecke character. Explain why $L(E, 1) \neq 0$.
>
> **(d)** By the Gross-Zagier/Kolyvagin theorem, what does $L(E, 1) \neq 0$ imply about $E(\mathbb{Q})$?

## Hints

> [!hint]- Hint 1
> For (a): Check that $(-x, iy)$ lies on $E$ when $(x, y)$ does, working over $\mathbb{C}$.

> [!hint]- Hint 2
> For (b): Write $p = a^2 + b^2$ in $\mathbb{Z}[i]$ and compute $a_p$.

> [!hint]- Hint 3
> For (d): The theorem states that $\text{ord}_{s=1} L(E, s) = \text{rank } E(\mathbb{Q})$ when this order is 0 or 1.

## Solution

> [!success]- Solution
> ### Approach
> Fix the signs in the CM trace formula by counting points directly. For the analytic rank, use a positive Mellin integrand before applying the rank theorem.
>
> ### Proof
> **(a)** Let $\phi(x, y) = (-x, iy)$.
>
> Check: If $(x, y) \in E(\mathbb{C})$, i.e., $y^2 = x^3 - x$, then:
> $$
> (iy)^2 = -y^2 = -(x^3 - x) = -x^3 + x
> $$
> $$
> (-x)^3 - (-x) = -x^3 + x
> $$
>
> So $\phi$ maps $E \to E$.
>
> Compute $\phi^2$: $\phi^2(x, y) = \phi(-x, iy) = (x, i \cdot iy) = (x, -y) = -P$
>
> So $\phi^2 = [-1]$, meaning $\phi$ satisfies $\phi^2 + 1 = 0$.
>
> Thus $\text{End}(E) \supseteq \mathbb{Z}[\phi] \cong \mathbb{Z}[i]$.
>
> The projective linear change fixes infinity and preserves collinearity, hence the chord-and-tangent group law. For equality of endomorphism rings, use complex uniformization. Endomorphisms are complex scalars preserving a rank-two lattice, so their rational span has dimension at most two by evaluation at a nonzero lattice vector. Since $i$ occurs, the span is $\mathbb Q(i)$. Every such scalar is integral by its integer matrix on the lattice, and $\mathbb Z[i]$ is the full ring of integers.
>
> **(b)** For each prime there are three zeros of $x^3-x$ and one point at infinity. Test the remaining $x$ against the nonzero squares modulo $p$. Since $-1$ is a square, it suffices to list $1\le x\le(p-1)/2$ giving a nonzero square. Each listed $x$ and its negative together give four points.
>
> | $p$ | Accepted $x$ in the half interval | Point count | $a_p$ | Compatible $\pi$ |
> |---|---|---|---|---|
> | 5 | 2 | 8 | $-2$ | $-1+2i$ |
> | 13 | 5 | 8 | $6$ | $3+2i$ |
> | 17 | 4, 5, 7 | 16 | $2$ | $1+4i$ |
> | 29 | 2, 3, 5, 6, 9, 10, 12, 13, 14 | 40 | $-10$ | $-5+2i$ |
>
> **(c)** The existence of a Hecke character alone does not imply nonvanishing. Use the explicit CM modular form identification for this curve as an external input, $L(E,s)=L(f,s)$ for $f(\tau)=\eta(4\tau)^2\eta(8\tau)^2$. The Mellin formula for a cusp form at $s=1$ gives
> $$
> L(E,1)=2\pi\int_0^\infty f(iy)\,dy>0.
> $$
> Cusp decay gives convergence at both ends. Each eta factor is positive for $y>0$ by its convergent product with real parameter in $(0,1)$.
>
> **(d)** By Gross-Zagier and Kolyvagin's theorem:
>
> > If $\text{ord}_{s=1} L(E, s) \leq 1$, then $\text{rank } E(\mathbb{Q}) = \text{ord}_{s=1} L(E, s)$.
>
> Since $L(E, 1) \neq 0$, we have $\text{ord}_{s=1} L(E, s) = 0$.
>
> Therefore: **$\text{rank } E(\mathbb{Q}) = 0$**
>
> This means $E(\mathbb{Q})$ is finite, consisting only of torsion points.
>
> To determine the torsion, use injectivity of prime-to-$p$ torsion under good reduction. The count at $5$ excludes all odd prime divisors except possibly $5$, which is excluded by the count at $13$. At $3$ the cubic vanishes for all three residues, giving four points including infinity. Hence rational $2$-primary torsion has order at most four. The three roots give three nonidentity points of order two. Thus $E(\mathbb{Q}) = E(\mathbb{Q})_{\text{tors}} = \{(0, 0), (1, 0), (-1, 0), \mathcal{O}\} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$

## Related Concepts

- [[08 - Arithmetic Geometry/Concepts/BSD Conjecture|BSD Conjecture]]
- [[08 - Arithmetic Geometry/Concepts/Elliptic Curves Arithmetic|Elliptic Curves Arithmetic]]
- [[08 - Arithmetic Geometry/Concepts/Galois Representations|Galois Representations]]
- [[07 - Modular Forms/Concepts/L-functions|L-functions]]

## Related Exercises

- [[08 - Arithmetic Geometry/Exercises/Exercise AG4 - Points on Elliptic Curves|AG4]] — The list over $\mathbb F_5$ and the rational points of order two provide checks on both calculations.

## Notes

- **Correction.** The counts at $5$ and $13$ are both eight. A Gaussian integer of norm $p$ without a choice of associate does not fix the trace. The CM modular form identification and the analytic rank-zero theorem are imported results.
