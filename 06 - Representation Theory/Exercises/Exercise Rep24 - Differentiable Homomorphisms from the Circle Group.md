---
title: "Exercise Rep24: Differentiable Homomorphisms from the Circle Group"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - circle-group
  - real-representations
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 5, Ex. 5.10, printed p. 286, PDF p. 298"
created: 2026-08-24
---

# Exercise Rep24: Differentiable Homomorphisms from the Circle Group

## Problem Statement

> [!question] Exercise 5.10
> Determine the differentiable homomorphisms from the circle group $SO_2$ to $GL_n$.

> [!info] Target field and one-parameter groups
> Artin's Theorem 9.5.2 treats $GL_n(\mathbb R)$ and $GL_n(\mathbb C)$. A differentiable homomorphism from $(\mathbb R,+)$ into either group is $t\mapsto e^{tA}$ with $A$ its derivative at zero, and every such exponential gives a homomorphism [S1, printed pp. 272–273, PDF pp. 284–285]. We give both versions of the classification.

## Hints

> [!hint]- Hint 1
> Pull the homomorphism back along $\theta\mapsto R(\theta)$ and write it as $e^{\theta A}$.

> [!hint]- Hint 2
> The period condition is $e^{2\pi A}=I$. Average an inner product over the circle to make the image orthogonal.

## Solution

> [!success]- Solution
> ### Approach
> Reduce the generator to real rotation blocks or complex eigenlines in an invariant metric and read off the allowed frequencies from periodicity.
>
> ### Proof
> Write $R(\theta)$ for rotation through $\theta$ in the real plane. Pulling back along $\theta\mapsto R(\theta)$ gives
>
> $$
> \rho(R(\theta))=e^{\theta A},\qquad e^{2\pi A}=I.
> $$
>
> Conversely, $e^{2\pi A}=I$ makes this formula independent of the representative of the angle. It defines a differentiable homomorphism since the angle can be chosen smoothly near each point.
>
> **An invariant inner product.** Start with a positive definite Euclidean or Hermitian inner product $h$ and set
>
> $$
> h_0(v,w)=\frac{1}{2\pi}\int_0^{2\pi}h(e^{\theta A}v,e^{\theta A}w)\,d\theta.
> $$
>
> This is positive definite because each $e^{\theta A}$ is invertible. Translating the angle in a periodic integral preserves its value, so $h_0$ is invariant. In an $h_0$-orthonormal basis, differentiating $(e^{\theta A})^*e^{\theta A}=I$ at zero gives $A^*=-A$.
>
> **Real target.** The matrix $-A^2=A^{\mathsf T}A$ is real symmetric and positive semidefinite. The real spectral theorem [S1, Theorem 8.6.10, printed p. 245, PDF p. 257] splits the space into orthogonal eigenspaces, each preserved by $A$. Its zero eigenspace is $\ker A$. On an eigenspace for $\lambda^2>0$, choose $\lambda>0$ and a unit vector $u$. Then $v=Au/\lambda$ has norm one, is perpendicular to $u$ by skew-symmetry, and satisfies $Av=-\lambda u$. The plane they span is invariant, as is its orthogonal complement since $A^{\mathsf T}=-A$. Repeating gives blocks
>
> $$
> \begin{pmatrix}0&-\lambda\\\lambda&0\end{pmatrix}
> \quad\text{whose exponentials at time }\theta\text{ are }R(\lambda\theta).
> $$
>
> The period condition gives $R(2\pi\lambda)=I$, hence $\lambda$ is a positive integer. All real homomorphisms are therefore
>
> $$
> \rho(R(\theta))=P\operatorname{diag}
> \bigl(I_r,R(m_1\theta),\ldots,R(m_k\theta)\bigr)P^{-1},
> $$
>
> with $P\in GL_n(\mathbb R)$, $r+2k=n$ and $m_j\in\mathbb Z_{>0}$. Each formula works. The eigenvalues of the original generator are $0$ with multiplicity $r$ and the pairs $\pm im_j$, so the unordered block sizes and frequencies classify the homomorphisms up to conjugacy.
>
> **Complex target.** Here $-iA$ is Hermitian and thus unitarily diagonalizable with real eigenvalues [S1, Corollary 8.6.7, printed p. 244, PDF p. 256]. The period condition makes these eigenvalues integers. The full list consists of all $GL_n(\mathbb C)$-conjugates of
>
> $$
> \operatorname{diag}(e^{ik_1\theta},\ldots,e^{ik_n\theta}),
> \qquad k_j\in\mathbb Z.
> $$
>
> Each is a homomorphism, and the spectrum of $A$ again recovers the multiset of weights. $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory Definition]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|Normal Operators and the Spectral Theorem]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep23 - Kernels of One-Parameter Groups|Rep23]] — The circle quotient requires $2\pi\mathbb Z$ to lie in the kernel.
- [[06 - Representation Theory/Exercises/Exercise Rep99 - Representations of the Circle Group|Rep99]] — Over $\mathbb C$, rotation blocks split into pairs of opposite weights.
- [[06 - Representation Theory/Exercises/Exercise Rep182 - Real Irreducibility and the Commutant of SO2|Rep182]] — The basic rotation plane is irreducible over $\mathbb R$.

## Notes

- The integer $m_j$ is the weight or winding number of the corresponding real two-dimensional summand.
- **Source status:** Ex. 5.10 was visually checked at [S1, Ch. 9, §9.5, printed p. 286, PDF p. 298]. The independent proof derives the real rotation blocks from the symmetric spectral theorem and treats the complex weights separately.
