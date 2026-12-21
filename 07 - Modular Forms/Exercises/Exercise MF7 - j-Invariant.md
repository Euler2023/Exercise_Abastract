---
title: "Exercise MF7: The j-Invariant"
topic: modular-forms
difficulty: intermediate
status: not-started
tags:
  - exercise
  - modular-forms
source: "Silverman, Advanced Topics in Elliptic Curves"
created: 2026-01-19
---

# Exercise MF7: The j-Invariant

## Problem Statement

> [!question] Problem
> The $j$-invariant is defined as:
> $$
> j(\tau) = 1728 \frac{E_4(\tau)^3}{\Delta(\tau)} = \frac{1}{q} + 744 + 196884q + \cdots
> $$
>
> **(a)** Verify that $j(\tau)$ is a modular function of weight 0 (i.e., $j(\gamma \cdot \tau) = j(\tau)$ for all $\gamma \in \text{SL}_2(\mathbb{Z})$).
>
> **(b)** Compute $j(i)$ and $j(\rho)$ where $\rho = e^{2\pi i/3}$.
>
> **(c)** Explain why $j$ gives a bijection $\mathbb{H}/\text{PSL}_2(\mathbb{Z}) \to \mathbb{C}$.
>
> **(d)** For an elliptic curve $E: y^2 = x^3 + Ax + B$, the $j$-invariant is $j(E) = 1728 \frac{4A^3}{4A^3 + 27B^2}$. Find $j(E)$ for:
> 1. $E_1: y^2 = x^3 - x$
> 2. $E_2: y^2 = x^3 + 1$

> [!warning] Statement clarification
> The stated expansion uses $\Delta=q\prod_{n\ge1}(1-q^n)^{24}=(E_4^3-E_6^2)/1728$. With this convention $j=E_4^3/\Delta$. The extra factor $1728$ in the first display would change the leading coefficient.

## Hints

> [!hint]- Hint 1
> For part (a), use that $E_4$ has weight 4 and $\Delta$ has weight 12. What is the weight of $E_4^3/\Delta$?

> [!hint]- Hint 2
> For part (b), use the special values: $E_4(\rho) = 0$ (since $\rho$ is a cube root of unity with special symmetry), and for $E_6(i) = 0$.

> [!hint]- Hint 3
> For part (c), think about the fact that $j$ has a simple pole at $i\infty$ and no other poles in $\mathcal{F}$.

## Solution

> [!success]- Solution
> ### Approach
> Cancel the two weight factors. Use fixed points of modular transformations for the special values and the valence formula to count the preimages.
>
> ### Proof
> **(a)** Weight calculation:
> - $E_4^3$ has weight $12$
> - $\Delta$ has weight $12$
> - Therefore $E_4^3/\Delta$ has weight $12 - 12 = 0$
>
> So for any $\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \text{SL}_2(\mathbb{Z})$:
> $$
> j(\gamma\cdot\tau)=\frac{(c\tau+d)^{12}E_4(\tau)^3}{(c\tau+d)^{12}\Delta(\tau)}=j(\tau).
> $$
>
> **(b)** The fixed point $\rho$ of $\tau\mapsto-1/(\tau+1)$ satisfies $E_4(\rho)=(\rho+1)^4 E_4(\rho)$. The multiplier differs from $1$, so $E_4(\rho)=0$. Inversion fixes $i$, giving $E_6(i)=i^6 E_6(i)=-E_6(i)$. The product for $\Delta$ has no zero in the upper half-plane, since $|q|<1$ and $\sum_n |q|^n<\infty$. Thus $j(\rho)=0$ and $j(i)=E_4(i)^3/(E_4(i)^3/1728)=1728$.
>
> **(c)** For each finite $c$, $j-c$ has a single pole of order one at the cusp. The weight-zero valence formula gives total zero order one on the quotient, counting in local quotient coordinates. Hence precisely one orbit maps to $c$.
>
> **(d)** Elliptic curve $j$-invariants:
>
> 1. $E_1: y^2 = x^3 - x$ has $A = -1$, $B = 0$:
> $$
> j(E_1) = 1728 \frac{4(-1)^3}{4(-1)^3 + 27(0)^2} = 1728 \frac{-4}{-4} = \boxed{1728}
> $$
> This corresponds to $\tau = i$ (CM by $\mathbb{Z}[i]$).
>
> 2. $E_2: y^2 = x^3 + 1$ has $A = 0$, $B = 1$:
> $$
> j(E_2) = 1728 \frac{4(0)^3}{4(0)^3 + 27(1)^2} = 1728 \cdot \frac{0}{27} = \boxed{0}
> $$
> This corresponds to $\tau = \rho$ (CM by $\mathbb{Z}[\omega]$).

## Related Concepts

- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]
- [[07 - Modular Forms/Concepts/Modular Functions|Modular Functions]]
- [[07 - Modular Forms/Concepts/Elliptic Curves and Modularity|Elliptic Curves and Modularity]]
- [[07 - Modular Forms/Concepts/Fundamental Domain|Fundamental Domain]]

## Related Exercises

- [[07 - Modular Forms/Exercises/Exercise MF3 - Discriminant Function|MF3]] — The normalization of $\Delta$ determines the leading coefficient of $j$.
- [[03 - Field Theory/Exercises/Exercise F61 - Automorphisms of the Rational Function Field|F61]] — Distinguish an invariant function of $\tau$ from a new generator of $\mathbb C(j)$.

## Notes

- The valence formula used in (c) counts orders upstairs divided by stabilizer orders in the projective modular group.
