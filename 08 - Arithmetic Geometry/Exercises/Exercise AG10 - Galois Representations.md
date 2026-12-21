---
title: "Exercise AG10: Galois Representations"
topic: arithmetic-geometry
difficulty: advanced
status: not-started
tags:
  - exercise
  - arithmetic-geometry
  - galois-representations
source: "Advanced arithmetic geometry"
created: 2026-01-19
---

# Exercise AG10: Galois Representations

## Problem Statement

> [!question]
> Let $E: y^2 = x^3 - x^2 - x + 1$ be an elliptic curve over $\mathbb{Q}$.
>
> **(a)** The $n$-torsion $E[n]$ is a $\text{Gal}(\bar{\mathbb{Q}}/\mathbb{Q})$-module.
> Explain why $E[n] \cong (\mathbb{Z}/n\mathbb{Z})^2$ as an abelian group (for $n$ coprime to the characteristic).
>
> **(b)** This gives a **mod $n$ Galois representation**:
> $$
> \bar{\rho}_{E,n}: \text{Gal}(\bar{\mathbb{Q}}/\mathbb{Q}) \to \text{GL}_2(\mathbb{Z}/n\mathbb{Z})
> $$
> For $n = 2$, describe $E[2]$ explicitly and determine the image of $\bar{\rho}_{E,2}$.
>
> **(c)** The $\ell$-adic Tate module is $T_\ell(E) = \varprojlim E[\ell^n]$.
> Show that $T_\ell(E) \cong \mathbb{Z}_\ell^2$ as a $\mathbb{Z}_\ell$-module.
>
> **(d)** State the relationship between $\det(\rho_{E,\ell})$ and the $\ell$-adic cyclotomic character $\chi_\ell$.

> [!warning] Statement clarification
> The cubic in the question has a repeated root. The general answers concern smooth elliptic curves. Part (b) diagnoses the singularity and treats the alternative smooth example from the previous solution separately.

## Hints

> [!hint]- Hint 1
> For (a): Use the structure theorem for finite abelian groups and the Weil pairing.

> [!hint]- Hint 2
> For (b): Find the 2-torsion by solving $2P = \mathcal{O}$, which means finding points with $y = 0$.

> [!hint]- Hint 3
> For (d): The Weil pairing $e_n: E[n] \times E[n] \to \mu_n$ is Galois-equivariant.

## Solution

> [!success]- Solution
> ### Approach
> Check smoothness first. For a smooth curve, count each primary torsion subgroup, lift bases compatibly, and use the equivariance of the Weil pairing.
>
> ### Proof
> **(a)** For an elliptic curve over an algebraically closed field (in characteristic 0 or coprime to $n$):
>
> The multiplication-by-$n$ map $[n]: E \to E$ has degree $n^2$ and is separable.
>
> So $\#E[n] = n^2$ and $E[n]$ is killed by $n$.
>
> For every prime power $p^a$ exactly dividing $n$, the $p$-primary part is $E[p^a]$ of order $p^{2a}$. Its subgroup killed by $p$ has order $p^2$, so the finite abelian group structure theorem gives precisely two cyclic factors. Their exponents are at most $a$ and sum to $2a$, hence both are $a$. Combining the primary parts by the Chinese remainder theorem gives
> $$
> E[n] \cong (\mathbb{Z}/n\mathbb{Z})^2
> $$
>
> **(b)** For $E: y^2 = x^3 - x^2 - x + 1$:
>
> 2-torsion points have $y = 0$, so solve:
> $$
> x^3 - x^2 - x + 1 = 0
> $$
> $$
> (x-1)(x^2 - 1) = (x-1)^2(x+1) = 0
> $$
>
> At $(1,0)$ the equation and both first derivatives vanish. In coordinates $u=x-1$ the tangent cone is $y^2-2u^2$, giving a node. This point cannot be counted as an elliptic two-torsion point, and the requested elliptic representation is undefined for this model.
>
> **Separate smooth example.** Take $y^2=x^3-x^2+x-1$.
> $f(x) = x^3 - x^2 + x - 1 = (x-1)(x^2 + 1)$
>
> Roots: $x = 1$ (real), $x = \pm i$ (complex).
>
> 2-torsion over $\bar{\mathbb{Q}}$: $(1, 0), (i, 0), (-i, 0), \mathcal{O}$.
>
> Over $\mathbb{Q}$: only $(1, 0)$ is rational.
>
> The representation $\bar{\rho}_{E,2}$ acts on $E[2] \cong (\mathbb{Z}/2\mathbb{Z})^2$.
>
> $\text{Gal}(\bar{\mathbb{Q}}/\mathbb{Q})$ acts by permuting $\{(i, 0), (-i, 0)\}$ (complex conjugation swaps them).
>
> In a basis $\{(1,0), (i,0)\}$:
> - Complex conjugation $\sigma$: $(1,0) \mapsto (1,0)$, $(i,0) \mapsto (-i,0) = (1,0) + (i,0)$
>
> So $\sigma \mapsto \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ in $\text{GL}_2(\mathbb{Z}/2\mathbb{Z})$.
>
> Since all coordinates lie in $\mathbb Q(i)$, the action factors through its Galois group of order two. The nonidentity matrix above generates the entire image for this example.
>
> **(c)** The inverse limit:
> $$
> T_\ell(E) = \varprojlim_n E[\ell^n]
> $$
>
> where the maps are $E[\ell^{n+1}] \xrightarrow{[\ell]} E[\ell^n]$.
>
> To choose compatible bases, lift a basis at level $n$ to two elements at level $n+1$ under multiplication by $\ell$. Such lifts exist by surjectivity of multiplication on geometric points. Applying $\ell^n$ to any relation shows both coefficients are divisible by $\ell$, since the images form a basis of $E[\ell]$. Dividing the coefficients by $\ell$ now gives a relation at level $n$, so both original coefficients vanish modulo $\ell^{n+1}$. Counting elements shows these lifts form a basis. In these bases the transition maps reduce the coefficients, giving
> $$
> T_\ell(E) \cong \varprojlim (\mathbb{Z}/\ell^n\mathbb{Z})^2 \cong (\varprojlim \mathbb{Z}/\ell^n\mathbb{Z})^2 = \mathbb{Z}_\ell^2
> $$
>
> **(d)** The Weil pairing satisfies:
> $$
> e_{\ell^n}(\sigma P, \sigma Q) = \sigma(e_{\ell^n}(P, Q)) = e_{\ell^n}(P, Q)^{\chi_\ell(\sigma)}
> $$
>
> where $\chi_\ell: \text{Gal}(\bar{\mathbb{Q}}/\mathbb{Q}) \to \mathbb{Z}_\ell^\times$ is the cyclotomic character.
>
> On a basis the pairing value has order $\ell^n$ by perfection. By alternating bilinearity, changing the basis raises this value to the determinant of the change matrix. Thus the determinant agrees with $\chi_\ell$ modulo every $\ell^n$, giving
> $$
> \det(\rho_{E,\ell}) = \chi_\ell
> $$
>
> This is the **Weil pairing relation**: the determinant of the $\ell$-adic representation equals the cyclotomic character.

## Related Concepts

- [[08 - Arithmetic Geometry/Concepts/Galois Representations|Galois Representations]]
- [[08 - Arithmetic Geometry/Concepts/Elliptic Curves Arithmetic|Elliptic Curves Arithmetic]]
- [[08 - Arithmetic Geometry/Concepts/Etale Cohomology|Étale Cohomology]]
- [[05 - Galois Theory/Concepts/Galois Extensions|Galois Extensions]]

## Notes

- The degree and separability of multiplication and the perfect, alternating, Galois-equivariant Weil pairing are external inputs. The example with roots $1,\pm i$ is an illustration only.
