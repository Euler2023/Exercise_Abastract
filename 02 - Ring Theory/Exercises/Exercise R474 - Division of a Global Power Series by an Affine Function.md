---
title: "Exercise R474: Division of a Global Power Series by an Affine Function"
topic: ring-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - ring-theory
  - hyperplanes
  - power-series
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 12, Section 12.7, Exercise 7, printed p. 372, PDF p. 376"
source_refs:
  - "S10/ch-12/sec-7/ex-7"
created: 2026-12-26
---

# Exercise R474: Division of a Global Power Series by an Affine Function

## Problem Statement

> [!question] Original Chapter 12, Exercise 7
> Let $V$ be a hyperplane in $\mathbb R^n$, not necessarily through the origin, and let $L:\mathbb R^n\to\mathbb R$ be an affine function whose zero-set is precisely $V$. Suppose $g:\mathbb R^n\to\mathbb C$ is given by a globally convergent power series in $n$ variables and that $g$ vanishes on $V$.
>
> (a) Show that $g$ can be expressed as $g=Lh$ for some function $h$, where $h$ is also given by a globally convergent power series.
>
> (b) Suppose $g$ also vanishes on some hyperplane $V'$ distinct from $V$. Show that the function $h$ in Part (a) vanishes on $V'$.

> [!info] Background — The cancellation in Lemma 12.26
> Let $\mathfrak t$ be the Lie algebra of a maximal torus $T$ of a connected compact matrix Lie group, with Weyl group $W$ and positive real roots $R^+$ [S10, Chapter 12 introduction, printed p. 345, PDF p. 349]. For $\mu$ dominant and analytically integral, Hall considers the numerator of (12.19)
> $$
> \psi_\mu(H)=\sum_{w\in W}\det(w)e^{i\langle w\cdot(\mu+\delta),H\rangle},
> \qquad \delta=\frac12\sum_{\alpha\in R^+}\alpha.
> $$
> Here $\delta$ is also assumed analytically integral [S10, §12.4, Assumption 12.21, printed p. 359, PDF p. 363]. In the proof of Lemma 12.26 Hall shows that $\psi_\mu$ vanishes on the hyperplanes
> $$
> V_{\alpha,k}=\{H:L_{\alpha,k}(H)=0\},\qquad
> L_{\alpha,k}(H)=\langle\alpha,H\rangle-2\pi k,\qquad k\in\mathbb Z.
> $$
> The numerator is a finite sum of exponentials of linear forms, so its power series converges globally. Hall invokes this exercise to extract the factors for the distinct hyperplanes through any given point, producing (12.22) [S10, §12.5, Lemma 12.26, (12.19)–(12.22), printed pp. 364–366, PDF pp. 368–370].

> [!warning] Source issue — The origin in the hint
> The printed hint in (a) says “with origin in $L$” [S10, §12.7, printed p. 372, PDF p. 376]. Read this as “with origin in $V$”, since $L$ is a function and $V=L^{-1}(0)$.
>
> **Which hyperplanes count as distinct?** Formula (12.20) allows all roots, so $V_{-\alpha,-k}=V_{\alpha,k}$. Hall then restricts the zero-set description to positive roots [S10, §12.5, printed p. 364, PDF p. 368]. With this restriction, the unequal labels $(\beta,m)\ne(\alpha,n)$ on printed p. 366 (PDF p. 370) give distinct hyperplanes, as part (b) requires. With both signs included, $g=L$ shows why a repeated hyperplane cannot be counted twice.

## Hints

> [!hint]- Hint 1
> Write $L$ as a constant plus a linear functional $\ell$. Choose a point where $L$ is zero and a vector on which $\ell$ takes the value one.

> [!hint]- Printed hint for (a)
> Choose a coordinate system $y_1,\ldots,y_n$ on $\mathbb R^n$ with origin in $L$ such that $L(y)=y_1$.

> [!hint]- Hint 2
> On a box $|y_j|\le R$, bound the absolute sum after expanding each affine substitution by replacing its coefficients with their absolute values and every $y_j$ with $R$. What remains of the series when $y_1=0$?

> [!hint]- Hint 3
> First test $h$ on $V'\setminus V$. If $p\in V'\cap V$, approach $p$ along a line in $V'$ that leaves $V$.

## Solution

> [!success]- Solution
> ### Approach
> Use $L$ as one affine coordinate. Absolute convergence on boxes permits both the change of origin and the return to the original coordinates. The restriction to the hyperplane removes the entire constant term in that coordinate. Continuity then settles the intersections in (b).
>
> ### Proof
> **(a) Choose coordinates.** Write $L(x)=\ell(x)+b$, with $\ell$ linear. Since the zero-set is a hyperplane, $\ell\ne0$. Choose $p\in V$, choose $u_1$ with $\ell(u_1)=1$, and take a basis $u_2,\ldots,u_n$ of $\ker\ell$. These vectors together form a basis since $v-\ell(v)u_1\in\ker\ell$ and $\mathbb R u_1\cap\ker\ell=\{0\}$. Thus
> $$
> F(y)=p+\sum_{j=1}^n y_j u_j
> $$
> is an invertible affine map with $L(F(y))=y_1$.
>
> **Global convergence under affine substitution.** Write the power series as $\sum_{\nu\in\mathbb N_0^n}a_\nu x^\nu$, where $x^\nu=\prod_j x_j^{\nu_j}$ and $|\nu|=\sum_j\nu_j$. We use convergence of the series of individual monomials at every real point. For each $S>0$ we have
> $$
> \sum_\nu |a_\nu|S^{|\nu|}<\infty.
> $$
> Indeed, convergence of the monomial series at $(2S,\ldots,2S)$ bounds its terms in absolute value by some $M$. Hence the displayed sum is at most $M\sum_\nu 2^{-|\nu|}=2^nM$. In particular the series converges absolutely and uniformly on every bounded box and defines a continuous function.
>
> Consider any affine map $x=c+Ay$ and fix $R>0$. Put $B_j=|c_j|+R\sum_k|A_{jk}|$ and $S=1+\max_j B_j$. In expanding $a_\nu(c+Ay)^\nu$, the sum of the absolute coefficients weighted by $R$ to the degree of each monomial is bounded by
> $$
> |a_\nu|\prod_j B_j^{\nu_j}\le |a_\nu|S^{|\nu|}.
> $$
> This follows by expanding the products before collecting like terms. Summing over $\nu$ gives a finite bound, so every new coefficient converges absolutely, and regrouping gives the value of the original function at $c+Ay$ for $|y_j|\le R$. The coefficients are independent of $R$. Since $R$ was arbitrary, this proves global convergence for both $F$ and $F^{-1}$ as substitutions.
>
> **Divide in the first coordinate.** Write $y'=(y_2,\ldots,y_n)$ and expand
> $$
> G(y)=g(F(y))=\sum_{k\ge0,\ \beta\in\mathbb N_0^{n-1}}
> b_{k,\beta} y_1^k(y')^\beta.
> $$
> The sum of all terms with $k=0$ is $G(0,y')=0$ because $F(0,y')\in V$. Define
> $$
> Q(y)=\sum_{k\ge1,\ \beta\in\mathbb N_0^{n-1}}
> b_{k,\beta} y_1^{k-1}(y')^\beta.
> $$
> For every $R>0$,
> $$
> \sum_{k\ge1,\beta}|b_{k,\beta}|R^{k-1+|\beta|}
> \le R^{-1}\sum_{k\ge0,\beta}|b_{k,\beta}|R^{k+|\beta|}<\infty.
> $$
> Hence $Q$ is globally convergent and $G(y)=y_1Q(y)$ everywhere, including $y_1=0$. The function $h=Q\circ F^{-1}$ has a globally convergent power series by the substitution argument, and $g(x)=L(x)h(x)$. For $n=1$ the empty multi-index contributes the factor $1$, so the same argument simply lowers each positive exponent by one.
>
> **(b) Retain the other zeros.** At any $x\in V'\setminus V$ we have $h(x)=g(x)/L(x)=0$. This covers disjoint parallel hyperplanes and, in particular, any two distinct points when $n=1$.
>
> Suppose $p_0\in V'\cap V$. Since two affine hyperplanes have the same dimension, containment would imply equality. Thus there exists $q\in V'\setminus V$. For $0<t\le1$ put $x_t=(1-t)p_0+tq$. Then $x_t\in V'$ and $L(x_t)=tL(q)\ne0$, so $h(x_t)=0$. Continuity gives $h(p_0)=0$ as $t\to0$. This proves $h|_{V'}=0$ in every case.

## Related Concepts

- [[02 - Ring Theory/Concepts/Polynomial Rings#Multivariate Polynomials|Multivariate Polynomials]]
- [[02 - Ring Theory/Concepts/Formal Power Series#Definition|Formal Power Series]] — The exponent shift is formal, while a translation of the origin can require summing infinitely many contributions to one coefficient.
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Basis and Dimension]]
- [[06 - Representation Theory/Concepts/Root Systems#Simple Roots and Positive Roots|Simple Roots and Positive Roots]]
- [[06 - Representation Theory/Concepts/Weyl Character Formula|Weyl Character Formula]]

## Related Exercises

- [[02 - Ring Theory/Exercises/Exercise R472 - Divisibility by a Linear Form on a Hyperplane|R472]] — The polynomial argument also makes the divisor the first coordinate, with only finitely many terms to regroup.
- [[02 - Ring Theory/Exercises/Exercise R234 - Affine Substitutions over an Integral Domain|R234]] — An invertible affine substitution and its inverse act on a polynomial ring in one variable.
- [[02 - Ring Theory/Exercises/Exercise R473 - Homogeneous Components of Weyl-Alternating Functions|R473]] — Scaling isolates homogeneous terms in a global power series, whereas translating the origin mixes the degrees.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA715 - Translating Root Hyperplanes by Coroots|LA715]] — Coroot translations relate the hyperplanes where the numerator in (12.19) vanishes.

## Notes

- **Source and proof.** Hall supplies the coordinate hint and the application in Lemma 12.26. The coordinate estimates, division and continuity argument are independent.
- **Several factors.** For finitely many distinct hyperplanes, (b) keeps every remaining zero-set available at the next division. Thus the product of their defining affine functions divides $g$ in the same class of convergent series. In (12.22) only finitely many factors occur at a point, since there are finitely many positive roots and at most one level per root. Parallel positive roots coincide by the reduced root condition [S10, §8.1, Definition 8.1(2), printed p. 198, PDF p. 205 and §11.7, printed p. 336, PDF p. 341].
- **Cancellation in (12.21).** Near $V_{\alpha,k}$, put $u=L_{\alpha,k}(H)$. Since $\sin(\langle\alpha,H\rangle/2)=(-1)^k\sin(u/2)$, the quotient of $L_{\alpha,k}(H)$ by this sine extends with value $2(-1)^k$ on that hyperplane. The finite product argument removes the singularities even where several such hyperplanes meet.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 12|Hall Chapter 12]]
