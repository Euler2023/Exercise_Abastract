---
title: "Exercise Rep45: Adjoint Representation and the Invariant Trace Form"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - adjoint-representation
  - invariant-forms
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Miscellaneous Ex. M.11, printed p. 289, PDF p. 301"
created: 2026-08-24
---

# Exercise Rep45: Adjoint Representation and the Invariant Trace Form

## Problem Statement

> [!question] Miscellaneous Exercise M.11
> The adjoint representation of a linear group $G$ is the representation by conjugation on its Lie algebra: $G\times L\to L$, defined by $(P,A)\mapsto PAP^{-1}$. The form $(A,A')=\operatorname{trace}(AA')$ on $L$ is called the Killing form. For the following groups, verify that if $P$ is in $G$ and $A$ is in $L$, then $PAP^{-1}$ is in $L$. Prove that the Killing form is symmetric and bilinear and that the operation is compatible with the form, i.e., that $(A,A)=(PAP^{-1},PA'P^{-1})$.
>
> (a) $U_n$; (b) $O_{3,1}$; (c) $SO_n(\mathbb C)$; (d) $SP_{2n}$.

> [!warning] Source issues
> In standard Lie-theory terminology, $\operatorname{tr}(AA')$ is the defining-representation trace form; the Killing form is $\operatorname{tr}(\operatorname{ad}_A\operatorname{ad}_{A'})$. Also, the final displayed compatibility formula must have $(A,A')$ on the left. Both printed usages are preserved above, and the corrected formula is proved below.

## Hints

> [!hint]- Hint 1
> Conjugate a curve in $G$ with initial velocity $A$ and differentiate at the identity.

> [!hint]- Hint 2
> Use cyclicity of trace.

## Solution

> [!success]- Solution
> ### Approach
> Transport tangent vectors by conjugating paths and use invariance of the matrix trace to handle all four groups at once.
>
> ### Proof
> For $A\in L$ choose a differentiable curve $C(t)$ in $G$ with $C(0)=I$ and $C'(0)=A$. The curve $PC(t)P^{-1}$ stays in $G$, starts at $I$ and has derivative $PAP^{-1}$ there. Thus conjugation acts on $L$, and composition agrees with multiplication in $G$.
>
> To see the conditions explicitly, write $P^\dagger S P=S$ using the following choices.
>
> | Group | $\dagger$ | $S$ |
> | --- | --- | --- |
> | $U_n$ | Conjugate transpose | $I_n$ |
> | $O_{3,1}$ | Transpose | $\operatorname{diag}(1,1,1,-1)$ |
> | $SO_n(\mathbb C)$ | Transpose | $I_n$ |
> | $SP_{2n}(\mathbb R)$ | Transpose | $\begin{pmatrix}0&I_n\\-I_n&0\end{pmatrix}$ |
>
> Differentiation gives $A^\dagger S+SA=0$. Conversely this condition makes the derivative of $(e^{tA})^\dagger S e^{tA}$ zero for real $t$. In the special orthogonal case the determinant remains $1$ by continuity, since it starts at $1$ and its square is $1$.
>
> For the real groups the pairing is real-bilinear. In the unitary case it is real-valued because $\overline{\operatorname{tr}(AA')}=\operatorname{tr}((A')^*A^*)=\operatorname{tr}(A'A)$. For the complex orthogonal algebra the trace form is complex-bilinear and can take nonreal values.
>
> Linearity of trace and distributivity give bilinearity. The identity
>
> $$
> \operatorname{tr}(AA')=\operatorname{tr}(A'A)
> $$
>
> makes it symmetric. Finally,
>
> $$
> \begin{aligned}
> \bigl(PAP^{-1},PA'P^{-1}\bigr)
> &=\operatorname{tr}(PAA'P^{-1})\\
> &=\operatorname{tr}(AA')\\
> &=(A,A').
> \end{aligned}
> $$
>
> Hence the adjoint representation preserves the trace form in every case.
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory Definition]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep47 - Complex Spin Isomorphism from the Adjoint Representation|Rep47]] — Use this invariant form to realize the complex spin isomorphism.
- [[06 - Representation Theory/Exercises/Exercise Rep30 - Adjoint Action of O2 on Its Lie Algebra|Rep30]] — The one-dimensional orthogonal Lie algebra gives a concrete determinant character.
- [[06 - Representation Theory/Exercises/Exercise Rep46 - Signatures of Trace Forms on Classical Lie Algebras|Rep46]] — Compute signatures of the defining trace form.
- [[06 - Representation Theory/Exercises/Exercise Rep122 - Invariant Trace Forms and Casimir Elements|Rep122]] — Lang uses invariance and nondegeneracy to construct the Casimir element.

## Notes

- **Why the terminology matters.** In $\mathfrak u_n$ the central matrix $iI$ has zero adjoint action, so the usual Killing form pairs it to zero with everything. The printed trace form gives $\operatorname{tr}((iI)^2)=-n$. Artin's $SP_{2n}$ is the real symplectic group.
- **Source status:** M.11, including both printed issues, was visually checked at [S1, Ch. 9, Misc. Ex. M.11, printed p. 289, PDF p. 301]. The invariant-form proof is independent.
