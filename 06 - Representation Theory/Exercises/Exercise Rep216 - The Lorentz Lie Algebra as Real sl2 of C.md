---
title: "Exercise Rep216: The Lorentz Lie Algebra as Real sl2 of C"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - complexification
  - lorentz-group
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 14, printed p. 196, PDF p. 203"
source_refs:
  - "S10/ch-7/sec-8/ex-14"
created: 2026-12-26
---

# Exercise Rep216: The Lorentz Lie Algebra as Real sl2 of C

## Problem Statement

> [!question] Original Chapter 7, Exercise 14
> Show that the real Lie algebra $\mathfrak{so}(3;1)$ is isomorphic to $\mathfrak{sl}(2;\mathbb C)_{\mathbb R}$, where the notation is as in Exercise 12. Conclude that $\mathfrak{so}(3;1)$ is simple as a real Lie algebra, but that $\mathfrak{so}(3;1)_{\mathbb C}$ is not simple and is isomorphic to $\mathfrak{sl}(2;\mathbb C)\oplus\mathfrak{sl}(2;\mathbb C)$.

> [!info] The real form, the matrix model and simplicity
> In [[06 - Representation Theory/Exercises/Exercise Rep214 - Complexifying a Complex Simple Lie Algebra Viewed as Real|Exercise 12]], $\mathfrak g_{\mathbb R}$ retains the bracket of $\mathfrak g$ and restricts its scalars to $\mathbb R$. Part (b) asks for the real simplicity of this algebra when $\mathfrak g$ is complex simple [S10, §7.8, printed pp. 195–196, PDF pp. 202–203]. Proposition 3.12 proves complex simplicity for $\mathfrak{sl}(2;\mathbb C)$ [S10, §3.2, printed pp. 53–54, PDF pp. 65–66].
>
> For $D=\operatorname{diag}(1,1,1,-1)$, the real algebra $\mathfrak{so}(3;1)$ consists of the matrices satisfying $DX^{\mathrm{tr}}D=-X$ [S10, §1.6, Exercise 1, printed p. 26, PDF p. 38 and §3.4, Proposition 3.25, printed p. 59, PDF p. 71]. Hall omits the verification of this criterion. The independent solution to [[04 - Linear Algebra and Modules/Exercises/Exercise LA683 - The Matrix Form of the Lorentz Lie Algebra|Chapter 3, Exercise 9]] verifies it and gives the block form [S10, §3.9, printed p. 74, PDF p. 86].
>
> Proposition 7.31 says that simplicity of a complexification implies simplicity of the real algebra. The unnumbered discussion that follows singles out this exercise as a counterexample to the converse [S10, §7.6, printed p. 185, PDF p. 192].

## Hints

> [!hint]- Printed hint
> First show that $\mathfrak{so}(3;1)_{\mathbb C}\cong\mathfrak{sl}(2;\mathbb C)\oplus\mathfrak{sl}(2;\mathbb C)$ and then show that the two copies of $\mathfrak{sl}(2;\mathbb C)$ are conjugates of each other.

> [!hint]- Hint 1
> Separate the skew spatial block from the two off-diagonal blocks. The commutator of two boosts is a rotation. Check its sign on the first two coordinate vectors.

> [!hint]- Hint 2
> If $R(a)$ denotes a rotation generator and $B(a)$ a boost generator, compare the brackets of $R(a)+iB(a)$ and $R(a)-iB(a)$. Normalize each triple to obtain the cyclic cross-product table.

> [!hint]- Hint 3
> When conjugation exchanges two commuting ideals, a fixed point is determined by its component in either ideal. Write down the inverse to that projection.

## Solution

> [!success]- Solution
> ### Approach
> Combine rotations and boosts into two conjugate triples with the same cyclic brackets as a basis of $\mathfrak{sl}(2;\mathbb C)$. Project the real fixed points onto one triple to obtain the required real isomorphism.
>
> ### Proof
> **Rotations and boosts.** Write $X=\begin{pmatrix}A&b\\c^{\mathrm{tr}}&d\end{pmatrix}$. The equation $X^{\mathrm{tr}}D+DX=0$ gives $A^{\mathrm{tr}}=-A$, $b=c$ and $d=0$. Every skew $3\times3$ matrix has the unique form
> $$
> C_a=\begin{pmatrix}
> 0&-a_3&a_2\\
> a_3&0&-a_1\\
> -a_2&a_1&0
> \end{pmatrix},\qquad C_ax=a\times x.
> $$
> Put
> $$
> R(a)=\begin{pmatrix}C_a&0\\0&0\end{pmatrix},\qquad
> B(b)=\begin{pmatrix}0&b\\b^{\mathrm{tr}}&0\end{pmatrix}.
> $$
> Thus each real element is uniquely $R(a)+B(b)$ with $a,b\in\mathbb R^3$. Allowing complex coefficients in this real basis gives the complexification. All products of vectors below extend bilinearly.
>
> The vector triple product gives $[C_a,C_b]x=b(a^{\mathrm{tr}}x)-a(b^{\mathrm{tr}}x)=C_{a\times b}x$. In the mixed commutator the upper-right column is $C_ab$ and the lower-left row is $-b^{\mathrm{tr}}C_a=(C_ab)^{\mathrm{tr}}$. In $[B(a),B(b)]$ the only possibly nonzero block is $ab^{\mathrm{tr}}-ba^{\mathrm{tr}}=-C_{a\times b}$. Hence
> $$
> \begin{aligned}
> [R(a),R(b)]&=R(a\times b),\\
> [R(a),B(b)]&=B(a\times b),\\
> [B(a),B(b)]&=-R(a\times b).
> \end{aligned}
> $$
>
> **Two complex ideals.** For $s=\pm1$ let $L_s(a)=(R(a)+siB(a))/2$ and $\mathfrak l_s=L_s(\mathbb C^3)$. With $c=a\times b$ the table gives
> $$
> [L_s(a),L_t(b)]
> =\frac{(1+st)R(c)+i(s+t)B(c)}4
> =\begin{cases}
> L_s(c)&s=t,\\
> 0&s=-t.
> \end{cases}
> $$
> Write $L_+=L_1$ and $L_-=L_{-1}$. For every $a,b\in\mathbb C^3$,
> $$
> R(a)+B(b)=L_+(a-ib)+L_-(a+ib).
> $$
> The coordinate change $(a,b)\mapsto(a-ib,a+ib)$ is invertible by taking the sum and difference. Thus $\mathfrak l_+$ and $\mathfrak l_-$ are complementary three-dimensional subalgebras. Their mixed bracket vanishes, so both are ideals.
>
> **Identifying each ideal.** Use the matrices from Example 3.27 [S10, §3.4, printed pp. 59–60, PDF pp. 71–72],
> $$
> E_1=\frac12\begin{pmatrix}i&0\\0&-i\end{pmatrix},\quad
> E_2=\frac12\begin{pmatrix}0&i\\i&0\end{pmatrix},\quad
> E_3=\frac12\begin{pmatrix}0&-1\\1&0\end{pmatrix}.
> $$
> The diagonal, symmetric off-diagonal and skew off-diagonal entries show that they form a complex basis of the traceless matrices. Multiplication gives $E_1E_2=E_3/2$, $E_2E_3=E_1/2$ and $E_3E_1=E_2/2$, with the reversed products equal to their negatives. Thus $E(a)=\sum_j a_jE_j$ satisfies $[E(a),E(b)]=E(a\times b)$. For each sign, $L_s(a)\mapsto E(a)$ is a complex Lie algebra isomorphism. In particular,
> $$
> \mathfrak{so}(3;1)_{\mathbb C}=\mathfrak l_+\oplus\mathfrak l_-
> \cong\mathfrak{sl}(2;\mathbb C)\oplus\mathfrak{sl}(2;\mathbb C)
> $$
> has two nonzero proper ideals and is not simple.
>
> **The real fixed points.** Entrywise conjugation $\sigma$ on the four-by-four matrices fixes exactly $\mathfrak{so}(3;1)$ and satisfies $\sigma L_s(a)=L_{-s}(\overline a)$. Hence a sum $U+V$ with $U\in\mathfrak l_+$ and $V\in\mathfrak l_-$ is fixed precisely when $V=\sigma U$. Projection onto $\mathfrak l_+$ preserves brackets since the factors commute, and on fixed points it has real-linear inverse $U\mapsto U+\sigma U$. Composing the projection with the first identification above gives the explicit real isomorphism
> $$
> \mathfrak{so}(3;1)\longrightarrow\mathfrak{sl}(2;\mathbb C)_{\mathbb R},
> \qquad R(a)+B(b)\longmapsto E(a-ib).
> $$
> Proposition 3.12 and the independent proof of [[06 - Representation Theory/Exercises/Exercise Rep214 - Complexifying a Complex Simple Lie Algebra Viewed as Real|Exercise 12(b)]] now give real simplicity.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Indefinite Bilinear Forms and Lorentz Groups|Indefinite Bilinear Forms and Lorentz Groups]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Complexification and Real Forms|Complexification and Real Forms]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Subalgebras and Ideals|Subalgebras and Ideals]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA683 - The Matrix Form of the Lorentz Lie Algebra|LA683]] — The six independent entries give the three rotations and three boosts.
- [[06 - Representation Theory/Exercises/Exercise Rep172 - The Cross Product Model of su2|Rep172]] — Extending the cyclic bracket table of $\mathfrak{su}(2)$ by complex bilinearity identifies each ideal.
- [[06 - Representation Theory/Exercises/Exercise Rep209 - The Real and Complex Decompositions of so4|Rep209]] — The compact orthogonal algebra has the same complexification but its two factors descend separately to real ideals.
- [[06 - Representation Theory/Exercises/Exercise Rep214 - Complexifying a Complex Simple Lie Algebra Viewed as Real|Rep214]] — Part (b) supplies real simplicity once the projection is identified.
- [[06 - Representation Theory/Exercises/Exercise Rep215 - Real Simple Lie Algebras with Nonsimple Complexification|Rep215]] — Projection to the first factor inverts the fixed-point map of the general argument.
- [[06 - Representation Theory/Exercises/Exercise Rep14 - SL2C Action on Hermitian Matrices and Lorentz Space|Rep14]] — Artin's action $A\mapsto PAP^*$ gives a group-level connection between $\mathrm{SL}(2;\mathbb C)$ and Lorentz space.

## Notes

- **Source and proof.** Hall supplies the question and the order of the two steps in the hint. The calculation is independent and uses only part (b) of Exercise 12, so it needs no general existence theorem for compact real forms.
- **Independent computational check.** Exact matrix arithmetic gives complex ranks six for the two triples together and three for the $E_j$. It verifies all 36 ordered brackets of the two triples and all 15 distinct unordered pairs of the real basis under $R(a)+B(b)\mapsto E(a-ib)$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
