---
title: "Exercise Rep241: Orthogonality of Matrix Entries of Inequivalent Irreducibles"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - compact-groups
  - matrix-coefficients
  - schurs-lemma
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 12, Section 12.7, Exercise 5, printed p. 372, PDF p. 376"
source_refs:
  - "S10/ch-12/sec-7/ex-5"
created: 2026-12-26
---

# Exercise Rep241: Orthogonality of Matrix Entries of Inequivalent Irreducibles

## Problem Statement

> [!question] Original Chapter 12, Exercise 5
> Suppose $f(x):=\operatorname{trace}(\Pi(x)A)$ and $g(x):=\operatorname{trace}(\Sigma(x)B)$ are matrix entries for nonisomorphic, irreducible representations $\Pi$ and $\Sigma$ of $K$ (Definition 12.19). Show that $f$ and $g$ are orthogonal:
> $$
> \int_K\overline{f(x)}g(x)\,dx=0.
> $$

> [!info] Matrix entries, characters and the hint
> Hall assumes $K$ is a connected compact matrix Lie group and its representations are finite dimensional over $\mathbb C$ [S10, Chapter 12 opening and §12.1, printed p. 345, PDF p. 349]. Write $V,W$ for the spaces of $\Pi,\Sigma$, respectively. The volume form $dx$ on $K$ is left invariant and has total mass one.
>
> Definition 12.19 calls $(\Pi(x))_{jk}$ a matrix entry and extends the term to arbitrary linear combinations. The coefficient of $(\Pi(x))_{jk}$ in $\operatorname{tr}(\Pi(x)A)$ is $A_{kj}$, since
> $$
> \operatorname{tr}(\Pi(x)A)=\sum_{j,k}(\Pi(x))_{jk}A_{kj}.
> $$
> Thus $A\in\operatorname{End}(V)$ and $B\in\operatorname{End}(W)$ are arbitrary fixed operators. A character is the special case with the identity operator [S10, §12.3, Definition 12.19, (12.9)–(12.10) and following discussion, printed p. 357, PDF p. 361].
>
> Theorem 12.15 says that with $A=I_V$ and $B=I_W$ the integral is $1$ for isomorphic irreducibles and $0$ otherwise. Its proof takes the trace of the average of the dual tensor product action. Lemma 12.16 identifies an averaged representation as a projection onto its fixed space, and Lemma 12.17 gives $\operatorname{tr}(S\otimes T)=\operatorname{tr}(S)\operatorname{tr}(T)$ [S10, §12.3, printed pp. 354–356, PDF pp. 358–360, especially (12.7)–(12.8)].

> [!info] Notation for the dual
> We write $\Pi^\vee(x)=(\Pi(x)^{-1})^{\mathrm{tr}}$ on the linear dual $V^*$. Hall denotes this representation by $\Pi^*$ in Definition 4.21 and by $\Pi^{\mathrm{tr}}$ in the proof of Theorem 12.15 [S10, §4.3.3, (4.9), printed p. 90, PDF p. 101 and §12.3, printed pp. 355–356, PDF pp. 359–360]. Below $S^{\mathrm{tr}}$ denotes the algebraic transpose of an operator and $S^*$ denotes its Hermitian adjoint.

## Hints

> [!hint]- Printed hint
> Imitate the proof of Theorem 12.15.

> [!hint]- Hint 1
> Choose a $\Pi$-invariant Hermitian inner product on $V$. Take the adjoint of the whole product $\Pi(x)A$ before passing to its transpose.

> [!hint]- Hint 2
> Express $\overline{f(x)}g(x)$ as the trace of $(\Pi^\vee(x)\otimes\Sigma(x))C$ for a fixed operator $C$. Which factor can be taken outside the integral?

> [!hint]- Hint 3
> Identify the fixed tensors in $V^*\otimes W$ with the intertwining maps $V\to W$. Determine the entire averaging operator before taking its trace.

## Solution

> [!success]- Solution
> ### Approach
> Keep the extra operators $A,B$ in Hall's tensor product argument. They give a fixed factor inside the trace. The average of the representation itself vanishes because a nonzero fixed tensor would give an isomorphism between the two irreducibles.
>
> ### Proof
> **An invariant inner product.** Start with any positive definite Hermitian inner product on $V$ and set
> $$
> \langle v,w\rangle_K
> =\int_K\langle\Pi(y^{-1})v,\Pi(y^{-1})w\rangle_0\,dy.
> $$
> The integrand is continuous on compact $K$. For $v=w\ne0$ it is strictly positive everywhere because each $\Pi(y^{-1})$ is invertible. Thus the average is positive definite, and integration preserves Hermitian symmetry and sesquilinearity. Replacing $v,w$ by $\Pi(z)v,\Pi(z)w$ inserts $\Pi(y^{-1}z)$ in both slots. The substitution $y=zu$ reduces this to $\Pi(u^{-1})$ by left invariance. Hence $\Pi(z)^*=\Pi(z)^{-1}$ for this inner product. This is the left-invariant version of the averaging construction in the proof of Theorem 4.28 [S10, §4.4, printed pp. 92–94, PDF pp. 103–105].
>
> **The conjugated factor.** In an orthonormal basis for this inner product the adjoint is conjugate transpose, so $\overline{\operatorname{tr}(S)}=\operatorname{tr}(S^*)$. In the dual basis the algebraic transpose has the same trace as $S$ and reverses products. Consequently
> $$
> \begin{aligned}
> \overline{f(x)}
> &=\operatorname{tr}\bigl((\Pi(x)A)^*\bigr)\\
> &=\operatorname{tr}\bigl(A^*\Pi(x)^{-1}\bigr)\\
> &=\operatorname{tr}\bigl(\Pi^\vee(x)(A^*)^{\mathrm{tr}}\bigr).
> \end{aligned}
> $$
> On $V^*\otimes W$ put
> $$
> R(x)=\Pi^\vee(x)\otimes\Sigma(x),\qquad C=(A^*)^{\mathrm{tr}}\otimes B.
> $$
> The tensor action multiplies operators factor by factor. Lemma 12.17 therefore gives $\overline{f(x)}g(x)=\operatorname{tr}(R(x)C)$. Integrating the finitely many entries yields
> $$
> \int_K\overline{f(x)}g(x)\,dx=\operatorname{tr}(PC),
> \qquad P=\int_K R(x)\,dx.
> $$
>
> **Why the average is zero.** For $z\in K$, left invariance gives $R(z)P=\int_K R(zx)\,dx=P$. On a fixed tensor $t$, normalization gives $Pt=t$. Thus $\operatorname{im}P=(V^*\otimes W)^K$, as in Lemma 12.16.
>
> By [[04 - Linear Algebra and Modules/Exercises/Exercise LA714 - The Equivariant Isomorphism from the Dual Tensor Product to Hom|LA714]], the map $\xi\otimes w\mapsto(v\mapsto\xi(v)w)$ identifies $R(x)$ with $T\mapsto\Sigma(x)T\Pi(x)^{-1}$ on $\operatorname{Hom}(V,W)$. By [[06 - Representation Theory/Exercises/Exercise Rep240 - Intertwiners as Fixed Points in Hom|Rep240]], the fixed maps satisfy $T\Pi(x)=\Sigma(x)T$ for all $x$. These are the two assertions assigned to Exercises 4 and 3 [S10, §12.7, printed pp. 371–372, PDF pp. 375–376].
>
> Such a map has invariant kernel and image. Indeed $Tv=0$ implies $T\Pi(x)v=0$, and $\Sigma(x)Tv=T\Pi(x)v$ belongs to the image. If $T\ne0$, irreducibility forces $\ker T=0$ and $\operatorname{im}T=W$, making $T$ an isomorphism. This is Schur's lemma, Theorem 4.29(1) [S10, §4.5, printed pp. 94–95, PDF pp. 105–106]. The representations are nonisomorphic, so every fixed tensor is zero. It follows that $P=0$, and therefore $\operatorname{tr}(PC)=0$ as required.

## Related Concepts

- [[06 - Representation Theory/Concepts/Characters#Compact Groups and Matrix Entries|Matrix Entries of Compact Groups]]
- [[06 - Representation Theory/Concepts/Lie Groups#Representations|Representations of Lie Groups]]
- [[06 - Representation Theory/Concepts/Representation Theory#Irreducibility|Irreducibility]]
- [[06 - Representation Theory/Concepts/Representation Theory#Morphisms|Intertwining Operators]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms#Transpose and Conjugate Transpose|Transpose and Conjugate Transpose]]
- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product]]
- [[06 - Representation Theory/Concepts/Representation Theory#Haar Averaging|Haar Averaging]]
- [[06 - Representation Theory/Concepts/Characters#Matrix coefficient orthogonality|Matrix Coefficient Orthogonality]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep53 - Averaging an Invariant Hermitian Form|Rep53]] — Artin constructs an invariant Hermitian form by a finite sum in place of the integral used here.
- [[06 - Representation Theory/Exercises/Exercise Rep89 - Averaging an Endomorphism of the Standard S3 Representation|Rep89]] — Averaging within a single irreducible representation can leave a nonzero scalar endomorphism.
- [[06 - Representation Theory/Exercises/Exercise Rep240 - Intertwiners as Fixed Points in Hom|Rep240]] — The fixed-point condition on maps is the intertwining equation used in Schur's lemma.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA714 - The Equivariant Isomorphism from the Dual Tensor Product to Hom|LA714]] — The rank-one formula transports invariance of tensors to invariance of linear maps.

## Notes

- **Source and proof.** Hall gives the hint. The argument independently adapts the proof of Theorem 12.15 and keeps the factor $C$ inside the trace. The Peter–Weyl discussion following Definition 12.19 explicitly cites this exercise for orthogonality [S10, printed p. 357, PDF p. 361], so it cannot serve as a proof here.
- **Scope.** Arbitrary matrix entries need not be class functions. The vanishing of $P$ works for every $A,B$, even when these operators do not commute with the representations. For equivalent representations the integral need not vanish, as the two identical trivial characters already show.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 12|Hall Chapter 12]]
