---
title: Representation Theory
topic: linear-algebra
tags:
  - concept
  - definition
  - linear-algebra
  - representation-theory
  - group-theory
created: 2025-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 10, §§10.1–10.8, printed pp. 290–311, PDF pp. 302–323; Serge Lang, Algebra, rev. 3rd ed., Ch. XVIII, §§1–8, printed pp. 663–702, PDF pp. 678–717; Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., §§12.3, 12.5 and 12.7, printed pp. 356, 367–368, 371–372, PDF pp. 360, 371–372, 375–376"
source_status: partially-verified
status: not-started
---

# Representation Theory

Representation theory studies abstract algebraic structures by representing their elements as linear transformations of vector spaces. It bridges [[01 - Group Theory/Group Theory Hub|Group Theory]] and [[04 - Linear Algebra and Modules/Linear Algebra and Modules Hub|Linear Algebra]].

## Definition

> [!info] Definition (Group Representation)
> A **representation** of a group $G$ on a vector space $V$ over a field $F$ is a group homomorphism
> $$
> \rho: G \to GL(V),
> $$
> where $GL(V)$ is the group of invertible linear transformations of $V$.

> [!info] Definition (Degree/Dimension)
> The **degree** (or dimension) of a representation is $\dim_F V$.

In finite dimension, choosing a basis gives a [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Definition|matrix for each linear map]] $\rho(g)$. A [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Change of Basis|change of basis]] conjugates all these matrices by the same invertible matrix.

## Equivalent Formulations

A representation $\rho: G \to GL(V)$ makes $V$ into a **$G$-module** (or $FG$-module):
- Action: $g \cdot v = \rho(g)(v)$
- This is a module over the **group algebra** $FG$

## Key Concepts

### Subrepresentations

> [!info] Definition (Subrepresentation)
> A **subrepresentation** is the restricted action on a subspace $W\subseteq V$ satisfying
> $$
> \rho(g)(W) \subseteq W \quad \text{for all } g \in G.
> $$

### Irreducibility

> [!info] Definition (Irreducible Representation)
> A representation is **irreducible** (or simple) if $V\ne0$ and its only invariant subspaces are $\{0\}$ and $V$.

### Morphisms

> [!info] Definition (Intertwining Operator)
> A **$G$-homomorphism** (or intertwining operator) between representations $(\rho_1,V_1)$ and $(\rho_2,V_2)$ is a linear map $\phi:V_1\to V_2$ satisfying
> $$
> \phi\circ\rho_1(g)=\rho_2(g)\circ\phi\quad\text{for every }g\in G.
> $$

**Why a fixed space appears in character orthogonality.** For finite-dimensional representations $(\Pi,V)$ and $(\Sigma,W)$, let $g$ act on $\operatorname{Hom}(V,W)$ by $A\mapsto\Sigma(g)A\Pi(g)^{-1}$. Multiplying the fixed-point equation on the right by $\Pi(g)$ gives exactly the intertwining condition. The linear map
$$
V^*\otimes W\longrightarrow\operatorname{Hom}(V,W),
\qquad \xi\otimes w\longmapsto(v\mapsto\xi(v)w)
$$
sends the tensor basis of a dual basis and a basis to the matrix units. It respects the action because $g$ takes $\xi$ to $\xi\circ\Pi(g)^{-1}$. Thus the invariant tensors correspond to intertwiners. Hall uses this identification after (12.8) in the proof of Theorem 12.15 [S10, §12.3, printed p. 356, PDF p. 360]. See [[06 - Representation Theory/Concepts/Characters#Compact Groups and Matrix Entries|character orthogonality by averaging]].

> [!warning] Source issue — domain in (12.25)
> The line after (12.25) prints $A\in\operatorname{Hom}(W,V)$ [S10, §12.7, Exercise 3, printed p. 371, PDF p. 375]. The displayed composition requires $A:V\to W$. Exercises 3 and 4 request the two steps above [printed pp. 371–372, PDF pp. 375–376].

## Fundamental Theorems

> [!abstract] Maschke's Theorem
> Let $G$ be a finite group and $F$ a field with $\text{char}(F) \nmid |G|$.
> Then every representation of $G$ over $F$ is **completely reducible** (decomposes as a direct sum of irreducibles).

> [!abstract] Schur's Lemma
> Let $\rho_1,\rho_2$ be finite-dimensional irreducible representations over an algebraically closed field.
> 1. Any $G$-homomorphism $\phi: V_1 \to V_2$ is either zero or an isomorphism
> 2. If $\rho_1 = \rho_2$, then $\phi = \lambda \cdot \text{id}$ for some scalar $\lambda$

> [!abstract] Character Theory
> The character of a finite-dimensional representation is
> $$
> \chi_\rho(g)=\operatorname{tr}(\rho(g)).
> $$
> Characters determine finite-dimensional complex representations of finite groups, and continuous finite-dimensional complex representations of compact groups, up to isomorphism.

## Examples

> [!example] Example 1: Trivial Representation
> $\rho: G \to GL_1(F)$ with $\rho(g) = 1$ for all $g$.
> - Degree 1, always irreducible

> [!example] Example 2: Regular Representation
> For a finite group $G$, take $V=FG$ with $G$ acting by left multiplication.
> - Degree $|G|$
> - Contains every irreducible representation

**Right translations for compact groups.** For a connected compact matrix Lie group $K$, let $R_xf(y)=f(yx)$ on $\mathcal C(K)$. If $(\Pi,V)$ is an irreducible finite-dimensional complex representation, fix $v_0\ne0$. The map
$$
v\longmapsto f_v,\qquad f_v(y)=\langle v_0,\Pi(y)v\rangle
$$
intertwines $\Pi$ and $R$ because $R_xf_v=f_{\Pi(x)v}$. Its kernel is invariant and misses $v_0$, so it is zero. This realizes $V$ inside the right regular representation [S10, §12.5, (12.24) and Conclusion 12.28, printed pp. 367–368, PDF pp. 371–372]. Hall assigns injectivity to [[06 - Representation Theory/Exercises/Exercise Rep242 - Recovering a Vector from a Matrix Coefficient|Rep242]], which also explains the printed $\mathcal C(X)$ in place of $\mathcal C(K)$.

> [!example] Example 3: Permutation Representation
> Over $\mathbb C$ take $G=S_n$ acting on $\{1,\ldots,n\}$, $n\ge2$.
> $\rho: S_n \to GL_n(F)$ where $\rho(\sigma)e_i = e_{\sigma(i)}$
> - Decomposes into trivial + standard representation

> [!example] Example 4: $S_3$ over $\mathbb{C}$

Three irreducible representations:
| Name | Degree | Character values on $(e), (12), (123)$ |
|------|--------|----------------------------------------|
| Trivial | 1 | $1, 1, 1$ |
| Sign | 1 | $1, -1, 1$ |
| Standard | 2 | $2, 0, -1$ |



## Character Table

For finite group $G$ over $\mathbb{C}$:
- Rows: irreducible representations
- Columns: conjugacy classes
- Entry: $\chi_i(g_j)$

> [!tip] Orthogonality Relations
> $$
> \frac{1}{|G|}\sum_{g\in G}\overline{\chi_i(g)}\chi_j(g)=\delta_{ij}.
> $$
> $$
> \sum_i\overline{\chi_i(g)}\chi_i(h)=\begin{cases}|C_G(g)| & g\sim h,\\0 & \text{otherwise}.\end{cases}
> $$

## Applications

1. **Counting** - Burnside's lemma, Pólya enumeration
2. **Quantum mechanics** - Symmetry groups, selection rules
3. **Number theory** - Artin $L$-functions, modularity
4. **Chemistry** - Molecular symmetry, spectroscopy
5. **Coding theory** - Group codes

## Related Concepts

- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[04 - Linear Algebra and Modules/Concepts/Vector Spaces|Vector Spaces]]
- [[04 - Linear Algebra and Modules/Concepts/Module Definition|Module Definition]]
- [[06 - Representation Theory/Concepts/Characters|Characters]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

The finite-group material retains its earlier partial verification against Artin and Lang. Hall supplies the compact-group applications of the tensor identification and right translations. The fixed-point, basis and kernel arguments above are independent derivations of steps left to Exercises 3, 4 and 8. Maschke's theorem, Schur's lemma and the general character criteria are quoted here.
