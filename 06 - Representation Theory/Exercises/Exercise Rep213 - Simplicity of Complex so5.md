---
title: "Exercise Rep213: Simplicity of Complex so5"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - root-systems
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 9, printed p. 195, PDF p. 202"
source_refs:
  - "S10/ch-7/sec-8/ex-9"
created: 2026-12-26
---

# Exercise Rep213: Simplicity of Complex so5

## Problem Statement

> [!question] Original Chapter 7, Exercise 9
> Using Theorem 7.35 and the calculations in Sect. 7.7.3, show that the Lie algebra $\mathfrak{so}(5;\mathbb C)$ is simple.

> [!info] The simplicity criterion
> Theorem 7.35 starts with a complex semisimple Lie algebra $\mathfrak g\cong\mathfrak k_{\mathbb C}$, a maximal commutative subalgebra $\mathfrak t$ of the chosen compact real form $\mathfrak k$, the Cartan subalgebra $\mathfrak h=\mathfrak t_{\mathbb C}$ and the root system $R\subset\mathfrak h$. It states that $\mathfrak g$ fails to be simple if and only if there is an orthogonal direct sum
> $$
> \mathfrak h=\mathfrak h_1\oplus\mathfrak h_2,\qquad
> \mathfrak h_1,\mathfrak h_2\ne0,\qquad
> R\subseteq\mathfrak h_1\cup\mathfrak h_2.
> $$
> Every root must belong to one summand [S10, §7.6, Theorem 7.35, printed p. 186, PDF p. 193].
>
> Hall lists $\mathfrak{so}(N;\mathbb C)$ for $N\ge3$ as semisimple, using the compact group $\mathrm{SO}(N)$ and the center calculation in §7.7 [S10, §7.1, Definitions 7.1–7.2 and Example 7.3, printed pp. 169–171, PDF pp. 176–178].

> [!info] The rank-two case of §7.7.3
> For $N=2n+1=5$, let $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$. In the compact real form $\mathfrak{so}(5)$, the matrices $D(a,b)=\operatorname{diag}(aJ,bJ,0)$ with $a,b\in\mathbb R$ form $\mathfrak t$. Allowing $a,b\in\mathbb C$ gives $\mathfrak h$. The map $D(a,b)\mapsto i(a,b)$ identifies the inner product $\operatorname{tr}(A^*B)/2$ with the standard Hermitian inner product on $\mathbb C^2$.
>
> In these coordinates the even-dimensional calculation (7.23) gives the four long roots $\pm e_1\pm e_2$ with independent signs. The last row and column add the four short roots $\pm e_1,\pm e_2$. This is the $B_2$ root system [S10, §§7.7.2–7.7.3, printed pp. 190–192, PDF pp. 197–199].

> [!warning] Source issue in the short-root block indices
> The text around the unnumbered columns $B_1=(1,i)^{\mathsf T}$ and $B_2=(1,-i)^{\mathsf T}$ places them in rows $2k,2k+1$ of column $2n+1$, and their negative transposes in the corresponding columns of the last row [S10, §7.7.3, printed p. 191, PDF p. 198]. For $k=n$ this would put a nonzero entry on the diagonal of a skew-symmetric matrix. With the blocks in (7.22) numbered from $1$ to $n$, use rows $2k-1,2k$ and the same two columns for the negative transpose. The printed root list on the next page is unchanged.

## Hints

> [!hint]- Hint 1
> Which of the short roots have nonzero inner product with $e_1+e_2$?

> [!hint]- Hint 2
> In the decomposition from Theorem 7.35, nonorthogonal roots must belong to the same summand. How much of $\mathfrak h$ do $e_1$ and $e_2$ span over $\mathbb C$?

## Solution

> [!success]- Solution
> ### Approach
> Use one long root to force two independent short roots into a single summand of any proposed orthogonal decomposition.
>
> ### Proof
> **Check the root data and hypotheses.** The upper left $4\times4$ block contains $\mathfrak h$ and the four long-root lines of §7.7.2, with zero last row and column. For either two-row block $k=1,2$, insert $B_\pm=(1,\pm i)^{\mathsf T}$ into column $5$ in rows $2k-1,2k$, and $-B_\pm^{\mathsf T}$ into row $5$ in the corresponding columns, leaving all other entries zero. Call this matrix $X_{k,\pm}$.
>
> Put $a_1=a$, $a_2=b$. The last-column block of $[D(a,b),X_{k,\pm}]$ is $a_kJB_\pm=\pm ia_kB_\pm$ and the last-row block is its negative transpose. Hence these are root vectors for $\pm e_k$. The two columns $B_+,B_-$ are independent, so the four new vectors span all possible last-column entries above the diagonal with the matching last row. Together with the six dimensions in the upper left block this accounts for all ten dimensions of $\mathfrak{so}(5;\mathbb C)$.
>
> An element commuting with all of $\mathfrak t$ commutes with its complex span $\mathfrak h$. In the decomposition just described, each root component must then vanish because its eigenvalue functional is nonzero for some $D(a,b)$. Thus the centralizer in the complex algebra is $\mathfrak h$ and its real part in $\mathfrak{so}(5)$ is $\mathfrak t$, proving maximal commutativity there. A central element $D(a,b)$ must in addition commute with $X_{1,+}$ and $X_{2,+}$, forcing $a=b=0$. This verifies the center condition for semisimplicity, since real and imaginary parts identify the complex algebra with the complexification of the Lie algebra of the compact group $\mathrm{SO}(5)$.
>
> **Apply Theorem 7.35.** Suppose the algebra were not simple. In the resulting orthogonal decomposition of $\mathfrak h$, label the summand containing $e_1+e_2$ by $\mathfrak h_1$. Since
> $$
> \langle e_1+e_2,e_1\rangle=1,\qquad
> \langle e_1+e_2,e_2\rangle=1,
> $$
> neither short root $e_1,e_2$ can belong to $\mathfrak h_2$. Both must therefore lie in $\mathfrak h_1$. They span $\mathfrak h\cong\mathbb C^2$ over $\mathbb C$, forcing $\mathfrak h_2=0$, a contradiction. The Lie algebra is simple.

## Related Concepts

- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]]
- [[06 - Representation Theory/Concepts/Root Systems#Classical Root Systems|Classical Root Systems]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Complexification and Real Forms|Complexification and Real Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep209 - The Real and Complex Decompositions of so4|Rep209]] — The four long roots alone lie on two orthogonal lines, giving two commuting simple summands in dimension four.
- [[06 - Representation Theory/Exercises/Exercise Rep202 - Two Tensor Products of Fundamental sl3 Representations|Rep202]] — The ideal calculation there establishes simplicity of $\mathfrak{sl}(3;\mathbb C)$ directly through adjoint eigenvectors.
- [[01 - Group Theory/Exercises/Exercise G383 - Signed Permutations as the Weyl Groups of Types B and C|G383]] — The additional short roots used here give the independent coordinate sign changes in the Weyl group of type $B_2$.

## Notes

- **Source and proof.** The question appears on printed p. 195 / PDF p. 202. The proof independently verifies the extra root vectors and applies the forward implication of Theorem 7.35 by contradiction.
- **Role of the field.** The root coordinates are real, but the subspaces of the Cartan algebra in Theorem 7.35 are complex. The final spanning argument uses complex linear combinations.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
