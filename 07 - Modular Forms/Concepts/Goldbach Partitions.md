---
title: Goldbach Partitions
aliases:
  - Goldbach Partition Function
  - Binary Goldbach Representations
  - Partitions into Two Primes
  - Goldbach Singular Series
topic: modular-forms
tags:
  - concept
  - definition
  - modular-forms
  - additive-number-theory
  - partitions
  - goldbach
  - hardy-ramanujan
created: 2026-12-26
source: "Hardy, Ramanujan (Cambridge, 1940), VI §6.3, printed p. 86, PDF p. 91, IX §§9.1–9.2 and §9.8, printed pp. 132–133, 143–145, PDF pp. 137–138, 148–150. Guy, Unsolved Problems in Number Theory (3rd ed., 2004), A8 and C1, printed pp. 32, 159, PDF pp. 51, 177. Li and Liu, A Conditional Proof of the Goldbach Conjecture, Appendix B, printed and PDF pp. 57–60"
source_status: verified
status: not-started
---

# Goldbach Partitions

Why does $10$ have five prime partitions, three ordered two-prime representations and only two Goldbach partitions? The first distinction is **length**, the second is **order**. A third question, why some even numbers tend to have more representations than their neighbors, leads to local factors.

## Definition

> [!info] Two primes with repetition allowed
> Let $\mathbb P=\{2,3,5,\ldots\}$ and $N\ge0$ be an integer. Put
> $$
> \begin{aligned}
> R(N)&=\#\{(p,r)\in\mathbb P^2:p+r=N\},\\
> g(N)&=\#\{(p,r)\in\mathbb P^2:p\le r,\ p+r=N\},\\
> \delta(N)&=\mathbf1_{\{N=2p\text{ for some }p\in\mathbb P\}}.
> \end{aligned}
> $$
> We use $g$ for the **unordered** count. The binary Goldbach conjecture asks whether $g(N)>0$ for every even $N\ge4$. Guy's C1 asks for two odd primes for even $N>4$, which is equivalent since $4=2+2$ and $N-2$ is even and greater than two for even $N>4$.

For odd $N$ only $2+(N-2)$ can work, so $g(N)=\mathbf1_{\mathbb P}(N-2)$ with the indicator extended by zero outside the primes. All counts here have weight one per object. Prime powers receive no separate weight.

## Intuition

In Hardy's [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Sums of Squares|square problem]] a slot contains a signed integer. Squaring $\vartheta(x)$ keeps the two slots distinct. Replace it by $P(x)=\sum_{p\in\mathbb P}x^p$ and the same [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|additive convolution]] counts ordered prime pairs. Instead, a [[07 - Modular Forms/Concepts/Partition Function#Prime parts and fixed length|partition product]] has a factor for each prime. Choosing the multiplicity of $3$ and then that of $7$ creates $3+7$ just once.

## Key Properties

1. If $a(j)=\mathbf1_{\mathbb P}(j)$, then $R(N)=(a*_+a)(N)=[x^N]P(x)^2$. With an upper limit of $N$ the series becomes a finite polynomial without changing this coefficient.
2. Every unequal pair contributes twice to $R$ and every equal pair once. Thus $R=2g-\delta$. The number of unordered pairs of **distinct** primes is $(R-\delta)/2$.
3. For a single $N$ an exact count is $\sum_{p\le N/2,\ p\in\mathbb P}\mathbf1_{\mathbb P}(N-p)$. A sieve through $N$ makes every summand decidable. For many $N$ one can square the indicator polynomial once, with the degree bound in [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums#Solution|MF112]].

## Examples

### What changes at ten

The prime partitions are $3+7$, $5+5$, $2+3+5$, $2+2+3+3$ and $2+2+2+2+2$. The coefficient of $x^{10}$ in the length-marked product is $2u^2+u^3+u^4+u^5$. The first pair gives two ordered lists, the second only one. This accounts for $R(10)=3$.

| $N$ | Pairs $p\le r$ or computation | $R(N)$ | $\delta(N)$ | $g(N)$ |
|---|---|---|---|---|
| $4$ | $2+2$ | 1 | 1 | 1 |
| $9$ | $2+7$ | 2 | 0 | 1 |
| $10$ | $3+7,\ 5+5$ | 3 | 1 | 2 |
| $30$ | $7+23,\ 11+19,\ 13+17$ | 6 | 0 | 3 |
| $30030$ | Prime sieve and complement test | 1810 | 0 | 905 |

### Three quantities at 30030

The sieve in [[07 - Modular Forms/Exercises/Exercise MF114 - Counting Prime Partitions by Length#Solution|MF114]] gives the exact integer $905$. Li and Liu [Appendix B, printed and PDF pp. 57, 59–60](file:///E:/project/math/ant/input/LiLiuGoldbach16.pdf#page=57) report the same count. Their §B.3 compares it with the integral prediction
$$
\mathfrak S(N)\int_2^{N/2}\frac{dt}{\log t\,\log(N-t)}\approx908.14.
$$
At this particular $N$, replacing both logs by $\log N$ and the interval length by $N/2$ gives the coarser asymptotic expression $\mathfrak S(N)N/(2\log^2 N)\approx723.42$. For a reproducible approximation, the product defining $C_2$ over odd primes through $1\,300\,000$ gives $0.66016185$ to eight decimals. The omitted factors decrease the product by at most $\sum_{m\ge1\,300\,000}m^{-2}<1/1\,299\,999$. The two predictions differ significantly at this scale. Only the sieve is used here for the exact count.

## Theorems

### Length two and the diagonal

> [!abstract] Proposition (independent specialization of Hardy's partition method)
> In $\mathbb Z[u][[x]]$, put $F(x,u)=\prod_{p\in\mathbb P}(1-ux^p)^{-1}$. Then
> $$
> [u^2]F(x,u)=\sum_{N\ge0}g(N)x^N
> =\frac{P(x)^2+P(x^2)}2.
> $$
> Compare Hardy VI §6.3 [printed p. 86, PDF p. 91] and IX §§9.1–9.2 [printed pp. 132–133, PDF pp. 137–138].

**Proof.** Each choice of multiplicities $m_p$ contributes $u^{\sum m_p}x^{\sum p m_p}$. In degree $N$ only primes at most $N$ occur and $\sum m_p\le N/2$. Terms of length two are $\sum_{p<r}x^{p+r}+\sum_p x^{2p}$. Squaring $P$ doubles just the first sum. This proves the formula, including integrality of every halved coefficient. See [[07 - Modular Forms/Exercises/Exercise MF114 - Counting Prime Partitions by Length|MF114]] for the recurrence at every length and the three-part correction.

### What local counting proves

> [!abstract] Proposition (independent computation in a residue model)
> Fix $N\ge1$. Put $W=\prod_{p\le y}p$, $U_W=(\mathbb Z/W\mathbb Z)^\times$, $\varphi(W)=\#U_W$ and
> $$
> D_W(N)=\frac{W}{\varphi(W)^2}\#\{(a,b)\in U_W^2:a+b\equiv N\pmod W\}.
> $$
> As $y\to\infty$, $D_W(N)$ tends to zero for odd $N$. For even $N$ its limit, the Goldbach singular series, is
> $$
> \mathfrak S(N)=2C_2\prod_{\substack{p\mid N\\p>2}}\frac{p-1}{p-2},
> \qquad C_2=\prod_{p>2}\left(1-\frac1{(p-1)^2}\right).
> $$

**Proof.** Modulo $p$, choose $a$ avoiding $0$ and $N$. The exclusions coincide when $p\mid N$. Thus there are $p-1$ or $p-2$ choices respectively. The [[02 - Ring Theory/Concepts/Product Rings and the Chinese Remainder Theorem|Chinese remainder theorem]] multiplies these counts. The factor at two is $2$ for even $N$ and zero for odd $N$. For odd $p\nmid N$, the normalized factor is $p(p-2)/(p-1)^2$. For $p\mid N$ it increases by the ratio $(p-1)/(p-2)$. Only finitely many ratios occur, and the remaining product converges to a positive number since $\sum_{p>2}(p-1)^{-2}<\infty$. For example, divisibility by three changes the factor from $3/4$ to $3/2$.

**Why Fourier sums reappear.** Write $e(t)=e^{2\pi it}$. Modulo $d$, the square problem averages $e(hj^2/d)$ over all $j$. In the prime model the average is over units and uses $e(hj/d)$. For $\gcd(h,d)=1$ the latter average is $\mu(d)/\varphi(d)$ by inclusion-exclusion. Indeed $\mathbf1_{\gcd(j,d)=1}=\sum_{b\mid\gcd(j,d)}\mu(b)$, and summing $e(hj/d)$ over multiples of $b$ modulo $d$ gives zero unless $d/b$ divides $h$. Since $h$ is a unit, only $b=d$ remains. Grouping the frequencies by reduced denominator gives
$$
\mathfrak S(N)=\sum_{d\ge1}\frac{\mu(d)^2}{\varphi(d)^2}
\sum_{h\in U_d}e(-hN/d).
$$
Here $U_d$ is the group of units modulo $d$ and $\mu$ is the [[02 - Ring Theory/Concepts/Dirichlet Convolution and Mobius Inversion|Möbius function]]. The $d=1$ term is one. See [[07 - Modular Forms/Exercises/Exercise MF115 - The Goldbach Singular Series from Finite Fourier Sums#Solution|MF115, Parts III–IV]] for the finite identity and absolute convergence. This adapts the organization of Hardy IX §9.8, (9.8.4)–(9.8.5) [printed p. 145, PDF p. 150]. Hardy uses quadratic Gauss sums there.

### What remains conjectural

> [!question] Hardy–Littlewood Conjecture A (as reported by Guy, C1)
> As $N$ tends to infinity through even integers, the predicted unweighted counts in this convention satisfy
> $$
> R(N)\sim\mathfrak S(N)\frac{N}{(\log N)^2},\qquad
> g(N)\sim\frac{\mathfrak S(N)}2\frac{N}{(\log N)^2}.
> $$
> [Guy, C1, printed p. 159, PDF p. 177, and A8, printed p. 32, PDF p. 51.] Guy writes $N_2(n)$ without spelling out order. The factor $2C_2$ is used here for the ordered prediction.

**Scope.** The second prediction follows from the first since the diagonal is bounded by one and $\mathfrak S(N)\ge2C_2$ for even $N$. A count of admissible residues gives no estimate for the error made when replacing units by primes in an integer interval. For $N=9$ the unit model at two vanishes even though $2+7$ works. In contrast, for [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Twenty-four squares|twenty-four squares]] the modular identity explicitly supplies the correction to the main term.

## Related Concepts

- [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]] explains the cost of forgetting order.
- [[07 - Modular Forms/Concepts/Partition Function|Partition Function]] compares fixed length with unrestricted prime partitions.
- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]] gives the parallel calculation with signs and zero coordinates.
- [[02 - Ring Theory/Concepts/Dirichlet Convolution and Mobius Inversion|Dirichlet Convolution and Mobius Inversion]] gives the inclusion-exclusion identity for a unit.
- [[02 - Ring Theory/Concepts/Product Rings and the Chinese Remainder Theorem|Product Rings and the Chinese Remainder Theorem]] separates the local factors.

## Exercises

For the main path, follow [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution#Suggested study order|the study order for Lecture IX]]. To focus on primes, use [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares|MF21]] for convolution, [[07 - Modular Forms/Exercises/Exercise MF114 - Counting Prime Partitions by Length|MF114]] for exact counts and [[07 - Modular Forms/Exercises/Exercise MF115 - The Goldbach Singular Series from Finite Fourier Sums|MF115]] for the singular series.

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

- [Hardy VI §6.3](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=91) gives restricted partition products. [IX §9.8](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=148) [printed pp. 143–145, PDF pp. 148–150] discusses the singular series for **squares**. The prime specializations and local proofs above are independent.
- [Guy C1](file:///E:/project/math/ant/input/2004_Book_UnsolvedProblemsInNumberTheory.pdf#page=177) reports the conjecture. [A8](file:///E:/project/math/ant/input/2004_Book_UnsolvedProblemsInNumberTheory.pdf#page=51) gives $C_2$ as $c$ for the related prime-difference problem. The unordered normalization is derived here.
- [Li and Liu, Appendix B, §B.3 and (B.4)](file:///E:/project/math/ant/input/LiLiuGoldbach16.pdf#page=59) [printed and PDF pp. 59–60] is a numerical comparison from a research manuscript. The sieve checks one finite count independently. Its character integrals and general conditional results are not used as proof inputs.
