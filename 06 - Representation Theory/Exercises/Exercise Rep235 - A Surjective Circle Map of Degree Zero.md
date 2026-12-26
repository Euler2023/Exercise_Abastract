---
title: "Exercise Rep235: A Surjective Circle Map of Degree Zero"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - mapping-degree
  - smooth-manifolds
  - circle
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 11, Section 11.8, Exercise 4, printed p. 342, PDF p. 347"
source_refs:
  - "S10/ch-11/sec-8/ex-4"
created: 2026-12-26
---

# Exercise Rep235: A Surjective Circle Map of Degree Zero

## Problem Statement

> [!question] Original Chapter 11, Exercise 4
> Give an example of closed, oriented manifolds $M$ and $N$ of the same dimension and a smooth map $f:M\to N$ such that $f$ has mapping degree zero but $f$ is, nevertheless, surjective.

> [!info] What the degree counts
> In §11.3, “closed” means compact, connected and without boundary. For a smooth map between closed oriented manifolds of the same dimension $n\ge1$, a value $q$ is regular if the derivative at each point of $f^{-1}(q)$ is invertible. Its signed count assigns $+1$ to an orientation-preserving derivative and $-1$ to an orientation-reversing one [S10, Definitions 11.13 and 11.15, printed pp. 317–318, PDF pp. 322–323].
>
> Theorem 11.16 gives a common signed count for all regular values. Hall calls it the mapping degree in the paragraph following the theorem. Corollary 11.17 deduces surjectivity from a nonzero count [S10, §11.3, printed p. 318, PDF p. 323]. This exercise asks why that implication cannot be reversed.

## Hints

> [!hint]- Hint 1
> Let the source and target both be circles. Travel once around the target and then retrace the path. Where do the local signs cancel?

> [!hint]- Hint 2
> Use a smooth periodic real angle whose range is $[-\pi,\pi]$. Evaluate the derivative at the points where that angle is zero.

## Solution

> [!success]- Solution
> ### Approach
> Use the height of a point on the circle to prescribe the target angle. Opposite sides of the source circle pass through the same heights in opposite directions.
>
> ### Proof
> Give $M=N=S^1$ the counterclockwise orientation. The circle is a compact connected one-dimensional smooth manifold without boundary. Define
> $$
> f(z)=\exp(i\pi\operatorname{Im}z),\qquad
> f(e^{it})=e^{i\pi\sin t}.
> $$
> This is smooth because it is the restriction of a smooth function of the real coordinates. Every point of the target is $e^{is}$ for some $s\in[-\pi,\pi]$. Choose $t$ with $\sin t=s/\pi$. Then $f(e^{it})=e^{is}$, proving surjectivity, including the endpoint value $-1$.
>
> In positively oriented angle coordinates the derivative is $\pi\cos t$. The value $1$ can occur only when $\pi\sin t=0$, since the only multiple of $2\pi$ in the range is zero. The two preimages correspond to $t=0$ and $t=\pi$ modulo $2\pi$. The derivatives there are $\pi$ and $-\pi$. Thus $1$ is regular and
> $$
> \deg f=1-1=0.
> $$
> One can also check the entire regular set. Each $s\in(-\pi,\pi)$ gives exactly two solutions modulo $2\pi$, with opposite nonzero cosines. The remaining point $-1$ has preimages $i,-i$, where the derivative vanishes. Thus every regular value has two preimages and signed count zero.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Mapping Degree|Mapping Degree]]
- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map#Definition|Fibers of a Map]]
- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components#Continuous images and elementary constructions|Continuous Images and Paths]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep234 - Continuous Characters of a Torus|Rep234]] — A nonconstant circle homomorphism has angle $mt$ with fixed nonzero derivative, so its local signs cannot cancel.
- [[06 - Representation Theory/Exercises/Exercise Rep236 - Moving a Point by Diffeomorphisms of a Rectangle|Rep236]] — Its local deformation lets Hall compare the signed counts at two regular values in the proof of Theorem 11.16.

## Notes

- **Source and proof.** Hall poses the question and supplies the signed-count definition. The example and the calculation of all its regular fibers are independent. Computing at $1$ alone uses Theorem 11.16, while the direct check at every regular value also establishes the count without invoking that theorem.
- **Why smoothness matters here.** The map reverses direction at the two stationary points of the height function. A piecewise linear angle with a sharp turn could give the same cancellation and fail to be smooth.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 11|Hall Chapter 11]]
