---
title: "Exercise Rep264: Uniqueness of the Invariant Form from Its Cartan Restriction"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - kac-moody-algebras
  - invariant-forms
  - root-spaces
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 2, Section 2.10, Exercise 2.2, printed p. 27, PDF p. 50"
source_refs:
  - "S9/ch-2/sec-10/ex-2"
created: 2026-12-26
---

# Exercise Rep264: Uniqueness of the Invariant Form from Its Cartan Restriction

## Problem Statement

> [!question] Original Exercise 2.2
> Show that the bilinear form $(\,.\mid.\,)$ is uniquely defined by properties a) and b) of Theorem 2.2.

> [!info] The Cartan form and Theorem 2.2
> Write $h_i=\alpha_i^\vee$, $\mathfrak h'=\sum_i\mathbb C h_i$ and choose a complement $\mathfrak h''$ in $\mathfrak h$. In §2.1 Kac fixes a decomposition $A=DB$ with $D=\operatorname{diag}(\epsilon_1,\ldots,\epsilon_n)$ invertible and $B$ symmetric. Equations (2.1.2) and (2.1.3) prescribe
> $$
> (h_i\mid h)=\epsilon_i\alpha_i(h)\quad(h\in\mathfrak h),\qquad
> (\mathfrak h''\mid\mathfrak h'')=0.
> $$
> Theorem 2.2(a)–(b) gives a nondegenerate symmetric complex bilinear form on $\mathfrak g(A)$ with the invariance identity $([x,y]\mid z)=(x\mid[y,z])$ and this nondegenerate Cartan restriction [S9, §§2.1–2.2, printed pp. 16–17, PDF pp. 39–40].

> [!info] Root spaces
> For the realization of a complex $n\times n$ matrix $A$ of rank $\ell$, the $h_i$ are independent, the $\alpha_i$ are independent, $\alpha_j(h_i)=a_{ij}$ and $\dim\mathfrak h=2n-\ell$. The relations include $[e_i,f_j]=\delta_{ij}h_i$, $[h,e_i]=\alpha_i(h)e_i$ and $[h,f_i]=-\alpha_i(h)f_i$ [S9, §§1.1–1.2, (1.1.1)–(1.1.3), (1.2.1), printed pp. 1, 3, PDF pp. 24, 26].
>
> The algebra is the direct sum of its weight spaces for $[h,x]=\alpha(h)x$. The zero space is $\mathfrak h$ and the spaces for $\pm\alpha_i$ are the lines $\mathbb C e_i,\mathbb C f_i$, respectively [S9, §1.3, (1.3.1)–(1.3.3), printed pp. 6–7, PDF pp. 29–30].

## Hints

> [!hint]- Hint 1
> Take the difference $C$ of two candidate forms and evaluate $C([h,x],y)+C(x,[h,y])$ on weight vectors.

> [!hint]- Hint 2
> For opposite nonzero weights use $C([h,x],y)=C(h,[x,y])$. Where does $[x,y]$ lie?

## Solution

> [!success]- Solution
> ### Approach
> Invariance removes all pairings except those between opposite weights. Those remaining pairings are forced by the bracket into the Cartan space.
>
> ### Proof
> Fix both the decomposition and the complement used in (b). For two invariant bilinear forms with the prescribed restriction, their difference $C$ is invariant and vanishes on $\mathfrak h\times\mathfrak h$. Let $x\in\mathfrak g_\alpha$ and $y\in\mathfrak g_\beta$, including the possibility of zero weights. For every $h\in\mathfrak h$,
> $$
> (\alpha+\beta)(h)C(x,y)
> =C([h,x],y)+C(x,[h,y])
> =C([h,x]+[x,h],y)=0.
> $$
> If $\alpha+\beta\ne0$, some $h$ makes its value nonzero, hence $C(x,y)=0$. If both weights are zero, (b) gives the result.
>
> For $\beta=-\alpha$ with $\alpha\ne0$, Jacobi gives $[k,[x,y]]=(\alpha+\beta)(k)[x,y]=0$ for all $k\in\mathfrak h$. Hence $[x,y]\in\mathfrak g_0=\mathfrak h$. Choose $h$ with $\alpha(h)\ne0$. Then
> $$
> \alpha(h)C(x,y)=C([h,x],y)=C(h,[x,y])=0.
> $$
> These cases exhaust the pairs of weight spaces. Bilinearity and finite support of each vector in the algebraic direct sum now give $C=0$. Existence is the assertion of Theorem 2.2. The uniqueness argument uses neither symmetry of the difference nor parts (c)–(e).

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Invariant forms and symmetrization|Invariant Forms and Symmetrization]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Basic Definitions|Weight Spaces]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Key Properties|The Jacobi Identity]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA727 - Recovering a Symmetrizer and an Isotropic Complement|LA727]] — Starting from an arbitrary nondegenerate invariant symmetric form, this recovers the Cartan data fixed here.
- [[06 - Representation Theory/Exercises/Exercise Rep265 - Extending an Invariant Form from the Local Part|Rep265]] — Local invariance also determines higher pairings for a general graded algebra generated in degrees zero and plus or minus one.
- [[06 - Representation Theory/Exercises/Exercise Rep266 - Proportionality of Invariant Forms and Its Limits|Rep266]] — Varying the Cartan restriction introduces a scalar and a change of complement.
- [[06 - Representation Theory/Exercises/Exercise Rep210 - Invariance and Nondegeneracy of the Killing Form|Rep210]] — The Killing form supplies a finite-dimensional example of the same invariance equation.

## Notes

- **Proof status.** Independent uniqueness proof. Kac supplies existence. The choice of $\mathfrak h''$ in (2.1.3) is part of the prescribed restriction. With that choice left open, different Cartan forms can arise when $A$ is singular.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 2|Kac Chapter 2]]
