---
title: "Exercise Rep212: A Nonsemisimple Extension of sl2 by Its Standard Module"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - root-spaces
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 8, printed pp. 194–195, PDF pp. 201–202"
source_refs:
  - "S10/ch-7/sec-8/ex-8"
created: 2026-12-26
---

# Exercise Rep212: A Nonsemisimple Extension of sl2 by Its Standard Module

## Problem Statement

> [!question] Original Chapter 7, Exercise 8
> Let $\mathfrak g$ denote the vector space of $3\times3$ complex matrices of the form
> $$
> \begin{pmatrix}A&B\\0&0\end{pmatrix},
> $$
> where $A$ is a $2\times2$ matrix with trace zero and $B$ is an arbitrary $2\times1$ matrix.
>
> (a) Show that $\mathfrak g$ is a subalgebra of $M_3(\mathbb C)$.
>
> (b) Let $X$, $Y$, $H$, $e_1$, and $e_2$ be the following basis for $\mathfrak g$. We let $X$, $Y$, and $H$ be the usual $\mathfrak{sl}(2;\mathbb C)$ basis in the “$A$” slot, with $B=0$. We let $e_1$ and $e_2$ be the matrices with $A=0$ and with $(1\ \ 0)^{tr}$ and $(0\ \ 1)^{tr}$ in the “$B$” slot, respectively. Compute the commutation relations among these basis elements.
>
> (c) Show that $\mathfrak g$ has precisely one nontrivial ideal, namely the span of $e_1$ and $e_2$. Conclude that $\mathfrak g$ is *not* semisimple.
>
> (d) Let $\mathfrak h$ be the one-dimensional subspace of $\mathfrak g$ spanned by the element $H$. Show that $\mathfrak h$ is a maximal commutative subalgebra of $\mathfrak g$ and that $\operatorname{ad}_H$ is diagonalizable. Show that the eigenvalues of $\operatorname{ad}_H$ are $0,\pm1$, and $\pm2$.
>
> *Note:* The “roots” for $\mathfrak h$ are thus the numbers $\pm1$ and $\pm2$, which would not be possible if $\mathfrak h$ were a Cartan subalgebra of the form $\mathfrak h=\mathfrak t_{\mathbb C}$ in a semisimple Lie algebra.
>
> (e) Let $\mathfrak g_1$ and $\mathfrak g_{-1}$ denote the eigenspaces of $\operatorname{ad}_H$ with eigenvalues $1$ and $-1$, respectively. Show that $[\mathfrak g_1,\mathfrak g_{-1}]=\{0\}$.
>
> *Note:* This result should be contrasted with the semisimple case, where $[\mathfrak g_\alpha,\mathfrak g_{-\alpha}]$ is always a one-dimensional subspace of $\mathfrak h$, so that $\mathfrak g_\alpha$, $\mathfrak g_{-\alpha}$, and $[\mathfrak g_\alpha,\mathfrak g_{-\alpha}]$ span a three-dimensional subalgebra of $\mathfrak g$ isomorphic to $\mathfrak{sl}(2;\mathbb C)$.

> [!info] Basis and the exercise cited in the hint
> Write $E_{ij}$ for the $3\times3$ matrix units. The basis in Hall's §4.6, inserted in the upper left block, is $X=E_{12}$, $Y=E_{21}$ and $H=E_{11}-E_{22}$. The two columns are $e_1=E_{13}$ and $e_2=E_{23}$ [S10, §4.6, basis preceding (4.11), printed p. 96, PDF p. 107, and §7.8, printed pp. 194–195, PDF pp. 201–202].
>
> Chapter 4, Exercise 10 asks one to show that for two nonisomorphic irreducible representations $V_1,V_2$ of a group or Lie algebra, the only proper nonzero invariant subspaces of $V_1\oplus V_2$ are the two summands. Here the representations are finite-dimensional and complex [S10, §4.9, printed p. 106, PDF p. 117]. See the independent proof in [[06 - Representation Theory/Exercises/Exercise Rep184 - Direct Sum of Two Nonisomorphic Irreducibles|Rep184]].

> [!info] Semisimplicity and the two printed notes
> Hall's Theorem 7.8 gives a direct sum of simple Lie algebras for any complex semisimple Lie algebra in the sense of Definition 7.1 [S10, §7.1, printed pp. 169–170 and 173, PDF pp. 176–177 and 180]. Only this direction is used below.
>
> For a semisimple algebra with the Cartan subalgebra obtained from a maximal commutative subalgebra of the compact real form, Theorem 7.23(1)–(2) allows only $\pm\alpha$ as root multiples of $\alpha$ and gives one-dimensional root spaces. Theorem 7.19 gives opposite root vectors with nonzero bracket $H_\alpha$ satisfying the $\mathfrak{sl}(2;\mathbb C)$ relations [S10, §7.3, (7.7), printed p. 178, PDF p. 185, and printed p. 180, PDF p. 187].

## Hints

> [!hint]- Hint 1
> Write an element as $(A,u)$. Track the effect of the zero bottom row on the last column of a product and compare the two orders of multiplication.

> [!hint]- Printed hint for (c)
> First, determine the subspaces of $\mathfrak g$ that are invariant under the adjoint action of the $\mathfrak{sl}(2;\mathbb C)$ algebra spanned by $X$, $Y$, and $H$, and then determine which of these subspaces are also invariant under the adjoint action of $e_1$ and $e_2$. In determining the $\mathfrak{sl}(2;\mathbb C)$-invariant subspaces, use Exercise 10 of Chapter 4.

> [!hint]- Hint 2
> The five basis vectors have distinct eigenvalues under $\operatorname{ad}_H$. Use polynomials in that operator to isolate any one component. Which eigenlines can the actions of $X$ and $Y$ connect?

> [!hint]- Hint 3
> Test the two possible proper summands by bracketing with a column. For (d) look at the zero eigenspace and for (e) look at the bracket of two columns.

## Solution

> [!success]- Solution
> ### Approach
> Separate the upper left block and the final column as modules for the upper left copy of $\mathfrak{sl}(2;\mathbb C)$. The column brackets then distinguish an ideal from a submodule. The same bracket table determines all eigenspaces.
>
> ### Proof
> **(a) Closure.** Write $(A,u)$ for the displayed block matrix. Multiplying gives $(A,u)(C,v)=(AC,Av)$ in block notation, so
> $$
> [(A,u),(C,v)]=([A,C],Av-Cu).
> $$
> The upper block has trace zero by $\operatorname{tr}(AC)=\operatorname{tr}(CA)$. The last column is again a two-entry column, proving closure under the Lie bracket. Closure under ordinary multiplication would fail, since $H^2$ has upper block $I_2$.
>
> **(b) All brackets.** The upper blocks give the three brackets in (4.11). The mixed brackets apply the upper matrix to the indicated column, and a product of two pure columns is zero. Thus the ten unordered pairs give
> $$
> \begin{aligned}
> [H,X]&=2X,&[H,Y]&=-2Y,&[X,Y]&=H,\\
> [H,e_1]&=e_1,&[H,e_2]&=-e_2,&[e_1,e_2]&=0,\\
> [X,e_1]&=0,&[X,e_2]&=e_1,\\
> [Y,e_1]&=e_2,&[Y,e_2]&=0.
> \end{aligned}
> $$
> Reversing a pair changes the sign, and all self-brackets vanish.
>
> **(c) Ideals.** Let $\mathfrak s=\operatorname{span}\{X,Y,H\}$ and $U=\operatorname{span}\{e_1,e_2\}$. Under $\operatorname{ad}(\mathfrak s)$ these are invariant and give $\mathfrak g=\mathfrak s\oplus U$ as a vector space. Put $D=\operatorname{ad}_H$. The table makes $X,Y,H,e_1,e_2$ eigenvectors with distinct eigenvalues $2,-2,0,1,-1$. Any $D$-invariant subspace contains every eigencomponent of its vectors, since the projection onto the $\lambda$-line is the polynomial
> $$
> \prod_{\nu\in\{2,-2,0,1,-1\}\setminus\{\lambda\}}
> \frac{D-\nu I}{\lambda-\nu}.
> $$
> Inside $\mathfrak s$ the brackets with $X$ and $Y$ connect the three lines through $H$ in both directions. Inside $U$ they connect the two column lines. Hence each summand is irreducible and their dimensions distinguish them. By [[06 - Representation Theory/Exercises/Exercise Rep184 - Direct Sum of Two Nonisomorphic Irreducibles|Rep184]], the only nonzero proper $\mathfrak s$-submodules are $\mathfrak s$ and $U$. The five projections also give this directly, since meeting either summand nontrivially forces the entire summand.
>
> Every ideal is an $\mathfrak s$-submodule. But $[e_1,H]=-e_1$ lies outside $\mathfrak s$, whereas $[\mathfrak g,U]\subseteq U$ by (a). Thus $U$ is the unique nonzero proper ideal. In a decomposition as in Theorem 7.8, a single simple factor would exclude $U$, and two or more factors would give at least two distinct nonzero proper ideals. Both alternatives fail, so $\mathfrak g$ is not semisimple.
>
> **(d) Centralizer and spectrum.** The eigenbasis above proves diagonalizability with spectrum $\{0,\pm1,\pm2\}$. Its zero eigenspace is exactly $\mathbb C H$. Every member of a commutative subalgebra containing $H$ must lie in that eigenspace. Thus the commutative line $\mathfrak h=\mathbb C H$ is maximal.
>
> **(e) Opposite eigenspaces.** We have $\mathfrak g_1=\mathbb C e_1$ and $\mathfrak g_{-1}=\mathbb C e_2$. Their bracket vanishes because $[e_1,e_2]=0$. In contrast, the eigenlines for $2$ and $-2$ bracket to the whole line $\mathbb C H$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras#Subalgebras and Ideals|Subalgebras and Ideals]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Morphisms and Subrepresentations|Morphisms and Subrepresentations]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Cartan Subalgebra|Cartan Subalgebra]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Bracket Relations|Bracket Relations]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep184 - Direct Sum of Two Nonisomorphic Irreducibles|Rep184]] — This is the invariant-subspace result in Hall's hint for part (c).
- [[06 - Representation Theory/Exercises/Exercise Rep185 - Subrepresentations of Two Copies of an Irreducible|Rep185]] — Isomorphic summands would allow invariant graphs as well as the two coordinate subspaces.
- [[06 - Representation Theory/Exercises/Exercise Rep200 - Restricting the Adjoint Representation of sl3 to sl2|Rep200]] — Its upper left block and last column give precisely the two summands used here.

## Notes

- **Source and proof.** The question starts on printed p. 194 / PDF p. 201. The rest of (b), parts (c)–(e), the hint and both notes are on printed p. 195 / PDF p. 202. The independent proof implements the hint and gives a second check by polynomial projections.
- **Scope.** The line $\mathbb C H$ meets all three tests of Definition 7.10, since $\operatorname{ad}_{cH}=cD$ is diagonalizable for every complex $c$. Hall discusses applying these tests outside the semisimple case [S10, §7.2, printed pp. 174–175, PDF pp. 181–182]. Here the presence of both $1$ and $2$ and the vanishing bracket for the opposite weights $\pm1$ explain why the semisimplicity hypothesis matters.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
