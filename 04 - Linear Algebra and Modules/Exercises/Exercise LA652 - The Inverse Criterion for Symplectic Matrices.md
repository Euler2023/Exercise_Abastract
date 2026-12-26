---
title: "Exercise LA652: The Inverse Criterion for Symplectic Matrices"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 1, Section 1.6, Exercise 2, printed p. 27, PDF p. 39"
source_refs:
  - "S10/ch-1/sec-6/ex-2"
created: 2026-11-12
---

# Exercise LA652: The Inverse Criterion for Symplectic Matrices

## Problem Statement

> [!question] Original Chapter 1, Exercise 2
> Let $\omega$ be the skew-symmetric bilinear form on $\mathbb R^{2n}$ given by (1.7). Let $\Omega$ be the $2n\times2n$ matrix
> $$
> \Omega=\begin{pmatrix}0&I\\-I&0\end{pmatrix}.
> $$
> Show that for all $x,y\in\mathbb R^{2n}$, we have
> $$
> \omega(x,y)=\langle x,\Omega y\rangle.
> $$
> Show that a $2n\times2n$ matrix $A$ belongs to $Sp(n;\mathbb R)$ if and only if $-\Omega A^{\mathrm{tr}}\Omega=A^{-1}$.
>
> Note: A similar analysis applies to $Sp(n;\mathbb C)$.

> [!info] The form in (1.7) and the field of entries
> Hall calls the form $B$ in the introductory sentence, then writes it as $\omega(x,y)=\sum_{j=1}^n(x_jy_{n+j}-x_{n+j}y_j)$ and takes $Sp(n;\mathbb R)$ to consist of the real matrices preserving it [S10, §1.2.4, printed p. 9, PDF p. 21]. Thus the equivalence concerns a **real** matrix $A$. For a complex matrix the same inverse formula tests membership in $Sp(n;\mathbb C)$, since $\omega$ extends bilinearly [S10, (1.8)–(1.9) and following discussion, printed p. 10, PDF p. 22]. For instance, $\operatorname{diag}(i,-i)$ satisfies the inverse formula in size two but has nonreal entries.

## Hints

> [!hint]- Hint 1
> For $y=(y_1,\ldots,y_n,y_{n+1},\ldots,y_{2n})$, compute $\Omega y$.

> [!hint]- Hint 2
> Use $\Omega^2=-I$ to solve $A^{\mathrm{tr}}\Omega A=\Omega$ for $A^{-1}$.

## Solution

> [!success]- Solution
> ### Approach
> Use the square of the symplectic form matrix to convert the preservation identity into an explicit inverse and reverse the calculation.
>
> ### Proof
> **Proof scope:** Independent derivation.
>
> Multiplication by $\Omega$ sends $(y_1,\ldots,y_n,y_{n+1},\ldots,y_{2n})$ to $(y_{n+1},\ldots,y_{2n},-y_1,\ldots,-y_n)$. Consequently,
> $$
> \langle x,\Omega y\rangle=\sum_{j=1}^{n}(x_jy_{n+j}-x_{n+j}y_j)=\omega(x,y).
> $$
> It follows that $\omega(Ax,Ay)=\omega(x,y)$ for every $x,y$ exactly when
> $$
> A^{\mathrm{tr}}\Omega A=\Omega.
> $$
> This identity forces $A$ to be invertible: if $Av=0$, then $\Omega v=A^{\mathrm{tr}}\Omega Av=0$, and the invertibility of $\Omega$ gives $v=0$. Since $\Omega^{-1}=-\Omega$, multiplying on the left by $-\Omega$ yields
> $$
> (-\Omega A^{\mathrm{tr}}\Omega)A=I.
> $$
> This proves the inverse formula. Multiplying that formula back by $\Omega$ and $A$ proves the converse.
>
> Over $\mathbb C$, define the same form by $\omega(z,w)=z^{\mathrm{tr}}\Omega w$, a complex bilinear form. The entire matrix argument remains valid. Its transpose is $A^{\mathrm{tr}}$, not the conjugate transpose $A^*$. For example, $\operatorname{diag}(2I_n,\tfrac12 I_n)$ is symplectic and has inverse $\operatorname{diag}(\tfrac12 I_n,2I_n)$, as the formula predicts.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Symplectic Groups|Symplectic Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Skew-Symmetric Bilinear Forms|Skew-Symmetric Bilinear Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation|Matrix Representation]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep32 - Lie Algebra of the Symplectic Group|Rep32]] — Differentiating the same symplectic form equation gives the block conditions for the real symplectic Lie algebra.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA651 - The Inverse Criterion for Indefinite Orthogonal Matrices|LA651]] — The parallel inverse criterion uses a symmetric matrix with $g^{-1}=g$, whereas $\Omega^{-1}=-\Omega$ accounts for the sign here.

## Notes

- **Source status:** The complete numbered exercise was checked on the original 200 dpi page image. No hint is printed for this exercise. The solution is independently supplied; the exercise statement is not a source-written proof.
- **Notation:** Hall's $Sp(n;\mathbb R)$ is Artin's $SP_{2n}$, defined by $P^{\mathsf T}SP=S$ with $S=\Omega$ [S1, §9.1, (9.1.4), printed p. 261, PDF p. 273]. It is distinct from compact $Sp(n)=Sp(n;\mathbb C)\cap U(2n)$.
- **Method boundary:** The determinant equation alone gives $(\det A)^2=1$; this exercise does not by itself establish $\det A=1$.
- **Archive navigation:** [[00 - Home/Hall Lie Groups Exercise Archive|Hall Lie Groups Exercise Archive]].
