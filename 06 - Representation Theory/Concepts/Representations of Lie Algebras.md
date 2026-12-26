---
title: Representations of Lie Algebras
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
created: 2026-01-19
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., Chs. 4, 9–10, especially §4.6, §§9.3–9.8, printed pp. 246–265, PDF pp. 253–272, and Thms. 10.9, 10.14"
source_status: partially-verified
status: not-started
---

# Representations of Lie Algebras

## Definition

> [!info] Definition (Representation)
> A **representation** of a [[06 - Representation Theory/Concepts/Lie Algebras|Lie algebra]] $\mathfrak{g}$ on a vector space $V$ is a Lie algebra homomorphism:
> $$
> \rho: \mathfrak{g} \to \mathfrak{gl}(V)
> $$
>
> That is, $\rho$ is linear and satisfies:
> $$
> \rho([X, Y]) = \rho(X)\rho(Y) - \rho(Y)\rho(X) = [\rho(X), \rho(Y)]
> $$

Unless stated otherwise we work over $\mathbb C$. For a real Lie algebra acting on a complex space, $\rho$ is real-linear into the complex-linear endomorphisms. We often write $X \cdot v$ or $Xv$ instead of $\rho(X)(v)$.

> [!info] Alternative Definition ($\mathfrak{g}$-module)
> A **$\mathfrak{g}$-module** is a vector space $V$ with a bilinear action $\mathfrak{g} \times V \to V$ satisfying:
> $$
> [X, Y] \cdot v = X \cdot (Y \cdot v) - Y \cdot (X \cdot v)
> $$

## Intuition

The module identity says exactly that exchanging two operators changes their product by the operator assigned to the bracket. Thus $X\mapsto(v\mapsto Xv)$ recovers the homomorphism from the module, and evaluation reverses the construction. Equivalently the action extends uniquely to a unital action of the [[06 - Representation Theory/Concepts/Lie Algebras#Universal Enveloping Algebra|universal enveloping algebra]] [S10, §9.3, Proposition 9.9, printed p. 250, PDF p. 257].

## Key Properties

### Morphisms and Subrepresentations

> [!info] Definition (Morphism)
> A **morphism** (or $\mathfrak{g}$-homomorphism) $\phi: V \to W$ between representations is a linear map satisfying:
> $$
> \phi(X \cdot v) = X \cdot \phi(v)
> $$
>
> Equivalently: $\phi \circ \rho_V(X) = \rho_W(X) \circ \phi$ for all $X$.

> [!info] Definition (Subrepresentation)
> A **subrepresentation** (or $\mathfrak{g}$-submodule) is a subspace $W \subset V$ with $\mathfrak{g} \cdot W \subset W$.

### Irreducibility and Complete Reducibility

> [!info] Definition
> - A nonzero representation $V$ is **irreducible** (or simple) if its only invariant subspaces are $0$ and $V$.
> - A representation is **completely reducible** (or semisimple) if it is a direct sum of irreducibles.

In Hall's terminology a *nontrivial* invariant subspace is both nonzero and proper. For a complex representation all subspaces here are complex, even when the Lie algebra is real [S10, Definition 4.2, printed p. 78, PDF p. 89].

> [!abstract] Theorem 10.9 (Hall, §10.3) — Complete reducibility
> Every finite-dimensional representation of a complex [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|semisimple Lie algebra]] is completely reducible [S10, printed p. 275, PDF p. 281].

The [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Complete Reducibility|proof outline]] uses equivariant projections. Without semisimplicity, a one-dimensional abelian algebra can act by a single nilpotent Jordan block of size two. The only invariant line is the kernel, which has no invariant complement.

> [!abstract] Schur's Lemma
> If $V$, $W$ are nonzero irreducible modules and $\phi: V \to W$ is a morphism, then:
> - $\phi = 0$ or $\phi$ is an isomorphism
> - If moreover $V=W$ is finite-dimensional and the field is algebraically closed, then $\phi=\lambda\operatorname{id}$

The kernel and image of an intertwiner are invariant, giving the first claim. For the second, subtract an eigenvalue times the identity and apply the first claim to the resulting map with nonzero kernel. Hall states Schur's lemma for finite-dimensional representations with the scalar conclusion over $\mathbb C$ [S10, Theorem 4.29, printed pp. 94–95, PDF pp. 105–106]. The argument here gives the indicated extensions. In particular the action of a [[04 - Linear Algebra and Modules/Concepts/Casimir Tensors and Invariant Elements|central Casimir element]] is scalar in the finite-dimensional complex irreducible case.

### Constructing New Representations

#### Direct Sum
If $V$ and $W$ are $\mathfrak{g}$-modules:
$$
X \cdot (v, w) = (X \cdot v, X \cdot w)
$$

#### Tensor Product
For a single Lie algebra $\mathfrak g$ acting on both factors, the **diagonal action** on the [[04 - Linear Algebra and Modules/Concepts/Tensor Product|tensor product]] is
$$
X \cdot (v \otimes w) = (X \cdot v) \otimes w + v \otimes (X \cdot w)
$$

For a $\mathfrak g$-module $V$ and an $\mathfrak h$-module $W$, the **external tensor product** is a representation of $\mathfrak g\oplus\mathfrak h$ with independent actions
$$
(X,Y)\cdot(v\otimes w)=(X\cdot v)\otimes w+v\otimes(Y\cdot w).
$$
When $\mathfrak h=\mathfrak g$, restriction along $X\mapsto(X,X)$ gives the diagonal action. This restriction can introduce invariant subspaces, as in Hall's Exercise 12 [S10, Definitions 4.19–4.20, printed p. 89, PDF p. 100, and Exercise 12, printed p. 106, PDF p. 117].

#### Dual Representation
For $V^* = \text{Hom}(V, \mathbb{C})$:
$$
(X \cdot f)(v) = -f(X \cdot v)
$$

The minus sign arises from differentiating $(g\cdot f)(v)=f(g^{-1}v)$. If $U$ is invariant, then $f|_U=0$ implies $(X\cdot f)|_U=0$. Thus the annihilator of $U$ is invariant in $V^*$. In finite dimension the evaluation map $V\to V^{**}$ is an intertwining isomorphism [S10, Definition 4.21 and Proposition 4.22, printed p. 90, PDF p. 101, proof assigned as Exercise 6, printed p. 105, PDF p. 116]. Indeed $X\cdot\operatorname{ev}_v=\operatorname{ev}_{Xv}$ by applying the minus sign twice. A proper nonzero submodule has a proper nonzero annihilator, and the same argument on the dual proves the converse. Hence irreducibility is equivalent to that of the dual.

#### Symmetric and Exterior Powers
- $\text{Sym}^k(V)$: symmetrized tensor products
- $\bigwedge^k V$: antisymmetrized tensor products

Both inherit $\mathfrak{g}$-module structure from $V^{\otimes k}$ because the diagonal action commutes with all factor permutations.

#### Hom Space
For representations $V$ and $W$:
$$
(X \cdot \phi)(v) = X \cdot \phi(v) - \phi(X \cdot v)
$$

$\text{Hom}_{\mathfrak{g}}(V, W) = \{\phi\in\operatorname{Hom}(V,W): X\cdot\phi=0\text{ for every }X\in\mathfrak g\}$ is the space of morphisms.

## Examples

### Basic Examples

> [!example] Example 1: Trivial Representation
> $\rho(X) = 0$ for all $X \in \mathfrak{g}$.

> [!example] Example 2: Adjoint Representation
> $\mathfrak{g}$ acts on itself via the [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|adjoint representation]] $\text{ad}_X(Y) = [X, Y]$.
> Dimension: $\dim \mathfrak{g}$.

> [!example] Example 3: Standard Representation of $\mathfrak{gl}_n$
> $\mathfrak{gl}_n$ acts on $\mathbb{C}^n$ by matrix multiplication.

> [!example] Example 4: Representations of $\mathfrak{sl}_2$
> For each $n \geq 1$, there is up to isomorphism a unique irreducible complex representation $V_n$ of dimension $n$.
> See [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]].

## Theorems

### Weight Theory

For the rest of the weight and character discussion, fix a finite-dimensional complex semisimple Lie algebra, a [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Cartan Subalgebra|Cartan subalgebra]] and a system of positive [[06 - Representation Theory/Concepts/Root Systems|roots]].

> [!info] Definition (Weight)
> For a representation $V$ of $\mathfrak{g}$ with Cartan subalgebra $\mathfrak{h}$:
>
> A **weight** is $\lambda \in \mathfrak{h}^*$ such that:
> $$
> V_\lambda = \{v \in V : H \cdot v = \lambda(H)v \ \forall H \in \mathfrak{h}\} \neq 0
> $$
>
> $V_\lambda$ is the **weight space** for $\lambda$.

> [!abstract] Weight Space Decomposition
> For a finite-dimensional representation of a complex semisimple $\mathfrak{g}$ in Hall's compact-real-form setting:
> $$
> V = \bigoplus_{\lambda \in \mathfrak{h}^*} V_\lambda
> $$

See [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]] for details.

### Highest Weight Theory

> [!info] Definition
> A **highest weight vector** is a nonzero $v\in V$ satisfying
> 1. $H \cdot v = \lambda(H)v$ for all $H \in \mathfrak{h}$
> 2. $X_\alpha \cdot v = 0$ for all positive roots $\alpha$

A highest weight vector generates a highest weight cyclic module [S10, §9.2, Definition 9.6, printed p. 244, PDF p. 251]. In an irreducible it generates the whole module. Ordering lowering operators to the left of Cartan and raising operators shows that only the empty lowering word contributes at the top weight. Thus the highest weight line is unique. In a reducible module, a vector killed by all positive root spaces need only be highest in its own cyclic submodule.

### Classification for Semisimple Algebras

> [!abstract] Theorems 9.4–9.5 (Hall, §9.1) — Highest weight classification
> Finite-dimensional irreducible representations of a semisimple $\mathfrak{g}$ are parameterized by dominant integral weights:
> $$
> \{\lambda \in \mathfrak{h}^* : \langle \lambda, \alpha^\vee \rangle \in \mathbb{Z}_{\geq 0} \ \text{for all simple } \alpha\}
> $$

This is a classification up to isomorphism [S10, printed p. 243, PDF p. 250]. For each such $\lambda$, the irreducible $L(\lambda)$ of highest weight $\lambda$ has dimension given by the [[06 - Representation Theory/Concepts/Weyl Character Formula#Weyl Dimension Formula|Weyl dimension formula]].

### Verma Modules

Fix a finite-dimensional complex [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|semisimple Lie algebra]] in Hall's setting, a Cartan subalgebra $\mathfrak h$ and positive roots. Write $\mathfrak n^\pm$ for the sums of the corresponding positive and negative root spaces, $\mathfrak b=\mathfrak h\oplus\mathfrak n^+$ and $U=U(\mathfrak g)$ for the [[06 - Representation Theory/Concepts/Lie Algebras#Universal Enveloping Algebra|universal enveloping algebra]]. Hall represents a functional $\lambda\in\mathfrak h^*$ by the vector $\mu\in\mathfrak h$ with $\lambda(H)=\langle\mu,H\rangle$. His Hermitian product is linear in $H$ [S10, Definition 9.1, printed p. 242, PDF p. 249 and Definition A.9, printed p. 415, PDF p. 419].

> [!info] Definition 9.12 (Hall, §9.5) — Verma module
> For any $\lambda$, let $I_\mu$ be the **left ideal** of $U$ generated by all $H-\lambda(H)1$ with $H\in\mathfrak h$ and by $\mathfrak n^+$. The Verma module $M(\lambda)=W_\mu$ is $U/I_\mu$ with $a\cdot[b]=[ab]$ [S10, (9.18)–(9.20), printed pp. 255–256, PDF pp. 262–263].

> [!abstract] Theorems 9.13 and 9.14 (Hall, §9.5) — Generator and basis
> The class $v_0=[1]$ is a nonzero highest weight cyclic vector. For any ordered basis $Y_1,\ldots,Y_k$ of $\mathfrak n^-$, the vectors $Y_1^{n_1}\cdots Y_k^{n_k}v_0$ with $n_j\ge0$ integral form a basis [S10, (9.21), printed p. 256, PDF p. 263].

Hall's proof uses the unique expansion in (9.22), assigned as Exercise 4 [S10, §9.8, printed p. 265, PDF p. 272]. With the $Y$'s first, the ordered PBW monomials group uniquely by the powers of the $Y$'s, with coefficients in $U(\mathfrak b)$ on the right [S10, printed pp. 257–258, PDF pp. 264–265]. Choosing root vectors for the $Y$'s gives a basis of weight vectors. Only the constant monomial has weight $\lambda$, since a nonempty sum of positive roots has positive height. This explains the one-dimensional top weight space and, if $\mathfrak g\ne0$, the infinite dimension of $M(\lambda)$.

> [!warning] Source issue — PBW exponents
> Below (9.8), Theorem 9.10 says “each $n_k$” [S10, printed p. 250, PDF p. 257]. The $k$ exponents $n_1,\ldots,n_k$ independently range over all nonnegative integers. Every expansion in (9.22) has finite support.

**Comparison with induction (independent derivation).** On $\mathbb C_\lambda$ let $H+X$ act by $\lambda(H)$ for $H\in\mathfrak h$ and $X\in\mathfrak n^+$. This gives a representation because $[\mathfrak b,\mathfrak b]\subseteq\mathfrak n^+$, as in Hall's proof of Lemma 9.15 [S10, printed pp. 256–257, PDF pp. 263–264]. Then

$$
U\otimes_{U(\mathfrak b)}\mathbb C_\lambda
\longrightarrow U/I_\mu,\qquad a\otimes z\longmapsto z[a].
$$

Indeed $[a(H+X)]=\lambda(H)[a]$, so balancing holds for the generators and hence for all of $U(\mathfrak b)$. Conversely $[a]\mapsto a\otimes1$ is well defined because every defining generator of $I_\mu$ kills $1\otimes1$. The two maps respect left multiplication and are inverse on the displayed generators.

> [!warning] Module names in Exercise 5
> The formal notation is $W_\mu=M(\lambda)$ and $V_\mu=L(\lambda)$, its irreducible quotient [S10, §9.6, Proposition 9.18, printed pp. 259–260, PDF pp. 266–267]. Exercise 5 uses $W_\mu$ twice and then asks for a map from $V_\mu$ [S10, printed p. 265, PDF p. 272]. The universal map starts at $M(\lambda)$. For any cyclic highest weight module $N$ with chosen generator $w$ of weight $\lambda$, it is
> $$
> M(\lambda)\longrightarrow N,\qquad [a]\longmapsto aw.
> $$
> The defining relations annihilate $w$, so the map is well defined. Its image contains the generator and is invariant, proving surjectivity. The image of $[1]$ determines the map.

Hall constructs the unique largest proper submodule in §9.6. The simple quotient $L(\lambda)$ is finite-dimensional exactly for dominant integral $\lambda$ [S10, Theorems 9.4(3) and 9.5, printed p. 243, PDF p. 250, §§9.6–9.7, printed pp. 258–264, PDF pp. 265–271]. These results about the quotient are used here without repeating their proofs.

### Character Theory

> [!info] Definition
> The **character** of a finite-dimensional representation is:
> $$
> \text{ch}(V) = \sum_{\lambda} (\dim V_\lambda) e^\lambda
> $$

These are formal characters. Direct sums add multiplicities and tensor products add weights with multiplicities convolved, so characters are additive on direct sums and multiplicative on tensor products.

> [!abstract] Theorem 10.14 (Hall, §10.4) — Weyl character formula
> For the finite-dimensional highest weight irreducible $L(\lambda)$, put $\rho=\tfrac12\sum_{\alpha>0}\alpha$ and $W$ equal to the Weyl group. Hall evaluates $e^\nu$ as $\exp(\nu(H))$ where the quotient has nonzero denominator [S10, (10.11), printed p. 279, PDF p. 285]. In formal notation,
> $$
> \text{ch}(L(\lambda)) = \frac{\sum_{w \in W} (-1)^{\ell(w)} e^{w(\lambda + \rho)}}{\sum_{w \in W} (-1)^{\ell(w)} e^{w(\rho)}}
> $$

See [[06 - Representation Theory/Concepts/Weyl Character Formula|Weyl Character Formula]] for the formal and analytic interpretations and their proof status.

### Connection to Lie Groups

> [!abstract] Differentiation Functor (finite-dimensional smooth representations)
> If $G$ is a [[06 - Representation Theory/Concepts/Lie Groups|Lie group]] with Lie algebra $\mathfrak{g}$:
> - Every smooth $G$-representation gives a $\mathfrak{g}$-representation by differentiation
> - $\rho(\exp(X)) = e^{d\rho(X)}$

> [!abstract] Theorem 5.6 (Hall, §5.7) — Specialization to representations
> If $G$ is a connected, simply connected matrix Lie group with Lie algebra $\mathfrak g$, every finite-dimensional representation of $\mathfrak g$ integrates uniquely to a smooth representation of $G$ [S10, printed p. 119, PDF p. 129].

The differentiation statement uses the functoriality of the [[06 - Representation Theory/Concepts/Exponential Map|exponential map]] and the Lie bracket. Apply Theorem 5.6 with target $GL(V)$ for integration. Without simple connectedness, the Lie algebra character $\rho(it)=it/2$ of the circle cannot integrate to the circle, since $\exp(2\pi i)=1$ but $\exp(\rho(2\pi i))=-1$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]] gives the action on the algebra itself.
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]] relates group actions to infinitesimal actions.
- [[06 - Representation Theory/Concepts/Weyl Character Formula|Weyl Character Formula]] gives the characters of finite-dimensional simple modules.
- [[06 - Representation Theory/Concepts/Root Systems|Root Systems]] explains positive and negative root spaces.
- [[04 - Linear Algebra and Modules/Concepts/Casimir Tensors and Invariant Elements|Casimir Tensors and Invariant Elements]] constructs operators commuting with the action.
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Hall develops Lie algebra representations, tensor and dual constructions and the $\mathfrak{sl}_2$ model in Chapter 4. Chapter 10 treats complete reducibility and the Weyl character formula [S10, §4.6, Thm. 4.32, printed pp. 96–99, PDF pp. 107–110, and Thms. 10.9 and 10.14, printed pp. 275–279, PDF pp. 281–285].

**Chapter 9 source correction.** Hall states the finite-dimensional PBW theorem in §9.3, Theorem 9.10 [S10, printed p. 250, PDF p. 257], and proves it in §9.4 [printed pp. 251–255, PDF pp. 258–262]. Theorems 9.13–9.14 use the expansion assigned in Exercise 4. The comparison with the induced module and the proof of the corrected universal property in Exercise 5 are independent derivations. The quotient results are cited from §§9.6–9.7.

Hall uses the compact-real-form convention for semisimplicity. Its equivalence with the general radical criterion and the smooth Lie group differentiation theorem are external inputs here. Hall's integration theorem is cited for simply connected matrix groups. The circle obstruction, the Schur argument and the duality check are independent. The formal character expression translates Hall's analytic formula.
