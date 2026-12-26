---
title: "Exercise Rep215: Real Simple Lie Algebras with Nonsimple Complexification"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - complexification
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 13, printed p. 196, PDF p. 203"
source_refs:
  - "S10/ch-7/sec-8/ex-13"
created: 2026-12-26
---

# Exercise Rep215: Real Simple Lie Algebras with Nonsimple Complexification

## Problem Statement

> [!question] Original Chapter 7, Exercise 13
> Let $\mathfrak h$ be a real simple Lie algebra, and assume that $\mathfrak h_{\mathbb C}$ is not simple. Show that there is a complex simple Lie algebra $\mathfrak g$ such that $\mathfrak h\cong\mathfrak g_{\mathbb R}$, where the notation is as in Exercise 12.

> [!info] Realification and the argument in Theorem 7.32
> In [[06 - Representation Theory/Exercises/Exercise Rep214 - Complexifying a Complex Simple Lie Algebra Viewed as Real|Exercise 12]], $\mathfrak g_{\mathbb R}$ is the same Lie algebra with scalars restricted to $\mathbb R$, so its real dimension is $2\dim_{\mathbb C}\mathfrak g$ [S10, §7.8, printed pp. 195–196, PDF pp. 202–203]. Hall's definition of simplicity requires dimension at least two and only the ideals $0$ and the whole algebra [S10, §3.2, Definition 3.11, printed p. 53, PDF p. 65].
>
> Theorem 7.32 says that if a compact matrix Lie group has a real simple Lie algebra $\mathfrak k$, then $\mathfrak k_{\mathbb C}$ is complex simple. Under the contrary assumption its proof obtains a pair of conjugate summands and uses $X\mapsto X+\overline X$ to give $\mathfrak k$ a complex structure, contradicting Lemma 7.34 [S10, §7.6, Theorem 7.32, Definition 7.33, Lemma 7.34 and proof of Theorem 7.32, printed pp. 185–186, PDF pp. 192–193]. The map in (7.5) sends $U+iV$ to $U-iV$ for $U,V\in\mathfrak k$ [S10, §7.3, proof of Proposition 7.18(1), printed pp. 177–178, PDF pp. 184–185]. Here $\mathfrak h$ has no compactness hypothesis.

## Hints

> [!hint]- Printed hint
> Imitate the proof of Theorem 7.32.

> [!hint]- Hint 1
> If a complex ideal is stable under conjugation, recover the real and imaginary parts of each of its elements inside the ideal. What can its intersection with $\mathfrak h$ be?

> [!hint]- Hint 2
> Start with any nonzero proper complex ideal $A$. Apply the preceding observation to the sum and intersection of $A$ and its conjugate.

> [!hint]- Hint 3
> Determine the fixed points of conjugation in the resulting direct sum. Project them onto $A$ and use the real simplicity of $\mathfrak h$ to test ideals of $A$.

## Solution

> [!success]- Solution
> ### Approach
> Use real simplicity to control every conjugation-stable ideal. Pair one proper ideal with its conjugate, then recover the real Lie algebra by taking fixed points.
>
> ### Proof
> Write $L=\mathfrak h_{\mathbb C}$ and $\sigma(U+iV)=U-iV$ for $U,V\in\mathfrak h$. This conjugate-linear involution has fixed space $\mathfrak h$. Since the bracket is the complex-bilinear extension of the real bracket,
> $$
> [U+iV,P+iQ]=[U,P]-[V,Q]+i([U,Q]+[V,P]),
> $$
> so $\sigma$ preserves brackets [S10, §3.6, Definition 3.36 and Proposition 3.37, (3.15), printed p. 65, PDF p. 77].
>
> **Conjugation-stable ideals.** If $D$ is a complex ideal of $L$ with $\sigma D=D$, then for every $Z=U+iV\in D$ both
> $$
> U=\frac{Z+\sigma Z}{2},\qquad V=\frac{Z-\sigma Z}{2i}
> $$
> belong to $D\cap\mathfrak h$. Thus $D=(D\cap\mathfrak h)+i(D\cap\mathfrak h)$. The intersection is an ideal in $\mathfrak h$ over $\mathbb R$, so it is zero or all of $\mathfrak h$. Hence $D=0$ or $D=L$.
>
> **Two commuting summands.** Since $\dim_{\mathbb C}L=\dim_{\mathbb R}\mathfrak h\ge2$, failure of simplicity supplies a nonzero proper complex ideal $A$ in $L$. The space $\sigma A$ is also a complex ideal. Indeed, $\lambda\sigma X=\sigma(\overline\lambda X)$ and $[Z,\sigma X]=\sigma[\sigma Z,X]$ for $X\in A$, $Z\in L$. The sum $A+\sigma A$ is nonzero and stable under $\sigma$, while the intersection $A\cap\sigma A$ is proper and stable under $\sigma$. The preceding step gives
> $$
> L=A\oplus\sigma A,\qquad [A,\sigma A]\subseteq A\cap\sigma A=0.
> $$
>
> **Recovering the real algebra.** The map
> $$
> F:A_{\mathbb R}\longrightarrow\mathfrak h,\qquad X\longmapsto X+\sigma X
> $$
> is real-linear with values fixed by $\sigma$. Its kernel is zero by directness. Given $Z\in\mathfrak h$, write $Z=X+Y$ with $X\in A$ and $Y\in\sigma A$. Since $X+Y=\sigma Y+\sigma X$, uniqueness gives $Y=\sigma X$, proving surjectivity. The mixed brackets vanish, so
> $$
> [F(X),F(X')]=[X,X']+\sigma[X,X']=F([X,X']).
> $$
> This proves $\mathfrak h\cong A_{\mathbb R}$.
>
> **Complex simplicity.** Every complex ideal of $A$ is a real ideal of $A_{\mathbb R}$, hence is zero or all of $A$. Moreover $A$ is noncommutative because $\mathfrak h$ is. Thus $\dim_{\mathbb C}A\ge2$, and $\mathfrak g=A$ is complex simple.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras#Subalgebras and Ideals|Subalgebras and Ideals]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Complexification and Real Forms|Complexification and Real Forms]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Semisimple and Simple|Semisimple and Simple Lie Algebras]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep214 - Complexifying a Complex Simple Lie Algebra Viewed as Real|Rep214]] — Starting from a complex simple algebra gives the reverse implication and an explicit pair of conjugate ideals.
- [[06 - Representation Theory/Exercises/Exercise Rep216 - The Lorentz Lie Algebra as Real sl2 of C|Rep216]] — The two factors of the complexified Lorentz algebra are exchanged by entrywise conjugation.
- [[06 - Representation Theory/Exercises/Exercise Rep209 - The Real and Complex Decompositions of so4|Rep209]] — For the compact real form the summands are individually stable under conjugation and yield proper real ideals.

## Notes

- **Source and proof.** Hall supplies the exercise and its hint. The independent proof adapts the fixed-point map from Theorem 7.32 and obtains the decomposition directly from one proper ideal.
- **Dependencies.** The argument assumes neither a decomposition theorem for $L$ nor the existence of a compact real form. It uses only the realification notation from Exercise 12.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
