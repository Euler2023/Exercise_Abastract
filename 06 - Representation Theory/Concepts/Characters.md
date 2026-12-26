---
title: Characters
topic: linear-algebra
tags:
  - concept
  - definition
  - linear-algebra
  - representation-theory
created: 2025-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 10, §§10.1 and 10.4–10.5, printed pp. 290–294 and 298–304, PDF pp. 302–306 and 310–316; Serge Lang, Algebra, rev. 3rd ed., Ch. XVIII, §§1–5, printed pp. 663–686, PDF pp. 678–701; Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., §11.6 and §§12.3–12.6, selected passages cited below"
source_status: partially-verified
status: not-started
---

# Characters

The character of a finite-dimensional [[06 - Representation Theory/Concepts/Representation Theory#Definition|representation]] records a trace at each group element. The finite character tables below use complex representations. For the integral replacing the finite sum, see [[#Compact Groups and Matrix Entries]].

## Definition

> [!info] Definition (Character)
> For a finite-dimensional representation $(\rho,V)$ over $F$, the **character** is the function $\chi_\rho:G\to F$ given by
> $$
> \chi_\rho(g) = \operatorname{tr}(\rho(g)),
> $$
> where $\text{tr}$ denotes the trace.

## Properties

> [!tip] Basic Properties
> 1. $\chi(e)=(\dim V)1_F$.
> 2. $\chi(g^{-1})=\overline{\chi(g)}$ for unitarizable complex representations, including continuous representations of compact groups and representations of finite groups.
> 3. $\chi(hgh^{-1}) = \chi(g)$ (constant on conjugacy classes)
> 4. Isomorphic representations have the same character

## Character Arithmetic

> [!info] Operations on Characters
> For representations $(\rho_1, V_1)$ and $(\rho_2, V_2)$:
>
> **Direct Sum**: $\chi_{\rho_1 \oplus \rho_2} = \chi_{\rho_1} + \chi_{\rho_2}$
>
> **Tensor Product**: $\chi_{\rho_1 \otimes \rho_2} = \chi_{\rho_1} \cdot \chi_{\rho_2}$
>
> **Dual.** The dual matrix is the inverse transpose, so $\chi_{\rho^*}(g)=\chi_\rho(g^{-1})$. For a unitary matrix the inverse is its adjoint, giving $\overline{\chi_\rho(g)}$.

The complex field alone does not imply the conjugation identity. On $\mathbb Z$, the one-dimensional representation $m\mapsto 2^m$ has character values $2$ and $1/2$ at $1$ and $-1$.

## Orthogonality Relations

Let $G$ be finite and take one complex irreducible character per isomorphism class. Use the convention conjugate-linear in the first argument, as in Hall.

> [!abstract] First Orthogonality (Row)
> $$
> \langle\chi_i,\chi_j\rangle=\frac{1}{|G|}\sum_{g\in G}\overline{\chi_i(g)}\chi_j(g)=\delta_{ij}.
> $$

> [!abstract] Second Orthogonality (Column)
> For conjugacy classes represented by $g_i,g_j$,
> $$
> \sum_{\chi\text{ irred.}}\overline{\chi(g_i)}\chi(g_j)
> =\begin{cases}|C_G(g_i)| & g_i\sim g_j,\\0 & \text{otherwise}.\end{cases}
> $$

## Compact Groups and Matrix Entries

For the results from Hall, fix a connected compact matrix Lie group $K$ with normalized invariant measure $dx$. Representations are continuous, finite-dimensional and complex [S10, §12.1, printed p. 345, PDF p. 349].

> [!abstract] Definitions 12.14 and 12.19 (Hall, §12.3) — Characters and matrix entries
> The character of $(\Pi,V)$ is $\chi_\Pi(x)=\operatorname{tr}\Pi(x)$. In a basis, each function $x\mapsto\Pi(x)_{jk}$ is a matrix entry. Hall also uses the term for linear combinations of these functions [S10, (12.9)–(12.10), printed pp. 353, 357, PDF pp. 357, 361].

Indeed $\operatorname{tr}(\Pi(x)A)=\sum_{j,k}\Pi(x)_{jk}A_{kj}$ gives every such combination. Taking $A=I$ gives the character. Taking $A(w)=\ell(w)v$ gives $\ell(\Pi(x)v)$ because the trace of a rank-one operator $u\otimes\ell$ is $\ell(u)$. A single matrix entry need not be constant on conjugacy classes.

> [!abstract] Theorem 12.15 (Hall, §12.3) — Character orthogonality
> For irreducible $(\Pi,V)$ and $(\Sigma,W)$,
> $$
> \int_K\overline{\chi_\Pi(x)}\chi_\Sigma(x)\,dx
> =\begin{cases}1 & V\simeq W,\\0 & V\not\simeq W.\end{cases}
> $$
> [S10, printed p. 354, PDF p. 358]

**Proof outline.** Average the action $A\mapsto\Sigma(x)A\Pi(x)^{-1}$ on $\operatorname{Hom}(V,W)$. Left invariance puts the image in the fixed subspace, and the average fixes that subspace. Thus the trace of the average counts the dimension of the [[06 - Representation Theory/Concepts/Representation Theory#Morphisms|intertwining maps]]. The tensor description $V^*\otimes W$ makes the trace of the action the integrand above, using unitary realizations. Schur's lemma gives the two possible dimensions [S10, Lemma 12.16 and proof of Theorem 12.15 through (12.8), printed pp. 354–356, PDF pp. 358–360]. Hall assigns the fixed-point and tensor identifications to Exercises 3 and 4. Orthogonality of arbitrary matrix entries from inequivalent irreducibles is the stronger assertion of Exercise 5.

> [!abstract] Theorem 12.18 (Hall, §12.3) — Completeness for continuous class functions
> If $f:K\to\mathbb C$ is continuous, constant on conjugacy classes and satisfies $\int_K\overline{f(x)}\chi_\Pi(x)\,dx=0$ for every irreducible $\Pi$, then $f=0$ [S10, printed p. 356, PDF p. 360].

Hall proves uniform approximation of continuous class functions by linear combinations of characters using Stone–Weierstrass for the algebra of matrix entries [S10, proof ending on printed p. 359, PDF p. 363]. Pairing $f$ with its approximants and taking the limit gives $\int_K|f|^2=0$. A nonzero continuous value would give a positive lower bound on an open set of positive measure. Completeness here does not assert a finite expansion for every continuous class function.

### Weyl Integration on a Maximal Torus

> [!abstract] Theorem 11.30 (Hall, §11.6) — Weyl Integral Formula
> For a [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|maximal torus]] $T$ of $K$, put $W=N(T)/T$. Let $\operatorname{Ad}'$ denote the restriction to $\mathfrak t^\perp$ for an invariant inner product. For continuous $f$ and invariant measures of total mass one,
> $$
> \int_K f(x)\,dx=\frac1{|W|}\int_T\rho(t)\int_{K/T} f(yty^{-1})\,d[y]\,dt,
> \qquad \rho(t)=\det(\operatorname{Ad}'_{t^{-1}}-I).
> $$
> [S10, (11.12)–(11.13), printed p. 332, PDF p. 337]

For a class function the inner average equals $f(t)$. Hall computes the normalization in §12.4. Proposition 12.24 identifies $\rho(e^H)$ with $|q(H)|^2$ for the [[06 - Representation Theory/Concepts/Weyl Character Formula#The Weyl Denominator Formula|Weyl denominator]] in the real-root convention when the half-sum $\delta$ is analytically integral. Section 12.6 explains why the absolute square still descends when $q$ itself changes sign [S10, (12.12)–(12.13), (12.16) and the discussion following Proposition 12.31, printed pp. 359–361, 370, PDF pp. 363–365, 374]. For $\mathrm U(n)$ this yields $\prod_{j<k}|z_j-z_k|^2$ for eigenvalues $z_j$ on the unit circle. The strict inequality corrects the diagonal factors in [[06 - Representation Theory/Exercises/Exercise Rep243 - The Weyl Integration Density for U(n)|Exercise 9]].

## Character Table

> [!info] Structure
> A **character table** is a square matrix:
> - Rows: irreducible characters $\chi_1, \ldots, \chi_k$
> - Columns: conjugacy classes $C_1, \ldots, C_k$
> - Entry $(i,j)$: value $\chi_i(g_j)$ for any $g_j \in C_j$

> [!tip] Key Facts
> - Number of irreducible representations = number of conjugacy classes
> - $\sum_i (\dim \rho_i)^2 = |G|$
> - The ordinary character table alone need not determine the group up to isomorphism.

## Example: Character Table of $S_3$

|  | $e$ | $(12)$ | $(123)$ |
|--|-----|--------|---------|
| $\chi_1$ (trivial) | $1$ | $1$ | $1$ |
| $\chi_2$ (sign) | $1$ | $-1$ | $1$ |
| $\chi_3$ (standard) | $2$ | $0$ | $-1$ |

Verify: $1^2 + 1^2 + 2^2 = 6 = |S_3|$ ✓

## Example: Character Table of $\mathbb{Z}/4\mathbb{Z}$

Let $\omega = e^{2\pi i/4} = i$.

|  | $0$ | $1$ | $2$ | $3$ |
|--|-----|-----|-----|-----|
| $\chi_0$ | $1$ | $1$ | $1$ | $1$ |
| $\chi_1$ | $1$ | $i$ | $-1$ | $-i$ |
| $\chi_2$ | $1$ | $-1$ | $1$ | $-1$ |
| $\chi_3$ | $1$ | $-i$ | $-1$ | $i$ |

## Applications

> [!abstract] Decomposition Multiplicity
> For a finite-dimensional complex representation of a finite group,
> $$
> \chi = \sum_i m_i\chi_i,\qquad m_i=\langle\chi_i,\chi\rangle.
> $$
> Here $m_i$ is the multiplicity of the $i$th irreducible, by complete reducibility and row orthogonality.

> [!abstract] Burnside's Lemma
> For a finite group $G$ acting on a finite set $X$, the number of orbits is
> $$
> |X/G| = \frac{1}{|G|} \sum_{g \in G} |X^g|,
> $$
> where $X^g = \{x \in X : g \cdot x = x\}$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory]]
- [[01 - Group Theory/Concepts/Group Definition|Group Definition]]
- [[04 - Linear Algebra and Modules/Concepts/Vector Spaces|Vector Spaces]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

The finite-group sections retain their earlier partial verification against Artin and Lang. The counterexample on the integers and the rank-one trace calculation are independent. Hall supplies the compact character theorems and Weyl integral formula. The arguments here summarize the character proofs and cite the integral formula. The matrix-entry orthogonality and unitary-group density calculations are assigned exercises. The general Stone–Weierstrass theorem is an external input.
