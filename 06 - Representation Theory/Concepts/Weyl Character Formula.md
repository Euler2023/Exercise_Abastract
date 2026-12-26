---
title: Weyl Character Formula
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
  - characters
created: 2026-01-19
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., §§10.4–10.8; Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., Thm. 10.4"
source_status: partially-verified
status: not-started
---

# Weyl Character Formula

## Introduction

The Weyl character formula is one of the most important results in representation theory. It provides an explicit formula for the character of any finite-dimensional irreducible representation of a semisimple Lie algebra in terms of the Weyl group and root system.

## Setup

Fix a complex [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|semisimple Lie algebra]] $\mathfrak g$ and the following data.
- Cartan subalgebra $\mathfrak{h}$
- [[06 - Representation Theory/Concepts/Root Systems|Root system]] $\Delta \subset \mathfrak{h}^*$
- Positive roots $\Delta^+$
- Simple roots $\Pi = \{\alpha_1, \ldots, \alpha_n\}$
- Weyl group $W$
- Weyl vector $\rho = \frac{1}{2}\sum_{\alpha \in \Delta^+} \alpha$

Hall writes $R,\Delta,\delta$ for this page's $\Delta,\Pi,\rho$, respectively. For $H\in\mathfrak h$, the formal symbol $e^\nu$ evaluates to $\exp(\nu(H))$, written $\exp\langle\nu,H\rangle$ under Hall's identification. The Weyl vector is the sum of the [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Fundamental Weights|fundamental weights]].

## The Formula

> [!abstract] Theorem 10.14 (Hall, §10.4) — Weyl Character Formula
> For a finite-dimensional irreducible $L(\lambda)$ of highest weight $\lambda$, equation (10.11) gives the following character wherever the denominator $q(H)$ is nonzero [S10, printed p. 279, PDF p. 285].
> $$
> \text{ch } L(\lambda) = \frac{\sum_{w \in W} \epsilon(w) e^{w(\lambda + \rho)}}{\sum_{w \in W} \epsilon(w) e^{w(\rho)}}
> $$
>
> Here $\epsilon(w)=\det(w)=(-1)^{\ell(w)}$ since each simple reflection has determinant $-1$. Definition 10.15 on the same page names the denominator $q$.

Hall proves the formula in §10.8. As a formal identity one can multiply through by $q$ before evaluation. The character itself is a finite sum of weight exponentials, so it remains defined at zeros of $q$.

### Alternative Forms

**Product form** (denominator identity):
$$
\text{ch } L(\lambda) = \frac{\sum_{w \in W} \epsilon(w) e^{w(\lambda + \rho)}}{\prod_{\alpha \in \Delta^+} (e^{\alpha/2} - e^{-\alpha/2})}
$$

**Formal exponential notation**:
$$
\text{ch } L(\lambda) = \frac{\sum_{w \in W} \epsilon(w) e^{w(\lambda + \rho) - \rho}}{\prod_{\alpha \in \Delta^+} (1 - e^{-\alpha})}
$$

## The Weyl Denominator Formula

> [!abstract] Lemma 10.28 (Hall, §10.6) — Weyl Denominator Identity
> For the chosen positive system, equation (10.25) gives the product on the right for $q(H)$ [S10, printed p. 291, PDF p. 297]. Factoring out $e^{\alpha/2}$ in each term gives the middle expression.
> $$
> \sum_{w \in W} \epsilon(w) e^{w(\rho)} = e^\rho \prod_{\alpha \in \Delta^+} (1 - e^{-\alpha}) = \prod_{\alpha \in \Delta^+} (e^{\alpha/2} - e^{-\alpha/2})
> $$

Hall proves the product identity starting on the same page. Replacing $H$ by $uH$ in the sum and writing $w=uv$ gives $q(uH)=\det(u)q(H)$ for every $u\in W$.

> [!warning] Source issue — equation (10.39)
> [[04 - Linear Algebra and Modules/Exercises/Exercise LA707 - The Type A Weyl Denominator as a Vandermonde Determinant|Exercise 9]] prints an extra $i$ in the exponent of the sum alone [S10, §10.9, printed p. 306, PDF p. 312]. Definition 10.15 and Lemma 10.28 use the same argument $H$ on both sides. Inserting $iH$ would change both sides.

### Equivalent Form

$$
\prod_{\alpha \in \Delta^+} (1 - e^{-\alpha}) = \sum_{w \in W} \epsilon(w) e^{w(\rho) - \rho}
$$

## Example: $\mathfrak{sl}_2$

For $\mathfrak{sl}_2(\mathbb{C})$:
- Single positive root $\alpha$
- $\rho = \alpha/2$
- $W = \{1, s_\alpha\} \cong \mathbb{Z}/2\mathbb{Z}$
- Highest weight $\lambda=n\alpha/2$ for $n\in\mathbb Z_{\geq0}$; write the corresponding $(n+1)$-dimensional module as $L(n)$ to avoid conflict with the convention $V_m=$ “dimension $m$” in the linked $\mathfrak{sl}_2$ note

### Denominator Formula

$$
e^{\alpha/2} - e^{-\alpha/2} = e^{\rho} - e^{s_\alpha(\rho)} = e^{\rho}(1 - e^{-\alpha})
$$

Setting $z = e^{\alpha/2}$:
$$
z - z^{-1}
$$

### Character Formula

For the $(n+1)$-dimensional representation $L(n)$:
$$
\text{ch }L(n)=\frac{e^{(n+1)\alpha/2}-e^{-(n+1)\alpha/2}}{e^{\alpha/2}-e^{-\alpha/2}}=\frac{z^{n+1}-z^{-(n+1)}}{z-z^{-1}}
$$

This equals $z^n + z^{n-2} + \cdots + z^{-n}$, confirming weights $n, n-2, \ldots, -n$.

## Example: $\mathfrak{sl}_3$

For $\mathfrak{sl}_3(\mathbb{C})$:
- Positive roots: $\alpha_1, \alpha_2, \alpha_1 + \alpha_2$
- $\rho = \alpha_1 + \alpha_2$
- $W = S_3$ (6 elements)

### Denominator

$$
\prod_{\alpha \in \Delta^+}(e^{\alpha/2} - e^{-\alpha/2}) = \sum_{w \in S_3} \epsilon(w) e^{w(\rho)}
$$

Setting $x = e^{\alpha_1/2}$, $y = e^{\alpha_2/2}$:
$$
(x - x^{-1})(y - y^{-1})(xy - x^{-1}y^{-1})
$$

## Weyl Dimension Formula

> [!abstract] Theorem 10.18 (Hall, §10.5) — Weyl Dimension Formula
> For a finite-dimensional irreducible representation of a complex semisimple Lie algebra with dominant integral highest weight $\lambda$, Hall gives [S10, printed p. 284, PDF p. 290]
> $$
> \dim L(\lambda) = \prod_{\alpha \in \Delta^+} \frac{\langle \lambda + \rho, \alpha \rangle}{\langle \rho, \alpha \rangle}
> $$

**Proof outline.** Take $H$ in the open fundamental chamber and evaluate the character at $tH$. Each factor of the denominator has leading term $t\alpha(H)$, which is nonzero for $t\ne0$. In the proof of Theorem 10.18 Hall computes the ratio of the leading coefficients of the two alternating sums, both of order $|\Delta^+|$. By continuity the limit is the trace of the identity [S10, printed p. 288, PDF p. 294].

> [!warning] Source issue — division in (10.20)
> The sentence immediately after (10.20) says “numerator” where division requires a nonzero **denominator**. The next paragraph verifies the denominator condition for sufficiently small nonzero $t$ [S10, printed p. 288, PDF p. 294].

### Example for $\mathfrak{sl}_2$

$$
\dim L(n)=\frac{\langle n\alpha/2+\alpha/2,\alpha\rangle}{\langle\alpha/2,\alpha\rangle}=n+1
$$

## Connection to Infinite-Dimensional Algebras

### Weyl-Kac Formula

For Kac-Moody algebras, the formula generalizes:

> [!abstract] Theorem (Weyl-Kac Character Formula)
> For an integrable highest weight module $L(\lambda)$ over a Kac-Moody algebra:
> $$
> \text{ch } L(\lambda) = \frac{\sum_{w \in W} \epsilon(w) e^{w(\lambda + \rho) - \rho}}{\prod_{\alpha \in \Delta^+} (1 - e^{-\alpha})^{\text{mult}(\alpha)}}
> $$

The key difference: imaginary roots can have multiplicity $> 1$.

### Macdonald-Kac Denominator Identity

> [!abstract] Theorem
> $$
> \prod_{\alpha \in \Delta^+} (1 - e^{-\alpha})^{\text{mult}(\alpha)} = \sum_{w \in W} \epsilon(w) e^{w(\rho) - \rho}
> $$

## Applications to Classical Identities

### Jacobi Triple Product

From the denominator identity for $\widehat{\mathfrak{sl}}_2$:

$$
\prod_{n=1}^\infty(1-q^n)(1-zq^{n-1})(1-z^{-1}q^n)=\sum_{m\in\mathbb Z}(-1)^m z^m q^{m(m-1)/2}
$$

### Euler's Pentagonal Number Theorem

Setting $z = 1$ in a related identity:

$$
\prod_{n=1}^\infty (1 - q^n) = \sum_{k \in \mathbb{Z}} (-1)^k q^{k(3k-1)/2}
$$

The exponents $k(3k-1)/2$ are **pentagonal numbers**.

### Jacobi's Triple Product (Standard Form)

$$
\prod_{n=1}^\infty (1 - q^{2n})(1 + zq^{2n-1})(1 + z^{-1}q^{2n-1}) = \sum_{m \in \mathbb{Z}} z^m q^{m^2}
$$

Up to the conventional replacement of the multiplicative variable $z$ by $e^{2iu}$, this is a standard Jacobi triple-product form of a theta function; the exact symbol $\theta_3$ depends on the chosen variables and normalization.

## One Proof Route (External to Hall's Proof)

### Key Steps

The following BGG-resolution route is mathematically standard but is not the proof supplied by Hall in §10.8:

1. **Verma modules**: Start with $M(\lambda)=U(\mathfrak g)\otimes_{U(\mathfrak b)}\mathbb C_\lambda$
2. **BGG resolution**: $L(\lambda)$ has a resolution by Verma modules
3. **Character of Verma**: $\text{ch } M(\mu) = \frac{e^\mu}{\prod_{\alpha > 0}(1 - e^{-\alpha})}$
4. **Alternating sum**: Use the resolution to get the Weyl formula

### BGG Resolution

> [!info] Theorem (Bernstein-Gelfand-Gelfand)
> There is an exact sequence:
> $$
> 0 \to \bigoplus_{w: \ell(w)=n} M(w \cdot \lambda) \to \cdots \to \bigoplus_{w: \ell(w)=1} M(w \cdot \lambda) \to M(\lambda) \to L(\lambda) \to 0
> $$
>
> where $w \cdot \lambda = w(\lambda + \rho) - \rho$ is the **dot action**.

## Related Formulas

### Freudenthal Formula

Recursively computes weight multiplicities:
$$
(\|\lambda + \rho\|^2 - \|\mu + \rho\|^2) m_\mu = 2\sum_{\alpha > 0} \sum_{k \geq 1} \langle \mu + k\alpha, \alpha \rangle m_{\mu + k\alpha}
$$

### Kostant Multiplicity Formula

$$
m_\mu = \sum_{w \in W} \epsilon(w) P(w(\lambda + \rho) - (\mu + \rho))
$$

where $P$ is the **Kostant partition function**.

## Related Concepts

- [[06 - Representation Theory/Concepts/Characters|Characters]]
- [[06 - Representation Theory/Concepts/Root Systems|Root Systems]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]]
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras|Kac-Moody Algebras]]
- [[06 - Representation Theory/Concepts/Affine Lie Algebras|Affine Lie Algebras]]
- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]]
- [[07 - Modular Forms/Concepts/Eta Function|Eta Function]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

Hall states and proves Theorems 10.14 and 10.18 and Lemma 10.28 in the complex semisimple setting. The discussion from Theorem 10.14 through the end of §10.8 includes the Kostant multiplicity formula [S10, printed pp. 279–305, PDF pp. 285–311]. The notes above distinguish the conditions in (10.20) and (10.39) from the formulas used in the proofs. Kac proves the Weyl–Kac formula and denominator identity for irreducible integrable highest-weight modules over symmetrizable Kac–Moody algebras [S9, Thm. 10.4, printed pp. 173–175, PDF pp. 196–198].

The note is `partially-verified`: Hall's proof is not the BGG-resolution route displayed above, so the BGG exact sequence remains an **External standard input** here. Kac's theorem requires symmetrizability, a dominant integral highest weight, integrability, root multiplicities, and a formal/convergence convention. The Jacobi and pentagonal identities require their own variable substitutions; the corrected triple product above uses exponent $m(m-1)/2$. Hall's compact-real-form convention and the distinction between finite Weyl and affine Weyl–Kac formulas remain in force.
