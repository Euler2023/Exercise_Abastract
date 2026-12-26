---
title: "Exercise Rep244: The Nontrivial Loop in SO(n)"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
  - fundamental-group
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 13, Section 13.9, Exercise 6, printed p. 405, PDF p. 409"
source_refs:
  - "S10/ch-13/sec-9/ex-6"
created: 2026-12-26
---

# Exercise Rep244: The Nontrivial Loop in SO(n)

## Problem Statement

> [!question] Original Chapter 13, Exercise 6
> Using Theorems 13.15 and 13.17 and the results of Exercises 2 and 3, show that every homotopically nontrivial loop in $\mathrm{SO}(n)$, $n\ge 3$, is homotopic to the loop
> $$
> \theta\mapsto
> \begin{pmatrix}
> \cos\theta&-\sin\theta&&&\\
> \sin\theta&\cos\theta&&&\\
> &&1&&\\
> &&&\ddots&\\
> &&&&1
> \end{pmatrix},\qquad 0\le\theta\le 2\pi.
> $$
>
> (This result also follows from the inductive argument using fiber bundles, as discussed following the proof of Proposition 13.10.)

> [!info] Reduction to a maximal torus
> Use loops based at the identity and homotopies fixing the basepoint [S10, §13.1, unnumbered definitions, printed pp. 373–374, PDF pp. 377–378]. Let $K$ be a connected compact matrix Lie group, $T$ a maximal torus and $\mathfrak t$ its Lie algebra. Write $\Gamma=\{\gamma\in\mathfrak t:e^{2\pi\gamma}=1_K\}$ and $I$ for the integer span of the real coroots.
>
> - Proposition 13.14 identifies $\pi_1(T)$ with $\Gamma$. Each class has a unique representative of the form $\ell_\gamma(\tau)=e^{2\pi\tau\gamma}$, $0\le\tau\le1$ [S10, §13.4, printed p. 380, PDF p. 384].
> - Theorem 13.15 says that every loop in $K$ is homotopic to a loop in $T$. Theorem 13.17 says that $\ell_\gamma$ is null homotopic in $K$ exactly when $\gamma\in I$ [S10, §13.4, Theorems 13.15 and 13.17 and Definition 13.16, printed p. 381, PDF p. 385].
> - For $n=2r$ with $r\ge2$ or $n=2r+1$ with $r\ge1$, Exercises 2 and 3 give $\Gamma=\mathbb Z^r$ and $I=\{m\in\mathbb Z^r:\sum_j m_j\text{ is even}\}$ [S10, §13.9, printed p. 405, PDF p. 409]. In Hall's block coordinates $H(m)$ has blocks $m_jJ$ for $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, with a final zero entry in odd dimension [S10, §§7.7.2–7.7.3, (7.22) and the odd-dimensional construction, printed pp. 190–191, PDF pp. 197–198].

> [!warning] Source issues — the lifted path and the covering group
> At the end of the proof of Proposition 13.14 the straight path in $\mathfrak t$ is printed as $\tau\mapsto e^{2\pi\tau(\gamma_1+\gamma_2)}$. The straight path is $\tau\mapsto\tau(\gamma_1+\gamma_2)$, and the exponential is its projection into $T$ [S10, §13.4, printed p. 381, PDF p. 385].
>
> Proposition 13.10 gives $\pi_1(\mathrm{SO}(n))\cong\mathbb Z/2$ for $n\ge3$ and $\pi_1(\mathrm{SO}(2))\cong\mathbb Z$. The following discussion calls $\mathrm{SU}(2)$ the universal cover of $\mathrm{SO}(n)$ [S10, §13.2, printed pp. 377–378, PDF pp. 381–382]. The cover there is of **$\mathrm{SO}(3)$**, as in Proposition 1.19 [S10, §1.4, printed p. 24, PDF p. 36]. The inclusion argument for $\mathrm{SO}(k)\hookrightarrow\mathrm{SO}(k+1)$ applies for $k\ge3$.

## Hints

> [!hint]- Hint 1
> Map a winding vector $m$ to the class in $\mathrm{SO}(n)$ of the torus loop $\ell_{H(m)}$. Which theorem gives surjectivity and which identifies the kernel?

> [!hint]- Hint 2
> Compute $e^{-\theta J}$ and compare it with the first block in the question. Check the parity of the corresponding vector.

## Solution

> [!success]- Solution
> ### Approach
> The parity of the sum of the winding numbers distinguishes the two classes. Compute the winding vector of the displayed rotation to identify the nonidentity class.
>
> ### Proof
> The group $K=\mathrm{SO}(n)$ is compact, since its defining equations are closed conditions and its columns have norm one. It is path connected. Indeed, plane rotations can send a unit first column to $e_1$ by successively rotating each pair of entries $(a,b)$ in positions $1,j$ to $(\sqrt{a^2+b^2},0)$. The remaining block belongs to $\mathrm{SO}(n-1)$. Repeating gives a factorization into plane rotations, each joined to the identity by varying its angle.
>
> Take $T$ to be the rotations in the $r$ designated coordinate planes, fixing the last coordinate if $n$ is odd. This product of circles is maximal. A matrix commuting with $T$ preserves each plane, the $-1$ eigenspace of its half-turn. On that plane it is orthogonal and commutes with the quarter-turn, so its second column in plane coordinates is the quarter-turn of its first. It is therefore a rotation. In odd dimension the determinant condition forces the last coordinate to be fixed.
>
> Identify $\Gamma$ with $\mathbb Z^r$ by $m\mapsto H(m)$. The map
> $$
> F:\mathbb Z^r\longrightarrow\pi_1(K),\qquad
> F(m)=[\tau\mapsto e^{2\pi\tau H(m)}]
> $$
> is a homomorphism by Proposition 13.14 and inclusion of $T$ in $K$. In coordinates the concatenation for $m,m'$ lifts to the broken line from $0$ to $m$ to $m+m'$. Linear interpolation with $\tau\mapsto\tau(m+m')$ fixes both endpoints. Exponentiation gives the required based homotopy to the loop for $m+m'$.
>
> Theorem 13.15 and Proposition 13.14 give surjectivity of $F$. By Theorem 13.17 and Exercises 2 and 3, $\ker F$ consists exactly of the vectors of even coordinate sum. All vectors of odd sum thus have the same nontrivial image. This includes $r=1$ for $\mathrm{SO}(3)$, where the kernel is $2\mathbb Z$.
>
> Since $J^2=-I_2$, setting $\theta=2\pi\tau$ gives
> $$
> e^{2\pi\tau H(-e_1)}
> =\operatorname{diag}(e^{-\theta J},I_{n-2}),
> \qquad
> e^{-\theta J}=
> \begin{pmatrix}
> \cos\theta&-\sin\theta\\
> \sin\theta&\cos\theta
> \end{pmatrix}.
> $$
> Thus the displayed loop represents $F(-e_1)$. Its winding sum is $-1$, so every nontrivial class is represented by this loop.
>
> **Comparison with Hall's bundle argument.** The double cover of $\mathrm{SO}(3)$ sends $\operatorname{diag}(e^{i\theta/2},e^{-i\theta/2})$ to the rotation through $\theta$ in the $(x_2,x_3)$-plane [S10, §1.4, (1.15)–(1.16) and Proposition 1.19, printed pp. 23–24, PDF pp. 35–36]. This lift runs from $I_2$ to $-I_2$. By Corollary 13.4 a loop is null homotopic precisely when its lift to a universal cover closes [S10, §13.1, printed p. 375, PDF p. 379]. Conjugation by a cyclic permutation matrix carries the plane to the $(x_1,x_2)$-plane and induces a based homeomorphism.
>
> For $k\ge3$ the bundle $\mathrm{SO}(k)\to\mathrm{SO}(k+1)\to S^k$ has $\pi_1(S^k)=\pi_2(S^k)=0$. The long exact sequence therefore makes inclusion an isomorphism on $\pi_1$, preserving this representative in every higher dimension [S10, §13.2, Proposition 13.5, Theorem 13.7 and (13.1), Proposition 13.9 and discussion after Proposition 13.10, printed pp. 376–378, PDF pp. 380–382].

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Periods and Fundamental Groups|Periods and Fundamental Groups]]
- [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal Tori]]
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover#The Spin Homomorphism|The Spin Homomorphism]]
- [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations#Fiber bundle|Fiber Bundles]]
- [[04 - Linear Algebra and Modules/Concepts/Lattices in Euclidean Space|Lattices in Euclidean Space]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA717 - Coroots and Periods for SO(2n)|LA717]] — The even-dimensional calculation identifies the kernel of the winding map by parity.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA718 - Coroots and Periods for SO(2n+1)|LA718]] — The odd-dimensional calculation gives the same kernel and includes the rank-one case.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA720 - Three Quotients of Period Lattices|LA720]] — For $\mathrm{SO}(5)$ the parity quotient can be computed directly from the two root lengths.
- [[06 - Representation Theory/Exercises/Exercise Rep246 - Covering Homomorphisms from Lie Algebra Isomorphisms|Rep246]] — Local exponential coordinates explain the covering property used in the alternative argument.

## Notes

- **Source and proof.** The independent lattice proof uses Hall's torus results and the two earlier exercises. The comparison follows Hall's separate discussion after Proposition 13.10 and uses the long exact sequence of a fiber bundle as an external topological input.
- **Basepoint.** For a loop based at $g$, left translation by $g^{-1}$ identifies its based class with a class at the identity. Under free homotopy the same translation can be achieved continuously by multiplying the loop on the left by a path from the identity to $g^{-1}$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Hall Chapter 13]]
