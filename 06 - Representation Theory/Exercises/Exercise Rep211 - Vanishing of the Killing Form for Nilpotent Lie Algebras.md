---
title: "Exercise Rep211: Vanishing of the Killing Form for Nilpotent Lie Algebras"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - killing-form
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 7, printed p. 194, PDF p. 201"
source_refs:
  - "S10/ch-7/sec-8/ex-7"
created: 2026-12-26
---

# Exercise Rep211: Vanishing of the Killing Form for Nilpotent Lie Algebras

## Problem Statement

> [!question] Original Chapter 7, Exercise 7
> Let $\mathfrak g$ be a Lie algebra and let $B$ be the Killing form on $\mathfrak g$ (Exercise 6). Show that if $\mathfrak g$ is a nilpotent Lie algebra (Definition 3.15), then $B(X,Y)=0$ for all $X,Y\in\mathfrak g$.

> [!info] The form and the descending sequence
> For a finite-dimensional real or complex Lie algebra, $\operatorname{ad}_X(V)=[X,V]$ [S10, §3.1, Definitions 3.1 and 3.7, printed pp. 49, 51, PDF pp. 61, 63]. [[06 - Representation Theory/Exercises/Exercise Rep210 - Invariance and Nondegeneracy of the Killing Form|Exercise 6]] defines
> $$
> B(X,Y)=\operatorname{tr}_{\mathfrak g}(\operatorname{ad}_X\operatorname{ad}_Y)
> $$
> [S10, §7.8, printed p. 194, PDF p. 201].
>
> Definition 3.15 sets $\mathfrak g^0=\mathfrak g$ and
> $$
> \mathfrak g^{j+1}=[\mathfrak g,\mathfrak g^j]
> =\operatorname{span}\{[U,V]:U\in\mathfrak g,\ V\in\mathfrak g^j\}.
> $$
> Nilpotence means $\mathfrak g^r=0$ for some $r$ [S10, §3.2, printed p. 54, PDF p. 66].

> [!warning] Terminology in Definition 3.15
> Hall calls this descending sequence the “upper central series.” The usual name for the displayed recurrence is the **lower central series**. We use Hall's indexing throughout.

## Hints

> [!hint]- Hint 1
> For fixed $Y$, which term of the series contains $\operatorname{ad}_Y(\mathfrak g^j)$?

> [!hint]- Hint 2
> Apply a second adjoint operator and keep track of the new index. Can you order a basis so that every such product has zero diagonal?

## Solution

> [!success]- Solution
> ### Approach
> The same descending sequence works for every adjoint operator. A basis adapted to it makes all products of two adjoint operators strictly triangular.
>
> ### Proof
> For the zero algebra the trace is zero. Otherwise choose $r\ge 1$ with $\mathfrak g^r=0$. The inclusion $\mathfrak g^1\subseteq\mathfrak g^0$ starts an induction, since $\mathfrak g^j\subseteq\mathfrak g^{j-1}$ implies
> $$
> \mathfrak g^{j+1}=[\mathfrak g,\mathfrak g^j]
> \subseteq[\mathfrak g,\mathfrak g^{j-1}]=\mathfrak g^j.
> $$
> For every $Y\in\mathfrak g$, the definition of $\mathfrak g^{j+1}$ gives $\operatorname{ad}_Y(\mathfrak g^j)\subseteq\mathfrak g^{j+1}$. Thus for any $X,Y$, the composition $T=\operatorname{ad}_X\operatorname{ad}_Y$ satisfies
> $$
> T(\mathfrak g^j)
> \subseteq\operatorname{ad}_X(\mathfrak g^{j+1})
> \subseteq\mathfrak g^{j+2}
> \subseteq\mathfrak g^{j+1}.
> $$
>
> Start with the empty basis of $\mathfrak g^r$ and extend it successively to bases of $\mathfrak g^{r-1},\ldots,\mathfrak g^0$, appending each new vector at the end. A vector added at the step for $\mathfrak g^j$ maps under $T$ into $\mathfrak g^{j+1}$, spanned by earlier vectors. The matrix of $T$ is therefore strictly upper triangular, so
> $$
> B(X,Y)=\operatorname{tr}_{\mathfrak g}(T)=0.
> $$
> The basis is independent of $X$ and $Y$, giving the conclusion for all pairs.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras#Solvable and Nilpotent|Solvable and Nilpotent Lie Algebras]]
- [[06 - Representation Theory/Concepts/Lie Algebras#The Killing Form|The Killing Form]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Basis and Dimension]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation|Matrix Representation]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep210 - Invariance and Nondegeneracy of the Killing Form|Rep210]] — The preceding exercise defines this trace and proves nondegeneracy under Hall's semisimplicity hypothesis.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA679 - Nilpotence of Strictly Upper Triangular Matrices|LA679]] — The superdiagonal filtration gives a concrete family of Lie algebras to which the vanishing theorem applies.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA422 - Nilpotent Endomorphisms Have Zero Trace|LA422]] — A basis adapted to successive kernels gives the same zero-diagonal argument for a single nilpotent map.
- [[06 - Representation Theory/Exercises/Exercise Rep30 - Adjoint Action of O2 on Its Lie Algebra|Rep30]] — This abelian example has zero Killing form despite having a nonzero trace pairing in the defining representation.

## Notes

- **Source and proof.** Hall states the problem on printed p. 194 / PDF p. 201. The proof uses the recurrence in Definition 3.15 and an independent basis construction.
- **Why a common sequence matters.** Nilpotence of two operators separately cannot justify vanishing of the trace of their product. In dimension two, $E_{12}^2=E_{21}^2=0$ but $E_{12}E_{21}=E_{11}$ has trace one.
- **The converse fails.** On a complex space with basis $h,x,y$, set $[h,x]=x$, $[h,y]=iy$ and $[x,y]=0$, extending by skew-symmetry and bilinearity. Each term of Jacobi on $h,x,y$ vanishes, and triples with repeated entries cancel. The descending series stays at $\operatorname{span}\{x,y\}$ from its first step onward. Yet $\operatorname{ad}_{ah+bx+cy}$ is lower triangular in this basis with diagonal $(0,a,ia)$. For two inputs with $h$-coefficients $a,a'$, the product has trace $aa'+(ia)(ia')=0$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
