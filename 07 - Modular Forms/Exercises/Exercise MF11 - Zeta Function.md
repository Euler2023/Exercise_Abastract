---
title: "Exercise MF11: Zeta Function"
topic: modular-forms
difficulty: beginner
status: not-started
tags:
  - exercise
  - modular-forms
source: Claus Sorensen, From classical L-function to modern reciprocity laws
created: 2026-04-11
---

# Exercise MF11: Zeta Function

## Problem Statement

> [!question] Alternating zeta series and apparent poles
> Define the alternating variant of $\zeta(s)$ by
> $$
> D(s)=\sum_{n=1}^{\infty}(-1)^{n-1}n^{-s}.
> $$
> 1. Prove that $D(s)$ is conditionally convergent for $\operatorname{Re}(s)>0$, uniformly on compact subsets.
> 2. Show that $s_m=1+\frac{2\pi i}{\ln 2}m$ is not a pole of the continuation of $\zeta(s)$ for $m\in\mathbb Z\setminus\{0\}$.

> [!info] Example 1.2 and the two source exercises
> Sorensen defines $n^{-s}=e^{-s\ln n}$. For $\operatorname{Re}s>1$, removing twice the even terms from $\zeta(s)=\sum_{n\ge1}n^{-s}$ gives $D(s)=(1-2^{1-s})\zeta(s)$. Division by this factor introduces the possible poles $s_m$ [S5, Definition 1.1 and Example 1.2, printed pp. 4–5, PDF pp. 16–17].
>
> Exercise 1.14 asks for convergence in $\operatorname{Re}s>0$. Exercise 1.3 asks for the removal of the apparent poles with $m\ne0$ and supplies the auxiliary series in Hint 2.

> [!warning] Terminology in part 1
> The wording in Example 1.2 applies "conditionally convergent" to the entire right half-plane. The compact-uniform convergence assertion holds there. In the strict sense of convergence without absolute convergence, determine the smaller region where convergence is conditional.

## Hints

> [!hint]- Hint 1
> Compare the series of absolute values with the real series $\sum n^{-\sigma}$. For convergence with signs, bound the partial sums of the coefficients and apply summation by parts to a tail.

> [!hint]- Hint 2 - Suggestion in Exercise 1.3
> Consider
> $$
> \widetilde D(s)=1+\frac{1}{2^s}-\frac{2}{3^s}+\frac{1}{4^s}+\frac{1}{5^s}-\frac{2}{6^s}+\cdots=(1-3^{1-s})\zeta(s).
> $$
> The identity initially holds for $\operatorname{Re}s>1$ [S5, Exercise 1.3, printed p. 5, PDF p. 17].

> [!hint]- Hint 3
> The coefficients $1,1,-2$ sum to zero over a period. Compare the two zeta identities by cross-multiplication. If both denominator factors vanished at $s_m$, what would this imply about $\ln 3/\ln 2$?

## Solution

> [!success]- Solution
> ### Approach
> Prove one uniform tail estimate for both periodic coefficient sequences. Each gives a quotient representing $\zeta$ in the original region. Where one denominator vanishes, the other supplies a holomorphic expression unless $s=1$.
>
> ### Proof
> **1. Convergence.** Write $\sigma=\operatorname{Re}s$. Let $a_n$ be either $(-1)^{n-1}$ or the periodic sequence $1,1,-2,\ldots$. Each has period sum zero. Its partial sums lie in $\{0,1,2\}$, so $A_n=\sum_{j=N}^n a_j$ satisfies $|A_n|\le 2$ for every starting index $N$.
>
> Fix a nonempty compact set $K$ in $\sigma>0$. Then $\delta=\min_{s\in K}\operatorname{Re}s>0$ and $M=\max_{s\in K}|s|<\infty$. For $L\ge N$, summation by parts gives
> $$
> \sum_{n=N}^L a_n n^{-s}=A_L L^{-s}+\sum_{n=N}^{L-1}A_n\bigl(n^{-s}-(n+1)^{-s}\bigr).
> $$
> Since $n^{-s}-(n+1)^{-s}=s\int_n^{n+1}x^{-s-1}\,dx$, the tail is bounded uniformly on $K$ by
> $$
> 2N^{-\delta}+2M\int_N^\infty x^{-\delta-1}\,dx
> =2(1+M/\delta)N^{-\delta}.
> $$
> This tends to zero. The uniform Cauchy criterion and the locally uniform limit theorem for holomorphic functions show that $D$ and $\widetilde D$ are holomorphic on $\sigma>0$.
>
> For $D$, absolute convergence is equivalent to convergence of $\sum n^{-\sigma}$, hence to $\sigma>1$. The exact region of conditional convergence is $0<\sigma\le1$. If $\sigma\le0$, the terms fail to tend to zero.
>
> **2. Apparent poles.** For $b=2,3$, put $F_b(s)=1-b^{1-s}$ and $D_2=D$, $D_3=\widetilde D$. In $\sigma>1$, absolute convergence allows us to subtract $b$ times the subseries over multiples of $b$:
> $$
> D_b(s)=\zeta(s)-b\sum_{k\ge1}(bk)^{-s}=F_b(s)\zeta(s).
> $$
> The coefficients are $1$ away from multiples of $b$ and $1-b$ on those multiples. The identity theorem extends $F_3D_2=F_2D_3$ to the connected half-plane $\sigma>0$, since both products are holomorphic there.
>
> At $s=s_m$, $F_2(s_m)=0$. If $F_3(s_m)=0$ too, then $m\ln 3/\ln 2$ is an integer $k$. For $m\ne0$ this implies $3^{|m|}=2^{|k|}$, contradicting unique factorization. Thus $D_3/F_3$ is holomorphic in a neighborhood of $s_m$ and agrees with $D_2/F_2$ in a punctured neighborhood. This removes the apparent pole.
>
> **Why exclude $m=0$?** Integrating the first $N$ terms of the geometric expansion of $1/(1+x)$ on $[0,1]$ gives the first $N$ terms of $D(1)$ with error bounded by $\int_0^1 x^N\,dx=1/(N+1)$. Thus $D(1)=\ln 2$. Since $F_2'(1)=\ln 2$, the quotient has a simple pole at $1$ with residue one.

## Related Concepts

- [[07 - Modular Forms/Concepts/Riemann Zeta Function|Riemann Zeta Function]]
- [[07 - Modular Forms/Concepts/L-functions|L-functions]]

## Related Exercises

- [[07 - Modular Forms/Exercises/Exercise MF79 - The Principal Dirichlet L Function|MF79]] — Removing multiples of a prime $p$ once gives $1-p^{-s}$, whereas subtracting them $p$ times here gives $1-p^{1-s}$.

## Notes

- **Source and scope.** This existing note combines the convergence question in [S5, Ch. 1, §1.1, Exercise 1.14, printed p. 9, PDF p. 21] with [S5, Exercise 1.3, printed p. 5, PDF p. 17]. The compact-uniform assertion comes from Example 1.2. The final check at $s=1$ also explains the distinction in [S5, Exercise 1.4, printed p. 5, PDF p. 17].
- **Transcription and proof.** The auxiliary function in Exercise 1.3 carries a tilde. The earlier bar could suggest complex conjugation. The source passages were checked on rendered pages. The estimates and removal argument are independent derivations.
