---
title: "Exercise Rep270: Double Extension by a Skew Derivation"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - invariant-forms
  - derivations
  - central-extensions
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 2, Section 2.10, Exercise 2.10, printed p. 28, PDF p. 51"
source_refs:
  - "S9/ch-2/sec-10/ex-10"
created: 2026-12-26
---

# Exercise Rep270: Double Extension by a Skew Derivation

## Problem Statement

> [!question] Original Exercise 2.10
> Let $\mathfrak g_0$ be a finite-dimensional Lie algebra with the bracket $[\, ,\, ]_0$ and a nondegenerate invariant symmetric bilinear form $(\,.\mid.\,)$. Let $\bar d$ be a derivation of the Lie algebra $\mathfrak g_0$ such that $(\bar d(x)\mid y)=-(x\mid\bar d(y))$ for $x,y\in\mathfrak g_0$. Set $\mathfrak g=\mathfrak g_0\oplus\mathbb C c\oplus\mathbb C d$, where $c$ and $d$ are some symbols, and define a bracket $[\, ,\, ]$ on $\mathfrak g$ by:
> $$
> \begin{gathered}
> [x,y]=[x,y]_0+(\bar d(x)\mid y)c\text{ for }x,y\in\mathfrak g_0,\\
> [c,x]=0\text{ for }x\in\mathfrak g;\quad [d,x]=\bar d(x).
> \end{gathered}
> $$
> Check that this is a Lie algebra operation. Extend the bilinear form $(\,.\mid.\,)$ from $\mathfrak g_0$ to $\mathfrak g$ by setting
> $$
> (d\mid d)=(c\mid c)=0,\quad (c\mid d)=1,\quad
> (c\mid\mathfrak g_0)=0,\quad(d\mid\mathfrak g_0)=0.
> $$
> Show that this is a nondegenerate symmetric invariant bilinear form on $\mathfrak g$.

> [!info] Domain and conventions
> The derivation $\bar d$ acts on $\mathfrak g_0$. Thus $[d,x]=\bar d(x)$ is prescribed for $x\in\mathfrak g_0$. Extend the bracket by bilinearity and alternation, with $[d,d]=[d,c]=0$. Extend the form by symmetry. Write $B_0$ for the original form, $B$ for the extension and $D=\bar d$. Invariance means $B([x,y],z)=B(x,[y,z])$ [S9, §2.2, Theorem 2.2(a), printed p. 17, PDF p. 40].

## Hints

> [!hint]- Hint 1
> Set $\omega(x,y)=B_0(Dx,y)$. For three old vectors only the coefficient of $c$ needs to be checked in Jacobi.

> [!hint]- Hint 2
> Use $T(x,y,z)=B_0([x,y]_0,z)$. What does the derivation rule give for the sum obtained by applying $D$ in each slot?

> [!hint]- Hint 3
> For invariance involving one $d$, compute both $B([x,y],d)$ and $B([d,x],y)$.

## Solution

> [!success]- Solution
> ### Approach
> The same alternating form controls the new central bracket and the pairing with $d$. Verify Jacobi on the central extension, then check that the derivation still acts on that extension.
>
> ### Proof
> The form $\omega(x,y)=B_0(Dx,y)$ is alternating by symmetry of $B_0$ and skewness of $D$. Hence the prescribed bracket is alternating. For $x,y,z\in\mathfrak g_0$, define $T(x,y,z)=B_0([x,y]_0,z)$. This is alternating because the bracket is alternating and invariance makes $T$ cyclic. The derivation and skewness identities give
> $$
> \begin{aligned}
> T(Dx,y,z)+T(x,Dy,z)
> &=B_0(D[x,y]_0,z)\\
> &=-T(x,y,Dz).
> \end{aligned}
> $$
> **Jacobi.** On three old vectors the $\mathfrak g_0$-part is Jacobi for the original bracket. The central coefficient in the cyclic sum of $[x,[y,z]]$ is
> $$
> \sum_{\mathrm{cyc}}\omega(x,[y,z]_0)
> =T(Dx,y,z)+T(x,Dy,z)+T(x,y,Dz)=0.
> $$
> For $d,x,y$ the identity is $[d,[x,y]]=\bigl[ [d,x],y\bigr]+[x,[d,y]]$. The old components agree by the derivation property, and on the right the central coefficient is
> $$
> \omega(Dx,y)+\omega(x,Dy)=B_0(D^2x,y)+B_0(Dx,Dy)=0.
> $$
> The left has zero central component. Triples involving $c$ vanish by centrality and those with two copies of $d$ cancel by alternation. This proves Jacobi on the whole space.
>
> **The form.** The new block of the Gram matrix is $\begin{pmatrix}0&1\\1&0\end{pmatrix}$, with determinant $-1$. Its orthogonality to the nondegenerate old block gives nondegeneracy, and symmetry holds by construction.
>
> For invariance it suffices to check cyclicity of $B([u,v],w)$. On old triples this is cyclicity of $T$ because $c$ is orthogonal to $\mathfrak g_0$. With one $d$ we have
> $$
> B([d,x],y)=B_0(Dx,y)=B([x,y],d)
> =-B_0(Dy,x)=B([y,d],x).
> $$
> Two copies of $d$ give zero since $D$ takes values in $\mathfrak g_0$. Triples with $c$ also give zero since every bracket is orthogonal to $c$. This completes the verification.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras#Double extension by a skew derivation|Double Extension by a Skew Derivation]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Key Properties|The Jacobi Identity]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Skew-Symmetric Bilinear Forms|Skew-Symmetric Bilinear Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]
- [[06 - Representation Theory/Concepts/Affine Lie Algebras#Central Extension|Central Extensions]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep118 - Inner Derivations and the Adjoint Lie Map|Rep118]] — The Jacobi identity with one distinguished element is exactly the derivation identity used here.
- [[06 - Representation Theory/Exercises/Exercise Rep271 - Reduction of a Solvable Lie Algebra with an Invariant Form|Rep271]] — The reverse construction recovers the skew derivation and the central coefficient from a solvable algebra.
- [[06 - Representation Theory/Exercises/Exercise Rep266 - Proportionality of Invariant Forms and Its Limits|Rep266]] — The four-dimensional zero-matrix example there is obtained by double extension of an abelian plane.

## Notes

- **Proof status.** Independent verification of the construction, often called a double extension. In general $\mathfrak g_0$ is a vector-space summand and a quotient of $c^\perp$, but its displayed copy is closed under the new bracket only when $\omega=0$.
- For example, take an abelian plane spanned by isotropic vectors $e,f$ with $B_0(e,f)=1$ and $De=e$, $Df=-f$. Then $[e,f]=c$, $[d,e]=e$ and $[d,f]=-f$, giving the example in §2.9 with a one-by-one zero matrix [S9, printed p. 26, PDF p. 49].
- **Finite check.** Evaluating the abelian-plane example on all $4^3=64$ ordered triples of the basis $e,f,c,d$ verified Jacobi and invariance. Pairing $[x,y]$ with $d$ on the plane recovered the alternating matrix with upper-right entry $1$. This checks the signs in that example.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 2|Kac Chapter 2]]
