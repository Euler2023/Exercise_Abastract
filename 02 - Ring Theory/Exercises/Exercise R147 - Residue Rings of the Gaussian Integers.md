---
title: "Exercise R147: Residue Rings of the Gaussian Integers"
topic: ring-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - ring-theory
  - gaussian-integers
  - quotient-rings
source: "Michael Artin, Algebra, 2nd ed., Ch. 12, Factoring, Section 5, Gauss Primes, Ex. 5.7, printed p. 381, PDF p. 393"
created: 2026-08-28
---

# Exercise R147: Residue Rings of the Gaussian Integers

## Problem Statement

> [!question] Exercise 5.7
> Describe the residue ring $\mathbb Z[i]/(p)$ for each prime $p$.

## Hints

> [!hint]- Hint 1
> Use $\mathbb Z[i]/(p)\cong\mathbb F_p[x]/(x^2+1)$.

> [!hint]- Hint 2
> Treat separately $p=2$, $p\equiv1\pmod4$, and $p\equiv3\pmod4$.

## Solution

> [!success]- Solution
> ### Approach
> Factor the Gaussian defining polynomial over the residue field and read the ring structure from the factor multiplicities.
>
> ### Proof
> The presentation $\mathbb Z[i]\cong\mathbb Z[x]/(x^2+1)$ gives
>
> $$
> \mathbb Z[i]/(p)
> \cong\mathbb F_p[x]/(x^2+1).
> $$
>
> There are three cases.
>
> **(i) $p=2$.** In $\mathbb F_2[x]$,
>
> $$
> x^2+1=(x+1)^2.
> $$
>
> Therefore
>
> $$
> \mathbb Z[i]/(2)
> \cong\mathbb F_2[\varepsilon]/(\varepsilon^2),
> \qquad \varepsilon=i+1.
> $$
>
> This four-element ring has a nonzero nilpotent.
>
> **(ii) $p\equiv1\pmod4$.** Then $-1$ is a square modulo $p$. Choose $a\in\mathbb F_p$ with $a^2=-1$. Since $p$ is odd,
>
> $$
> x^2+1=(x-a)(x+a)
> $$
>
> with distinct relatively prime factors. The Chinese remainder theorem gives
>
> $$
> \mathbb Z[i]/(p)\cong\mathbb F_p\times\mathbb F_p.
> $$
>
> **(iii) $p\equiv3\pmod4$.** Then $x^2+1$ is irreducible over $\mathbb F_p$, so
>
> $$
> \mathbb Z[i]/(p)\cong\mathbb F_{p^2}.
> $$

## Related Concepts

- [[02 - Ring Theory/Concepts/Quotient Rings|Quotient Rings]]
- [[02 - Ring Theory/Concepts/Product Rings and the Chinese Remainder Theorem|Product Rings and the Chinese Remainder Theorem]]
- [[03 - Field Theory/Concepts/Finite Fields|Finite Fields]]
- [[02 - Ring Theory/Concepts/Subrings|Subrings]]
- [[02 - Ring Theory/Concepts/Ideals|Ideals]]
- [[07 - Modular Forms/Concepts/Congruence Subgroups|Congruence Subgroups]]
- [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|Modular Curve Charts and Cusp Widths]]

## Related Exercises

- [[02 - Ring Theory/Exercises/Exercise R431 - Gaussian Ideals and Period Two Elliptic Points|R431]] — For prime level the Gaussian residue ring counts the ideals in the correspondence with period-two elliptic points.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA345 - Two Gaussian Actions on the Group of Order Five|LA345]] — At five the two Gaussian actions arise by projection onto the two factors of the residue ring.

## Notes

> [!example] Counting elliptic points of prime level
> For the [[02 - Ring Theory/Concepts/Subrings|Gaussian integers]] $R=\mathbb Z[i]$, the [[02 - Ring Theory/Concepts/Ideals|ideals]] $J$ with $R/J$ of order $p$ all contain $pR$. Thus they correspond to ideals of index $p$ in the [[02 - Ring Theory/Concepts/Quotient Rings|residue ring]] computed here. The product $\mathbb F_p\times\mathbb F_p$ has two such ideals, the [[03 - Field Theory/Concepts/Finite Fields|finite field]] $\mathbb F_{p^2}$ has none, and $\mathbb F_2[t]/(t^2)$ has just $(t)$. By the Gaussian ideal correspondence, the [[07 - Modular Forms/Concepts/Congruence Subgroups|congruence subgroup]] $\Gamma_0(p)$ therefore has two period-two [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|elliptic points]] if $p\equiv1\pmod4$, none if $p\equiv3\pmod4$, and one at $p=2$. Period means the order of the stabilizer modulo $\{\pm I\}$.
>
> Independent application of [S7, Diamond–Shurman, §3.7, Proposition 3.7.1, printed p. 95, PDF p. 109].

- **Routing:** Ring Theory is primary because quotient presentations and the Chinese remainder theorem classify the residue rings.
- **Structure boundary:** Only the third case is a field; the split case is reduced but not a domain, and the ramified case has nilpotents.
- **Source status:** The problem statement is from [S1, Ch. 12, §12.5, Ex. 5.7, printed p. 381, PDF p. 393]. The three-case description is independent.

