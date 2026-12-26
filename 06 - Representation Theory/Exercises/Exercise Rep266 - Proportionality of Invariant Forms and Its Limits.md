---
title: "Exercise Rep266: Proportionality of Invariant Forms and Its Limits"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - kac-moody-algebras
  - invariant-forms
  - central-extensions
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 2, Section 2.10, Exercise 2.5, printed p. 27, PDF p. 50"
source_refs:
  - "S9/ch-2/sec-10/ex-5"
created: 2026-12-26
---

# Exercise Rep266: Proportionality of Invariant Forms and Its Limits

## Problem Statement

> [!question] Original Exercise 2.5
> Let $(\,.\mid.\,)_1$ and $(\,.\mid.\,)_2$ be two nondegenerate symmetric invariant bilinear forms on $\mathfrak g(A)$ and assume that $A$ is indecomposable. Show that there exists an automorphism $\phi$ of $\mathfrak g(A)$ which leaves $\mathfrak g'(A)$ pointwise fixed and preserves $\mathfrak h$, such that the bilinear forms $(x\mid y)_1$ and $(\phi(x)\mid\phi(y))_2$ are proportional. Show that any two invariant bilinear forms on $\mathfrak g'(A)$ are proportional.

> [!warning] Source issue — invariance on the derived algebra
> The first assertion holds. The last sentence holds for **restrictions of invariant forms on the full algebra**. If it quantifies over forms invariant only under $\mathfrak g'(A)$, it is false, even for symmetric forms. Both readings are treated below.

> [!info] Root spaces
> For the realization of a complex $n\times n$ matrix $A$ of rank $\ell$, the $h_i$ are independent, the $\alpha_i$ are independent, $\alpha_j(h_i)=a_{ij}$ and $\dim\mathfrak h=2n-\ell$. The relations include $[e_i,f_j]=\delta_{ij}h_i$, $[h,e_i]=\alpha_i(h)e_i$ and $[h,f_i]=-\alpha_i(h)f_i$ [S9, §§1.1–1.2, (1.1.1)–(1.1.3), (1.2.1), printed pp. 1, 3, PDF pp. 24, 26].
>
> The algebra is the direct sum of its weight spaces for $[h,x]=\alpha(h)x$. The zero space is $\mathfrak h$ and the spaces for $\pm\alpha_i$ are the lines $\mathbb C e_i,\mathbb C f_i$, respectively [S9, §1.3, (1.3.1)–(1.3.3), printed pp. 6–7, PDF pp. 29–30].

> [!info] Derived algebra, center and a test case
> Write $\mathfrak g=\mathfrak g(A)$, $\mathfrak g'=[\mathfrak g,\mathfrak g]$ and $\mathfrak h'=\sum_i\mathbb C h_i$. Indecomposability excludes a nontrivial block direct sum under simultaneous permutation of rows and columns [S9, §1.1, printed p. 2, PDF p. 25]. The $e_i,f_i$ generate $\mathfrak g'$, which consists of $\mathfrak h'$ and all nonzero root spaces. The center $\mathfrak c=\bigcap_i\ker\alpha_i$ lies in $\mathfrak h'$ and has dimension $n-\ell$ [S9, §1.3, printed p. 6, PDF p. 29 and §1.6, Proposition 1.6, printed p. 11, PDF p. 34].
>
> For $A=(0)$, §2.9 gives the basis $e,f,c,d$ with $[e,f]=c$, $[d,e]=e$, $[d,f]=-f$ and $c$ central. A nondegenerate symmetric invariant form pairs $e$ with $f$ and $c$ with $d$ with value one and has all other basic pairings zero up to symmetry [S9, printed p. 26, PDF p. 49].

> [!info] Input for the optional affine example
> The auxiliary algebra $\widetilde{\mathfrak g}(A)$ with the above relations and abelian $\mathfrak h$ has a maximal ideal $\mathfrak r$ disjoint from $\mathfrak h$. It splits as a sum of ideals in the negative and positive halves. The quotient is $\mathfrak g(A)$ [S9, §1.2, Theorem 1.2(e), (1.2.3), printed p. 4, PDF p. 27 and §1.3, printed p. 6, PDF p. 29].

## Hints

> [!hint]- Hint 1
> For any invariant form $F$ compare $F(h_i,h_j)$ evaluated by expanding $h_i$ and by expanding $h_j$. Propagate the resulting scale along nonzero edges.

> [!hint]- Hint 2
> After rescaling, only a symmetric form on a complement of $\mathfrak h'$ remains to be matched. The center pairs perfectly with that complement.

> [!hint]- Hint 3
> For the last sentence test forms pulled back from the abelianization of the three-dimensional Heisenberg algebra.

## Solution

> [!success]- Solution
> ### Approach
> First determine every pairing involving the derived algebra from the simple root pairings. Then use a linear map into the center to adjust the residual Cartan pairing. Test the scope of the last assertion by removing the extra Cartan directions.
>
> ### Proof
> **Restrictions of full invariant forms.** Put $F_1=(\,.\mid.\,)_1$ and $F_2=(\,.\mid.\,)_2$. For any invariant bilinear form $F$ on $\mathfrak g$, even if degenerate or nonsymmetric, set $s_i(F)=F(e_i,f_i)$. Invariance gives
> $$
> F(h_i,h)=F(e_i,[f_i,h])=s_i(F)\alpha_i(h)
> =F([h,e_i],f_i)=F(h,h_i).
> $$
> In particular $s_i(F)a_{ji}=s_j(F)a_{ij}$. Also $F(\mathfrak g_\alpha,\mathfrak g_\beta)=0$ unless $\alpha+\beta=0$, by moving a Cartan adjoint across the pairing. Thus $s_i(F_2)\ne0$ for every $i$ by nondegeneracy and the simple root lines. The zero pattern of $A$ is symmetric, and the graph on distinct indices with $a_{ij}\ne0$ is connected. Otherwise the components would give a block decomposition.
>
> Along each edge, $s_i(F)/s_i(F_2)=s_j(F)/s_j(F_2)$. Denote their common value by $\lambda$, using the sole ratio if $n=1$. The difference $G=F-\lambda F_2$ vanishes on $\mathfrak h'\times\mathfrak h$ and in reverse order. For $x,y$ of opposite nonzero weights $\alpha,-\alpha$, their bracket belongs to $\mathfrak h\cap\mathfrak g'=\mathfrak h'$. Taking $\alpha(h)\ne0$ gives
> $$
> \alpha(h)G(x,y)=G(h,[x,y])=0.
> $$
> All other non-Cartan pairings vanish by orthogonality. Hence $G$ vanishes whenever either entry belongs to $\mathfrak g'$. This proves the corrected restriction assertion, including the possibility of a zero restriction.
>
> **Matching the full forms.** Take $F=F_1$, so $\lambda\ne0$, and write $B=\lambda F_2$, $G=F_1-B$. Choose a complement $U$ of $\mathfrak h'$ in $\mathfrak h$. Then $\mathfrak g=\mathfrak g'\oplus U$ as vector spaces. Invariance gives $B(\mathfrak c,\mathfrak g')=0$ since $B(z,[x,y])=B([z,x],y)=0$ for central $z$. The pairing of $\mathfrak c$ with $U$ is perfect by nondegeneracy and $\dim\mathfrak c=\dim U=n-\ell$. Define $T:U\to\mathfrak c$ by
> $$
> B(Tu,v)=\tfrac12 G(u,v)\qquad(u,v\in U)
> $$
> and extend it by zero on $\mathfrak g'$. Since $\mathfrak c\subseteq\mathfrak g'$, $T^2=0$. Thus $\phi=1+T$ has inverse $1-T$. Its added terms are central and it fixes all brackets, so $[\phi x,\phi y]=[x,y]=\phi[x,y]$. It preserves $\mathfrak h$ and fixes $\mathfrak g'$ pointwise. On $U\times U$ the two cross terms add to $G(u,v)$ by symmetry, and $B(Tu,Tv)=0$. Pairings involving $\mathfrak g'$ are unchanged. We obtain
> $$
> F_1(x,y)=\lambda F_2(\phi x,\phi y).
> $$
>
> **Counterexample to unrestricted proportionality.** The one-by-one zero matrix is indecomposable. Its full algebra has the form in the background, so the initial hypotheses hold, for example with $F_1=F_2$ equal to that form. Its derived algebra is spanned by $e,f,c$, with commutator space $\mathbb C c$. On this derived algebra take the symmetric forms $P,Q$ whose sole nonzero entries in this basis are respectively $P(e,e)=1$ and $Q(f,f)=1$. Both vanish on every bracket in either slot and hence are invariant. They are linearly independent. Invariance under the missing $d$ would require $2P(e,e)=0$, which fails.
>
> **The obstruction persists for a generalized Cartan matrix.** Here is an independent check with $A$ having diagonal $2$ and off-diagonal $-2$. It is indecomposable and symmetric, so Theorem 2.2 supplies the full form [S9, §2.2, printed p. 17, PDF p. 40]. Put $L=\mathfrak{sl}_2(\mathbb C)\otimes\mathbb C[t,t^{-1}]$, $[D,xt^m]=mxt^m$, and use $E=E_{12},F=E_{21},H=[E,F]$. Index the two nodes by $0,1$. In the realization take $h_0,h_1,d$ as basis with $\alpha_j(d)=\delta_{j0}$. These values and the matrix give independent roots and dimension $3=4-\operatorname{rank}A$. Send
> $$
> (e_0,f_0,h_0)\mapsto(Ft,Et^{-1},-H),\qquad
> (e_1,f_1,h_1)\mapsto(E,F,H),\qquad d\mapsto D.
> $$
> The brackets $[H,E]=2E$, $[H,F]=-2F$ and $[E,F]=H$ verify the relations, including vanishing mixed brackets. This maps the auxiliary algebra onto $L\rtimes\mathbb C D$. Indeed the degree-zero copy of $\mathfrak{sl}_2$ generates the full degree $1$ and $-1$ components from the displayed vectors under brackets, and $[L_i,L_j]=L_{i+j}$ then gives every component.
>
> The image of $\mathfrak r$ is an ideal contained in $L$ by its positive and negative decomposition. Stability under $D$ makes it graded by interpolation on the finite degrees of each vector. Its degree-zero component lies in $\mathbb C E+\mathbb C F$, because positive words of degree zero use only $e_1$ and negative ones use only $f_1$. A nonzero graded ideal of $L$ would contain an entire component by simplicity of the adjoint $\mathfrak{sl}_2$-module and then all components by bracketing. Since the image misses $H$, it is zero. Therefore $\mathfrak g'$ surjects onto $L$.
>
> For $r=0,1$ the forms
> $$
> B_r(xt^m,yt^n)=\delta_{m+n,r}\operatorname{tr}(xy)
> $$
> are symmetric and invariant by cyclicity of trace and addition of degrees. They are independent by testing $E$ against $F$ and $Ft$. Their pullbacks remain independent by surjectivity. The degree derivation excludes $B_1$ from the restrictions of full invariant forms.

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Invariant forms and symmetrization|Invariant Forms and Symmetrization]]
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Full algebra, derived algebra and central quotient|The Derived Algebra and Its Center]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Affine Lie Algebras#Loop Algebra|Loop Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA726 - The Cycle Criterion for Symmetrizable Matrices|LA726]] — Connectedness makes all componentwise diagonal ratios equal.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA727 - Recovering a Symmetrizer and an Isotropic Complement|LA727]] — The perfect pairing of the complement with the center supplies the linear correction in both arguments.
- [[06 - Representation Theory/Exercises/Exercise Rep264 - Uniqueness of the Invariant Form from Its Cartan Restriction|Rep264]] — An invariant form on the full algebra is determined by its Cartan restriction.
- [[06 - Representation Theory/Exercises/Exercise Rep207 - Maximal Commutative Subalgebras of the Heisenberg Algebra|Rep207]] — The derived algebra in the smallest counterexample is the three-dimensional Heisenberg algebra studied there.
- [[06 - Representation Theory/Exercises/Exercise Rep263 - Graded Simplicity and the Central Quotient of the Derived Algebra|Rep263]] — The loop example uses the same distinction between graded ideals and arbitrary ideals.

## Notes

- **Proof status.** The automorphism, corrected statement and both counterexamples are independent derivations. The second example uses only the auxiliary presentation and the simplicity of $\mathfrak{sl}_2$, without invoking the affine classification.
- When $\det A\ne0$, $\mathfrak g'=\mathfrak g$, so the last sentence holds literally under the given hypotheses. For singular $A$, requiring the forms to extend invariantly to the full algebra suffices.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 2|Kac Chapter 2]]
