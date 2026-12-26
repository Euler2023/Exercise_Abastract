---
title: "Exercise LA701: A Real Form and Trace Inner Product for Adjoint-Stable Matrix Lie Algebras"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - lie-algebras
  - complexification
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 5, printed p. 194, PDF p. 201"
source_refs:
  - "S10/ch-7/sec-8/ex-5"
created: 2026-12-26
---

# Exercise LA701: A Real Form and Trace Inner Product for Adjoint-Stable Matrix Lie Algebras

## Problem Statement

> [!question] Original Chapter 7, Exercise 5
> Suppose $\mathfrak g$ is a Lie subalgebra of $M_n(\mathbb C)$ and assume that for all $X\in\mathfrak g$, we have $X^*\in\mathfrak g$, where $X^*$ is the usual matrix adjoint of $X$. Let $\mathfrak k=\mathfrak g\cap\mathfrak u(n)$.
>
> (a) Show that $\mathfrak k$ is a real subalgebra of $\mathfrak g$ and that $\mathfrak g\cong\mathfrak k_{\mathbb C}$.
>
> (b) Define an inner product on $\mathfrak g$ by
> $$
> \langle X,Y\rangle=\operatorname{trace}(X^*Y).
> $$
> Show that this inner product satisfies all the properties in Proposition 7.4.

> [!info] Scalars and complexification
> A subalgebra of the complex Lie algebra $M_n(\mathbb C)$ is a complex subspace closed under brackets. Hall distinguishes a **real subalgebra**, for which only real scalars are required [S10, §3.1, Definition 3.5, printed p. 51, PDF p. 63]. Here $\mathfrak u(n)=\{X:X^*=-X\}$ [S10, §3.4, Proposition 3.24, printed p. 58, PDF p. 70].
>
> In the abstract complexification, $A+iB$ is a formal sum with $A,B\in\mathfrak k$, and the bracket extends by complex bilinearity. Evaluating such sums as matrices identifies $\mathfrak k_{\mathbb C}$ with $\mathfrak k+i\mathfrak k$ if $\mathfrak k\cap i\mathfrak k=0$ [S10, §3.6, Definition 3.36 and Propositions 3.37–3.38, printed pp. 65–66, PDF pp. 77–78].

> [!info] Properties in Proposition 7.4
> For a reductive Lie algebra $\mathfrak g=\mathfrak k_{\mathbb C}$ arising from a compact matrix group, Hall constructs an inner product real on $\mathfrak k$ and satisfying
> $$
> \langle [X,Y],Z\rangle=-\langle Y,[X,Z]\rangle
> \quad(X\in\mathfrak k,\ Y,Z\in\mathfrak g).
> \tag{7.1}
> $$
> With the operation
> $$
> (A+iB)^*=-A+iB\quad(A,B\in\mathfrak k),
> \tag{7.2}
> $$
> every inner product satisfying (7.1) also satisfies
> $$
> \langle [X,Y],Z\rangle=\langle Y,[X^*,Z]\rangle
> \quad(X,Y,Z\in\mathfrak g).
> \tag{7.3}
> $$
> [S10, §7.1, Proposition 7.4, printed p. 171, PDF p. 178]

> [!warning] Source issue in Proposition 7.4
> The quantifiers after (7.1) read “for all $X\in\mathfrak k$ and all $X,Y\in\mathfrak g$.” The second pair should be $Y,Z$ as displayed above. The printed wording repeats $X$ and leaves $Z$ unquantified.

## Hints

> [!hint]- Hint 1
> How does taking the adjoint affect a commutator of two skew-Hermitian matrices?

> [!hint]- Hint 2
> Split $X$ into its skew-Hermitian and Hermitian parts. Divide the second part by $i$ to get another skew-Hermitian matrix.

> [!hint]- Hint 3
> Compare (7.2) with the matrix adjoint. Expand $\operatorname{tr}([X,Y]^*Z)$ and move one factor cyclically to prove (7.3) first.

## Solution

> [!success]- Solution
> ### Approach
> The skew-Hermitian and Hermitian parts of each matrix stay in $\mathfrak g$. This gives a real form and identifies Hall's operation with the matrix adjoint. Cyclicity of trace then gives the adjoint of a commutator operator.
>
> ### Proof
> **(a) The real form.** Since $X\mapsto X^*$ is real-linear, the condition $X^*=-X$ defines a real subspace of $\mathfrak g$. For $A,B\in\mathfrak k$, closure of $\mathfrak g$ under brackets gives $[A,B]\in\mathfrak g$, and
> $$
> [A,B]^*=B^*A^*-A^*B^*=BA-AB=-[A,B].
> $$
> Thus $\mathfrak k$ is a real Lie subalgebra.
>
> Given $X\in\mathfrak g$, define
> $$
> A=\frac{X-X^*}{2},\qquad B=\frac{X+X^*}{2i}.
> $$
> Adjoint stability and complex linearity put both matrices in $\mathfrak g$. Taking adjoints shows $A^*=-A$ and $B^*=-B$, so $X=A+iB$ lies in $\mathfrak k+i\mathfrak k$. Conversely, every such sum belongs to $\mathfrak g$. An element of $\mathfrak k\cap i\mathfrak k$ is both skew-Hermitian and Hermitian, so it vanishes. The decomposition is unique.
>
> The map from $\mathfrak k_{\mathbb C}$ to $\mathfrak g$ evaluating a formal sum is therefore bijective. It is real-linear and carries $-B+iA$ to $i(A+iB)$, so it is complex-linear. On two such sums the matrix commutator expands to
> $$
> [A+iB,C+iD]=[A,C]-[B,D]+i([A,D]+[B,C]),
> $$
> which is the bracket of the complexification. This proves the Lie algebra isomorphism.
>
> **(b) The product and the adjoints.** Expanding the trace gives
> $$
> \langle X,Y\rangle=\sum_{j,k}\overline{X_{jk}}Y_{jk}.
> $$
> This is conjugate symmetric, linear in the second variable and positive definite. For $A,B\in\mathfrak k$ it equals $-\operatorname{tr}(AB)$, which is real because $\overline{\operatorname{tr}(AB)}=\operatorname{tr}(B^*A^*)=\operatorname{tr}(BA)=\operatorname{tr}(AB)$.
>
> Under the identification in (a), the usual matrix adjoint gives
> $$
> (A+iB)^*=A^*-iB^*=-A+iB,
> $$
> exactly (7.2). For $X,Y,Z\in\mathfrak g$, cyclicity of trace gives
> $$
> \begin{aligned}
> \langle [X,Y],Z\rangle
> &=\operatorname{tr}(Y^*X^*Z-X^*Y^*Z)\\
> &=\operatorname{tr}(Y^*X^*Z-Y^*ZX^*)\\
> &=\langle Y,[X^*,Z]\rangle .
> \end{aligned}
> $$
> The bracket in the last line lies in $\mathfrak g$ by adjoint stability. This proves (7.3), and $X^*=-X$ for $X\in\mathfrak k$ gives (7.1).

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras#Complexification and Real Forms|Complexification and Real Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms#Transpose and Conjugate Transpose|Transpose and Conjugate Transpose]]
- [[04 - Linear Algebra and Modules/Concepts/Hilbert-Schmidt Norm|Hilbert-Schmidt Norm]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep173 - Distinct Real Forms of sl2|Rep173]] — The skew-Hermitian decomposition realizes $\mathfrak{su}(2)$ as a real form of $\mathfrak{sl}(2;\mathbb C)$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA268 - Symmetry of Commutators and Anticommutators|LA268]] — Reversing products under the adjoint determines the symmetry of each commutator.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA700 - Unitary Invariance of the Hilbert-Schmidt Inner Product|LA700]] — Unitary conjugation preserves the same product on traceless matrices.
- [[06 - Representation Theory/Exercises/Exercise Rep210 - Invariance and Nondegeneracy of the Killing Form|Rep210]] — The operator identity in (7.3) gives a positive trace test for the Killing form of a semisimple Lie algebra.

## Notes

- **Source and proof.** Hall states both parts on printed p. 194 / PDF p. 201. Part (a) adapts the decomposition for $\mathfrak u(n)$ after (3.17) [S10, printed p. 66, PDF p. 78]. Part (b) checks the identities directly, without assuming a compact group realizing the given matrix subalgebra.
- **Why the scalar field matters.** The real Lie subalgebra $\mathbb R I_n$ is closed under adjoints but meets $\mathfrak u(n)$ only in zero. Its nonzero matrices cannot arise from complexifying that intersection. The step dividing by $i$ in (a) requires the complex subspace hypothesis.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
