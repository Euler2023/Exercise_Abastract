---
title: "Exercise MF112: Recovering Representation Numbers by Finite Fourier Sums"
topic: modular-forms
difficulty: intermediate
status: not-started
tags:
  - exercise
  - modular-forms
  - q-series
  - hardy-ramanujan
  - adapted-problem
  - additive-number-theory
source: "Original problem adapted from G. H. Hardy, Ramanujan (Cambridge, 1940), IX §§9.1–9.2, printed pp. 132–133, PDF pp. 137–138, §§9.16–9.17, printed pp. 153–155, PDF pp. 158–160, and Diamond and Shurman, A First Course in Modular Forms (corrected fourth printing, 2016), §1.2, Exercise 1.2.1, printed pp. 11, 21, PDF pp. 26, 36, and §5.7, Exercise 5.7.3, printed p. 195, PDF p. 209"
adaptation_refs:
  - "Hardy1940/lecture-9/sec-1"
  - "Hardy1940/lecture-9/sec-2"
  - "Hardy1940/lecture-9/sec-16"
  - "Hardy1940/lecture-9/sec-17"
  - "S7/ch-1/sec-2/ex-1"
  - "S7/ch-5/sec-7/ex-3"
created: 2026-12-26
---

# Exercise MF112: Recovering Representation Numbers by Finite Fourier Sums

## Problem Statement

> [!question] How many samples determine a count?
> Let $a_j$ be the number of objects of cost $j$, finite for each $j\ge0$. Denote by $R_k(n)$ the number of ordered lists of $k$ objects of total cost $n$, allowing repetitions. Set $A(x)=\sum_{j\ge0}a_jx^j$.
>
> **I. What information does a coefficient retain?**
>
> **(a)** Count the same lists by cutting after $i$ entries and by multiplying generating functions. Include the empty list. Give a recurrence to compute the first $N+1$ counts for each length through $k$.
>
> **(b)** Take integers $m$ as objects of cost $m^2$, and write $r_k(n)$ for the counts. Calculate $r_2(5)$ and $r_4(5)$ by convolution. What would change in $r_2(5)$ if the objects were the distinct nonnegative square values?
>
> **II. A finite Fourier experiment.**
>
> **(c)** For $B(x)=\sum_{j=0}^D b_jx^j$, $M\ge1$ and $\zeta=e^{2\pi i/M}$, evaluate
> $$
> T_{M,n}(B)=\frac1M\sum_{h=0}^{M-1}\zeta^{-hn}B(\zeta^h).
> $$
> Explain the discrepancy between $T_{3,2}(B)$ and $b_2$ for $B=(1+2x+2x^4)^2$.
>
> **(d)** Let $A_N(x)=\sum_{j=0}^N a_jx^j$ and $k\ge1$. Find the smallest positive $M$ that guarantees simultaneous recovery of all $R_k(n)$ for $0\le n\le N$ by applying $T_{M,n}$ to $A_N^k$, for every choice of the $a_j$. Why truncate before sampling?
>
> **III. Can a divisor sum predict twenty-four squares?**
>
> **(e)** For $n\ge1$ put $s(n)=\sum_{d\mid n}(-1)^{n+d}d^{11}$ and define
> $$
> D(x)=x\prod_{m\ge1}(1-x^m)^{24}=\sum_{n\ge1}\tau(n)x^n,\qquad
> H(x)=1+\frac{16}{691}\sum_{n\ge1}s(n)x^n.
> $$
> Write $\vartheta(x)=\sum_{m\in\mathbb Z}x^{m^2}$. Suppose that
> $$
> \vartheta(x)^{24}=H(x)+\alpha D(-x)+\beta D(x^2).
> $$
> From the first two positive degrees alone, determine $\alpha,\beta$. Deduce a coefficient formula under this hypothesis, specifying the odd case.
>
> **(f)** Independently count $r_{24}(6)$ by the possible coordinate magnitudes. Check it against the formula by expanding the product for $D$ only as far as needed. Explain why the finite check cannot establish the hypothesis.

> [!info] Adaptation and sources
> Hardy [IX §§9.1–9.2](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=137) counts ordered, signed tuples and introduces $\vartheta$ in (9.2.1) [printed pp. 132–133, PDF pp. 137–138]. Diamond and Shurman define $r(n,k)$ in [§1.2](file:///E:/project/math/ant/input/A%20first%20course%20in%20modular%20forms.pdf#page=26) and ask for the block convolution in [Exercise 1.2.1](file:///E:/project/math/ant/input/A%20first%20course%20in%20modular%20forms.pdf#page=36) [S7, printed pp. 11, 21, PDF pp. 26, 36]. Their [Exercise 5.7.3](file:///E:/project/math/ant/input/A%20first%20course%20in%20modular%20forms.pdf#page=209) selects Fourier indices divisible by $d$ by averaging translations [printed p. 195, PDF p. 209].
>
> Hardy proves the twenty-four-square decomposition in [§9.16, (9.16.1)–(9.16.2)](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=158) and extracts coefficients in [§9.17, (9.17.1)–(9.17.2)](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=160) [printed pp. 153–155, PDF pp. 158–160]. His $g$ is called $D$ here. The cost model, sampling threshold, recovery of the constants and checks are new questions. The form of the decomposition in (e) is supplied.

## Hints

> [!hint]- Hint 1
> A square can have one or two integer roots. Decide which levels have weight two before multiplying.

> [!hint]- Hint 2
> Apply the average to a single monomial. For necessity in (d), make every coefficient of $A_N$ positive and examine degree zero.

> [!hint]- Hint 3
> The sign substitution acts on the exponent of the whole series, including the leading $x$. For total cost six there is room for at most one coordinate of absolute value two.

## Solution

> [!success]- Solution
> ### Approach
> Cut lists to get ordinary convolution. A finite average first counts a residue class, so impose a degree bound to isolate one coefficient. Finally recover the two correction terms for twenty-four squares and test them against a direct count.
>
> ### Proof
> **(a)** The empty list gives $R_0(n)=\mathbf1_{n=0}$. The prefix of length $i$ has a unique cost $j$, and concatenation inverts the cut. Thus
> $$
> R_{i+h}(n)=\sum_{j=0}^nR_i(j)R_h(n-j),\qquad R_k(n)=[x^n]A(x)^k.
> $$
> The second equality also follows by choosing one term from each ordered factor. Starting at $R_0$, compute successive rows by $R_{i+1}(n)=\sum_{j=0}^n a_j R_i(n-j)$ for $0\le n\le N$. No higher degree enters.
>
> **(b)** Here $a_0=1$, $a_{t^2}=2$ for $t>0$, and the other entries vanish. Up to degree five the square of $1+2x+2x^4$ has coefficients $(1,4,4,0,4,8)$. Hence $r_2(5)=8$ and
> $$
> r_4(5)=2(1\cdot8+4\cdot4+4\cdot0)=48.
> $$
> Counting square values would give two ordered pairs $(1,4),(4,1)$, each having four signed lifts.
>
> **(c)** The geometric sum of $\zeta^{h(j-n)}$ over $h$ is $M$ when $M\mid j-n$ and zero otherwise. Therefore
> $$
> T_{M,n}(B)=\sum_{\substack{0\le j\le D\\j\equiv n\pmod M}} b_j.
> $$
> At modulus three, degrees $2,5,8$ contribute $4,8,4$. The average gives $16$ whereas $b_2=4$.
>
> **(d)** Truncation preserves all desired coefficients because costs are nonnegative. The degree is at most $kN$, so $M=kN+1$ suffices. If $1\le M\le kN$, take $A_N=1+x+\cdots+x^N$. All degrees through $kN$ occur, since one can distribute any such total over $k$ slots of capacity $N$. Degree $M$ then augments the constant term in the average. For $N=0$ the answer is $1$. Substitution of roots of unity into an arbitrary formal series is undefined in general. Even the terms of the untruncated theta sum have modulus one there.
>
> **(e)** Choosing one or two coordinates of magnitude one gives $r_{24}(1)=48$ and $r_{24}(2)=4\binom{24}{2}=1104$. Also $s(1)=1$, $s(2)=2047$ and $D(x)=x-24x^2+O(x^3)$. Comparing coefficients gives
> $$
> 48=\frac{16}{691}-\alpha,\qquad
> 1104=\frac{16\cdot2047}{691}-24\alpha+\beta.
> $$
> Thus $\alpha=-33152/691$ and $\beta=-65536/691$. Writing $\tau(n/2)=0$ for odd $n$ gives
> $$
> 691r_{24}(n)=16s(n)+33152(-1)^{n-1}\tau(n)-65536\tau(n/2).
> $$
> For odd $n$ all divisors are odd, so $691r_{24}(n)=16\sum_{d\mid n}d^{11}+33152\tau(n)$. The substitution $D(-x)$ changes the sign of the leading term as well as the argument of the product.
>
> **(f)** Six unit coordinates or one coordinate of magnitude two and two unit coordinates give
> $$
> r_{24}(6)=2^6\binom{24}{6}+2^3\cdot24\binom{23}{2}=8\,662\,720.
> $$
> For the other check start with $D_0=x$ and form $D_j=D_{j-1}\sum_{a=0}^{\lfloor5/j\rfloor}(-1)^a\binom{24}{a}x^{aj}$ modulo $x^7$ for $1\le j\le5$. This gives
> $$
> D_5=x-24x^2+252x^3-1472x^4+4830x^5-6048x^6.
> $$
> Since $s(6)=(2^{11}-1)(1+3^{11})=362\,621\,956$, the numerator is $16s(6)+33152\cdot6048-65536\cdot252=691\cdot8\,662\,720$. A term $x^7$ could be added without affecting any of these comparisons. Proving the identity requires additional structure, supplied by the modular argument linked below.

## Related Concepts

- [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]]
- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]]
- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]]
- [[07 - Modular Forms/Concepts/Discriminant Function|Discriminant Function]]
- [[02 - Ring Theory/Concepts/Formal Power Series|Formal Power Series]]

## Related Exercises

- [[07 - Modular Forms/Exercises/Exercise MF6 - Theta Series and Squares|MF6]] — The first five coefficients test the signs and multiplicities in (b).
- [[07 - Modular Forms/Exercises/Exercise MF18 - Bernoulli Numbers Zeta Values and Eisenstein Coefficients|MF18]] — Parts (b) and (d) explain the normalizations of the two modular series used to justify Part III.
- [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares|MF21]] — Cutting a list of squared coordinates recovers the original two-block bijection.
- [[07 - Modular Forms/Exercises/Exercise MF60 - Translation Averaging Selects Fourier Indices|MF60]] — Translation averaging gives the residue-zero case of (c).
- [[07 - Modular Forms/Exercises/Exercise MF94 - Theta Series and Sums of Two Six and Eight Squares|MF94]] — The modular approach separates the Eisenstein and cusp contributions in higher dimensions.
- [[07 - Modular Forms/Exercises/Exercise MF113 - From Two Squares to Four by Ramanujan's Method|MF113]] — Ramanujan evaluates the entire fourth power by a trigonometric identity.
- [[07 - Modular Forms/Exercises/Exercise MF114 - Counting Prime Partitions by Length|MF114]] — Replacing square multiplicities by the prime indicator changes the objects and the effect of ordering.
- [[07 - Modular Forms/Exercises/Exercise MF115 - The Goldbach Singular Series from Finite Fourier Sums|MF115]] — Fourier inversion now deliberately counts all pairs in one congruence class.

## Notes

- The finite arguments and computations are independent. The [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Twenty-four squares|proof of the full decomposition]] uses the weight and level to turn a **different** finite test, all coefficients from degree zero through six, into a proof.
- For a first reading, do I and II before MF113. Return to III after comparing the divisor formulas for two, four and eight squares.
- **Numerical caution.** At $N=6$, $k=24$ the sample at $x=1$ is $5^{24}=59\,604\,644\,775\,390\,625$. The exact average for the constant term is only $1$. The degree bound prevents collisions, but rounding in the complex sum can still overwhelm that answer. With $M=145$, a 70-decimal-digit calculation recovered all seven coefficients within $10^{-38}$ of the exact integer convolution. The recurrence in (a) avoids complex rounding altogether.
