---
title: "Exercise LA728: Dual Bases and Infinite Casimir Sums"
topic: linear-algebra
difficulty: advanced
status: not-started
tags:
  - exercise
  - linear-algebra
  - casimir
  - dual-spaces
  - tensor-products
  - kac-moody-algebras
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 2, Section 2.10, Exercise 2.7, printed p. 27, PDF p. 50"
source_refs:
  - "S9/ch-2/sec-10/ex-7"
created: 2026-12-26
---

# Exercise LA728: Dual Bases and Infinite Casimir Sums

## Problem Statement

> [!question] Original Exercise 2.7
> Let $\{x_i\}$ and $\{y_i\}$ be bases of $\mathfrak n_+$ and $\mathfrak n_-$, dual with respect to an invariant bilinear form on $\mathfrak g$. Show that $\Omega_0=2\sum_i y_i x_i$ is independent of the choice of these bases. Prove an analogous statement for $\Omega_2$.

> [!info] The domain of $\Omega_0$
> For $\mathfrak g=\mathfrak g(A)$ the spaces $\mathfrak n_\pm$ are the algebraic direct sums of the finite-dimensional spaces $\mathfrak g_{\pm\alpha}$ for positive roots $\alpha$ [S9, §1.3, (1.3.1)–(1.3.2) and the triangular decomposition, printed pp. 6–7, PDF pp. 29–30]. For symmetrizable $A$, the invariant form of Theorem 2.2(c)–(d) pairs opposite root spaces nondegenerately and makes other pairs orthogonal [S9, §2.2, printed p. 17, PDF p. 40].
>
> A module $V$ is **restricted** if for each $v\in V$ only finitely many positive root spaces act nontrivially on $v$. Using dual bases $e_\alpha^{(j)},e_{-\alpha}^{(j)}$ of opposite root spaces, Kac defines
> $$
> \Omega_0 v=2\sum_{\alpha\in\Delta_+}\sum_j e_{-\alpha}^{(j)}e_\alpha^{(j)}v
> $$
> on such modules [S9, §2.5, printed p. 22, PDF p. 45]. Products denote successive actions, starting with the rightmost factor.

> [!info] Proposition 2.8 (Kac, §2.8) — The tensor operator
> Here $\mathfrak g$ can be any Lie algebra with an invariant nondegenerate bilinear form $B$. Both bases are now bases of **all** of $\mathfrak g$, with $B(x_i,y_j)=\delta_{ij}$. Assume that for each $u,v\in V$ only finitely many indices satisfy both $x_i u\ne0$ and $y_i v\ne0$. The proposition asserts that
> $$
> \Omega_2(u\otimes v)=\sum_i x_i u\otimes y_i v
> $$
> is defined on $V\otimes V$ and commutes with the diagonal action [S9, printed p. 25, PDF p. 48].

> [!warning] Source issue — the scope of the analogy
> The last sentence of Exercise 2.7 fails for arbitrary changes of dual bases under the finiteness condition of Proposition 2.8 alone. Both choices in the counterexample below satisfy that condition. A valid version allows arbitrary changes in finite dimension, or in any dimension if each vector is killed by all but finitely many members of the first basis. The latter hypothesis is sufficient for just one initial pair of dual bases.

## Hints

> [!hint]- Hint 1
> For a fixed $v$, first express $xv$ using only the positive root spaces that act on $v$. Which vectors in $\mathfrak n_-$ represent the coordinate functionals of this expression?

> [!hint]- Hint 2
> For any pair of dual algebraic bases, each fixed $b\in\mathfrak n_-$ has the finite expansion $b=\sum_i B(x_i,b)y_i$. Apply this to the finitely many representing vectors before summing over $i$.

> [!hint]- Hint 3
> For $\Omega_2$, finite intersection of two supports allows both supports to be infinite. Try a direct sum of hyperbolic planes and change one vector of each plane by the difference of its two neighbors in the other family. Check the first index separately.

## Solution

> [!success]- Solution
> ### Approach
> Expand the action on a fixed vector as a finite sum of coordinate functionals. Duality then reconstructs the vectors representing those functionals in any other basis. For the tensor operator, test the weaker condition on pairs of supports using a change of basis that mixes neighboring planes.
>
> ### Proof
> **The ordered product on a restricted module.** Write $B$ for the fixed form, with $B(x_i,y_j)=\delta_{ij}$. All bases are Hamel bases, so each vector has a finite expansion. For $x\in\mathfrak g_\alpha$, $y\in\mathfrak g_\beta$, invariance gives
> $$
> (\alpha(h)+\beta(h))B(x,y)=B([h,x],y)+B(x,[h,y])=0
> $$
> for all $h\in\mathfrak h$. Thus only opposite spaces can pair. Even for the more general form in the question, existence of the two dual bases makes the pairing between the two halves nondegenerate on both sides. Orthogonality then gives a nondegenerate pairing on each finite pair of opposite root spaces.
>
> Choose root space bases $a_j$ and their opposite duals $b_j$, indexed together over all positive roots. For $v\in V$ let $F$ consist of the basis indices in the positive root spaces acting nontrivially on $v$. Restrictedness and finite multiplicities make $F$ finite. Thus
> $$
> xv=\sum_{j\in F}B(x,b_j)a_jv\qquad(x\in\mathfrak n_+).
> $$
> Now take any dual bases $x_i,y_i$ as in the question. Each $b_j$ has the expansion
> $$
> b_j=\sum_i B(x_i,b_j)y_i,
> $$
> since pairing with $x_i$ extracts the corresponding coefficient. The union of the supports of these expansions for $j\in F$ is finite. Outside it $x_i v=0$, even if the $x_i$ mix different roots. We may therefore interchange the finite sums to obtain
> $$
> 2\sum_i y_i x_i v
> =2\sum_{j\in F}\left(\sum_i B(x_i,b_j)y_i\right)a_jv
> =2\sum_{j\in F} b_j a_jv.
> $$
> This agrees with the root space formula for every $v$ and proves the first assertion.
>
> **A sufficient condition for the tensor operator.** Suppose $a_j,b_j$ are dual bases of $\mathfrak g$ such that for each $u$ the set $F_u=\{j:a_j u\ne0\}$ is finite. The same expansions work on all of $\mathfrak g$. They show that $x_i u=0$ outside a finite set for any dual bases $x_i,y_i$, and give
> $$
> \sum_i x_i u\otimes y_i v
> =\sum_{j\in F_u}a_j u\otimes\left(\sum_i B(x_i,b_j)y_i\right)v
> =\sum_{j\in F_u}a_j u\otimes b_j v.
> $$
> Simple tensors span $V\otimes V$, so the operators agree. This includes finite-dimensional $\mathfrak g$. Another valid case is a change within fixed finite blocks of paired basis indices when both choices satisfy Proposition 2.8's finiteness hypothesis. The finite calculation gives equality in each block, and only finitely many blocks contribute to either sum on a given simple tensor.
>
> **Counterexample under the printed finiteness hypothesis alone.** Let
> $$
> \mathfrak a=\bigoplus_{n\ge0}(\mathbb C e_n\oplus\mathbb C f_n)
> $$
> be abelian with the symmetric form $B(e_n,f_m)=\delta_{nm}$ and $B(e_n,e_m)=B(f_n,f_m)=0$. Pairing with the opposite family detects every coefficient, and invariance follows from the zero bracket. On $V=\mathbb C$ let every $e_n$ act by $1$ and every $f_n$ by $0$. These scalars commute, so this defines a module. List the first basis in pairs $(e_n,f_n)$ and the dual basis in pairs $(f_n,e_n)$. Each term of $\Omega_2$ vanishes.
>
> Put $e_{-1}=0$ and replace $f_n$ by
> $$
> f'_n=f_n+e_{n+1}-e_{n-1}.
> $$
> This change is invertible by subtracting the same difference. We still have $B(e_n,f'_m)=\delta_{nm}$, and with negative-index deltas taken as zero,
> $$
> B(f'_n,f'_m)
> =\delta_{n,m+1}-\delta_{n,m-1}+\delta_{n+1,m}-\delta_{n-1,m}=0.
> $$
> Thus $(e_n,f'_n)$ and $(f'_n,e_n)$ are again dual bases. Only $f'_0$ acts nontrivially among the $f'_n$, and it acts by $1$. The two terms at $n=0$ now give
> $$
> \Omega'_2(1\otimes1)=2(1\otimes1),\qquad \Omega_2(1\otimes1)=0.
> $$
> Both sums are finite on every simple tensor. Both operators commute with the diagonal action since they are scalars. Proposition 2.8 concerns a fixed choice of bases, so these different answers are consistent with its conclusion.

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Restricted modules and the generalized Casimir|Restricted Modules and the Generalized Casimir]]
- [[04 - Linear Algebra and Modules/Concepts/Casimir Tensors and Invariant Elements|Casimir Tensors and Invariant Elements]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Dual Basis|Dual Basis]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum#Infinite Direct Sums|Infinite Direct Sums]]
- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product]]
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Triangular Decomposition|Kac-Moody Algebras — Triangular Decomposition]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA483 - Basis Independence of Casimir Tensors|LA483]] — The finite-dimensional Casimir tensor represents the identity, and its image under ordered multiplication gives the finite version of the first assertion.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA714 - The Equivariant Isomorphism from the Dual Tensor Product to Hom|LA714]] — The inverse tensor-to-map correspondence uses the same reconstruction by dual coordinates, with finiteness guaranteed by dimension.
- [[06 - Representation Theory/Exercises/Exercise Rep122 - Invariant Trace Forms and Casimir Elements|Rep122]] — The trace pairing illustrates the separate requirement that the chosen form actually admit dual bases.
- [[06 - Representation Theory/Exercises/Exercise Rep268 - The Finite Casimir and the Half Sum of Positive Roots|Rep268]] — Reordering the finite Casimir product accounts for the Cartan correction in the generalized operator.

## Notes

- **Proof status.** The restricted-module argument, sufficient conditions and counterexample are independent derivations. The source gives the two operator definitions and asks for basis independence [S9, §2.10, Exercise 2.7, printed p. 27, PDF p. 50].
- **Algebraic scope.** Every element of an algebraic tensor product is a finite sum of simple tensors. Contraction therefore produces a finite-rank map. The infinite-dimensional identity cannot be represented this way, which is why the argument evaluates the sums on individual vectors.
- **Finite check.** Direct evaluation of the shift formula for the first $100$ indices, retaining $e_{100}$ in the image of $f_{99}$, confirmed all pairwise cancellations and the single nonzero action among these modified vectors. Truncating the shift at the last tested index would introduce a spurious boundary term.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 2|Kac Chapter 2]]
