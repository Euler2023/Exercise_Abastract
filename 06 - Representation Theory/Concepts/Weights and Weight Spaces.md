---
title: Weights and Weight Spaces
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
created: 2026-01-19
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., §§6.3–6.5 and Chs. 7–10, especially Ch. 9 and §§10.4–10.6"
source_status: partially-verified
status: not-started
---

# Weights and Weight Spaces

## Basic Definitions

Throughout, $\mathfrak g$ is a finite-dimensional complex [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|semisimple Lie algebra]] and its [[06 - Representation Theory/Concepts/Representations of Lie Algebras|representations]] are finite-dimensional and complex-linear.

> [!info] Definition 9.1 (Hall, §9.1) — Weight in functional notation
> Let $\mathfrak{h}$ be a Cartan subalgebra of $\mathfrak{g}$. Hall identifies a vector $\lambda$ in $\mathfrak h$ with the functional $H\mapsto\langle\lambda,H\rangle$ in (9.1). His definition also allows infinite-dimensional representations [S10, printed p. 242, PDF p. 249].
>
> In functional notation, $\lambda \in \mathfrak{h}^*$ is a **weight** of $V$ if
> $$
> V_\lambda = \{v \in V : H \cdot v = \lambda(H)v \text{ for all } H \in \mathfrak{h}\} \neq 0
> $$
>
> $V_\lambda$ is called the **weight space** for $\lambda$.

The set of all weights of $V$ is denoted $\Pi(V)$ or $\text{wt}(V)$.

## Weight Space Decomposition

> [!abstract] Theorem
> Every finite-dimensional representation $V$ of a semisimple Lie algebra decomposes as:
> $$
> V = \bigoplus_{\lambda \in \mathfrak{h}^*} V_\lambda
> $$
>
> This is called the **weight space decomposition**.

The dimension $\dim V_\lambda$ is called the **multiplicity** of $\lambda$ in $V$.

## Examples

> [!example] Example 1: $\mathfrak{sl}_2$ representations
> For the irreducible $V_n$ of $\mathfrak{sl}_2$:
> - Weights: $n-1, n-3, n-5, \ldots, -(n-3), -(n-1)$
> - Each weight has multiplicity 1
> - Weight spaces are 1-dimensional

> [!example] Example 2: Adjoint Representation
> For the adjoint representation of $\mathfrak{g}$:
> - Weights = roots $\Phi$ plus zero
> - Root spaces $\mathfrak{g}_\alpha$ are 1-dimensional
> - $\mathfrak{h}$ is the zero weight space

> [!example] Example 3: Standard Representation of $\mathfrak{sl}_n$
> $\mathfrak{sl}_n$ acts on $\mathbb{C}^n$.
> - Weights: the restrictions $\varepsilon_1|_{\mathfrak h},\ldots,\varepsilon_n|_{\mathfrak h}$ of the coordinate functionals to the diagonal traceless Cartan subalgebra; they satisfy $\sum_i\varepsilon_i|_{\mathfrak h}=0$
> - Each standard basis vector $e_i$ has weight $\varepsilon_i$
> - Multiplicities all equal 1

## Properties

> [!abstract] Key Properties
> **Root action.** If $\alpha \in \Phi$ and $X_\alpha \in \mathfrak{g}_\alpha$, the bracket $[H,X_\alpha]=\alpha(H)X_\alpha$ gives
> $$
> X_\alpha V_\lambda\subseteq V_{\lambda+\alpha}.
> $$
> A missing target weight forces the image to be zero.
>
> **Proposition 9.2 (Hall, §9.1).** Each weight of a finite-dimensional representation pairs integrally with every coroot [S10, printed p. 242, PDF p. 249].
> $$
> \langle \lambda, \alpha^\vee \rangle \in \mathbb{Z} \quad \text{for all } \lambda \in \Pi(V), \alpha \in \Phi.
> $$
>
> **Theorem 9.3 (Hall, §9.1).** The [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Weyl group]] preserves $\Pi(V)$ and the multiplicity of each weight along its orbit [S10, statement and proof, printed pp. 242–243, PDF pp. 249–250].

## Weight Lattice

> [!info] Definition
> The **weight lattice** is:
> $$
> P = \{\lambda \in \mathfrak{h}^* : \langle \lambda, \alpha^\vee \rangle \in \mathbb{Z} \text{ for all } \alpha \in \Phi\}
> $$
>
> The **root lattice** is:
> $$
> Q = \mathbb{Z}\Phi = \sum_{\alpha \in \Delta} \mathbb{Z}\alpha
> $$

We have $Q \subset P$.

### Fundamental Weights

> [!info] Definition 8.36 (Hall, §8.7) — Fundamental weights
> The **fundamental weights** $\omega_i$ (Hall's $\mu_i$) are dual to the simple coroots. Equation (8.8) reads [S10, printed p. 219, PDF p. 226]
> $$
> \langle\omega_i,\alpha_j^\vee\rangle
> =\frac{2\langle\omega_i,\alpha_j\rangle}{\langle\alpha_j,\alpha_j\rangle}=\delta_{ij}.
> $$

The coefficient of $\omega_i$ in a weight $\lambda$ is $\langle\lambda,\alpha_i^\vee\rangle$. These coefficients are integers for $\lambda\in P$, so the fundamental weights form a $\mathbb Z$-basis of $P$. By Definition 8.37 and Proposition 8.38 the half-sum $\rho$ of positive roots (Hall's $\delta$) has all coefficients equal to one [S10, printed p. 220, PDF p. 227].

> [!warning] Source issue — indices after (8.8)
> Hall's geometric explanation repeats $\alpha_j$ for the roots orthogonal to $\mu_j$ [S10, printed pp. 219–220, PDF pp. 226–227]. With $j$ fixed, (8.8) gives orthogonality to $\alpha_k$ for $k\ne j$ and projection $\alpha_j/2$ onto the remaining root line.

## Dominant Weights

> [!info] Definition
> A weight $\lambda \in P$ is **dominant** if:
> $$
> \langle \lambda, \alpha^\vee \rangle \geq 0 \quad \text{for all simple roots } \alpha
> $$
>
> Equivalently: $\lambda = \sum_{i} n_i \omega_i$ with $n_i \geq 0$.

The set of dominant integral weights is $P^+ = P \cap \overline{C}$ where $C$ is the dominant Weyl chamber.

## Highest Weight

Fix a system of [[06 - Representation Theory/Concepts/Root Systems#Simple Roots and Positive Roots|simple roots]]. In the real cone order a **highest weight** is a weight $\lambda$ such that $\lambda-\nu$ is a nonnegative real combination of simple roots for **every** weight $\nu$ of $V$.

> [!info] Definition 6.6 (Hall, §6.3) — Order for $\mathfrak{sl}(3;\mathbb C)$
> In coordinates given by the eigenvalues of $H_1=\operatorname{diag}(1,-1,0)$ and $H_2=\operatorname{diag}(0,1,-1)$, the simple roots are $\alpha_1=(2,-1)$ and $\alpha_2=(-1,2)$. Hall writes $\lambda\succeq\nu$ when
> $$
> \lambda-\nu=a\alpha_1+b\alpha_2,\qquad a,b\ge0.
> $$
> The coefficients in (6.5) may be fractional. For example, $(1,0)=\tfrac23\alpha_1+\tfrac13\alpha_2$ [S10, printed p. 146, PDF p. 154].

> [!abstract] Theorem 6.7(1)–(5) (Hall, §6.3) — Highest weights for $\mathfrak{sl}(3;\mathbb C)$
> Each finite-dimensional complex irreducible representation is the direct sum of its weight spaces and has a unique highest weight $(m_1,m_2)$. Both entries are nonnegative integers. Each such pair occurs, and two irreducibles with the same highest weight are isomorphic [S10, printed pp. 146–147, PDF pp. 154–155]. Hall gives the proof in §6.4 [printed pp. 148–153, PDF pp. 156–161].

**Why the raising test works for an irreducible.** Every positive root vector kills the highest weight space because it would otherwise raise its weight. Conversely, a nonzero weight vector killed by all positive root vectors generates the whole module if the module is irreducible. This makes the representation highest weight cyclic in Hall's Definition 6.10. Proposition 6.11(1)–(2) then gives both the highest weight and the one-dimensionality of its weight space [S10, §6.4, printed p. 148, PDF p. 156].

**Counterexample for a direct sum.** In $\mathbb C^3\oplus\mathbb C$ with the standard and trivial actions, the weights are $(1,0),(-1,1),(0,-1),(0,0)$. Positive root vectors kill the trivial summand, and none of the three positive roots is a weight. Thus there is no single positive-root step from zero to another weight. Nevertheless $(1,0)\succ(0,0)$ in Hall's order. The trivial summand cannot generate the standard summand.

## Classification of Irreducibles

> [!abstract] Theorems 9.4(1)–(3) and 9.5 (Hall, §9.1) — Highest weight classification
> For a complex semisimple Lie algebra with a fixed positive system, each finite-dimensional irreducible has a highest weight, which is dominant integral and determines the representation up to isomorphism. Every dominant integral weight occurs [S10, printed p. 243, PDF p. 250]. Thus there is a bijection
> $$
> P^+ \longleftrightarrow \{\text{isomorphism classes of finite-dimensional irreducible } \mathfrak g\text{-modules}\}.
> $$
> $$
> \lambda \longmapsto [L(\lambda)].
> $$

Hall proves Theorem 9.4 by adapting the Chapter 6 arguments. The proof of Theorem 9.5 concludes on printed p. 264 / PDF p. 271. Uniqueness of a greatest weight follows from antisymmetry. To see why its multiplicity is one, take a nonzero vector of that weight. It generates the irreducible module. Ordering products with lowering operators on the left, Cartan factors in the middle and raising operators on the right leaves only lowering words acting on the vector. Every nonempty such word strictly lowers the weight if it survives. Only the empty word contributes to the top space.

### Weyl Dimension Formula

> [!abstract] Theorem 10.18 (Hall, §10.5) — Weyl Dimension Formula
> For the finite-dimensional irreducible $L(\lambda)$ above, put $\rho=\frac12\sum_{\alpha\in\Phi^+}\alpha=\sum_i\omega_i$. Then [S10, printed p. 284, PDF p. 290]
> $$
> \dim L(\lambda)=\prod_{\alpha\in\Phi^+}\frac{\langle\lambda+\rho,\alpha\rangle}{\langle\rho,\alpha\rangle}.
> $$

For $\lambda=\sum_i m_i\omega_i$ and $\alpha=\sum_i r_i\alpha_i$, the numerator is $\sum_i r_i(m_i+1)\|\alpha_i\|^2/2$ by (8.8). The lengths matter when $\Phi$ has two root lengths. See the [[06 - Representation Theory/Concepts/Weyl Character Formula#Weyl Dimension Formula|limit argument]] for the proof outline.

## Weight Diagrams

For low-rank algebras, we can visualize weights in $\mathfrak{h}^*_\mathbb{R}$.

> [!example] $\mathfrak{sl}_2$ weight diagram for $V_5$
> Weights: $4, 2, 0, -2, -4$ (all multiplicity 1)
> ```
> •----•----•----•----•
> -4   -2   0    2    4
> ```

> [!example] $\mathfrak{sl}_3$ weight diagram for adjoint
> The six nonzero roots form a hexagon; the zero weight is the center and has multiplicity $2$, giving total dimension $8$.

## Multiplicity

> [!info] Computing Multiplicities
> The multiplicity of a weight can be computed using:
> 1. **Freudenthal's formula**: Recursive formula
> 2. **Kostant's multiplicity formula** takes an alternating Weyl group sum of partition counts for the shifted differences $w(\lambda+\rho)-(\mu+\rho)$.
> 3. **Weyl character formula**: Extract coefficients

> [!abstract] Freudenthal's Formula
> For $\mu \in \Pi(L(\lambda))$ with $\mu \neq \lambda$:
> $$
> (\|\lambda + \rho\|^2 - \|\mu + \rho\|^2) \dim L(\lambda)_\mu = 2\sum_{\alpha \in \Phi^+} \sum_{j \geq 1} (\mu + j\alpha, \alpha) \dim L(\lambda)_{\mu + j\alpha}
> $$

## Characters

> [!info] Definition
> The **character** of $V$ is:
> $$
> \text{ch}(V) = \sum_{\lambda \in P} (\dim V_\lambda) e^\lambda
> $$
>
> This is a formal sum in the group ring $\mathbb{Z}[P]$.

Properties:
- $\text{ch}(V \oplus W) = \text{ch}(V) + \text{ch}(W)$
- $\text{ch}(V \otimes W) = \text{ch}(V) \cdot \text{ch}(W)$
- $\text{ch}(V^*) = \text{ch}(V)^*$ (apply $\lambda \mapsto -\lambda$)

> [!abstract] Theorem 10.14 and Lemma 10.28 (Hall, §§10.4 and 10.6) — Product form
> For a finite-dimensional irreducible of highest weight $\lambda$, substituting (10.25) into (10.11) gives the following character wherever the denominator is nonzero [S10, printed pp. 279, 291, PDF pp. 285, 297].
> $$
> \text{ch}(L(\lambda)) = \frac{\sum_{w \in W} (-1)^{\ell(w)} e^{w(\lambda + \rho)}}{\prod_{\alpha \in \Phi^+}(e^{\alpha/2} - e^{-\alpha/2})}
> $$

## Tensor Product Decomposition

> [!info] Problem
> Given $L(\lambda)$ and $L(\mu)$, decompose $L(\lambda) \otimes L(\mu)$ into irreducibles.

For the diagonal action, $H(v\otimes w)=Hv\otimes w+v\otimes Hw$. Tensoring weight bases gives a basis of eigenvectors with weights $\lambda+\mu$. Grouping these basis vectors by their **sum** gives

$$
\begin{aligned}
(V\otimes W)_\nu&=\bigoplus_{\lambda+\mu=\nu}V_\lambda\otimes W_\mu,\\
\dim (V\otimes W)_\nu&=\sum_{\lambda+\mu=\nu}(\dim V_\lambda)(\dim W_\mu).
\end{aligned}
$$

For $V=\mathbb C^3$ with the standard $\mathfrak{sl}(3;\mathbb C)$ action, the [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Dual Representation|dual basis]] has weights opposite to those of the original basis. The three tensors $e_i\otimes e^i$ therefore span the zero-weight space of $V\otimes V^*$. Under $v\otimes f\mapsto (u\mapsto f(u)v)$ these are the diagonal matrix units. The scalar line contributes one dimension and the traceless diagonals contribute two in the adjoint summand. Compare Hall's eight-dimensional example [S10, §6.5, printed pp. 153–154, PDF pp. 161–162].

> [!abstract] Methods
> 1. **Character multiplication**: Multiply characters and decompose
> 2. **Littlewood-Richardson rule** (for $\mathfrak{sl}_n$)
> 3. **Klimyk's formula**: Express in terms of Weyl group action
> 4. **PRV conjecture** (now theorem): Constraints on components

## Related Concepts

- [[06 - Representation Theory/Concepts/Weyl Character Formula|Weyl Character Formula]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Root Systems|Root Systems]]
- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

Hall supplies the fundamental-weight pairing and the shift by $\rho$ in §8.7. The calculation with squared root lengths follows directly from (8.8). Theorems 10.14 and 10.18 and Lemma 10.28 are cited here. The [[06 - Representation Theory/Concepts/Weyl Character Formula|Weyl Character Formula]] page explains the denominator condition and the dimension limit.

The order and classification for $\mathfrak{sl}(3;\mathbb C)$ above use Definition 6.6 and Theorem 6.7. The cyclicity hypothesis and the dimension of the top weight space come from Definition 6.10 and Proposition 6.11. The direct-sum counterexample, tensor basis argument and trace computation are independent derivations. The two reversed entries in the weight list on printed p. 154 / PDF p. 162 are checked in [[06 - Representation Theory/Exercises/Exercise Rep202 - Two Tensor Products of Fundamental sl3 Representations|Rep202]].

Hall gives the general weight definition, integrality, Weyl symmetry and classification in §9.1 [S10, printed pp. 242–243, PDF pp. 249–250]. The top-space argument above is a consequence of the reordering argument in Lemma 6.12 [S10, §6.4, printed p. 149, PDF p. 157]. The classification statements are cited here. Hall develops root and weight lattices, Verma modules, characters and multiplicity formulas in Chapters 8–10. The earlier audit also cites §§10.4–10.6 [printed pp. 279–293, PDF pp. 285–299] and the $\mathfrak{sl}_2$ weight strings in §4.6 [printed pp. 96–99, PDF pp. 107–110].

The status is `partially-verified`: Hall's finite-dimensional highest-weight theory uses its compact-real-form convention for complex semisimplicity. Freudenthal's recursion, Littlewood–Richardson, Klimyk, and PRV are not all proved in the bounded Hall slices and remain **External standard inputs**. The statement about tensor-product weights is understood as an equality of multisets with convolution of multiplicities, not merely a set-theoretic sum.
