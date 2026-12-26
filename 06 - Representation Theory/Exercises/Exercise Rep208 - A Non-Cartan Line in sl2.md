---
title: "Exercise Rep208: A Non-Cartan Line in sl2"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - cartan-subalgebras
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 2, printed p. 194, PDF p. 201"
source_refs:
  - "S10/ch-7/sec-8/ex-2"
created: 2026-12-26
---

# Exercise Rep208: A Non-Cartan Line in sl2

## Problem Statement

> [!question] Original Chapter 7, Exercise 2
> Give an example of a maximal commutative subalgebra of $\mathfrak{sl}(2;\mathbb C)$ that is not a Cartan subalgebra.

> [!info] Maximal commutativity and the extra Cartan condition
> Hall lists $\mathfrak{sl}(2;\mathbb C)$ among the complex semisimple Lie algebras [S10, §7.1, Example 7.3, printed pp. 170–171, PDF pp. 177–178]. By Definition 7.10 a complex subspace of such an algebra is Cartan if it is commutative, equals its centralizer, and every element acts diagonalizably by the adjoint action on the ambient algebra. The first two properties characterize maximal commutative subalgebras [S10, §7.2, printed pp. 174–175, PDF pp. 181–182].
>
> In Hall's basis $X=E_{12}$, $Y=E_{21}$ and $H=\operatorname{diag}(1,-1)$ the brackets are
> $$
> [H,X]=2X,\qquad [H,Y]=-2Y,\qquad [X,Y]=H
> $$
> [S10, §4.6, (4.11), printed p. 96, PDF p. 107].

## Hints

> [!hint]- Hint 1
> Compare the lines through $H$ and $X$. Compute the centralizer of the second one inside the traceless matrices.

> [!hint]- Hint 2
> Follow the successive images of $Y$ under $\operatorname{ad}_X$ on the full three-dimensional algebra. What would diagonalizability imply for this operator?

## Solution

> [!success]- Solution
> ### Approach
> Use the line through the raising matrix. Its centralizer is as small as possible, yet the adjoint action has a nontrivial nilpotent chain.
>
> ### Proof
> Put $\mathfrak a=\mathbb C X$. This line is a commutative subalgebra since $[X,X]=0$. For any element $A=aH+bX+cY$,
> $$
> [X,A]=-2aX+cH.
> $$
> The independence of $X,H$ gives $[X,A]=0$ precisely when $a=c=0$. Thus the centralizer of $\mathfrak a$ in $\mathfrak{sl}(2;\mathbb C)$ is exactly $\mathfrak a$. Every commutative subalgebra containing $\mathfrak a$ lies in that centralizer, proving maximality.
>
> On the full algebra the adjoint action is
> $$
> Y\xrightarrow{\operatorname{ad}_X}H
> \xrightarrow{\operatorname{ad}_X}-2X
> \xrightarrow{\operatorname{ad}_X}0.
> $$
> Since $Y,H,-2X$ are a basis, $(\operatorname{ad}_X)^3=0$ and $(\operatorname{ad}_X)^2\ne0$. A diagonalizable nilpotent operator has only zero eigenvalues and must vanish. Hence $\operatorname{ad}_X$ fails the third condition in Definition 7.10, and $\mathfrak a$ gives the requested example.

## Related Concepts

- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Cartan Subalgebra|Cartan Subalgebra]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[04 - Linear Algebra and Modules/Concepts/Diagonalization|Diagonalization]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep207 - Maximal Commutative Subalgebras of the Heisenberg Algebra|Rep207]] — The nilpotence obstruction there affects every maximal commutative subalgebra.
- [[06 - Representation Theory/Exercises/Exercise Rep200 - Restricting the Adjoint Representation of sl3 to sl2|Rep200]] — The three-dimensional summand has the same adjoint action, with $X$ raising and $Y$ lowering along its three weight lines.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA170 - Rank and Spectrum of the Commutator Operator|LA170]] — Its eigenvalue-difference formula predicts the zero spectrum of the commutator with $E_{12}$ on the full matrix space.

## Notes

- **Source and proof.** Hall asks for an example on printed p. 194 / PDF p. 201. The centralizer and nilpotence calculations are independent.
- **Comparison.** The line $\mathbb C H$ is Cartan. The displayed brackets show that $\operatorname{ad}_H$ is diagonal in the basis $H,X,Y$ with eigenvalues $0,2,-2$, so its kernel is precisely $\mathbb C H$ and all multiples act diagonalizably.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
