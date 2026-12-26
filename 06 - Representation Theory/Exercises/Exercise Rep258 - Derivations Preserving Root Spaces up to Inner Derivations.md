---
title: "Exercise Rep258: Derivations Preserving Root Spaces up to Inner Derivations"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - derivations
  - root-spaces
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 1, Section 1.8, Exercise 1.9, printed p. 13, PDF p. 36"
source_refs:
  - "S9/ch-1/sec-8/ex-9"
created: 2026-12-26
---

# Exercise Rep258: Derivations Preserving Root Spaces up to Inner Derivations

## Problem Statement

> [!question] Original Exercise 1.9
> Let $\mathfrak g$ be a Lie algebra, $\mathfrak h\subset\mathfrak g$ a finite dimensional diagonalizable subalgebra, $\mathfrak g=\bigoplus_{\alpha\in Q}\mathfrak g_\alpha$ the root space decomposition such that $\mathfrak g_0=\mathfrak h$. Show that $\operatorname{der}\mathfrak g=(\operatorname{der}\mathfrak g)_0+\operatorname{ad}\mathfrak g$, where $(\operatorname{der}\mathfrak g)_0$ consists of endomorphisms preserving the root space decomposition.

> [!info] Root spaces and derivations
> Here $\mathfrak g_\alpha=\{x:[t,x]=\alpha(t)x\text{ for all }t\in\mathfrak h\}$. This is the simultaneous eigenspace convention of (1.3.1) and (1.5.1) [S9, §§1.3, 1.5, printed pp. 6, 8, PDF pp. 29, 31]. Only the algebraic direct sum is used. The zero-space hypothesis says precisely that the centralizer of $\mathfrak h$ is $\mathfrak h$ itself. In particular $\mathfrak h$ is abelian.
>
> A derivation is a linear map $d$ with $d[x,y]=[dx,y]+[x,dy]$. The subscript $0$ singles out **derivations** carrying every $\mathfrak g_\alpha$ into itself. The inner derivation $\operatorname{ad}z$ sends $x$ to $[z,x]$. Its derivation rule is the Jacobi identity.

## Hints

> [!hint]- Printed hint
> Choose $h\in\mathfrak h$ such that $\langle\alpha,h\rangle\ne0$ for all $\alpha\in Q,\alpha\ne0$. Adding to $d\in\operatorname{der}\mathfrak g$ an inner derivation, one can assume that $d(h)\in\mathfrak h$. Deduce that $d(\mathfrak h)\subset\mathfrak h$ and $d(\mathfrak g_\alpha)\subset\mathfrak g_\alpha$.

> [!hint]- Hint 1
> Project the identity $d[s,t]=0$ for $s,t\in\mathfrak h$ to a single nonzero root space. How many projections of $d|_{\mathfrak h}$ can be nonzero?

> [!hint]- Hint 2
> Subtract the nonzero components on $\mathfrak h$ by adding $\operatorname{ad}z$. For the resulting derivation $D$, compare the $\beta$-components of $D[t,x]$ when $x\in\mathfrak g_\alpha$ and $\beta\ne\alpha$.

## Solution

> [!success]- Solution
> ### Approach
> The restriction of a derivation to the finite-dimensional subalgebra has only finitely many nonzero weight components. Cancel them one at a time by a single inner derivation. The remaining derivation preserves each simultaneous eigenspace.
>
> ### Proof
> Write $P_\alpha$ for projection to $\mathfrak g_\alpha$ and take $d\in\operatorname{der}\mathfrak g$. The set
> $$
> S=\{\alpha\ne0:P_\alpha d|_{\mathfrak h}\ne0\}
> $$
> is finite. Indeed, for each member of a finite basis of $\mathfrak h$ its image has finite support, and the union of those supports contains $S$.
>
> For $s,t\in\mathfrak h$ project $0=d[s,t]$ to degree $\alpha\in S$. This gives
> $$
> -\alpha(t)P_\alpha d(s)+\alpha(s)P_\alpha d(t)=0.
> $$
> Choose $s_\alpha$ with $\alpha(s_\alpha)\ne0$ and put
> $$
> z_\alpha=\frac{P_\alpha d(s_\alpha)}{\alpha(s_\alpha)},\qquad
> z=\sum_{\alpha\in S}z_\alpha.
> $$
> Thus $P_\alpha d(t)=\alpha(t)z_\alpha$ and $[z_\alpha,t]=-\alpha(t)z_\alpha$. Consequently $D=d+\operatorname{ad}z$ maps $\mathfrak h$ into $\mathfrak g_0=\mathfrak h$.
>
> For $x\in\mathfrak g_\alpha$ and $t\in\mathfrak h$, apply $D$ to $[t,x]=\alpha(t)x$ to obtain
> $$
> \alpha(t)Dx=\alpha(Dt)x+[t,Dx].
> $$
> If $\beta\ne\alpha$, the $\beta$-component satisfies $(\alpha(t)-\beta(t))P_\beta Dx=0$ for every $t$. Distinct functionals differ somewhere, so this component vanishes. Therefore $D$ preserves every root space and $d=D-\operatorname{ad}z$ lies in the indicated sum. Both summands consist of derivations, giving the reverse inclusion.
>
> The $\alpha$-component also gives $\alpha(Dt)x=0$. For all occurring weights together, this says $[Dt,\mathfrak g]=0$. This stronger conclusion will be useful in [[06 - Representation Theory/Exercises/Exercise Rep259 - Inner Derivations of the Central Quotient|Rep259]].

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Derivations and the root grading|Derivations and the Root Grading]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Key Properties|Lie Algebras — Jacobi and the Adjoint Operator]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Basic Definitions|Weights and Weight Spaces]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum#Infinite Direct Sums|Infinite Direct Sums]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA702 - Finite Unions of Proper Real Subspaces|LA702]] — Avoiding finitely many hyperplanes suffices for the components of a fixed restriction, even when the whole weight set is infinite.
- [[06 - Representation Theory/Exercises/Exercise Rep118 - Inner Derivations and the Adjoint Lie Map|Rep118]] — Lang uses Jacobi to prove that the inner correction $\operatorname{ad}z$ is itself a derivation.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA428 - Commuting Maps Preserve Eigenvectors|LA428]] — A commuting operator preserves each eigenspace, the linear algebra behind the final simultaneous eigenspace argument.
- [[06 - Representation Theory/Exercises/Exercise Rep259 - Inner Derivations of the Central Quotient|Rep259]] — The central quotient forces the corrected derivation to vanish on the Cartan subalgebra.
- [[06 - Representation Theory/Exercises/Exercise Rep260 - Derivations of the Derived Kac-Moody Algebra|Rep260]] — On the derived algebra this argument is applied to restricted weights, which can have larger eigenspaces.

## Notes

- **Proof status.** Independent proof of [S9, §1.8, Exercise 1.9, printed p. 13, PDF p. 36]. The sum need not be direct since $\operatorname{ad}\mathfrak h$ already preserves every root space.
- **Scope of the printed hint.** For the root lattice $Q=\sum_i\mathbb Z\alpha_i$ of §1.1 [S9, printed p. 3, PDF p. 26], choose the numbers $\alpha_i(h)$ linearly independent over $\mathbb Q$. This is possible by independence of the simple roots over $\mathbb C$ and the infinite dimension of $\mathbb C$ over $\mathbb Q$. For an arbitrary simultaneous eigenspace decomposition there may be no such $h$. For example take $\mathfrak h=\mathbb C^2$ acting on an abelian direct sum of lines indexed by all nonzero $\alpha\in\mathfrak h^*$, by the scalar $\alpha(t)$ on the corresponding line. The semidirect product has zero space $\mathfrak h$, yet every $h$ lies in some nonzero weight's kernel. The finite support argument applies in both settings.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 1|Kac Chapter 1]]
