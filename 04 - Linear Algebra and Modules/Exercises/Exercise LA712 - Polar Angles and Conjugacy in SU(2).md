---
title: "Exercise LA712: Polar Angles and Conjugacy in SU(2)"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - unitary-matrices
  - conjugacy
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 11, Section 11.8, Exercise 9, printed pp. 342–343, PDF pp. 347–348"
source_refs:
  - "S10/ch-11/sec-8/ex-9"
created: 2026-12-26
---

# Exercise LA712: Polar Angles and Conjugacy in SU(2)

## Problem Statement

> [!question] Original Chapter 11, Exercise 9
> According to Exercise 5 in Chapter 1, each element of $\mathrm{SU}(2)$ can be written uniquely as
> $$
> U=\begin{pmatrix}\alpha&-\bar\beta\\ \beta&\bar\alpha\end{pmatrix},
> $$
> where $(\alpha,\beta)\in\mathbb C^2$ belongs to the unit sphere $S^3$. For each $U\in\mathrm{SU}(2)$, let $v_U$ denote the corresponding unit vector $(\alpha,\beta)$. Now, the angle $\theta$ between $(\alpha,\beta)\in S^3$ and the “north pole” $(1,0)$ satisfies
> $$
> \cos\theta=\operatorname{Re}(\langle(\alpha,\beta),(1,0)\rangle)=\operatorname{Re}(\alpha),
> $$
> and this relation uniquely determines $\theta$, if we take $0\leq\theta\leq\pi$. In spherical coordinates on $S^3$, the angle $\theta$ is the **polar angle**.
>
> (a) Suppose $U\in\mathrm{SU}(2)$ has eigenvalues $e^{i\theta}$ and $e^{-i\theta}$. Show that
> $$
> \operatorname{Re}(\langle v_U,(1,0)\rangle)=\cos\theta.
> $$
>
> (b) Conclude that $U_1$ and $U_2$ are conjugate in $\mathrm{SU}(2)$ if and only if $v_{U_1}$ and $v_{U_2}$ have the same polar angle.

> [!info] Background — Unit vectors and special unitary matrices
> Chapter 1, Exercise 5 asks for both directions of the parametrization. Every unit pair $(\alpha,\beta)$ gives a matrix in $\mathrm{SU}(2)$ by the displayed formula, and each such matrix determines exactly one pair [S10, §1.6, printed p. 27, PDF p. 39].
>
> Hall's inner product is linear in the second variable [S10, §A.6, Definition A.9, printed p. 415, PDF p. 419]. Thus the standard Hermitian product gives $\langle v_U,(1,0)\rangle=\bar\alpha$. Its real part is the Euclidean dot product of the two vectors in $\mathbb R^4$.

## Hints

> [!hint]- Printed hint for (a)
> Use the trace.

> [!hint]- Hint 1
> Compare the trace computed from the diagonal entries with the sum of the eigenvalues. Which coefficient of the characteristic polynomial is already fixed by membership in $\mathrm{SU}(2)$?

> [!hint]- Hint 2
> For each matrix choose a unit eigenvector for the same eigenvalue. Use the formula in the question to complete each vector to a matrix of determinant one. What does unitarity imply for the line perpendicular to the first column?

## Solution

> [!success]- Solution
> ### Approach
> The polar angle determines the trace and hence the characteristic polynomial. Build a special unitary eigenbasis for each matrix with the eigenvalues in the same order.
>
> ### Proof
> **(a)** The coefficient of $z$ in $\det(zI-U)$ is $-\operatorname{tr}U$. Comparing it with the coefficient in $(z-e^{i\theta})(z-e^{-i\theta})$ gives
> $$
> 2\operatorname{Re}(\langle v_U,(1,0)\rangle)
> =\alpha+\bar\alpha=\operatorname{tr}U
> =e^{i\theta}+e^{-i\theta}=2\cos\theta.
> $$
> Dividing by two proves the claim.
>
> **(b)** For any $U$ with polar angle $\phi$, the diagonal entries give $\operatorname{tr}U=2\cos\phi$. Conjugation preserves the characteristic polynomial and thus the trace. Since cosine is injective on $[0,\pi]$, conjugate matrices have equal polar angles.
>
> Conversely, suppose the common angle is $\phi$. For $j=1,2$, the identity $\det U_j=1$ gives
> $$
> \det(zI-U_j)=z^2-2\cos\phi\,z+1
> =(z-e^{i\phi})(z-e^{-i\phi}).
> $$
> Choose a unit vector $w_j=(a_j,b_j)$ in the kernel of $U_j-e^{i\phi}I$. Put
> $$
> S_j=\begin{pmatrix}a_j&-\bar b_j\\b_j&\bar a_j\end{pmatrix}.
> $$
> Its columns are orthonormal and its determinant is $|a_j|^2+|b_j|^2=1$. Thus $S_j$ lies in $\mathrm{SU}(2)$. As $U_j$ preserves inner products and maps $\mathbb C w_j$ onto itself, it preserves $w_j^\perp$. This line is spanned by the second column of $S_j$, which must therefore be an eigenvector. The determinant forces its eigenvalue to be $e^{-i\phi}$.
>
> Hence $U_j=S_j\operatorname{diag}(e^{i\phi},e^{-i\phi})S_j^{-1}$, so $S_2S_1^{-1}\in\mathrm{SU}(2)$ conjugates $U_1$ to $U_2$. The same argument at $\phi=0,\pi$ gives $I$ and $-I$, respectively.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Unitary Matrices|Unitary Matrices]]
- [[04 - Linear Algebra and Modules/Concepts/Normal Operators and the Spectral Theorem|Normal Operators and the Spectral Theorem]]
- [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|Conjugacy Classes, Centralizers, and the Class Equation]]
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA655 - The Two Complex Coordinate Description of SU2|LA655]] — The first-column parametrization supplies the special unitary change of basis in part (b).
- [[01 - Group Theory/Exercises/Exercise G131 - Conjugation Rotates the Latitudes of SU2|G131]] — The quaternion calculation shows that conjugation preserves each latitude, and part (b) shows that each latitude is a single conjugacy class.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA709 - The Normalizer of the Diagonal Torus in SU(n)|LA709]] — In dimension two a representative of the nontrivial permutation interchanges the diagonal entries $e^{i\phi}$ and $e^{-i\phi}$.

## Notes

- **Source and proof.** Hall gives the parametrization as an earlier exercise and prints the trace hint between parts (a) and (b). The derivation here independently constructs the conjugating matrix.
- **Angle convention.** The eigenvalue pair is unchanged by $\theta\mapsto-\theta$ or $\theta\mapsto\theta+2\pi$. The interval $[0,\pi]$ selects a unique polar angle.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 11|Hall Chapter 11]]
