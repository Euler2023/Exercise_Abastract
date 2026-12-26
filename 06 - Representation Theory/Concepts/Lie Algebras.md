---
title: Lie Algebras
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
created: 2026-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, §9.6, printed pp. 275–277, PDF pp. 287–289; Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., Ch. 3, Definitions 3.13–3.15 and Section 3.6, printed pp. 54, 65–66, PDF pp. 66, 77–78, and §§9.3–9.4, printed pp. 247–255, PDF pp. 254–262"
source_status: partially-verified
status: not-started
---

# Lie Algebras

The structural results below concern finite-dimensional Lie algebras over a field of characteristic zero.

## Definition

> [!info] Definition (Lie Algebra)
> A **Lie algebra** over a field $F$ is a vector space $\mathfrak{g}$ equipped with a bilinear operation $[\cdot, \cdot]: \mathfrak{g} \times \mathfrak{g} \to \mathfrak{g}$ (the **Lie bracket**) satisfying:
>
> 1. **Alternation**: $[X,X]=0$ for every $X$. Over a field of characteristic zero this is equivalent to $[X,Y]=-[Y,X]$.
> 2. **Jacobi identity**: $[X, [Y, Z]] + [Y, [Z, X]] + [Z, [X, Y]] = 0$

## Intuition

For matrices the two orders of multiplication differ by $XY-YX$. This difference already determines the bracket. If $X=E_{12}$ and $Y=E_{23}$ then $[X,Y]=E_{13}$, a new direction in the [[01 - Group Theory/Concepts/Heisenberg Group|Heisenberg group]].

## Key Properties

Bilinearity and alternation applied to $X+Y$ give skew symmetry. Its converse requires characteristic different from two. For the [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|adjoint operator]] $\operatorname{ad}_X(Y)=[X,Y]$, Jacobi gives
$$
\operatorname{ad}_X[Y,Z]=[\operatorname{ad}_X Y,Z]+[Y,\operatorname{ad}_X Z].
$$
Equivalently $[\operatorname{ad}_X,\operatorname{ad}_Y]=\operatorname{ad}_{[X,Y]}$. Thus the center is the kernel of a representation.

## Examples

### Matrix Lie Algebras

> [!example] Example 1: $\mathfrak{gl}_n(F)$
> All $n \times n$ matrices with bracket $[A, B] = AB - BA$ (commutator).
> Dimension: $n^2$.

> [!example] Example 2: $\mathfrak{sl}_n(F)$
> Traceless matrices: $\{A \in \mathfrak{gl}_n : \text{tr}(A) = 0\}$.
> Dimension: $n^2 - 1$.

> [!example] Example 3: $\mathfrak{so}_n(F)$
> For the identity form and $\operatorname{char}F\ne2$, take the skew-symmetric matrices $\{A : A^T = -A\}$.
> Dimension: $\frac{n(n-1)}{2}$.

> [!example] Example 4: $\mathfrak{su}_n$
> The **real** Lie algebra of traceless skew-Hermitian complex matrices consists of $\{A : A^\dagger = -A, \text{tr}(A) = 0\}$.
> Dimension: $n^2 - 1$.

### The Fundamental Example: $\mathfrak{sl}_2$

$$
\mathfrak{sl}_2 = \text{span}\{e, f, h\}.
$$

The basis matrices are

$$
e = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad f = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}, \quad h = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}.
$$

Their bracket relations are

$$
[h, e] = 2e, \quad [h, f] = -2f, \quad [e, f] = h.
$$

### Abstract Lie Algebras

> [!example] Example 5: Abelian Lie Algebra
> Any vector space with $[X, Y] = 0$ for all $X, Y$.

> [!example] Example 6: Heisenberg Algebra
> $\mathfrak{h}_3 = \text{span}\{x, y, z\}$ with $[x,y]=z$, $[y,x]=-z$ and $[x,z]=[y,z]=0$. The remaining products follow from alternation. The matrices $E_{12},E_{23},E_{13}$ realize this bracket by commutators.

## Subalgebras and Ideals

> [!info] Definition
> - A **subalgebra** $\mathfrak{h} \subseteq \mathfrak{g}$ is a subspace closed under bracket.
> - An **ideal** is a linear subspace $\mathfrak{i} \subseteq \mathfrak{g}$ satisfying $[\mathfrak{g}, \mathfrak{i}] \subseteq \mathfrak{i}$.

### Important Ideals

| Ideal | Definition | Notation |
|-------|------------|----------|
| Center | $\{X : [X, Y] = 0 \ \forall Y\}$ | $Z(\mathfrak{g})$ |
| Derived algebra | $[\mathfrak{g}, \mathfrak{g}]$ | $\mathfrak{g}'$ or $[\mathfrak{g}, \mathfrak{g}]$ |
| Radical | Largest solvable ideal | $\text{rad}(\mathfrak{g})$ |

## Homomorphisms

> [!info] Definition
> A **Lie algebra homomorphism** $\phi: \mathfrak{g} \to \mathfrak{h}$ is a linear map satisfying
> $$
> \phi([X, Y]) = [\phi(X), \phi(Y)].
> $$

If $\phi(Y)=0$ then $\phi([X,Y])=[\phi(X),0]=0$, proving the ideal condition. For the corresponding global construction see [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]].

## Complexification and Real Forms

For a real Lie algebra $\mathfrak g$, its **complexification** $\mathfrak g_{\mathbb C}$ consists of formal sums $X+iY$ with $X,Y\in\mathfrak g$. Multiplication by $i$ sends $X+iY$ to $-Y+iX$. Complex bilinearity extends the original bracket uniquely:

$$
[X+iY,U+iV]=[X,U]-[Y,V]+i([X,V]+[Y,U]).
$$

The Jacobi expression is complex trilinear, so its vanishing on the real subspace $\mathfrak g$, which spans $\mathfrak g_{\mathbb C}$ over $\mathbb C$, proves Jacobi for the extension. If $\mathfrak g$ is a real matrix Lie algebra in $M_n(\mathbb C)$, evaluating $X+iY$ as a matrix identifies $\mathfrak g_{\mathbb C}$ with $\mathfrak g+i\mathfrak g$ exactly when $\mathfrak g\cap i\mathfrak g=\{0\}$. Indeed, $X+iY=0$ as a matrix is equivalent to $X=-iY$ lying in the intersection.

A **real form** of a complex Lie algebra is a real Lie algebra whose complexification is isomorphic to it. For example, $\mathfrak{su}(2)$ and $\mathfrak{sl}(2,\mathbb R)$ are both real forms of $\mathfrak{sl}(2,\mathbb C)$. Comparing their adjoint operators distinguishes their real Lie algebra structures in [[06 - Representation Theory/Exercises/Exercise Rep173 - Distinct Real Forms of sl2|Rep173]].

## Theorems

The structural results here concern finite-dimensional Lie algebras in characteristic zero. The enveloping algebra construction works more generally. The rank restrictions in [[#Classification]] concern complex simple algebras.

## Structure Theory

### Solvable and Nilpotent

> [!info] Definition
> Write $[U,V]$ for the linear span of all brackets of elements of the two subspaces.
> - $\mathfrak g$ is **solvable** if its derived series $D^0=\mathfrak g$, $D^{j+1}=[D^j,D^j]$ reaches zero.
> - $\mathfrak g$ is **nilpotent** if its lower central series $C^0=\mathfrak g$, $C^{j+1}=[\mathfrak g,C^j]$ reaches zero.

Hall calls the descending sequence $C^j$ the “upper central series” in Definition 3.15 [S10, printed p. 54, PDF p. 66]. The recurrence specifies the sequence independently of this terminology. Induction gives $D^j\subseteq C^j$ because $D^j\subseteq\mathfrak g$ and $D^j\subseteq C^j$ imply $[D^j,D^j]\subseteq[\mathfrak g,C^j]$. Thus nilpotence implies solvability.

> [!example] Strictly upper triangular and upper triangular matrices
> A product of $k$ strictly upper triangular $n\times n$ matrices can have nonzero entries only at least $k$ places above the diagonal. The lower central series of their Lie algebra therefore reaches zero, as in [[04 - Linear Algebra and Modules/Exercises/Exercise LA679 - Nilpotence of Strictly Upper Triangular Matrices|LA679]]. The Heisenberg algebra is the $3\times3$ case.
>
> For the full upper triangular Lie algebra, every commutator has zero diagonal, so its first derived algebra lies in the strictly upper triangular one and the derived series reaches zero. For $n\ge2$, $[E_{11},E_{12}]=E_{12}$ keeps $E_{12}$ in every term of the lower central series, showing that the full algebra is solvable and fails to be nilpotent.

### Double extension by a skew derivation

Let $B_0$ be a nondegenerate invariant symmetric bilinear form on a finite-dimensional complex Lie algebra $\mathfrak g_0$. A derivation $D$ with $B_0(Dx,y)=-B_0(x,Dy)$ gives a **double extension** on $\mathfrak g_0\oplus\mathbb C c\oplus\mathbb C d$. Make $c$ central, set $[d,x]=Dx$ and put
$$
[x,y]=[x,y]_0+B_0(Dx,y)c.
$$
Extend the form by an orthogonal plane with $B(c,c)=B(d,d)=0$ and $B(c,d)=1$. The central term is forced by $B(d,[x,y])=B(Dx,y)$. For instance, take an abelian plane with isotropic basis vectors $e,f$ paired to $1$ and let $De=e$, $Df=-f$. Then $[e,f]=c$ and the derived algebra is the three-dimensional Heisenberg algebra.

Conversely, for a nonzero solvable algebra with such a form, $Z(\mathfrak g)=[\mathfrak g,\mathfrak g]^\perp\ne0$. A nonisotropic central line splits off orthogonally. For an isotropic central line $\mathbb C c$, the smaller algebra is $c^\perp/\mathbb C c$, with the derivation induced by bracketing with an isotropic partner of $c$. Kac poses the construction and reduction in Exercises 2.10–2.11 [S9, §2.10, printed p. 28, PDF p. 51]. The independent proofs are in [[06 - Representation Theory/Exercises/Exercise Rep270 - Double Extension by a Skew Derivation|Rep270]] and [[06 - Representation Theory/Exercises/Exercise Rep271 - Reduction of a Solvable Lie Algebra with an Invariant Form|Rep271]].

### Semisimple and Simple

> [!info] Definition
> - $\mathfrak{g}$ is **simple** if it has no non-trivial ideals and $\dim \mathfrak{g} > 1$.
> - $\mathfrak{g}$ is **semisimple** if $\text{rad}(\mathfrak{g}) = 0$.

> [!abstract] Semisimple decomposition (external structure theorem)
> In finite dimension over a field of characteristic zero, $\mathfrak{g}$ is semisimple $\iff$ $\mathfrak{g} = \mathfrak{g}_1 \oplus \cdots \oplus \mathfrak{g}_k$ (direct sum of simple ideals).

The zero algebra corresponds to the empty direct sum. Hall's treatment of [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]] starts from a compact real form in the complex case. Existence of such a form for every conventionally semisimple complex Lie algebra is an additional theorem.

### The Killing Form

> [!info] Definition
> The **Killing form** is given by
> $$
> \kappa(X, Y) = \text{tr}(\text{ad}_X \circ \text{ad}_Y)
> $$
> where $\text{ad}_X(Y) = [X, Y]$.

> [!abstract] Cartan's criteria (external results in finite dimension and characteristic zero)
> - $\mathfrak{g}$ is solvable $\iff$ $\kappa(X, Y) = 0$ for all $X \in \mathfrak{g}$, $Y \in [\mathfrak{g}, \mathfrak{g}]$
> - $\mathfrak{g}$ is semisimple $\iff$ $\kappa$ is non-degenerate

The trace is symmetric by cyclicity and is invariant since
$$
\operatorname{tr}([A,B]C)=\operatorname{tr}(A[B,C])
$$
for $A=\operatorname{ad}_X$, $B=\operatorname{ad}_Y$, $C=\operatorname{ad}_Z$. In a nilpotent Lie algebra all $\operatorname{ad}_X$ strictly lower the same central filtration. Hence all products of two such operators have trace zero. The full criteria are used here without proof.

## Universal Enveloping Algebra

> [!abstract] Theorem 9.7 (Hall, §9.3) — Universal enveloping algebra
> For a Lie algebra $\mathfrak g$ over a field $F$, there is a unital associative $F$-algebra $U(\mathfrak g)$ generated by the image of a linear map $i$ satisfying
> $$
> i([X,Y])=i(X)i(Y)-i(Y)i(X).
> $$
> Every linear map $j:\mathfrak g\to A$ satisfying this identity in a unital associative $F$-algebra $A$ factors uniquely as $j=\phi\circ i$ with $\phi:U(\mathfrak g)\to A$ a unital algebra homomorphism [S10, printed p. 247, PDF p. 254].

**Construction.** In the tensor algebra $T(\mathfrak g)=\bigoplus_{m\ge0}\mathfrak g^{\otimes m}$ let $J$ be the two-sided ideal generated by $X\otimes Y-Y\otimes X-[X,Y]$ for all $X,Y\in\mathfrak g$. Set $U(\mathfrak g)=T(\mathfrak g)/J$ and let $i$ send $X$ to its class. Multiplication of the images $j(X_1)\cdots j(X_m)$ extends $j$ to the tensor algebra, with the empty product sent to $1_A$. The identity above kills every generator of $J$, so this extension descends to the quotient. Its values on products force uniqueness [S10, §9.3, proof of Theorem 9.7, (9.5)–(9.7), printed pp. 248–250, PDF pp. 255–257].

For $A=\operatorname{End}_F(V)$ this gives the unique unital extension of any [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Definition|Lie algebra representation]], even on an infinite-dimensional space. Conversely, restricting a unital left module action along $i$ gives a Lie action by the commutator identity [S10, Proposition 9.9, printed p. 250, PDF p. 257]. The [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Verma Modules|Verma module]] construction uses a quotient by a **left** ideal of $U(\mathfrak g)$.

> [!abstract] Theorem 9.10 (Hall, §9.3) — Poincaré–Birkhoff–Witt
> If $X_1,\ldots,X_k$ is an ordered basis of a finite-dimensional Lie algebra $\mathfrak g$, the monomials
> $$
> i(X_1)^{n_1}\cdots i(X_k)^{n_k},\qquad (n_1,\ldots,n_k)\in\mathbb Z_{\ge0}^k,
> $$
> form a vector space basis of $U(\mathfrak g)$, including $1$ for the zero tuple. In particular the degree-one vectors are independent, so $i$ is injective [S10, (9.8)–(9.9), printed p. 250, PDF p. 257].

**Source notation and proof.** The printed “each $n_k$” after (9.8) ranges over all $n_j$, as the next paragraph confirms. Hall proves the finite-dimensional statement in §9.4 [printed pp. 251–255, PDF pp. 258–262]. He mentions the arbitrary-dimensional version before the theorem. With an infinite ordered basis one uses monomials with finite support.

**A basis test.** In $\mathfrak{sl}_2$ order the basis as $f,h,e$. The defining relation gives $ef=fe+h$. In the two-dimensional defining representation the matrix $e$ squares to zero, but the PBW monomial $e^2$ is nonzero in $U(\mathfrak{sl}_2)$. A faithful representation of the Lie algebra can therefore have a nonfaithful extension. Ordering the negative root vectors first similarly gives the right-module expansion over the enveloping algebra of a Borel subalgebra in [[04 - Linear Algebra and Modules/Exercises/Exercise LA706 - Unique PBW Expansion over a Borel Subalgebra|LA706]]. All PBW exponents are nonnegative.

## Classification

> [!abstract] Theorem (Cartan-Killing Classification)
> Nonabelian finite-dimensional simple complex Lie algebras correspond to connected finite-type Dynkin diagrams. A list without duplicating low ranks is given below.
>
> | Type | Algebra | Rank |
> |------|---------|------|
> | $A_n$, $n\ge 1$ | $\mathfrak{sl}_{n+1}$ | $n$ |
> | $B_n$, $n\ge 2$ | $\mathfrak{so}_{2n+1}$ | $n$ |
> | $C_n$, $n\ge 3$ | $\mathfrak{sp}_{2n}$ | $n$ |
> | $D_n$, $n\ge 4$ | $\mathfrak{so}_{2n}$ | $n$ |
> | $E_6, E_7, E_8$ | Exceptional | 6, 7, 8 |
> | $F_4$ | Exceptional | 4 |
> | $G_2$ | Exceptional | 2 |

The low ranks satisfy $B_1=C_1=A_1$, $B_2=C_2$ and $D_3=A_3$. The diagram $D_2$ has two $A_1$ components, corresponding to $\mathfrak{so}_4(\mathbb C)\cong\mathfrak{sl}_2(\mathbb C)\oplus\mathfrak{sl}_2(\mathbb C)$. See [[06 - Representation Theory/Exercises/Exercise Rep209 - The Real and Complex Decompositions of so4|Rep209]] for the real and complex splittings.

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Full algebra, derived algebra and central quotient|Kac-Moody Algebras]] compares the derived ideal, the center and the full algebra for a singular matrix.
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]] tests when a subalgebra yields a closed subgroup.
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]] gives the root-space shifts used with PBW bases.
- [[01 - Group Theory/Concepts/Heisenberg Group|Heisenberg Group]] realizes the three-dimensional example by upper triangular matrices.
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[06 - Representation Theory/Concepts/Root Systems|Root Systems]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

The double extension and its converse are exercises in Kac, with the independent verification and dimension reduction linked above.

The adjoint identity, the two triangular examples and the PBW comparison are independent calculations. The semisimple decomposition in characteristic zero, Cartan's criteria and the classification theorem are external inputs. Hall's treatment of compact real forms has the scope described above.

The two descending series and the $3\times3$ example were checked in [S10, Ch. 3, Definitions 3.13–3.15 and Proposition 3.16, printed p. 54, PDF p. 66]. The complexification and matrix realization are proved in [S10, §3.6, Definition 3.36 and Propositions 3.37–3.38, printed pp. 65–66, PDF pp. 77–78]. The full upper triangular comparison above is an independent derivation. The general strictly upper triangular result and the distinction between the two real forms are Hall's assigned exercises, with independent proofs in the exercise notes.

The construction above summarizes Hall's proof of Theorem 9.7. Proposition 9.9 and the finite-dimensional PBW theorem are proved in the book [S10, §§9.3–9.4, printed pp. 247–255, PDF pp. 254–262]. The arbitrary-dimensional PBW theorem is an external input here.
