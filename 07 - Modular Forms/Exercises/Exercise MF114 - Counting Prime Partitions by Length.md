---
title: "Exercise MF114: Counting Prime Partitions by Length"
topic: modular-forms
difficulty: advanced
status: not-started
tags:
  - exercise
  - modular-forms
  - q-series
  - hardy-ramanujan
  - adapted-problem
  - partitions
  - goldbach
source: "Original problem adapted from G. H. Hardy, Ramanujan (Cambridge, 1940), Lecture VI, §§6.1, 6.3, printed pp. 83, 86, PDF pp. 88, 91, and Lecture IX, §§9.1–9.2, (9.1.1), (9.2.1)–(9.2.2), printed pp. 132–133, PDF pp. 137–138. Background in the note to VIII §8.4, printed pp. 129–130, PDF pp. 134–135. Numerical comparison with Jiamin Li and Jianya Liu, A Conditional Proof of the Goldbach Conjecture, local manuscript, Appendix B, §§B.1, B.3, (B.3)–(B.4), printed pp. 57, 59–60, PDF pp. 57, 59–60"
adaptation_refs:
  - "Hardy1940/lecture-6/sec-1"
  - "Hardy1940/lecture-6/sec-3"
  - "Hardy1940/lecture-9/sec-1"
  - "Hardy1940/lecture-9/sec-2"
created: 2026-12-26
---

# Exercise MF114: Counting Prime Partitions by Length

## Problem Statement

> [!question] Adapted problem — How many prime partitions of ten are there?
> The sum $10=3+7$ has two orderings, while $10=5+5$ has only one. What changes if we allow any number of prime summands?
>
> A prime partition of $N\ge0$ is a nondecreasing list of primes with sum $N$. Its length counts all entries, including repetitions. Include the empty list at $N=0$. Write $R(N)$ for the number of ordered prime pairs of sum $N$ and $g(N)$ for the number with first entry at most the second. In all sums and products indexed by $p$, the index runs over primes.
>
> **I. Mark the length.**
>
> 1. List the prime partitions of $10$ by length and compute $R(10)$ and $g(10)$.
> 2. For formal variables $x,u$ define
> $$
> P(x)=\sum_p x^p,\qquad F(x,u)=\prod_p(1-ux^p)^{-1},\qquad
> H_k(x)=[u^k]F(x,u).
> $$
> Interpret $[x^N]H_k(x)$, $[x^N]P(x)^k$ and $[x^N]F(x,1)$. Explain why specialization at $u=1$ is legitimate. Recover your list as a polynomial $[x^{10}]F(x,u)$.
>
> **II. A recurrence in the length.**
>
> 1. Show that $H_0=1$ and, for $k\ge1$,
> $$
> kH_k(x)=\sum_{j=1}^{k}P(x^j)H_{k-j}(x).
> $$
> 2. Give a second proof by counting the ways to mark an entry of a prime partition. Why does a part repeated $a$ times contribute $a$ marks even though the partition is unordered?
> 3. Compute $H_1,H_2,H_3$ in terms of $P(x),P(x^2),P(x^3)$.
>
> **III. Repetitions and order.**
>
> 1. Use $H_2$ to express $g(N)$ in terms of $R(N)$ and the contribution of an equal pair. When is division by two exact?
> 2. Explain the terms in $6H_3$ by distinguishing three distinct entries, exactly two equal entries and three equal entries. List the length-three prime partitions of $15$. How many ordered triples do they give?
> 3. For general $k$, when does division of $[x^N]P(x)^k$ by $k!$ give the correct count?
>
> **IV. Require distinct summands.** Replace $H_k$ by the series $D_k$ counting partitions into $k$ distinct primes. Find the corresponding product, recurrence, $D_2$ and $D_3$. Check the counts at $N=10$ and $N=15$.
>
> **V. A finite calculation.** Design a sieve and a single scan of the possible first primes to compute $R(30030)$ and $g(30030)$ independently of any asymptotic formula. Justify the scan and compare the result with the numerical example below.

> [!info] Adaptation and sources
> In G. H. Hardy, *Ramanujan* (Cambridge, 1940), Lecture VI, [§6.1](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=88) [printed p. 83, PDF p. 88] defines unordered partitions. [Section 6.3](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=91) [printed p. 86, PDF p. 91] expands a geometric factor per permitted size and uses a linear factor for distinct parts. In [Lecture IX, §§9.1–9.2](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=137) [printed pp. 132–133, PDF pp. 137–138], the coefficient of $x^N$ in the square of (9.2.1) counts ordered, signed two-square representations. Comparing (9.2.2) with the divisor formula (9.1.1) illustrates coefficient extraction.
>
> The questions combine these two methods for primes. The length marker, recurrence, repetitions and sieve are supplied in this adaptation. Hardy's [note to Lecture VIII, §8.4](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=135) [printed pp. 129–130, PDF pp. 134–135] concerns the growth of the number of prime partitions of unrestricted length. That observation provides background only.
>
> In the local research manuscript *A Conditional Proof of the Goldbach Conjecture*, Jiamin Li and Jianya Liu denote the unordered count by $r_G(N)$ in [Appendix B, §B.1](file:///E:/project/math/ant/input/LiLiuGoldbach16.pdf#page=57) [printed p. 57, PDF p. 57]. Their [§B.3, (B.3)](file:///E:/project/math/ant/input/LiLiuGoldbach16.pdf#page=59) [printed p. 59, PDF p. 59] gives a numerical approximation at $N=30030$. The [interval (B.4) and following paragraph](file:///E:/project/math/ant/input/LiLiuGoldbach16.pdf#page=60) [printed p. 60, PDF p. 60] report $905$ unordered pairs and $1810$ ordered pairs. These are comparison values. Part V computes both integers directly.

## Hints

> [!hint]- Hint 1
> In the factor for $p$, what does $u^a x^{ap}$ record? What is the largest possible exponent of $u$ at a fixed degree $N$ in $x$?

> [!hint]- Hint 2
> Compute $u(\partial F/\partial u)/F$ for a finite product first. For the counting proof, mark the $j$-th copy of $p$ from the left and remove the first $j$ copies.

> [!hint]- Hint 3
> In $P(x)P(x^2)$ the second prime is used twice. In $P(x^3)$ a single prime occupies all three positions. Check how often each multiset occurs in each product.

> [!hint]- Hint 4
> For distinct parts, differentiate a factor $1+ux^p$ and expand its reciprocal. For a numerical pair count, compare the scan over all first primes with the scan ending at $\lfloor N/2\rfloor$.

## Solution

> [!success]- Solution
> ### Approach
> A factor per prime records multiplicity, while a factor per position records order. Differentiating with respect to $u$ marks one entry. Grouping the marks by prime and by occurrence number gives a recurrence in the length. Its first terms show exactly how an ordered count must be corrected for repetitions.
>
> ### Proof
> **I.1. Start with ten.** The primes at most $10$ are $2,3,5,7$. There is no one-part partition. A part $7$ forces the remainder $3$. With largest part $5$ the rest is $5$ or $2+3$. If all parts are $2$ or $3$, the number of threes must be even and at most three. This gives the complete list
> $$
> \begin{array}{c|l}
> \text{length}&\text{prime partitions of }10\\ \hline
> 2&3+7,\quad5+5\\
> 3&2+3+5\\
> 4&2+2+3+3\\
> 5&2+2+2+2+2
> \end{array}
> $$
> Thus the total is five. At length two there are $g(10)=2$ partitions and $R(10)=3$ ordered pairs.
>
> **I.2. Two products.** In the factor for prime $p$ the summand $u^a x^{ap}$ chooses multiplicity $a\ge0$. A list of multiplicities determines one nondecreasing list. Thus $[x^N]H_k$ counts prime partitions of $N$ with exactly $k$ entries. Every prime is at least $2$, so $[x^N]F(x,u)$ is a polynomial of degree at most $\lfloor N/2\rfloor$ in $u$ and uses only primes $p\le N$. In particular $u=1$ sums the counts over all lengths, and
> $$
> [x^{10}]F(x,u)=2u^2+u^3+u^4+u^5.
> $$
> The $k$ copies of $P(x)$ in $P(x)^k$ correspond to $k$ labeled positions. Its coefficient of $x^N$ counts ordered prime tuples of length $k$ and sum $N$. At $k=0$ both constructions give the empty tuple of sum zero.
>
> **II.1. Differentiate the product.** Work modulo $x^{N+1}$. All factors for $p>N$ are $1$, so the product rule is finite and $F$ is invertible because its constant term in $x$ is $1$. For every $N$ the calculation gives, through degree $N$,
> $$
> \frac{u}{F}\frac{\partial F}{\partial u}
> =\sum_p\frac{ux^p}{1-ux^p}
> =\sum_{j\ge1}u^j\sum_p x^{jp}
> =\sum_{j\ge1}u^j P(x^j).
> $$
> Since $N$ was arbitrary, this is an identity of formal series. At $u=0$ the product is $1$, giving $H_0=1$. Multiply the identity by $F$ and compare coefficients of $u^k$ to obtain
> $$
> kH_k=\sum_{j=1}^k P(x^j)H_{k-j}.
> $$
>
> **II.2. Count the marks.** For a fixed sum $N$ and length $k$, choose one of the $k$ positions in the nondecreasing list. If that position carries the $j$-th occurrence of $p$, remove the first $j$ copies of $p$. The remaining partition has length $k-j$ and sum $N-jp$, and it may still contain $p$. Conversely insert $j$ copies of $p$ in the sorted list and mark the $j$-th occurrence of $p$ in the result. This is a bijection. A run of $a$ equal entries has $a$ possible marked positions, distinguished by $j=1,\ldots,a$. Summing over $p$ and $j$ gives the right side of the recurrence at $x^N$.
>
> **II.3. Compute the first three series.** Abbreviate $P=P(x)$ and $P_j=P(x^j)$. We have $H_1=P$, $2H_2=PH_1+P_2$ and $3H_3=PH_2+P_2H_1+P_3$. Substitution gives
> $$
> H_2=\frac{P^2+P_2}{2},\qquad
> H_3=\frac{P^3+3PP_2+2P_3}{6}.
> $$
>
> **III.1. The diagonal.** Write $\delta(N)=1$ if $N=2p$ for some prime $p$, and $0$ otherwise. Then $[x^N]P_2=\delta(N)$ and $[x^N]P^2=R(N)$, so
> $$
> g(N)=[x^N]H_2=\frac{R(N)+\delta(N)}2.
> $$
> Every unequal pair has two orders. An equal pair has just one, and adding $\delta(N)$ supplies the missing copy. Division of $R(N)$ by two gives the right count exactly when $\delta(N)=0$. For $N=10$ it gives $3/2$ instead of $2$.
>
> **III.2. Three summands.** The contribution of one fixed multiset to the three terms of $6H_3$ is
> $$
> \begin{array}{c|rrr|r}
> \text{multiplicities}&P^3&3PP_2&2P_3&\text{total}\\ \hline
> 1+1+1&6&0&0&6\\
> 2+1&3&3&0&6\\
> 3&1&3&2&6
> \end{array}
> $$
> The first column counts orderings. The product $PP_2$ chooses a singleton and a repeated prime, which can be equal. It has one choice in each of the last two rows. Only the last row can contribute to $P_3$. Dividing the total by six therefore counts each multiset once.
>
> At $15$ the smallest prime is at most $5$. If it is $2$, the other two sum to $13$ and one of them must be $2$. If it is $3$, the other two sum to $12$ with both at least $3$, leaving $5+7$. If it is $5$, both remaining primes must be $5$. Hence the list is
> $$
> 2+2+11,\qquad 3+5+7,\qquad 5+5+5.
> $$
> It gives $3+6+1=10$ ordered triples. The correction gives $(10+3\cdot2+2\cdot1)/6=3$.
>
> **III.3. The criterion for division by a factorial.** For multiplicities $a_p$ with $\sum a_p=k$, the number of orderings is $k!/\prod_p a_p!$, since permutations within each set of equal entries have no effect. Dividing by $k!$ assigns this partition weight $1/\prod_p a_p!$. This is at most one and is strictly smaller if any part repeats. Thus the quotient gives the count precisely when every partition at that length and sum has distinct parts, including the case of no partitions.
>
> **IV. Distinct parts.** Each prime can now be used zero or one time, so
> $$
> D(x,u)=\sum_{k\ge0}D_k(x)u^k=\prod_p(1+ux^p),\qquad D_0=1.
> $$
> The same finite truncation as in II.1 gives
> $$
> \frac{u}{D}\frac{\partial D}{\partial u}
> =\sum_p\frac{ux^p}{1+ux^p}
> =\sum_{j\ge1}(-1)^{j-1}u^j P_j.
> $$
> Hence $kD_k=\sum_{j=1}^k(-1)^{j-1}P_jD_{k-j}$ for $k\ge1$. With $D_1=P$ we get
> $$
> D_2=\frac{P^2-P_2}{2},\qquad
> D_3=\frac{PD_2-P_2P+P_3}{3}
> =\frac{P^3-3PP_2+2P_3}{6}.
> $$
> Changing the sign of the middle column in the table removes both rows with repeated entries. At $10$ the surviving pair and triple are $3+7$ and $2+3+5$. At $15$ they are $2+13$ and $3+5+7$. The pair is forced because a sum of two primes of opposite parity must use $2$.
>
> **V. Verify the finite example.** For $N\ge4$ mark primes up to $N$ with the sieve of Eratosthenes. A composite $m$ has a least prime factor $d\le\sqrt m$, and $m\ge d^2$. It is crossed out during the pass for $d$. No prime is ever crossed out. For each possible first entry $2\le p\le N-2$, the second is forced to be $N-p$. The successful first entries count ordered pairs, and restricting them to $2p\le N$ counts each unordered pair once.
>
> The following Python code uses only integer arithmetic.
>
> ```python
> from math import isqrt
>
> def counts(N):
>     prime = [False, False] + [True] * (N - 1)
>     for d in range(2, isqrt(N) + 1):
>         if prime[d]:
>             for m in range(d * d, N + 1, d):
>                 prime[m] = False
>     R = g = 0
>     for p in range(2, N - 1):
>         if prime[p] and prime[N - p]:
>             R += 1
>             if 2 * p <= N:
>                 g += 1
>     diagonal = int(N % 2 == 0 and prime[N // 2])
>     assert 2 * g == R + diagonal
>     return R, g
>
> print(counts(10), counts(30030))
> ```
>
> The output is $(3,2)$ followed by $(1810,905)$. Since $30030/2=15015$ is divisible by $3$ and greater than $3$, there is no diagonal pair. The equality $1810=2\cdot905$ is thus consistent with Part III, and the counts agree with the enumeration reported after (B.4).

## Related Concepts

- [[07 - Modular Forms/Concepts/Goldbach Partitions|Goldbach Partitions]]
- [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]]
- [[07 - Modular Forms/Concepts/Partition Function|Partition Function]]
- [[02 - Ring Theory/Concepts/Formal Power Series|Formal Power Series]]

## Related Exercises

- [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares|MF21]] — Splitting an ordered tuple into blocks explains why ordinary products count ordered representations.
- [[07 - Modular Forms/Exercises/Exercise MF110 - Gap Conditions and Residues Modulo Five|MF110]] — A second variable tracks length before the counts over all lengths are combined.
- [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums|MF112]] — A finite Fourier sum recovers a coefficient of a power of a generating polynomial, such as the ordered pair count after truncating $P$.
- [[07 - Modular Forms/Exercises/Exercise MF115 - The Goldbach Singular Series from Finite Fourier Sums|MF115]] — The same diagonal convention connects exact pair counts to a conjectural prediction based on local congruence conditions.

## Notes

- **Proof scope.** All length recurrences, coefficient corrections and enumerations here are independent derivations. The calculation uses no hypothesis from the Li–Liu manuscript. It checks one numerical example and does not establish a general estimate or the Goldbach conjecture.
- **Finite checks.** The Python code above was run at both displayed inputs. Separately, multiplying the geometric and linear factors up to $x^{120}$ gave coefficients satisfying both recurrences for $0\le N\le120$ and $1\le k\le60$. At $N=120$ the length-three counts were six with repetitions allowed and five with distinct entries.
