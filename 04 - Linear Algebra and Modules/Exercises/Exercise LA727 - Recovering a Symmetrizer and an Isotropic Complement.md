---
title: "Exercise LA727: Recovering a Symmetrizer and an Isotropic Complement"
topic: linear-algebra
difficulty: advanced
status: not-started
tags:
  - exercise
  - linear-algebra
  - bilinear-forms
  - invariant-forms
  - kac-moody-algebras
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 2, Section 2.10, Exercise 2.3, printed p. 27, PDF p. 50"
source_refs:
  - "S9/ch-2/sec-10/ex-3"
created: 2026-12-26
---

# Exercise LA727: Recovering a Symmetrizer and an Isotropic Complement

## Problem Statement

> [!question] Original Exercise 2.3
> Let $(\,.\mid.\,)$ be a nondegenerate symmetric invariant bilinear form on $\mathfrak g(A)$. Show that the matrix $A$ is symmetrizable, that $(\,.\mid.\,)|_{\mathfrak h}$ is defined by (2.1.2 and 3) for some choice of $\mathfrak h''$, and that $(\,.\mid.\,)$ satisfies all the properties of Theorem 2.2.

> [!info] Root spaces
> For the realization of a complex $n\times n$ matrix $A$ of rank $\ell$, the $h_i$ are independent, the $\alpha_i$ are independent, $\alpha_j(h_i)=a_{ij}$ and $\dim\mathfrak h=2n-\ell$. The relations include $[e_i,f_j]=\delta_{ij}h_i$, $[h,e_i]=\alpha_i(h)e_i$ and $[h,f_i]=-\alpha_i(h)f_i$ [S9, §§1.1–1.2, (1.1.1)–(1.1.3), (1.2.1), printed pp. 1, 3, PDF pp. 24, 26].
>
> The algebra is the direct sum of its weight spaces for $[h,x]=\alpha(h)x$. The zero space is $\mathfrak h$ and the spaces for $\pm\alpha_i$ are the lines $\mathbb C e_i,\mathbb C f_i$, respectively [S9, §1.3, (1.3.1)–(1.3.3), printed pp. 6–7, PDF pp. 29–30].

> [!info] The Cartan form and Theorem 2.2
> Write $h_i=\alpha_i^\vee$, $\mathfrak h'=\sum_i\mathbb C h_i$ and choose a complement $\mathfrak h''$ in $\mathfrak h$. In §2.1 Kac fixes a decomposition $A=DB$ with $D=\operatorname{diag}(\epsilon_1,\ldots,\epsilon_n)$ invertible and $B$ symmetric. Equations (2.1.2) and (2.1.3) prescribe
> $$
> (h_i\mid h)=\epsilon_i\alpha_i(h)\quad(h\in\mathfrak h),\qquad
> (\mathfrak h''\mid\mathfrak h'')=0.
> $$
> Theorem 2.2(a)–(b) gives a nondegenerate symmetric complex bilinear form on $\mathfrak g(A)$ with the invariance identity $([x,y]\mid z)=(x\mid[y,z])$ and this nondegenerate Cartan restriction [S9, §§2.1–2.2, printed pp. 16–17, PDF pp. 39–40].
>
> For $\nu:\mathfrak h\to\mathfrak h^*$ given by $\nu(h)(k)=(h\mid k)$, Theorem 2.2(c)–(e) requires orthogonality of spaces whose weights do not sum to zero, nondegeneracy on $\mathfrak g_\alpha+\mathfrak g_{-\alpha}$ for nonzero roots, and $[x,y]=(x\mid y)\nu^{-1}(\alpha)$ for $x\in\mathfrak g_\alpha$, $y\in\mathfrak g_{-\alpha}$ [S9, printed p. 17, PDF p. 40]. These properties are to be deduced for the given form.

## Hints

> [!hint]- Printed hint
> Set $\epsilon_i=(e_i\mid f_i)$.

> [!hint]- Hint 1
> Use invariance with a Cartan element to isolate the only weight that can pair with a given weight. Then pair $[e_i,f_i]$ with $h_j$.

> [!hint]- Hint 2
> In $\mathfrak h$, show that $(\mathfrak h')^\perp$ is contained in $\mathfrak h'$. Pair it with a complement and use the inverse pairing to cancel half the Gram matrix of that complement.

## Solution

> [!success]- Solution
> ### Approach
> The simple root pairings give the row scaling. The orthogonal complement of the coroot span is its radical, so we can shift an arbitrary complement into an isotropic one by adding radical vectors.
>
> ### Proof
> Write $F(x,y)=(x\mid y)$. Invariance is (a). For $x,y$ of weights $\alpha,\beta$, invariance gives
> $$
> 0=F([h,x],y)+F(x,[h,y])=(\alpha+\beta)(h)F(x,y).
> $$
> If the sum is nonzero, choose $h$ separating it from zero. This proves (c). Nondegeneracy of the whole form now implies nondegeneracy on $\mathfrak h$ and between each pair of opposite weight spaces. Indeed, a vector in one space orthogonal to its opposite would be orthogonal to every summand. This proves (d), since each of the two nonzero opposite spaces is itself isotropic. In particular $\epsilon_i=F(e_i,f_i)\ne0$ by the one-dimensional simple root spaces.
>
> **The symmetrizer.** Invariance yields
> $$
> F(h_i,h)=F(e_i,[f_i,h])=\epsilon_i\alpha_i(h).
> $$
> This proves (2.1.2). At $h=h_j$, symmetry gives $\epsilon_i a_{ji}=\epsilon_j a_{ij}$. Dividing by $\epsilon_i\epsilon_j$ shows that $B=D^{-1}A$ is symmetric for $D=\operatorname{diag}(\epsilon_i)$.
>
> **The complement.** Take orthogonals inside the nondegenerate space $\mathfrak h$. By the last formula,
> $$
> C=(\mathfrak h')^\perp=\bigcap_i\ker\alpha_i,\qquad \dim C=n-\ell.
> $$
> Indeed the independent $\alpha_i$ impose $n$ equations on the $(2n-\ell)$-dimensional space. Their joint evaluation on $\mathfrak h'$ has rank $\ell$ by the matrix $A$, so $C\cap\mathfrak h'$ also has dimension $n-\ell$. Thus $C\subseteq\mathfrak h'$ and $C$ is totally isotropic.
>
> Choose any complement $U$ to $\mathfrak h'$. The pairing $C\times U\to\mathbb C$ is perfect, since the dimensions agree and a vector of $C$ annihilating $U$ annihilates all of $\mathfrak h$. Consequently there is a unique linear map $T:U\to C$ with
> $$
> F(Tu,v)=-\tfrac12 F(u,v)\qquad(u,v\in U).
> $$
> The graph $\mathfrak h''=\{u+Tu:u\in U\}$ still projects isomorphically onto $\mathfrak h/\mathfrak h'$. For $u,v\in U$ the two cross terms in $F(u+Tu,v+Tv)$ each cancel half of $F(u,v)$, and $F(Tu,Tv)=0$. This gives (2.1.3), completing (b). For invertible $A$ the graph is simply zero.
>
> **Opposite roots.** For $x\in\mathfrak g_\alpha$ and $y\in\mathfrak g_{-\alpha}$, Jacobi puts $[x,y]$ in $\mathfrak h$. For every $h$ there,
> $$
> F([x,y],h)=F(x,[y,h])=\alpha(h)F(x,y).
> $$
> As $F|_{\mathfrak h}$ is nondegenerate, $\nu$ is invertible, and this equality is exactly (e).

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Invariant forms and symmetrization|Invariant Forms and Symmetrization]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Rank and Nullity|Rank and Nullity]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]]
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Full algebra, derived algebra and central quotient|The Coroot Span and Center]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA726 - The Cycle Criterion for Symmetrizable Matrices|LA726]] — The diagonal entries recovered here satisfy the cycle criterion on every component.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA725 - Realization by a Complement in the Dual Space|LA725]] — Both constructions choose a complement, but the present one also has to kill its own Gram matrix.
- [[06 - Representation Theory/Exercises/Exercise Rep264 - Uniqueness of the Invariant Form from Its Cartan Restriction|Rep264]] — Once this Cartan restriction is fixed, invariance determines the form on every other weight space.
- [[06 - Representation Theory/Exercises/Exercise Rep266 - Proportionality of Invariant Forms and Its Limits|Rep266]] — A central correction of the same kind reconciles the restrictions of two given forms.

## Notes

- **Proof status.** Independent derivation using the printed hint. The orthogonal complement is computed before assuming (2.1.3), so the choice of an isotropic complement does not presuppose the conclusion.
- The factor $1/2$ uses characteristic different from two. The argument is for symmetric complex bilinear forms, with no conjugation.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 2|Kac Chapter 2]]
