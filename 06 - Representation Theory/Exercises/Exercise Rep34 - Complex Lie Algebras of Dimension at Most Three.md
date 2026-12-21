---
title: "Exercise Rep34: Complex Lie Algebras of Dimension at Most Three"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - classification
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 6, Ex. 6.10, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep34: Complex Lie Algebras of Dimension at Most Three

## Problem Statement

> [!question] Exercise 6.10
> Classify complex Lie algebras of dimension $\le3$.

> [!info] Background from Artin and Lang
> Artin defines a Lie bracket by bilinearity, skew-symmetry and the Jacobi identity, with $[A,B]=AB-BA$ as the matrix example. Definition 9.6.7 uses real scalars. Exercise 6.10 explicitly asks for complex scalars, so the bracket is complex-bilinear and the isomorphisms are complex-linear [S1, §9.6, (9.6.5)–(9.6.6) and Definition 9.6.7, printed pp. 276–277, PDF pp. 288–289].
>
> Lang asks the reader to show that $L_x(y)=[x,y]$ is a derivation and that $L_{[x,y]}=[L_x,L_y]$ [S2, Ch. XIII, Ex. 29(b)–(c), printed p. 548, PDF p. 563]. We write $L_x=\operatorname{ad}_x$ and derive both facts below.

## Hints

> [!hint]- Hint 1
> The span $R$ of all brackets is preserved by every isomorphism. In two dimensions, how many brackets of basis vectors can be independent? In three dimensions, sort the cases by $\dim R$.

> [!hint]- Hint 2
> If $R=\mathbb Cz$, look for a second vector commuting with $z$. If $\dim R=2$, try a basis $[u,v]=v$ of a hypothetical nonabelian $R$ and apply Jacobi to $x,u,v$ with $x$ outside $R$.

> [!hint]- Hint 3
> For an abelian ideal $V$ of codimension one, record the action of a complementary vector $x$ on $V$. What happens when you replace $x$ by $ax+w$ with $a\ne0$ and $w\in V$? When $V\ne R$, use the centrality of $R$ to distinguish the rank-one cases.

> [!hint]- Hint 4
> If $R=\mathfrak g$ in dimension three, the three pairwise brackets of any basis form another basis. Show that $\ker\operatorname{ad}_x=\mathbb Cx$ for $x\ne0$ and that every adjoint operator has trace zero. To find a nonzero eigenvalue, consider whether $x$ belongs to $\operatorname{im}\operatorname{ad}_x$.

## Solution

> [!success]- Solution
> ### Approach
> Split by the dimension of the derived ideal, reducing the nonperfect three-dimensional cases to similarity up to scale and constructing an $\mathfrak{sl}_2$ basis in the perfect case.
>
> ### Proof
> **Dimensions zero through two.** In dimensions zero and one the bracket vanishes. In dimension two, choose a basis $p,q$. If $v=[p,q]=0$, the algebra is abelian. Otherwise choose $u$ independent of $v$. Bilinearity and skew-symmetry give $[u,v]=\det(u,v)v$, with the determinant taken in the basis $p,q$. It is nonzero, so rescaling $u$ gives the unique nonabelian type $[u,v]=v$. This bracket satisfies Jacobi because the cyclic Jacobi sum is alternating and trilinear in a two-dimensional space.
>
> **The three-dimensional list.** For a two-dimensional space $V$ and an endomorphism $D$ of $V$, define
>
> $$
> \mathfrak g_D=\mathbb Cx\oplus V,\qquad [x,v]=Dv,\qquad [V,V]=0.
> $$
>
> Extend the bracket by bilinearity and skew-symmetry. Jacobi holds since on a basis $x,u,v$ with $u,v\in V$ each term vanishes. Write $R=[\mathfrak g,\mathfrak g]$ for the span of all brackets. In this model $R=DV$. The table uses $J_2(t)=\begin{pmatrix}t&1\\0&t\end{pmatrix}$.
>
> | $\dim R$ | Isomorphism classes | Distinguishing data |
> | --- | --- | --- |
> | $0$ | $\mathfrak g_0=\mathbb C^3$ | Abelian |
> | $1$ | $\mathfrak g_{J_2(0)}$ (Heisenberg) | $R$ is central |
> | $1$ | $\mathfrak g_{\operatorname{diag}(1,0)}$ | $[x,u]=u$ with the third basis vector central |
> | $2$ | $\mathfrak g_{\operatorname{diag}(1,\lambda)}$ | $\lambda\in\mathbb C^\times$, with $\lambda$ and $\lambda^{-1}$ identified |
> | $2$ | $\mathfrak g_{J_2(1)}$ | The action has only one eigenline |
> | $3$ | $\mathfrak{sl}_2(\mathbb C)$ | $R=\mathfrak g$ |
>
> We prove both that this list is exhaustive and that the indicated parameter identification is the only repetition.
>
> **1. Finding an abelian plane when $\dim R<3$.** Jacobi gives the derivation rule
>
> $$
> [x,[u,v]]=\bigl[ [x,u],v\bigr]+[u,[x,v]].
> $$
>
> Thus $R$ is an ideal. Moving the last term to the left also gives $[\operatorname{ad}_x,\operatorname{ad}_u]=\operatorname{ad}_{[x,u]}$ on every $v$. Every isomorphism carries $R$ onto the derived ideal of the target.
>
> If $R=0$, any plane works. If $R=\mathbb Cz$, write $[t,z]=\ell(t)z$ for a linear functional $\ell$ on $\mathfrak g$. Since $\ell(z)=0$ and $\dim\ker\ell\ge2$, choose $y\in\ker\ell$ independent of $z$. Then $V=\operatorname{span}(y,z)$ is abelian. It is an ideal because every bracket belongs to $R\subset V$.
>
> Suppose $\dim R=2$. If $R$ were nonabelian, the two-dimensional result would give a basis $u,v$ of $R$ with $[u,v]=v$. Choose $x\notin R$ and write $[x,u]=au+bv$ and $[x,v]=cu+dv$. The derivation rule gives
>
> $$
> cu+dv=[x,[u,v]]=[au+bv,v]+[u,cu+dv]=(a+d)v.
> $$
>
> Hence $a=c=0$. All three basis brackets would lie in $\mathbb Cv$, contradicting $\dim R=2$. Thus $V=R$ is abelian.
>
> In each case choose $x\notin V$. The entire bracket is determined by $D=\operatorname{ad}_x|_V$, so we have obtained $\mathfrak g_D$. Since $[V,V]=0$, the rule $(t+V)\cdot v=[t,v]$ is independent of the lift $t$. The adjoint identity above makes this a representation of the one-dimensional Lie algebra $\mathfrak g/V$ on $V$. Its generator $x+V$ acts by $D$.
>
> **2. Singular actions.** Rank zero gives the abelian algebra. For rank one, the line $R=DV$ is central exactly when $D^2=0$, since $[\mathfrak g_D,R]=D^2V$.
>
> - If $D^2=0$, take $v$ with $u=Dv\ne0$. Then $Du=0$, so $u,v$ are independent and $D=J_2(0)$ in that basis. The sole nonzero basic bracket up to sign is $[x,v]=u$.
> - If $D^2\ne0$, the restriction to $R$ is multiplication by some $\alpha\ne0$. Now $V=R\oplus\ker D$. Rescaling $x$ by $\alpha^{-1}$ gives $\operatorname{diag}(1,0)$.
>
> Centrality distinguishes these two algebras without requiring an isomorphism to preserve the chosen plane. Indeed, in the Heisenberg case the automorphism $x\mapsto v$, $v\mapsto x$, $u\mapsto-u$ preserves $[x,v]=u$ and sends $\operatorname{span}(u,v)$ to $\operatorname{span}(u,x)$.
>
> **3. Invertible actions.** Here $V=R$, so every isomorphism $F\colon\mathfrak g_D\to\mathfrak g_{D'}$ restricts to an invertible map $P\colon V\to V'$. On the one-dimensional quotient it induces a nonzero scalar, so $F(x)=ax'+w$ with $a\ne0$ and $w\in V'$. Thus
>
> $$
> PDv=F([x,v])=[ax'+w,Pv]=aD'Pv.
> $$
>
> Conversely, if $PD=aD'P$, then $F(x)=ax'$ and $F(v)=Pv$ define an isomorphism. They preserve the mixed brackets by this equation and both planes are abelian. Equivalently, $D'=a^{-1}PDP^{-1}$. This criterion also holds for singular matrices by Step 2, since rank and the vanishing of $D^2$ are preserved by similarity and nonzero scaling, and each singular case has just one normal form under these operations.
>
> For an invertible $D$ with an eigenbasis, let its eigenvalues be $\alpha,\beta$. Rescaling $x$ by $\alpha^{-1}$ gives $\operatorname{diag}(1,\lambda)$ with $\lambda=\beta/\alpha\ne0$. Similarity preserves the unordered eigenvalues and scaling multiplies both by the same factor. Hence the only possible ratios are $\lambda$ and $\lambda^{-1}$, and swapping the basis vectors and rescaling realizes the latter. In particular $\lambda=1$ gives $I_2$. The singular case $\operatorname{diag}(1,0)$ has already been counted.
>
> Otherwise take an eigenvector $u$ and complete it to a basis $u,v$. Write $Du=\alpha u$ and $Dv=bu+\beta v$. If $\beta\ne\alpha$, then $v+b(\beta-\alpha)^{-1}u$ is a second eigenvector. Thus $\beta=\alpha$ and $b\ne0$. Replacing $x$ by $\alpha^{-1}x$ and $u$ by $(b/\alpha)u$ gives $J_2(1)$. Its one-dimensional eigenspace distinguishes it from $I_2$ even after scaling.
>
> **4. The perfect case $R=\mathfrak g$.** For every basis $x,y,z$ the brackets $[x,y],[y,z],[z,x]$ span $\mathfrak g$, so they are independent. Any two independent vectors extend to a basis and therefore have nonzero bracket. It follows that $\ker\operatorname{ad}_x=\mathbb Cx$ whenever $x\ne0$. Also every $\operatorname{ad}_t$ has trace zero, since $t$ is a sum of brackets and the trace of each commutator is zero by $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.
>
> To find an adjoint operator with a nonzero eigenvalue, fix $x\ne0$ and put $A=\operatorname{ad}_x$. If $x\in\operatorname{im}A$, choose $y$ with $[x,y]=x$. Then $\operatorname{ad}_y(x)=-x$. Otherwise $\ker A\cap\operatorname{im}A=0$, so $A$ acts invertibly on its two-dimensional image. Its characteristic polynomial there has a root over $\mathbb C$, necessarily nonzero.
>
> Rescale the element just found to obtain $h$ with $\operatorname{ad}_h(e)=2e$ for some $e\ne0$. Since $\operatorname{ad}_h(h)=0$ and the trace vanishes, the third eigenvalue is $-2$. Choose an eigenvector $f$ for $-2$. The three distinct eigenvalues give a basis $h,e,f$. Now
>
> $$
> [h,[e,f]]=\bigl[ [h,e],f\bigr]+[e,[h,f]]=2[e,f]-2[e,f]=0.
> $$
>
> Thus $[e,f]\in\mathbb Ch$, and it is nonzero by independence of $e,f$. Rescale $f$ to make $[e,f]=h$. The traceless matrices $\operatorname{diag}(1,-1),E_{12},E_{21}$ form a basis of $\mathfrak{sl}_2(\mathbb C)$ with exactly these three commutators. Sending $h,e,f$ to them gives the desired isomorphism.
>
> This algebra is simple. A quotient by a nonzero proper ideal would still be spanned by its brackets, which is impossible in dimension one or two. The dimension of $R$ separates the four cases, and Steps 2 and 3 distinguish all classes within them. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Invariants Under Similarity|Invariants under similarity]]
- [[04 - Linear Algebra and Modules/Concepts/Jordan Canonical Form|Jordan Canonical Form]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep26 - Jacobi Identity in Dimension Two|Rep26]] — Alternation forces Jacobi in dimension two.
- [[06 - Representation Theory/Exercises/Exercise Rep118 - Inner Derivations and the Adjoint Lie Map|Rep118]] — Jacobi gives the derivation and adjoint identities used in the proof.
- [[06 - Representation Theory/Exercises/Exercise Rep169 - Real Lie Algebras in Dimensions One and Two|Rep169]] — Compare the real classification in dimensions one and two.
- [[06 - Representation Theory/Exercises/Exercise Rep173 - Distinct Real Forms of sl2|Rep173]] — The single complex simple algebra in dimension three has distinct real forms.

## Notes

- **What the scalar changes.** For a fixed group, Artin's change of basis conjugates all action matrices by the same matrix, and an isomorphism satisfies $T(gv)=gT(v)$ [S1, §10.1, (10.1.12) and (10.1.16), printed p. 293, PDF p. 305]. Lang expresses the same condition as linearity over the group algebra [S2, Ch. XVIII, §1, printed p. 664, PDF p. 679]. For a fixed operator the corresponding equation is $PD=D'P$ [S2, Ch. XIV, §2, Remark 2, printed p. 560, PDF p. 575]. Here the quotient generator can change as well. For example, $I_2$ and $2I_2$ have different eigenvalues, yet $x\mapsto x'/2$ and $v\mapsto v$ identify their Lie algebras.
- **Source issue.** Lang's Jordan form applies over an algebraically closed field [S2, Ch. XIV, §2, Corollary 2.5, printed p. 559, PDF p. 574]. The last sentence of Remark 1 on that page incorrectly requires distinct diagonal entries when the minimal polynomial has simple roots. A split square-free minimal polynomial implies diagonalizability. The matrix $I_2$ has minimal polynomial $t-1$ and two equal diagonal entries.
- **Provenance.** Artin states Exercise 6.10 at [S1, Ch. 9, §9.6, printed p. 286, PDF p. 298]. The classification and proof here are independent. We use that $\mathbb C$ has characteristic zero and that every complex quadratic has a root. No classification theorem for simple or solvable Lie algebras is assumed.
