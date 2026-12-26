---
title: Ring Homomorphisms
topic: ring-theory
tags:
  - concept
  - definition
  - ring-theory
created: 2026-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 11, §11.3, printed pp. 328–334, PDF pp. 340–346"
source_status: partially-verified
status: not-started
---

# Ring Homomorphisms

## Definition

> [!info] Definition (Ring Homomorphism)
> For associative [[02 - Ring Theory/Concepts/Ring Definition|rings]] with identity, a **unital ring homomorphism** $\phi:R\to S$ satisfies the following identities. Commutativity is only needed where stated.
>
> 1. $\phi(a + b) = \phi(a) + \phi(b)$ for all $a, b \in R$
> 2. $\phi(ab) = \phi(a)\phi(b)$ for all $a, b \in R$
> 3. $\phi(1_R) = 1_S$ (maps identity to identity)

> [!info] Special Types
> - **Monomorphism**: Injective homomorphism
> - **Epimorphism** in the categorical sense means right cancellation under composition. Every surjective homomorphism is an epimorphism, but the converse can fail.
> - **Isomorphism**: Bijective homomorphism
> - **Endomorphism**: Homomorphism $R \to R$
> - **Automorphism**: Isomorphism $R \to R$

## Intuition

A ring map is a [[01 - Group Theory/Concepts/Group Homomorphisms|homomorphism of additive groups]] that also preserves products and the identity. A unital $k$-algebra map additionally respects the specified scalars: $\phi(c1_R)=c1_S$ for $c\in k$.

## Key Properties

### Kernel and Image

> [!info] Definition (Kernel)
> The **kernel** of $\phi: R \to S$ is:
> $$
> \ker(\phi) = \{r \in R : \phi(r) = 0_S\}
> $$
> The kernel is a two-sided [[02 - Ring Theory/Concepts/Ideals|ideal]] of $R$. If $\phi(x)=0$, then $\phi(rx)=\phi(xr)=0$ for every $r\in R$, and the kernel is an additive subgroup.

> [!info] Definition (Image)
> The **image** of $\phi$ is:
> $$
> \text{im}(\phi) = \{\phi(r) : r \in R\}
> $$
> The image is always a subring of $S$.

### Tests

1. $\phi(0_R) = 0_S$
2. $\phi(-a) = -\phi(a)$
3. $\phi$ is injective if and only if $\ker(\phi) = \{0\}$
4. The composition of homomorphisms is a homomorphism
5. The inverse of an isomorphism is an isomorphism

## Examples

> [!example] Example 1: Evaluation Homomorphism
> For the [[02 - Ring Theory/Concepts/Polynomial Rings|polynomial ring]] $R[x]$ with central indeterminate and $a$ central in $R$, the map $\text{ev}_a: R[x] \to R$ defined by $\text{ev}_a(f) = f(a)$ is a ring homomorphism. Centrality lets powers of $a$ commute past coefficients in products. It is necessary for a map fixing $R$ because $xr=rx$ for every $r\in R$.

> [!example] Example 2: Reduction Modulo $n$
> The map $\pi: \mathbb{Z} \to \mathbb{Z}/n\mathbb{Z}$ given by $\pi(a) = [a]_n$ is a surjective ring homomorphism with $\ker(\pi) = n\mathbb{Z}$.

> [!example] Example 3: Complex Conjugation
> The map $\phi: \mathbb{C} \to \mathbb{C}$ defined by $\phi(a + bi) = a - bi$ is a ring automorphism.

> [!example] Example 4: Inclusion
> The inclusion $\iota: \mathbb{Z} \hookrightarrow \mathbb{Q}$ is an injective ring homomorphism. It is also a nonsurjective epimorphism. Two unital maps from $\mathbb Q$ that agree on $\mathbb Z$ agree on each $a/b$ because its value is forced to be the image of $a$ times the inverse of the image of $b$.

## Theorems

> [!abstract] First Isomorphism Theorem
> If $\phi: R \to S$ is a ring homomorphism, then:
> $$
> R/\ker(\phi) \cong \text{im}(\phi)
> $$

**Independent proof.** The map $r+\ker\phi\mapsto\phi(r)$ is well defined and injective because $\phi(a)=\phi(b)$ exactly when $a-b\in\ker\phi$. It preserves addition, multiplication and identity and is onto the image by definition. This is the induced map from the [[02 - Ring Theory/Concepts/Quotient Rings|quotient ring]].

More generally $\phi$ factors through $R/I$ for a two-sided ideal $I$ exactly when $I\subseteq\ker\phi$. The same formula gives existence in this case. Every factorization must kill $I$, and the surjectivity of the projection forces uniqueness.

## Related Concepts

- [[02 - Ring Theory/Concepts/Ring Definition|Ring Definition]]
- [[02 - Ring Theory/Concepts/Ideals|Ideals]]
- [[02 - Ring Theory/Concepts/Quotient Rings|Quotient Rings]]
- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[02 - Ring Theory/Concepts/Polynomial Rings|Polynomial Rings]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin's commutative unital convention is in (11.3.1). Substitution is Proposition 11.3.4, and the kernel property appears in (11.3.12) [S1, §11.3, printed pp. 328–329 and 331, PDF pp. 340–341 and 343]. The two-sided kernel, factorization proof and categorical epimorphism example are independent extensions.
