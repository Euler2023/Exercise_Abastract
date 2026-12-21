---
title: "Exercise Rep121: Irreducibility of the Adjoint SLn Representation"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. XIII, Exercises, Exercise 36, printed p. 552, PDF p. 567"
created: 2026-09-26
---

# Exercise Rep121: Irreducibility of the Adjoint SLn Representation

## Problem Statement

> [!question] Lang, Chapter XIII, Exercise 36 — Irreducibility of $\mathfrak{sl}_n(F)$
> Let $F$ have characteristic $0$. Let $\mathfrak g=\mathfrak{sl}_n(F)$ be the trace-zero matrices with bracket $[X,Y]=XY-YX$. Let $E_{ij}$ be the matrix with one $1$ in position $(i,j)$ and zeros elsewhere. Put $G=SL_n(F)$, and let $A$ be the multiplicative group of invertible diagonal matrices over $F$.
>
> (a) For $i=1,\ldots,n-1$, put $H_i=E_{ii}-E_{i+1,i+1}$. Show that the $E_{ij}$ with $i\ne j$, together with $H_1,\ldots,H_{n-1}$, form a basis of $\mathfrak g$.
>
> (b) For $g\in G$, let $c(g)X=gXg^{-1}$ be the conjugation action on $\mathfrak g$. Show that each $E_{ij}$ is an eigenvector for this action restricted to $A$.
>
> (c) Prove that the conjugation representation of $G$ on $\mathfrak g$ is irreducible: if a nonzero subspace $V\subseteq\mathfrak g$ is $c(G)$-stable, then $V=\mathfrak g$. **Printed hint.** Fill in the sketch cited as [JoL 01], Chapter VII, Theorem 1.5. For $i\ne j$, $E_{ij}$ is nilpotent, so $\exp(tE_{ij})$ is a polynomial. In formal power series, for $x(t)=\exp(tX)$, verify
>
> $$
> \left.\frac{d}{dt}x(t)Yx(t)^{-1}\right|_{t=0}
> =XY-YX=[X,Y].
> $$

> [!warning] Source issue and literal ambiguity
> The printed $A$ consists of all invertible diagonal matrices and is generally not contained in $G=SL_n(F)$, so $c(G)$ cannot literally be “restricted to $A$.” Part (b)'s “each $E_{ij}$” can be read as referring back to the $i\ne j$ units in (a); read without that context, it also includes $E_{ii}$, which has trace $1$ and is not in $\mathfrak g$. The meaningful version extends conjugation to $GL_n(F)$ and takes $i\ne j$, or restricts to $T=A\cap SL_n(F)$. The proof uses $T$ for the representation and records the $GL_n$ formula too. Part (c) also needs $n\ge2$ for a nonzero representation.

## Hints

> [!hint]- Hint 1
> The off-diagonal units span all off-diagonal entries. The adjacent diagonal differences span the trace-zero diagonal matrices.

> [!hint]- Hint 2
> For $t=\operatorname{diag}(t_1,\ldots,t_n)$, calculate $tE_{ij}t^{-1}=(t_i/t_j)E_{ij}$. The diagonal subspace is fixed pointwise. Look for elements of $G$ that can move a nonzero trace-zero diagonal matrix out of that subspace.

> [!hint]- Hint 3
> For $Y\in V$, inspect both the linear and the quadratic coefficient of $(I+sE_{ij})Y(I-sE_{ij})$. Which entry of $Y$ survives in $E_{ij}YE_{ij}$? Move one resulting matrix unit to all other off-diagonal positions by determinant-one signed permutations.

## Solution

> [!success]- Solution
> ### Approach
> Extract a matrix unit from elementary conjugations and use signed permutations and bracket stability to generate a full trace-zero basis.
>
> ### Proof
> **Proof scope:** Independently derived proof
>
> Assume $n\ge2$. The case $n=1$ is addressed in Notes.
>
> **(a)** Each off-diagonal matrix unit has trace zero and the $n(n-1)$ such units are linearly independent. A trace-zero diagonal matrix has the form $\operatorname{diag}(a_1,\ldots,a_n)$ with $\sum_i a_i=0$. Setting $b_i=a_1+\cdots+a_i$ gives
>
> $$
> \operatorname{diag}(a_1,\ldots,a_n)
> =\sum_{i=1}^{n-1}b_i(E_{ii}-E_{i+1,i+1}).
> $$
>
> The $H_i$ are linearly independent (inspect diagonal entries successively), so the displayed $n^2-1$ matrices form a basis of $\mathfrak g$.
>
> **(b), with the corrected domain.** Conjugation by any $t=\operatorname{diag}(t_1,\ldots,t_n)\in A\subset GL_n(F)$ preserves trace and satisfies
>
> $$
> tE_{ij}t^{-1}=\frac{t_i}{t_j}E_{ij}\quad(i\ne j),
> \qquad tH_rt^{-1}=H_r.
> $$
>
> Thus the off-diagonal $E_{ij}$ are weight vectors for the extended $GL_n$ action, and also for its restriction to $T=A\cap G$. The original $E_{ii}$ do not belong to $\mathfrak g$.
>
> **(c) Recovering the bracket from conjugation.** Let $0\ne V\subseteq\mathfrak g$ be stable under conjugation by $G$. For $i\ne j$, $E_{ij}^2=0$, so $u_{ij}(s)=\exp(sE_{ij})=I+sE_{ij}$ and $u_{ij}(s)^{-1}=I-sE_{ij}$. Both matrices are triangular with diagonal entries $1$, hence belong to $G$. For $Y\in V$,
>
> $$
> P(s)=u_{ij}(s)Yu_{ij}(s)^{-1}
> =Y+s[E_{ij},Y]-s^2E_{ij}YE_{ij}\in V
> \qquad(s\in F).
> $$
>
> Since $2$ is invertible in $F$, both coefficients can be recovered inside $V$.
>
> $$
> \begin{aligned}
> [E_{ij},Y]&=\frac{P(1)-P(-1)}{2}\in V,\\
> E_{ij}YE_{ij}&=Y-\frac{P(1)+P(-1)}{2}\in V.
> \end{aligned}
> $$
>
> The first coefficient agrees with Lang's formal derivative. Indeed, for any $X$, the expansions $\exp(tX)\equiv I+tX$ and $\exp(-tX)\equiv I-tX$ modulo $t^2$ give the coefficient $XY-YX$ in the conjugation series. Bracket stability extends from the off-diagonal units to the $H_i$ because $H_i=[E_{i,i+1},E_{i+1,i}]$ and Jacobi gives
>
> $$
> [H_i,Y]=[E_{i,i+1},[E_{i+1,i},Y]]-[E_{i+1,i},[E_{i,i+1},Y]]\in V.
> $$
>
> Part (a) therefore shows that $V$ is a Lie ideal.
>
> **Isolating a matrix unit.** Choose $0\ne Y=(y_{rs})\in V$. If $y_{ji}\ne0$ for some $i\ne j$, the quadratic coefficient is $-E_{ij}YE_{ij}=-y_{ji}E_{ij}$, hence $E_{ij}\in V$. Otherwise $Y=D=\operatorname{diag}(d_1,\ldots,d_n)$. A scalar matrix of trace zero in characteristic zero is zero, so we can choose $i\ne j$ with $d_i\ne d_j$. The first coefficient gives
>
> $$
> [E_{ij},D]=(d_j-d_i)E_{ij}\in V,
> $$
>
> so again $E_{ij}\in V$.
>
> For any ordered pair $k\ne l$, a permutation matrix sends the coordinate pair $(i,j)$ to $(k,l)$. If its determinant is $-1$, multiply it by a diagonal matrix of determinant $-1$; the resulting signed permutation lies in $SL_n(F)$ and conjugates $E_{ij}$ to a nonzero scalar multiple of $E_{kl}$. Therefore every off-diagonal $E_{kl}$ lies in $V$. Finally, $[E_{ij},E_{ji}]=E_{ii}-E_{jj}$ lies in $V$ by bracket stability. The elements in (a) now all lie in $V$, so $V=\mathfrak g$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation|Matrix Representation]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep124 - Diagonal Conjugation and Semisimple Matrix Spaces|Rep124]] — Describes the weights of the full diagonal group on every matrix unit.
- [[06 - Representation Theory/Exercises/Exercise Rep41 - Conjugation Representation and PSL2 as an Algebraic Group|Rep41]] — Computes the conjugation representation on the full matrix space for $SL_2(\mathbb C)$.
- [[06 - Representation Theory/Exercises/Exercise Rep122 - Invariant Trace Forms and Casimir Elements|Rep122]] — Examines the same conjugation action and why the scalar line matters when the characteristic divides $n$.
- [[01 - Group Theory/Exercises/Exercise G329 - Lifting Full SL2 Modulo Prime Powers|G329]] — Compare the adjoint action in characteristic zero with the explicit orbit of a trace-zero matrix over $\mathbb F_p$.

## Notes

- **Source and proof status.** The three subparts, printed $A$ convention, and formal derivative hint were checked at [S2, Ch. XIII, Ex. 36, printed p. 552, PDF p. 567]. The proof uses Lang's first-order calculation and extracts a matrix unit from the quadratic term. It is independent of the sketch cited as [JoL 01].
- **Boundary:** At $n=1$, $\mathfrak{sl}_1(F)=0$. Part (a) has the empty basis and (b) has no off-diagonal units, while (c) is not an irreducibility assertion under the usual convention that an irreducible representation must be nonzero.
