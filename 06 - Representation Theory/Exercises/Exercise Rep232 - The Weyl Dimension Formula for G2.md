---
title: "Exercise Rep232: The Weyl Dimension Formula for G2"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - root-systems
  - highest-weights
  - weyl-formula
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 10, Section 10.9, Exercise 8, printed p. 306, PDF p. 312"
source_refs:
  - "S10/ch-10/sec-9/ex-8"
created: 2026-12-26
---

# Exercise Rep232: The Weyl Dimension Formula for G2

## Problem Statement

> [!question] Original Chapter 10, Exercise 8
> Let the notation be as in Exercise 7, but with $B_2$ replaced by $G_2$. (See Figures 8.6 and 8.11.) Show that the dimension of the irreducible representation with highest weight $\mu$ is
> $$
> \begin{aligned}
> &\frac{1}{5!}(m_1+1)(m_2+1)(m_1+m_2+2)\\
> &\qquad{}\times(m_1+2m_2+3)(m_1+3m_2+4)(2m_1+3m_2+5).
> \end{aligned}
> $$
>
> Show that the smallest nontrivial irreducible representation of $G_2$ has dimension $7$.

> [!info] Exercise 7 and the choice of base
> In [[06 - Representation Theory/Exercises/Exercise Rep231 - The Weyl Dimension Formula for B2|Exercise 7]] the simple root $\alpha_1$ is short, $\alpha_2$ is long and $\mu=m_1\mu_1+m_2\mu_2$ with $m_1,m_2$ nonnegative integers. The $B_2$ dimension there is $(m_1+1)(m_2+1)(m_1+m_2+2)(m_1+2m_2+3)/6$ [S10, §10.9, printed p. 305, PDF p. 311]. Keep the ordering and use the fundamental weights of $G_2$ here. Definition 8.36, equation (8.8), Definition 8.37 and Proposition 8.38 give
> $$
> \frac{2\langle\mu_j,\alpha_k\rangle}{\|\alpha_k\|^2}=\delta_{jk},
> \qquad \delta=\frac12\sum_{\beta\in R^+}\beta=\mu_1+\mu_2
> $$
> [S10, §8.7, printed pp. 219–220, PDF pp. 226–227]. As explained in Exercise 7, the index for roots orthogonal to $\mu_j$ in the prose after (8.8) should be $k\ne j$.

> [!info] Highest weights and dimensions
> For a complex semisimple Lie algebra, dominant integral weights parametrize finite-dimensional irreducible representations up to isomorphism [S10, §9.1, Theorems 9.4(1)–(3) and 9.5, printed p. 243, PDF p. 250]. For such a module $V_\mu$, Theorem 10.18 gives
> $$
> \dim V_\mu=\prod_{\beta\in R^+}\frac{\langle\beta,\mu+\delta\rangle}{\langle\beta,\delta\rangle}
> $$
> [S10, §10.5, printed p. 284, PDF p. 290].

### Source Figures

Figure 8.6 labels the positive roots of $G_2$ in the chosen base [S10, §8.4, printed p. 209, PDF p. 216, direct crop]. The length ratio is $\sqrt3$ and the angle between the simple roots is $5\pi/6$ [S10, §8.6, unnumbered discussion, printed p. 217, PDF p. 224].

![[Attachments/hall-lie-groups-2e-ch08-fig-8.6.png|445]]

Figure 8.11 shows $B_2$ above and $G_2$ below. In the lower diagram the circled points mark the fundamental weights and the black dots mark the dominant integral weights [S10, §8.7, printed p. 221, PDF p. 228, direct crop].

![[Attachments/hall-lie-groups-2e-ch08-fig-8.11.png|410]]

## Hints

> [!hint]- Hint 1
> Normalize the short root to have squared length $2$. Which factor multiplies $m_2+1$ when you pair $\mu+\delta$ with the long root?

> [!hint]- Hint 2
> Put $a=m_1+1$ and $b=m_2+1$. Each numerator is $ra+3sb$ for a positive root $r\alpha_1+s\alpha_2$. For the minimum, compare every nonzero pair $(m_1,m_2)$ with $(1,0)$ or $(0,1)$ coordinate by coordinate.

## Solution

> [!success]- Solution
> ### Approach
> Evaluate all six factors using simple-root coordinates. The resulting product is strictly increasing in each highest-weight coordinate, so only the two fundamental weights compete for the minimum.
>
> ### Proof
> Since scaling the inner product leaves each ratio unchanged, take $\|\alpha_1\|^2=2$. Then $\|\alpha_2\|^2=6$ and $\langle\alpha_1,\alpha_2\rangle=\sqrt{12}\cos(5\pi/6)=-3$. In simple-root coordinates the matrix whose columns are the fundamental weights is
> $$
> \begin{pmatrix}2&-3\\-3&6\end{pmatrix}^{-1}
> \begin{pmatrix}1&0\\0&3\end{pmatrix}
> =\begin{pmatrix}2&3\\1&2\end{pmatrix}
> $$
> by (8.8). Thus $\delta=5\alpha_1+3\alpha_2$, also half the sum of the six roots listed below. Write $a=m_1+1$ and $b=m_2+1$. For $\beta=r\alpha_1+s\alpha_2$ we have
> $$
> \langle\beta,\mu+\delta\rangle
> =\langle r\alpha_1+s\alpha_2,a\mu_1+b\mu_2\rangle=ra+3sb.
> $$
> Taking $a=b=1$ gives the denominator in each row.
> $$
> \begin{array}{c|cc}
> \beta&\langle\beta,\mu+\delta\rangle&\langle\beta,\delta\rangle\\
> \hline
> \alpha_1&a&1\\
> \alpha_2&3b&3\\
> \alpha_1+\alpha_2&a+3b&4\\
> 2\alpha_1+\alpha_2&2a+3b&5\\
> 3\alpha_1+\alpha_2&3(a+b)&6\\
> 3\alpha_1+2\alpha_2&3(a+2b)&9
> \end{array}
> $$
> The denominators multiply to $3240$ and the three extracted factors of $3$ multiply to $27$. Theorem 10.18 therefore yields
> $$
> D(m_1,m_2)=\dim V_\mu
> =\frac{ab(a+b)(a+2b)(a+3b)(2a+3b)}{120}.
> $$
> Substituting $a=m_1+1$ and $b=m_2+1$ gives the stated formula.
>
> The trivial module has highest weight $0$, and uniqueness identifies it with the module of dimension $D(0,0)=1$. All factors are positive and nondecreasing in each coordinate. The factors $a$ and $b$ ensure strict increase in the first and second coordinate, respectively. Every nonzero dominant pair has $m_1\ge1$ or $m_2\ge1$, so its dimension is at least the smaller of
> $$
> D(1,0)=\frac{2\cdot1\cdot3\cdot4\cdot5\cdot7}{120}=7,\qquad
> D(0,1)=\frac{1\cdot2\cdot3\cdot5\cdot7\cdot8}{120}=14.
> $$
> Theorem 9.5 ensures that the module of highest weight $\mu_1$ exists. Strict increase rules out equality for any other pair. This proves the minimum and uniqueness up to isomorphism.

## Related Concepts

- [[06 - Representation Theory/Concepts/Root Systems#Exceptional Root Systems|Exceptional Root Systems]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Fundamental Weights|Fundamental Weights]]
- [[06 - Representation Theory/Concepts/Weyl Character Formula#Weyl Dimension Formula|Weyl Dimension Formula]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep231 - The Weyl Dimension Formula for B2|Rep231]] — Its four-factor calculation uses the same ordering with squared length ratio two.
- [[06 - Representation Theory/Exercises/Exercise Rep217 - Root Strings and Their Maximum Length|Rep217]] — Starting at the long simple root and stepping by the short one gives four consecutive roots in the table.
- [[01 - Group Theory/Exercises/Exercise G384 - Negation in Rank-Two Weyl Groups|G384]] — The two simple reflections generate rotations accounting for the two six-element root orbits.

## Notes

- **Source and proof.** Hall supplies the diagrams, the highest-weight theorems and the general dimension formula. The calculation and the minimum argument are independent derivations for the complex simple Lie algebra of type $G_2$ in the finite-dimensional setting of Chapter 10.
- **Computational check.** Generating both reflection orbits from the Gram matrix recovered the six positive roots and their half-sum. The dimension product agreed symbolically with the proposed formula and gave positive integers on $0\le m_1,m_2\le9$. The monotonicity argument covers the entire dominant lattice.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 10|Hall Chapter 10]]
