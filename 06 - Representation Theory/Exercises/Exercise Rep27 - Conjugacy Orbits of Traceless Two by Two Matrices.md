---
title: "Exercise Rep27: Conjugacy Orbits of Traceless Two by Two Matrices"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - adjoint-action
  - conjugacy-classes
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 6, Ex. 6.3, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep27: Conjugacy Orbits of Traceless Two by Two Matrices

## Problem Statement

> [!question] Exercise 6.3
> The group $SL_2$ operates by conjugation on the space of trace-zero matrices. Decompose this space into orbits.

> [!info] Real scalar convention
> Artin uses $SL_2=SL_2(\mathbb R)$ here [S1, §9.1, (9.1.1) and the convention following (9.1.5), printed pp. 261–262, PDF pp. 273–274]. The space in question is the real Lie algebra $\mathfrak{sl}_2(\mathbb R)$ of traceless real matrices [S1, §9.6, Proposition 9.6.4, printed p. 276, PDF p. 288].

## Hints

> [!hint]- Hint 1
> For $X=\begin{pmatrix}x&y\\z&-x\end{pmatrix}$, the determinant is invariant and $X^2=-\det(X)I$.

> [!hint]- Hint 2
> When $\det X>0$ or $X$ is nonzero nilpotent, orientation separates two $SL_2(\mathbb R)$-orbits.

## Solution

> [!success]- Solution
> ### Approach
> Construct positively oriented bases for each determinant type and track which signs survive normalization to determinant one.
>
> ### Proof
> For $X=\begin{pmatrix}x&y\\z&-x\end{pmatrix}$ put $d=\det X=-x^2-yz$. Direct multiplication gives $X^2=-dI$. Conjugation preserves $d$. To reach a representative by an $SL_2(\mathbb R)$ change of basis, it suffices to find a basis matrix $P$ of positive determinant. Multiplying $P$ by $(\det P)^{-1/2}$ gives determinant one and leaves $P^{-1}XP$ unchanged.
>
> **Negative determinant.** There is one orbit for each $d<0$. The characteristic polynomial $t^2+d$ has distinct real roots $a,-a$ with $a=\sqrt{-d}$. Choose an eigenbasis in that order and negate its second vector if needed to make the determinant positive. The representative is $\operatorname{diag}(a,-a)$.
>
> **Positive determinant.** There are two orbits for each $d>0$. Set $a=\sqrt d$ and $K=X/a$. If $Kv=cv$ for real $c$ and $v\ne0$, then $-v=K^2v=c^2v$, which is impossible. Thus every nonzero $v$ gives a basis $(v,Kv)$. The sign $\varepsilon$ of its determinant is independent of $v$. In fact, if $w=rv+sKv\ne0$, then
> $$
> (w,Kw)=(v,Kv)\begin{pmatrix}r&-s\\s&r\end{pmatrix},
> \qquad r^2+s^2>0.
> $$
> Conjugation by $S\in SL_2(\mathbb R)$ takes this basis to $(Sv,(SKS^{-1})Sv)$ without changing its sign. In the positively oriented basis $(v,\varepsilon Kv)$ the matrix of $X$ is
> $$
> \varepsilon aJ,\qquad J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.
> $$
> Taking $v=e_1$ shows that $aJ$ and $-aJ$ have opposite signs.
>
> **Zero determinant.** The zero matrix forms one orbit. If $X\ne0$, then $X^2=0$. Choose $v$ with $Xv\ne0$. Applying $X$ to any linear dependence between $Xv$ and $v$ shows that $(Xv,v)$ is a basis. For $w=rXv+sv$ one has $Xw=sXv$, hence
> $$
> \det(Xw,w)=s^2\det(Xv,v).
> $$
> Consequently the sign $\varepsilon$ of $\det(Xv,v)$ is independent of the choice with $Xv\ne0$, and it is invariant under determinant-one conjugation. In the positive basis $(\varepsilon Xv,v)$ the matrix of $X$ is $\varepsilon E_{12}$. Taking $v=e_2$ distinguishes the two signs. This gives exactly three orbits when $d=0$. $\square$

## Related Concepts

- [[01 - Group Theory/Concepts/Group Actions|Group Actions]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|Matrix Centralizers and Similarity]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA294 - Fixed-Trace Quadrics in SL2R|LA294]] — Translating by half the trace transfers these orbits to fixed-trace quadrics in $SL_2(\mathbb R)$.
- [[06 - Representation Theory/Exercises/Exercise Rep42 - Elements of SL2R on One-Parameter Groups|Rep42]] — Exponentiate the three types of traceless matrices to study one-parameter groups.
- [[06 - Representation Theory/Exercises/Exercise Rep44 - Adjoint Map from SL2R to the Lorentz Group|Rep44]] — Interpret the same conjugation action using a Lorentz form.

## Notes

- **Orientation.** The reflection $\operatorname{diag}(1,-1)$ conjugates $J$ to $-J$ and $E_{12}$ to $-E_{12}$. This explains why the two signs in each case merge under $GL_2(\mathbb R)$.
- **Source status.** Artin states Exercise 6.3 at [S1, Ch. 9, §9.6, printed p. 286, PDF p. 298]. The orbit representatives and orientation tests are derived here.
