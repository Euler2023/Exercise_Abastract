---
title: "Exercise R145: When a Gaussian Prime Is Associate to Its Conjugate"
topic: ring-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - ring-theory
  - gaussian-integers
  - associates
source: "Michael Artin, Algebra, 2nd ed., Ch. 12, Factoring, Section 5, Gauss Primes, Ex. 5.5, printed p. 381, PDF p. 393"
created: 2026-08-28
---

# Exercise R145: When a Gaussian Prime Is Associate to Its Conjugate

## Problem Statement

> [!question] Exercise 5.5
> Let $\pi$ be a Gauss prime. Prove that $\pi$ and $\overline\pi$ are associates if and only if $\pi$ is an associate of an integer prime, or $\overline\pi\pi=2$.

## Hints

> [!hint]- Hint 1
> Write $\pi=a+bi$ and inspect the four possible equations $\overline\pi=u\pi$ for $u\in\{\pm1,\pm i\}$.

> [!hint]- Hint 2
> In the cases $a=b$ or $a=-b$, primality forces the common integer coefficient to be a unit.

## Solution

> [!success]- Solution
> ### Approach
> Compare a Gaussian integer with each unit multiple of its conjugate before imposing primality.
>
> ### Proof
> If $\pi$ is associate to an integer prime $p$, then conjugation leaves $p$ fixed and sends units to units, so $\overline\pi$ is also associate to $p$ and hence to $\pi$. If $\overline\pi\pi=2$, then $\pi$ is associate to $1+i$, whose conjugate $1-i=-i(1+i)$ is associate to it.
>
> Conversely, suppose $\overline\pi=u\pi$ for a unit $u\in\{\pm1,\pm i\}$, and write $\pi=a+bi$.
>
> - If $u=1$, comparison of imaginary parts gives $b=0$. Thus $\pi$ is a real Gaussian prime and hence associate to an integer prime.
> - If $u=-1$, comparison of real parts gives $a=0$. Thus $\pi=bi$ is associate to the integer prime $b$.
> - If $u=i$, comparison gives $a=-b$, so $\pi=a(1-i)$. Since $\pi$ is prime, $a$ must be a unit of $\mathbb Z$, and $N(\pi)=2$.
> - If $u=-i$, comparison gives $a=b$, so $\pi=a(1+i)$. Again $a=\pm1$ and $N(\pi)=2$.
>
> These are exactly the two alternatives in the statement.

## Related Concepts

- [[02 - Ring Theory/Concepts/Unique Factorization Domains|Unique Factorization Domains]]
- [[02 - Ring Theory/Concepts/Integral Domains|Integral Domains]]
- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]]
- [[07 - Modular Forms/Concepts/Modular Forms Definition|Modular Forms Definition]]
- [[07 - Modular Forms/Concepts/Congruence Subgroups|Congruence Subgroups]]
- [[02 - Ring Theory/Concepts/Prime Splitting in Quadratic Fields|Prime Splitting in Quadratic Fields]]

## Related Exercises

- [[07 - Modular Forms/Exercises/Exercise MF94 - Theta Series and Sums of Two Six and Eight Squares|MF94]] — The two-square divisor formula gives the same three counts at prime indices.

## Notes

> [!example] Modular forms and Gaussian associates
> With $q=e^{2\pi i\tau}$ and $\operatorname{Im}\tau>0$, the [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Theta Series of Quadratic Forms|theta series]] $\sum_{x,y\in\mathbb Z}q^{x^2+y^2}$ is a weight-one [[07 - Modular Forms/Concepts/Modular Forms Definition|modular form]] on [[07 - Modular Forms/Concepts/Congruence Subgroups|the congruence subgroup]] $\Gamma_1(4)$ [S7, Ex. 4.8.7(a),(c), printed pp. 142–143, PDF pp. 156–157]. Its coefficient of $q^p$ counts Gaussian integers of norm $p$.
>
> Here is the count from this exercise and [[02 - Ring Theory/Concepts/Prime Splitting in Quadratic Fields|prime splitting]]. For $p\equiv1\pmod4$, two nonassociate conjugate primes each have four unit multiples, giving $8$. At $p=2$ the conjugates $1\pm i$ are associates, giving just $4$. An inert prime $p\equiv3\pmod4$ gives $0$ since it has no factor of norm $p$.

- **Routing:** Ring Theory is primary because units, associates, conjugation, and prime elements determine the cases.
- **Source status:** The problem statement is from [S1, Ch. 12, §12.5, Ex. 5.5, printed p. 381, PDF p. 393]. The case analysis is independent.

