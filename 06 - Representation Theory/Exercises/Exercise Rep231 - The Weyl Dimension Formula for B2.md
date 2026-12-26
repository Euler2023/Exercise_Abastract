---
title: "Exercise Rep231: The Weyl Dimension Formula for B2"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - root-systems
  - highest-weights
  - weyl-formula
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 10, Section 10.9, Exercise 7, printed p. 305, PDF p. 311"
source_refs:
  - "S10/ch-10/sec-9/ex-7"
created: 2026-12-26
---

# Exercise Rep231: The Weyl Dimension Formula for B2

## Problem Statement

> [!question] Original Chapter 10, Exercise 7
> Let $\{\alpha_1,\alpha_2\}$ be a base for the $B_2$ root system, with $\alpha_1$ being the shorter root, as in the left-hand side of Figure 8.7. Let $\mu_1$ and $\mu_2$ be the associated fundamental weights (Definition 8.36), so that every dominant integral element is uniquely expressible as
> $$
> \mu=m_1\mu_1+m_2\mu_2,
> $$
> with $m_1$ and $m_2$ being non-negative integers. Show that the dimension of the irreducible representation with highest weight $\mu$ is
> $$
> \frac16(m_1+1)(m_2+1)(m_1+m_2+2)(m_1+2m_2+3).
> $$

> [!info] Fundamental weights and the shift
> In the real root space the fundamental weights are dual to the simple coroots. Definition 8.36, equation (8.8), gives
> $$
> \frac{2\langle\mu_j,\alpha_k\rangle}{\langle\alpha_k,\alpha_k\rangle}=\delta_{jk}.
> $$
> By Definition 8.37 and Proposition 8.38, the half-sum $\delta=\frac12\sum_{\beta\in R^+}\beta$ pairs to $1$ with each simple coroot. Thus $\delta=\mu_1+\mu_2$ [S10, §8.7, printed pp. 219–220, PDF pp. 226–227].

> [!warning] Source issue — indices after (8.8)
> In the geometric explanation Hall describes the $j$th weight as orthogonal to “each $\alpha_j$, $j\ne k$” [S10, printed pp. 219–220, PDF pp. 226–227]. For fixed $j$ this must read $\alpha_k$ for $k\ne j$. Its projection onto $\alpha_j$ is $\alpha_j/2$. Formula (8.8) has the correct indices.

> [!info] Theorem 10.18 and Example 10.23
> For a complex semisimple Lie algebra and its finite-dimensional irreducible module $V_\mu$ of dominant integral highest weight $\mu$, the Weyl dimension formula is
> $$
> \dim V_\mu=\prod_{\beta\in R^+}
> \frac{\langle\beta,\mu+\delta\rangle}{\langle\beta,\delta\rangle}.
> $$
> In the $\mathfrak{sl}(3;\mathbb C)$ example Hall normalizes the common squared root length to $2$ and evaluates the three positive-root factors, obtaining $(m_1+1)(m_2+1)(m_1+m_2+2)/2$ [S10, §10.5, Theorem 10.18, printed p. 284, PDF p. 290, and Example 10.23 with proof, printed pp. 288–289, PDF pp. 294–295].

### Source Figures

Figure 8.7 shows the $B_2$ roots on the left and the coroots on the right [S10, §8.4, printed p. 210, PDF p. 217, direct crop]. The left panel labels the four positive roots. The longer roots have $\sqrt2$ times the length of the shorter roots [S10, §8.2, unnumbered discussion below Figure 8.3, printed p. 202, PDF p. 209].

![[Attachments/hall-lie-groups-2e-ch08-fig-8.7.png|640]]

## Hints

> [!hint]- Hint 1
> Write each positive root as $r\alpha_1+s\alpha_2$. How do its pairings with $\mu_1$ and $\mu_2$ depend on the two squared lengths?

> [!hint]- Printed hint
> Imitate the calculations in Example 10.23.

> [!hint]- Hint 2
> Choose squared lengths $2$ and $4$. Put $a=m_1+1$ and $b=m_2+1$. The numerator pairing is $ra+2sb$. Obtain the denominator by setting $a=b=1$.

## Solution

> [!success]- Solution
> ### Approach
> Use the short root first, as labeled in Figure 8.7. Keep the factor of two from the long simple root when pairing with a fundamental weight.
>
> ### Proof
> A common scaling of the inner product cancels from each ratio in Theorem 10.18 and from (8.8). Take $\|\alpha_1\|^2=2$ and $\|\alpha_2\|^2=4$. Since $\mu+\delta=a\mu_1+b\mu_2$ with $a=m_1+1$ and $b=m_2+1$, (8.8) gives
> $$
> \langle\alpha_1,\mu+\delta\rangle=a,\qquad
> \langle\alpha_2,\mu+\delta\rangle=2b.
> $$
> Pairing a root $r\alpha_1+s\alpha_2$ with $\delta$ gives $r+2s$. Reading the positive roots from the left panel gives
> $$
> \begin{array}{c|cc}
> \beta&\langle\beta,\mu+\delta\rangle&\langle\beta,\delta\rangle\\
> \hline
> \alpha_1&a&1\\
> \alpha_2&2b&2\\
> \alpha_1+\alpha_2&a+2b&3\\
> 2\alpha_1+\alpha_2&2a+2b&4
> \end{array}
> $$
> The denominator is $24$. Two factors of $2$ come out of the numerator, so
> $$
> \begin{aligned}
> \dim V_\mu
> &=\frac{a(2b)(a+2b)(2a+2b)}{1\cdot2\cdot3\cdot4}\\
> &=\frac{ab(a+b)(a+2b)}6\\
> &=\frac{(m_1+1)(m_2+1)(m_1+m_2+2)(m_1+2m_2+3)}6.
> \end{aligned}
> $$
> In particular the zero weight gives dimension $1$, and the two fundamental weights give dimensions $4$ and $5$ in that order.

## Related Concepts

- [[06 - Representation Theory/Concepts/Root Systems#Classical Root Systems|Classical Root Systems]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Fundamental Weights|Fundamental Weights]]
- [[06 - Representation Theory/Concepts/Weyl Character Formula#Weyl Dimension Formula|Weyl Dimension Formula]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep213 - Simplicity of Complex so5|Rep213]] — The root spaces of $\mathfrak{so}(5;\mathbb C)$ give the four short and four long roots used here.
- [[06 - Representation Theory/Exercises/Exercise Rep222 - The Alternating Product of Positive Roots|Rep222]] — Its polynomial $P$ packages the dimension product as $P(\mu+\delta)/P(\delta)$.
- [[06 - Representation Theory/Exercises/Exercise Rep232 - The Weyl Dimension Formula for G2|Rep232]] — Changing the squared length ratio to three and using six positive roots gives the exceptional rank-two formula.

## Notes

- **Source and proof.** Hall supplies the hint, the diagram and the general dimension theorem. The four-factor calculation is an independent specialization. The order of the fundamental dimensions depends on the simple-root numbering.
- **Computational check.** Generating the root orbits from the Gram matrix with diagonal $(2,4)$ and off-diagonal entries $-2$ recovered the four positive roots. The product agreed symbolically with the claimed polynomial and gave positive integers for $0\le m_1,m_2\le9$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 10|Hall Chapter 10]]
