---
title: "Exercise LA284: Hopf Map from Unit Vectors to Complex Lines"
topic: linear-algebra
difficulty: advanced
status: not-started
tags:
  - exercise
  - linear-algebra
  - complex-projective-line
  - hopf-map
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 2, Ex. 2.3, printed p. 284, PDF p. 296"
created: 2026-08-24
---

# Exercise LA284: Hopf Map from Unit Vectors to Complex Lines

## Problem Statement

> [!question] Exercise 2.3 — unit vectors and subspaces in $\mathbb C^2$
> A proper subspace $W$ of the vector space $\mathbb C^2$ has dimension $1$. Its slope is defined to be $\lambda=y_2/y_1$, where $(y_1,y_2)$ is a nonzero vector in $W$. The slope can be any complex number, or when $y_1=0$, $\lambda=\infty$.
>
> **(a)** Let $z=v_1+v_2i$. Write the formula for stereographic projection $\pi$ (9.2.2) and its inverse function $\sigma$ in terms of $z$.
>
> **(b)** The function that sends a unit vector $(y_1,y_2)$ to $\sigma(y_2/y_1)$ defines a map form the unit sphere $S^3$ in $\mathbb C^2$ to the two-sphere $S^2$. This map can be used to parametrize subspaces by points of $S^2$. Compute the function $\sigma(y_2/y_1)$ on unit vectors $(y_1,y_2)$.
>
> **(c)** What pairs of points of $S^2$ correspond to pairs of subspaces $W$ and $W'$ that are orthogonal with respect to the standard Hermitian form on $\mathbb C^2$?

> [!warning] Source issue and convention
> Part (b) prints “a map form the unit sphere” for “a map from the unit sphere.” The opening sentence concerns **nonzero** proper subspaces. The zero subspace has no nonzero vector from which to compute a slope [S1, Ch. 9, §9.2, Exercise 2.3, printed p. 284, PDF p. 296].

> [!info] Stereographic projection in (9.2.2)
> Artin projects from $p=(1,0,0)$ onto the plane $x_0=0$. For $x\in S^2\setminus\{p\}$, $(v_1,v_2)=(x_1/(1-x_0),x_2/(1-x_0))$. The added point $\infty$ corresponds to $p$ [S1, Ch. 9, §9.2, printed p. 263, PDF p. 275].

## Hints

> [!hint]- Hint 1
> Replace the two real coordinates in the plane by the complex coordinate $z$.

> [!hint]- Hint 2
> If $(y_1,y_2)$ is a unit vector with $y_1\ne0$, then $1+|y_2/y_1|^2=1/|y_1|^2$. Check $y_1=0$ separately.

> [!hint]- Hint 3
> A unit vector orthogonal to $(y_1,y_2)$ is $(-\overline{y_2},\overline{y_1})$.

## Solution

> [!success]- Solution
> ### Approach
> Substitute the complex slope into inverse stereographic projection and test the resulting coordinates under phase changes and orthogonal complementation.
>
> ### Proof
> **(a)** For $(x_0,x_1,x_2)\in S^2$ away from the north pole,
>
> $$
> \pi(x_0,x_1,x_2)=
> \frac{x_1+ix_2}{1-x_0}.
> $$
>
> Conversely, $x_1+ix_2=z(1-x_0)$ and the sphere equation give $|z|^2(1-x_0)^2=1-x_0^2$. Cancelling $1-x_0$ and solving for the three coordinates gives, for $z\in\mathbb C$,
>
> $$
> \sigma(z)=
> \left(
> \frac{|z|^2-1}{|z|^2+1},
> \frac{2\operatorname{Re}z}{|z|^2+1},
> \frac{2\operatorname{Im}z}{|z|^2+1}
> \right),
> $$
>
> and $\sigma(\infty)=(1,0,0)$.
>
> **(b)** If $|y_1|^2+|y_2|^2=1$ and $y_1\ne0$, then
>
> $$
> \sigma(y_2/y_1)=
> \left(
> |y_2|^2-|y_1|^2,\,
> 2\operatorname{Re}(y_2\overline{y_1}),\,
> 2\operatorname{Im}(y_2\overline{y_1})
> \right).
> $$
>
> The same formula gives $(1,0,0)$ when $y_1=0$. Two unit vectors have the same image exactly when their slopes agree, including the value $\infty$, since $\sigma$ is injective. Equal slopes mean they span the same complex line. Their lengths then force the scalar relating them to have modulus one. Thus the fibre through $y$ is exactly $\{e^{i\theta}y:\theta\in\mathbb R\}$.
>
> **(c)** The orthogonal line is spanned by
>
> $$
> (-\overline{y_2},\overline{y_1}).
> $$
>
> Substitution into the formula in part (b) negates every coordinate. Conversely, each point determines a unique line by part (b), so only the orthogonal line can give the antipode.
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Hopf Fibration|Hopf Fibration]] — The common phase in part (b) gives a circle over every complex line.
- [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations|Fiber Bundles and Fibrations]] — The slope and a phase identify the inverse image of one coordinate patch with a product.
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]] — Taking the first column of a matrix in $SU_2$ identifies the diagonal longitude action with the common phase of $y$.
- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]] — The fibre over a line is its unit circle.
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups|Topology of Matrix Groups]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA289 - Fibres of the First-Column Map on SO3|LA289]] — The spin cover takes the phase circle in part (b) two-to-one onto the circle of rotations with a given first column.

## Notes

- **Transcription correction.** The sentence in part (b) about parametrizing subspaces by points of $S^2$ was missing from the earlier note. It has been restored from the printed exercise.
- **Source status.** Artin supplies (9.2.2) and the question [S1, Ch. 9, §9.2, printed pp. 263 and 284, PDF pp. 275 and 296]. The formulas, phase fibres and antipodal characterization are independently derived. The map in part (b) is the [[06 - Representation Theory/Concepts/Hopf Fibration#From a slope to a point on the sphere|Hopf fibration in stereographic coordinates]].
