---
title: "Exercise R149: Splitting of Rational Primes in the Eisenstein Integers"
topic: ring-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - ring-theory
  - eisenstein-integers
  - prime-splitting
source: "Michael Artin, Algebra, 2nd ed., Ch. 12, Factoring, Section 5, Gauss Primes, Ex. 5.9, printed p. 381, PDF p. 393"
created: 2026-08-28
---

# Exercise R149: Splitting of Rational Primes in the Eisenstein Integers

## Problem Statement

> [!question] Exercise 5.9
> Let $R=\mathbb Z[\omega]$, where $\omega=e^{2\pi i/3}$. Let $p$ be an integer prime different from $3$. Adapt the proof of Theorem 12.5.2 to prove the following:
>
> **(a)** The polynomial $x^2+x+1$ has a root in $\mathbb F_p$ if and only if $p\equiv1\pmod3$.
>
> **(b)** $(p)$ is a maximal ideal of $R$ if and only if $p\equiv-1\pmod3$.
>
> **(c)** $p$ factors in $R$ if and only if it can be written in the form
>
> $$
> p=a^2+ab+b^2
> $$
>
> for some integers $a$ and $b$.

> [!info] The Gaussian argument to adapt
> In $\mathbb Z[i]$ a rational prime stays prime exactly when $p\equiv3\pmod4$. Otherwise it factors as a Gaussian integer times its conjugate, equivalently $p=a^2+b^2$. Artin tests whether the quotient $\mathbb F_p[X]/(X^2+1)$ is a field and, for odd $p$, detects a root by an element of order four in $\mathbb F_p^\times$ [S1, Thm. 12.5.2 and Lemma 12.5.3, printed pp. 376-378, PDF pp. 388-390]. The polynomial here detects elements of order three when $p\ne3$.

## Hints

> [!hint]- Hint 1
> A root of $x^2+x+1$ is a nontrivial cube root of unity in $\mathbb F_p^\times$.

> [!hint]- Hint 2
> Use $R/(p)\cong\mathbb F_p[x]/(x^2+x+1)$ and the norm $N(a-b\omega)=a^2+ab+b^2$.

## Solution

> [!success]- Solution
> ### Approach
> Relate the factorization of the third cyclotomic polynomial modulo a prime to the existence of nontrivial cube roots.
>
> ### Proof
> **(a)** Since $p\neq3$, a root $\lambda$ of $x^2+x+1$ satisfies
>
> $$
> \lambda^3=1,\qquad \lambda\neq1.
> $$
>
> Thus $\lambda$ has order $3$ in the cyclic group $\mathbb F_p^\times$, whose order is $p-1$. Such an element exists exactly when $3\mid p-1$, namely when $p\equiv1\pmod3$.
>
> **(b)** The presentation $R\cong\mathbb Z[x]/(x^2+x+1)$ gives
>
> $$
> R/(p)\cong
> \mathbb F_p[x]/(x^2+x+1).
> $$
>
> The ideal $(p)$ is maximal exactly when this quotient is a field, equivalently when the quadratic is irreducible. By part (a), and because $p\neq3$, irreducibility occurs exactly when $p\not\equiv1\pmod3$, or
>
> $$
> p\equiv-1\pmod3.
> $$
>
> **(c)** Suppose $p$ factors properly in the Euclidean domain $R$, say $p=\alpha\beta$ with both factors nonunits. Norms give
>
> $$
> p^2=N(\alpha)N(\beta).
> $$
>
> Both norms are integers greater than $1$, so each equals $p$. Write $\alpha=u+v\omega$ and set $a=u$, $b=-v$. Then
>
> $$
> p=N(\alpha)=u^2-uv+v^2=a^2+ab+b^2.
> $$
>
> Conversely, if $p=a^2+ab+b^2$, then
>
> $$
> p=N(a-b\omega)
> =(a-b\omega)(a-b\overline\omega).
> $$
>
> Neither factor is a unit because its norm is $p>1$, so this is a proper factorization in $R$.

## Related Concepts

- [[03 - Field Theory/Concepts/Finite Fields|Finite Fields]]
- [[02 - Ring Theory/Concepts/Prime and Maximal Ideals|Prime and Maximal Ideals]]
- [[02 - Ring Theory/Concepts/Euclidean Domains|Euclidean Domains]]
- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]]
- [[07 - Modular Forms/Concepts/Modular Forms Definition|Modular Forms Definition]]
- [[07 - Modular Forms/Concepts/Congruence Subgroups|Congruence Subgroups]]
- [[06 - Representation Theory/Concepts/Characters|Characters]]
- [[02 - Ring Theory/Concepts/Unique Factorization Domains|Unique Factorization Domains]]
- [[02 - Ring Theory/Concepts/Prime Splitting in Quadratic Fields|Prime Splitting in Quadratic Fields]]

## Related Exercises

- [[07 - Modular Forms/Exercises/Exercise MF107 - The Eisenstein Norm Form and a Weight One Series|MF107]] — Changing the sign of one coordinate matches the two norm forms and explains the factor of six in the representation count.

## Notes

> [!example] Modular forms and the Eisenstein norm
> Set $q=e^{2\pi i\tau}$ with $\operatorname{Im}\tau>0$. Since $N(a-b\omega)=a^2+ab+b^2$, replacing $b$ by $-b$ identifies the [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Theta Series of Quadratic Forms|theta series]] here with six times the series in [S7, Thm. 4.11.3, printed pp. 159–160, PDF pp. 173–174, and Ex. 4.11.5, printed p. 162, PDF p. 176].
> $$
> \sum_{a,b\in\mathbb Z}q^{a^2+ab+b^2}=6\theta_1(\tau).
> $$
> The factor $6$ removes the source's unit normalization. This is a weight-one [[07 - Modular Forms/Concepts/Modular Forms Definition|modular form]] on [[07 - Modular Forms/Concepts/Congruence Subgroups|the congruence subgroup]] $\Gamma_0(3)$ with the quadratic [[06 - Representation Theory/Concepts/Characters|character]] modulo $3$. By part (c) and [[02 - Ring Theory/Concepts/Unique Factorization Domains|unique factorization]], a [[02 - Ring Theory/Concepts/Prime Splitting in Quadratic Fields|split prime]] $p\equiv1\pmod3$ contributes two conjugate factors with six associates each, giving coefficient $12$. An inert prime $p\equiv2\pmod3$ gives $0$. The excluded prime $3$ gives $6$, since $1-\omega$ and its conjugate are associates of norm $3$.

- **Routing:** Ring Theory is primary because quotient rings, norms, and element factorization carry the proof; the finite cyclic group is the key cross-topic input.
- **Excluded prime:** At $p=3$, the polynomial has a repeated root and $3$ ramifies, so the stated dichotomy deliberately excludes it.
- **Source status:** The starred problem is from [S1, Ch. 12, §12.5, Ex. 5.9, printed p. 381, PDF p. 393]. The proof is independent.

