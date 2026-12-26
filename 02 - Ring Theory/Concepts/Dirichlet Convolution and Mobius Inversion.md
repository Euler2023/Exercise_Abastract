---
title: Dirichlet Convolution and Mobius Inversion
aliases:
  - Dirichlet Convolution
  - Möbius Inversion
topic: ring-theory
tags:
  - concept
  - definition
  - ring-theory
  - dirichlet-convolution
  - mobius-inversion
created: 2026-08-28
source_status: verified
status: not-started
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. II, Exercise 12, printed p. 116, PDF p. 131"
---

# Dirichlet Convolution and Mobius Inversion

## Definition

> [!info] Definition
> For arithmetic functions $f,g:\mathbb Z_{>0}\to K$ with values in a commutative ring $K$, their **Dirichlet convolution** is
>
> $$
> (f*g)(n)=\sum_{d\mid n}f(d)g(n/d).
> $$

The convolution identity is the function $\delta$ with $\delta(1)=1$ and $\delta(n)=0$ for $n>1$.

## Intuition

Ordinary multiplication combines additive indices; Dirichlet convolution combines multiplicative factorizations. Associativity comes from regrouping triples $abc=n$.

## Key Properties

- Convolution is associative, commutative, and distributive over pointwise addition.
- Arithmetic functions form a commutative ring under pointwise addition and convolution.
- The convolution of two multiplicative functions is multiplicative.
- If $\varphi_1(n)=1$ for all $n$, then the Möbius function $\mu$ satisfies

$$
\mu*\varphi_1=\delta.
$$

- Consequently, $g=\varphi_1*f$ is equivalent to $f=\mu*g$; this is Möbius inversion.

## Examples

> [!example] A convolution value
> For any $f,g$,
>
> $$
> (f*g)(6)
> =f(1)g(6)+f(2)g(3)+f(3)g(2)+f(6)g(1).
> $$

> [!example] Prime powers
> For $k\ge1$,
>
> $$
> (\mu*\varphi_1)(p^k)
> =\mu(1)+\mu(p)=0.
> $$

## Theorems

> [!abstract] Möbius inversion (Lang, Ch. II, Exercise 12(c) and its concluding observation)
> Let $\mu(1)=1$, let $\mu(d)=(-1)^r$ on products of $r$ distinct primes, and let $\mu(d)=0$ otherwise. Then $\sum_{d\mid n}\mu(d)=\delta(n)$ for $n\ge1$. Thus $g(n)=\sum_{d\mid n}f(d)$ implies $f(n)=\sum_{d\mid n}\mu(d)g(n/d)$ and conversely [S2, printed p. 116, PDF p. 131].

**Independent proof.** Only squarefree divisors contribute. If $n$ has $r$ distinct prime factors, summing over their subsets gives $(1-1)^r$ for $r>0$ and the empty product for $r=0$. Associativity now gives both implications. See [[02 - Ring Theory/Exercises/Exercise R216 - Dirichlet Convolution and Mobius Inversion#Solution|R216]] for the ring laws and multiplicativity.

The index set matters. In $r_2(n)/4=\sum_{d\mid n}\chi_{-4}(d)$, inversion recovers the character from positive indices. In $r_4(n)=\sum_{j=0}^n r_2(j)r_2(n-j)$ the two inputs add, and omitting the zero index changes the count.

## Related Concepts

- [[07 - Modular Forms/Concepts/Goldbach Partitions|Goldbach Partitions]] uses the divisor sum of the Möbius function to select units in a finite Fourier average.

- [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]] shows how the two-square counts combine to count four squares.

- [[02 - Ring Theory/Concepts/Ring Definition|Ring Definition]]
- [[02 - Ring Theory/Concepts/Unique Factorization Domains|Unique Factorization Domains]]
- [[01 - Group Theory/Concepts/Direct Products|Direct Products]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

The definition, multiplicativity statement, and Möbius inverse identity were visually checked at [S2, Ch. II, Ex. 12, printed p. 116, PDF p. 131]. The ring-law and inversion derivations are independent.

