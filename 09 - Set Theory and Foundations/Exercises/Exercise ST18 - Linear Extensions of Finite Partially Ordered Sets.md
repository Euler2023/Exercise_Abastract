---
title: "Exercise ST18: Linear Extensions of Finite Partially Ordered Sets"
topic: set-theory
difficulty: beginner
status: not-started
tags:
  - exercise
  - set-theory
  - partially-ordered-sets
  - finite-sets
  - induction
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 10, Section 10.9, Exercise 6, printed p. 305, PDF p. 311"
source_refs:
  - "S10/ch-10/sec-9/ex-6"
created: 2026-12-26
---

# Exercise ST18: Linear Extensions of Finite Partially Ordered Sets

## Problem Statement

> [!question] Original Chapter 10, Exercise 6
> Show that any finite partially ordered set $E$ can be enumerated in nondecreasing order.

> [!info] What nondecreasing order means
> In the proof of Proposition 10.38, Hall spells out the condition for an enumeration $\eta_1,\ldots,\eta_l$ of his finite set of weights [S10, §10.8, printed p. 304, PDF p. 310]. In the present notation, list every element of $E$ exactly once as $x_1,\ldots,x_n$ so that
> $$
> x_j\preceq x_k\quad\Longrightarrow\quad j\le k.
> $$
> The total order by position is a **linear extension** of $\preceq$. Incomparable elements can occur in the list. Requiring $x_j\preceq x_k$ whenever $j\le k$ would force $E$ itself to be totally ordered.

> [!warning] Source issue in the printed hint
> The minimal-element assertion needs the word **nonempty** [S10, §10.9, printed p. 305, PDF p. 311]. The empty set has no minimal element, but the empty list satisfies the exercise.

## Hints

> [!hint]- Hint 1
> If a proposed first element has a strictly smaller element, where would the smaller one have to appear?

> [!hint]- Printed hint
> Every finite partially ordered set has a minimal element, that is, an element $x\in E$ such that no $y\ne x$ in $E$ is smaller than $x$.

> [!hint]- Hint 2
> In a nonempty finite set, follow a strictly descending sequence until it stops. Remove its last element, order the remaining set by induction, and put the removed element first.

## Solution

> [!success]- Solution
> ### Approach
> Choose a minimal element for the first position. Its minimality ensures that no later element should have come before it. All other comparisons belong to a smaller poset.
>
> ### Proof
> We induct on $n=|E|$. For $n=0$, the empty list contains every element exactly once and the required implication holds vacuously.
>
> Suppose $n>0$ and the assertion holds for every poset of size $n-1$. Write $y\prec x$ if $y\preceq x$ and $y\ne x$. Start at any element of $E$. Whenever the current element has a strictly smaller element, move to one such element. Transitivity and antisymmetry of the partial order make $\prec$ transitive and irreflexive. A repetition would therefore imply $x\prec x$ for some $x$. Since there are only $n$ elements, the process stops after at most $n-1$ moves. Its endpoint $x_1$ is minimal.
>
> Restrict $\preceq$ to $E\setminus\{x_1\}$. By induction, this set has an enumeration $x_2,\ldots,x_n$ respecting all its comparisons. Prepending $x_1$ lists each element of $E$ exactly once.
>
> Suppose $x_j\preceq x_k$. If $j,k\ge2$, then $j\le k$ by induction. If $j=1$, the index inequality holds automatically. If $k=1$, minimality gives $x_j=x_1$, hence $j=1$ as well. This proves the required implication in every case. Ordering the elements by their positions now gives a total order extending $\preceq$.

## Related Concepts

- [[09 - Set Theory and Foundations/Concepts/Partially Ordered Sets and Zorns Lemma#Definition|Partially Ordered Sets]]
- [[09 - Set Theory and Foundations/Concepts/Mathematical Induction and Peano Arithmetic#Definition|Mathematical Induction]]

## Related Exercises

- [[09 - Set Theory and Foundations/Exercises/Exercise ST16 - Upper Bounds and Maximal Elements|ST16]] — Reversing the order turns the distinction between maximal and greatest into the distinction between minimal and least.
- [[09 - Set Theory and Foundations/Exercises/Exercise ST11 - Surjections Between Finite Sets|ST11]] — Both induction arguments remove one element and check which conditions must be preserved on the smaller set.

## Notes

- **Source and proof.** Hall invokes this exercise in the proof of Proposition 10.38. The independent induction above also proves the corrected hint by finite descent.
- **Minimal versus least.** If $a\prec c$ and $b\prec c$ with $a,b$ incomparable, either $a$ or $b$ can be chosen first. Both $(a,b,c)$ and $(b,a,c)$ extend the order, although the poset has no least element.
- **Computational check.** Enumerating strict partial orders on labeled sets of sizes $0,1,2,3,4$ gave $1,1,3,19,219$ orders, respectively. Repeated removal of a minimal element produced a list respecting every strict comparison in all $243$ cases.

> [!warning] Source issue in the application to character expansions
> For the finite weight set $S_\mu$ of Definition 10.35, Proposition 10.36 gives $Q_{W_\eta}=\sum_{\gamma\preceq\eta}a_\gamma^\eta Q_{V_\gamma}$ with $\gamma\in S_\mu$ and $a_\eta^\eta=1$ [S10, §10.8, (10.35), printed pp. 300–301, PDF pp. 306–307]. With $\eta_1,\ldots,\eta_l$ ordered as above, the coefficient of $Q_{V_{\eta_j}}$ in $Q_{W_{\eta_k}}$ can be nonzero only if $j\le k$. Thus the upper triangular matrix has entries $A_{jk}=a_{\eta_j}^{\eta_k}$, taking absent coefficients to be zero.
>
> Proposition 10.38 prints $A_{jk}=a_{\eta_k}^{\eta_j}$, the transpose, which is lower triangular. Both matrices have ones on the diagonal. The proof writes $Q_{V_{\lambda_j}}$ for $Q_{V_{\eta_j}}$ and refers to Proposition 10.38 for the expansion supplied by Proposition 10.36 [S10, §10.8, printed p. 304, PDF p. 310].

- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 10|Hall Chapter 10]]
