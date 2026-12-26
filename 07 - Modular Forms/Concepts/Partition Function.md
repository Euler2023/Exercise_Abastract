---
title: Partition Function
topic: modular-forms
tags:
  - concept
  - definition
  - modular-forms
  - number-theory
  - q-series
  - hardy-ramanujan
created: 2026-01-19
source: "G. H. Hardy, Ramanujan (Cambridge, 1940), Lecture VI, §§6.1–6.8, printed pp. 83–90, PDF pp. 88–95, Lecture VIII, §§8.3–8.17 and notes, printed pp. 114–130, PDF pp. 119–135, and Lecture IX §9.1, printed p. 132, PDF p. 137. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., §13.6, printed p. 260, PDF p. 283"
source_status: partially-verified
status: not-started
---

# Partition Function

Why do $p(5)=7$ and $p(12)=77$ both have a factor of seven? A generating function turns that question into a test on just two triangular numbers. For the test see [[#Ramanujan Congruences]]. For a way to compute the counts first, see [[#Euler's pentagonal identity and the recurrence]].

## Definition

> [!info] Partitions and conjugation
> A **partition** of $n\ge0$ is a finite weakly decreasing list $\lambda_1\ge\cdots\ge\lambda_s>0$ of integers with sum $n$. Its length is $s$. The number of such lists is $p(n)$. The empty list gives $p(0)=1$. We extend $p(n)$ by zero for $n<0$ when writing recurrences.
>
> Draw a left-justified row of $\lambda_i$ dots for each part. Reading column lengths gives the conjugate partition. This swaps the largest part and the length [Hardy, VI §6.1, printed p. 83, PDF p. 88].

Write $P_n=(q;q)_n=\prod_{r=1}^n(1-q^r)$ with $P_0=1$, and $P_\infty=E(q)=\prod_{r\ge1}(1-q^r)$. Calculations below are coefficientwise unless an analytic variable is specified. In any fixed degree $d$, factors with index greater than $d$ can be omitted in these products and their reciprocals.

## Intuition

Choosing two parts of size $3$ and one of size $1$ contributes $q^6q=q^7$. It contributes once because we choose the multiplicity of each size in a separate factor. Restricting the multiplicities changes the problem. For instance, choosing each size at most once gives $\prod_{r\ge1}(1+q^r)$. Giving every chosen part weight $-1$ gives $E(q)$. Its coefficients count distinct-part partitions with signs, so whole families can cancel.

## Key Properties

### Generating Function

> [!abstract] Euler's generating function (unnumbered)
> For ordinary partitions,
> $$
> \mathcal P(q)=\sum_{n\ge0}p(n)q^n=\frac1{E(q)}.
> $$
> Restricting to parts at most $m$ gives $1/P_m$, which also counts partitions of length at most $m$ [Hardy, VI §6.3, printed p. 86, PDF p. 91].

**Proof.** In the factor $(1-q^r)^{-1}=\sum_{a\ge0}q^{ra}$ choose $a$ copies of $r$. Each sequence of choices of total weight $n$ gives one partition and vice versa. Stopping at $r=m$ imposes the size bound. Conjugation converts the size bound to the length bound.

### Partitions with no part divisible by four

> [!abstract] Corollary (independent consequence of Jacobi's four-square formula)
> Let $b(n)$ count partitions using no multiples of four, with $b(0)=1$. For $n\ge1$,
> $$
> 8n b(n)=\sum_{j=1}^n r_4(j)b(n-j).
> $$

**Proof.** Write $B(x)=\mathcal P(x)/\mathcal P(x^4)=\sum_{n\ge0}b(n)x^n$. In its product only sizes $m$ with $4\nmid m$ survive. Hence
$$
\frac{xB'(x)}{B(x)}=\sum_{m\ge1,\ 4\nmid m}\frac{mx^m}{1-x^m}
=\frac18\sum_{j\ge1}r_4(j)x^j.
$$
The last equality is [[07 - Modular Forms/Concepts/Theta Functions#Sums of Squares|Jacobi's four-square formula]] [Hardy IX §9.1, (9.1.2)–(9.1.3), printed p. 132, PDF p. 137]. Multiply by $B$ and compare coefficients. For $n=4$ the numerator is $8\cdot3+24\cdot2+32\cdot1+24=128$, giving $b(4)=4$. Only the one-part partition of $4$ has been removed.

### Prime parts and fixed length

Introduce $u$ for the number of parts. With $\mathbb P$ the primes,
$$
F(x,u)=\prod_{p\in\mathbb P}\frac1{1-ux^p}
=\sum_{m,n\ge0}h_m(n)u^mx^n.
$$
The geometric-series argument above gives one term for each multiset of primes. Since $m\le n/2$, substituting $u=1$ is legitimate coefficientwise. The coefficient of $x^{10}$ is $2u^2+u^3+u^4+u^5$, so there are five prime partitions and two [[07 - Modular Forms/Concepts/Goldbach Partitions|Goldbach partitions]]. The latter have exactly two parts. Marking length in [[07 - Modular Forms/Exercises/Exercise MF110 - Gap Conditions and Residues Modulo Five|MF110]] serves the same purpose before the gap condition is summed over all lengths.

Put $P(x)=\sum_{p\in\mathbb P}x^p$ and $H_m(x)=[u^m]F(x,u)$. The logarithmic derivative in $u$ gives
$$
mH_m(x)=\sum_{j=1}^m P(x^j)H_{m-j}(x),\qquad H_0(x)=1.
$$
Indeed each factor contributes $ux^p/(1-ux^p)$ to $uF_u/F$. Multiply back by $F$ and compare coefficients. Thus $H_2=(P(x)^2+P(x^2))/2$. Compare [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|ordered convolution]] with [[07 - Modular Forms/Exercises/Exercise MF114 - Counting Prime Partitions by Length#Solution|MF114]] for the two- and three-part corrections.

> [!abstract] Unrestricted prime partitions (Hardy, note to VIII §8.4, unnumbered)
> For $p_{\mathbb P}(n)=[x^n]F(x,1)$,
> $$
> \log p_{\mathbb P}(n)\sim\frac{2\pi}{\sqrt3}\sqrt{\frac{n}{\log n}}.
> $$
> [Printed pp. 129–130, PDF pp. 134–135](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=135). The stated precision is that of [§8.3, (8.3.1)–(8.3.2), printed p. 114, PDF p. 119](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=119).

**Scope.** Hardy reports this logarithmic asymptotic without a proof here. An $o(1)$ relative error in the logarithm can still give a large factor after exponentiation. Summing over all lengths also loses the coefficient of $u^2$, so the estimate does not resolve the two-prime problem.

### Connection to Eta Function

For $\operatorname{Im}\tau>0$ let $q=e^{2\pi i\tau}$ and $q^{1/24}=e^{\pi i\tau/12}$. The [[07 - Modular Forms/Concepts/Eta Function|Dedekind eta function]] satisfies
$$
\eta(\tau)=q^{1/24}E(q),\qquad
\mathcal P(q)=\frac{q^{1/24}}{\eta(\tau)}.
$$
This follows from the product definition [S9, Kac §13.6, printed p. 260, PDF p. 283]. For $|q|<1$ the product is nonzero because $\sum_{r\ge1}|q|^r$ converges, and the partition series is absolutely convergent by comparison with $1/E(|q|)$. The shift by $1/24$ reappears in [[#Exact Formula]].

## Examples

### First Values

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $p(n)$ | 1 | 1 | 2 | 3 | 5 | 7 | 11 | 15 | 22 | 30 | 42 |

The seven partitions of $5$ are $5$, $4+1$, $3+2$, $3+1+1$, $2+2+1$, $2+1+1+1$ and $1+1+1+1+1$. The conjugate of $3+1+1$ is itself.

For a reproducible finite computation let $c_m(n)$ count partitions of $n$ with parts at most $m$. Splitting according to whether a part $m$ occurs gives
$$
c_m(n)=c_{m-1}(n)+c_m(n-m)
$$
for $m\ge1$, with $c_0(0)=1$, $c_0(n)=0$ for $n>0$ and zero entries for negative arguments. Then $p(n)=c_n(n)$.

> [!example] Two checks on the coefficients
> The recurrence gives $p(4)=5$, $p(9)=30$, $p(14)=135$ and $p(19)=490$. Each is divisible by $5$. For the second progression it gives $p(5)=7$, $p(12)=77$ and $p(19)=490$, all divisible by $7$.
>
> For larger indices, $p(100)=190\,569\,292$ and $p(1000)=24\,061\,467\,864\,032\,622\,473\,692\,149\,727\,991$. The bounded-part recurrence and the pentagonal recurrence below were computed independently with integer arithmetic and agreed for every $0\le n\le1000$. All three congruences were also checked in that finite range.

## Theorems

### Euler's pentagonal identity and the recurrence

> [!abstract] Euler's identity (6.2.1)
> With $G_k=k(3k-1)/2$,
> $$
> E(q)=\sum_{k\in\mathbb Z}(-1)^k q^{G_k}
> =1-q-q^2+q^5+q^7-q^{12}-q^{15}+\cdots.
> $$
> Hardy writes the bilateral sum with $k(3k+1)/2$. Replacing $k$ by $-k$ gives this convention [Hardy, VI §6.2, printed pp. 83–85, PDF pp. 88–90].

**Franklin's involution.** The following is a text version of Hardy's diagram argument. For a nonempty partition into distinct parts, put $b=\lambda_s$ and let $t$ be the length of the initial run of consecutive descending parts. Thus the first $t$ rows end in a diagonal of $t$ dots. Each partition contributes $(-1)^s$ to the coefficient in $E(q)$.

- If $b\le t$ and $b<s$, remove the bottom row and add one dot to each of the first $b$ rows. The initial run now has length exactly $b$ because the next gap has grown, or all remaining rows belong to the run. The new smallest part exceeds $b$.
- If $b>t$, remove one dot from each of the first $t$ rows and append a bottom row of length $t$. When $t<s$ the gap at row $t$ was at least two, so the rows remain distinct. When $t=s$ this works exactly if $b>t+1$.

The second move leaves a new bottom row of length $t$ and an initial run of at least that length, so the first move reverses it. Conversely, after the first move the second is legal even when all remaining rows form the run, since in that case the new smallest part is at least $b+2$. The moves change the parity of the length. Only two staircases of length $s$ escape. Their rows have lengths
$$
(2s-1,\ldots,s),\qquad (2s,\ldots,s+1).
$$
Their weights are $G_s,G_{-s}$ and their signs are $(-1)^s$. The empty partition contributes $1$. This proves the identity. A different proof uses the [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi triple product]] $J(z;Q)=\sum_{j\in\mathbb Z}(-1)^j z^j Q^{j(j-1)/2}$ at $(z,Q)=(q,q^3)$ in [[06 - Representation Theory/Exercises/Exercise Rep10 - Euler Pentagonal Theorem|Rep10]].

**Corollary (independent coefficient extraction).** For $n\ge1$, take the coefficient of $q^n$ in $E(q)\mathcal P(q)=1$ to obtain the finite sum
$$
p(n)=\sum_{\substack{k\in\mathbb Z,\ k\ne0\\G_k\le n}}
(-1)^{k+1}p(n-G_k).
$$
In particular $p(12)=p(11)+p(10)-p(7)-p(5)+p(0)=56+42-15-7+1=77$.

> [!warning] Source issue — the two smallest shifts
> The note to §§8.8–8.9 [Hardy, VIII, printed p. 130, PDF p. 135] prints the first subtractions as $p(n-2),p(n-3)$ and starts the product expansion with $1-q^2-q^3+\cdots$. Equation (6.2.1) gives $p(n-1),p(n-2)$ and $1-q-q^2+\cdots$. The printed recurrence already fails at $n=1$.

### Ramanujan Congruences

> [!abstract] Ramanujan's congruences (6.4.1)–(6.4.3)
> For every integer $m\ge0$,
> $$
> p(5m+4)\equiv0\pmod5,\quad
> p(7m+5)\equiv0\pmod7,\quad
> p(11m+6)\equiv0\pmod{11}.
> $$
> Hardy states all three in VI §6.4 [printed p. 87, PDF p. 92]. Section 6.5 [printed pp. 87–88, PDF pp. 92–93] proves the first and outlines the second. The proof below completes that argument. The third is quoted without proof.

**Why triangular numbers enter.** Put $T_j=j(j+1)/2$. Jacobi's formula (6.5.1) [Hardy, VI §6.5, printed pp. 87–88, PDF pp. 92–93] gives
$$
E(q)^3=\sum_{j\ge0}(-1)^j(2j+1)q^{T_j}.
$$
Hardy's bilateral expression has a factor $1/2$ since the indices $j$ and $-j-1$ contribute equally. The identity follows by dividing $J(z;q)$ by $1-z$ before putting $z=1$, as proved in [[07 - Modular Forms/Exercises/Exercise MF109 - The Jacobi Cube and Partition Congruences|MF109]]. For a prime $\ell$, the binomial theorem gives $E(q)^\ell\equiv E(q^\ell)\pmod\ell$. Thus
$$
q^a \mathcal P(q)\equiv q^a E(q)^{\ell-1}\mathcal P(q^\ell)\pmod\ell.
$$
To test exponents divisible by $\ell$ it suffices to check them in $q^a E(q)^{\ell-1}$, since multiplication by $\mathcal P(q^\ell)$ shifts degrees only by multiples of $\ell$.

**Modulo five.** In $qE(q)^4=q E(q)E(q)^3$ a term has degree $d=1+G_{-k}+T_j$ and coefficient $(-1)^{k+j}(2j+1)$, using the one-sided form of Hardy's (6.5.2). Completing squares gives
$$
2(k+1)^2+(2j+1)^2=8d-10k^2-5.
$$
If $5\mid d$, the left side is zero modulo $5$. Twice a square is $0,2,3$ modulo $5$ and the negative of a square is $0,1,4$. Their only common value is zero. Hence $5\mid 2j+1$. Taking $a=1$ yields $5\mid p(5m+4)$.

**Modulo seven.** In $q^2(E(q)^3)^2$ the degree is $d=2+T_i+T_j$, and
$$
(2i+1)^2+(2j+1)^2=8d-14.
$$
The nonzero squares modulo $7$ are $1,2,4$, disjoint from their negatives. If $7\mid d$, both odd factors in the coefficient $(-1)^{i+j}(2i+1)(2j+1)$ vanish modulo $7$. Taking $a=2$ now explains the common divisor of $p(5)$ and $p(12)$.

**Limits.** For $11$, a single contribution in $E(E^3)^3$ at degree $6$ is $-7$, although the full coefficient is zero. See the explicit cancellation in [[07 - Modular Forms/Exercises/Exercise MF109 - The Jacobi Cube and Partition Congruences|MF109]]. Increasing a prime to a power also changes the question. Hardy reports Gupta's computation and Chowla's counterexample to a proposed general rule [VI §6.6, printed p. 89, PDF p. 94]. Indeed $24\cdot243\equiv1\pmod{343}$, yet the recurrences above give $p(243)=133\,978\,259\,344\,888\equiv245\pmod{343}$.

### Partition Identities

**Odd parts and distinct parts.** On the left each size occurs at most once. On the right odd sizes have unrestricted multiplicity and even sizes are absent [Hardy, VI §6.3, printed p. 86, PDF p. 91]. Cancel the even factors to obtain
$$
\prod_{r\ge1}(1+q^r)=\frac{E(q^2)}{E(q)}
=\prod_{r\ge1}\frac1{1-q^{2r-1}}.
$$

> [!abstract] First Rogers–Ramanujan identity (6.8.1)
> As formal power series,
> $$
> \sum_{m\ge0}\frac{q^{m^2}}{P_m}
> =\prod_{j\ge0}\frac1{(1-q^{5j+1})(1-q^{5j+4})}.
> $$
> Hardy, VI §6.8, printed p. 90, PDF p. 95. See [[07 - Modular Forms/Concepts/Rogers-Ramanujan Identities|Rogers-Ramanujan Identities]] for both identities and their proof status.

**Interpretation.** The right side allows sizes congruent to $1$ or $4$ modulo $5$. For $m$ parts with consecutive gaps at least two, subtract the staircase $(2m-1,2m-3,\ldots,1)$ of weight $m^2$. What remains is any partition of length at most $m$, padded by zeros. Adding the staircase reverses this operation. This explains the left side, with the equality of the two series imported above.

### Hardy-Ramanujan Asymptotic

> [!abstract] Hardy–Ramanujan formula (8.4.1)
> For integers $n\to\infty$,
> $$
> p(n)\sim\frac{1}{4n\sqrt3}\exp\left(\pi\sqrt{\frac{2n}{3}}\right).
> $$
> Hardy, VIII §8.4, printed p. 116, PDF p. 121.

**Proof scope.** Use the sharper estimate (8.6.3)–(8.6.4) [Hardy, VIII §8.6, printed pp. 117–118, PDF pp. 122–123] as an input. Set $K=\pi\sqrt{2/3}$ and $\lambda_n=\sqrt{n-1/24}$. Hardy gives a main term with error $O(e^{H\sqrt n})$ for some $H<K$. Differentiating his main term gives
$$
\frac1{2\pi\sqrt2}\frac{d}{dn}\frac{e^{K\lambda_n}}{\lambda_n}
=\frac{e^{K\lambda_n}}{4\pi\sqrt2}
\left(\frac K{\lambda_n^2}-\frac1{\lambda_n^3}\right).
$$
Since $\lambda_n-\sqrt n=O(n^{-1/2})$, the exponential ratio tends to one. The error is exponentially smaller, and $K/(4\pi\sqrt2)=1/(4\sqrt3)$.

### Exact Formula

> [!abstract] Rademacher's identity (8.9.4)
> For an integer $n\ge1$ let $K=\pi\sqrt{2/3}$ and $\lambda_n=\sqrt{n-1/24}$. Write $\{x\}=x-\lfloor x\rfloor$ and set
> $$
> \begin{aligned}
> s(h,k)&=\sum_{r=1}^{k-1}\frac rk\left(\left\{\frac{hr}{k}\right\}-\frac12\right),\\
> A_k(n)&=\sum_{\substack{0\le h<k\\\gcd(h,k)=1}}
> \exp\left(\pi i s(h,k)-2\pi i hn/k\right).
> \end{aligned}
> $$
> Then
> $$
> p(n)=\frac1{\pi\sqrt2}\sum_{k\ge1}A_k(n)\sqrt{k}\,
> \frac{d}{dn}\left(\frac{\sinh(K\lambda_n/k)}{\lambda_n}\right).
> $$
> Differentiate in the real variable $n$ inside the parentheses only. Hardy writes $L_k(n)$ for $A_k(n)$ [VIII §§8.7, 8.9, (8.7.5), (8.9.1)–(8.9.4), printed pp. 118–121, PDF pp. 123–126, and note to §8.7, printed p. 130, PDF p. 135].

**Proof scope.** Hardy proves the identity using Farey arcs and the transformation law of the eta product [VIII §§8.10–8.17, printed pp. 121–127, PDF pp. 126–132]. We take that identity as an input. For fixed $n$ the Taylor expansion inside the derivative starts with $K/k+K^3(n-1/24)/(6k^3)$. The derivative is $O_n(k^{-3})$ by the convergent series, and $|A_k(n)|\le k$. Thus the summands are $O_n(k^{-3/2})$, proving absolute convergence.

### Rank and Crank

For a nonempty partition let the **rank** be the largest part minus the length. If there are no ones, the **crank** is the largest part. With $a>0$ ones it is the number of parts strictly larger than $a$, minus $a$. For example, $(4,2,1,1)$ has rank $0$ and crank $1-2=-1$.

The rank equidistribution theorem of Atkin and Swinnerton-Dyer for Dyson's rank gives equal counts in all rank classes modulo $5$ on $5m+4$ and modulo $7$ on $7m+5$. The Andrews–Garvan crank theorem gives the corresponding crank equidistribution on all three progressions. These later results are cited as external context without proof. They are independent of the preceding residue arguments.

### Mock Theta Functions

The difference between even and odd ranks gives a concrete connection to Ramanujan's mock theta function $f$. Set the rank of the empty partition to zero. Then
$$
\sum_{\lambda}(-1)^{\operatorname{rank}(\lambda)}q^{|\lambda|}
=1+\sum_{d\ge1}\frac{q^{d^2}}{\prod_{r=1}^d(1+q^r)^2}.
$$
Here $|\lambda|$ is the sum of the parts. For the proof remove the largest square of dots at the top left of the diagram, of side $d$. The columns to its right and the rows below it independently have lengths at most $d$. Their counts differ by the rank. Each contributes a minus sign per column or row, giving two factors $\sum_{a\ge0}(-q^r)^a$ per size $r$. The name of the series is external terminology. Its analytic completion and connections to harmonic Maass forms and quantum modular forms are outside this calculation.

## Related Concepts

- [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]] explains the distinction between ordered slots and freely chosen multiplicities.
- [[07 - Modular Forms/Concepts/Goldbach Partitions|Goldbach Partitions]] applies the length marking to prime parts.

- [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi Triple Product]] — Two specializations give the pentagonal and triangular series.
- [[07 - Modular Forms/Concepts/Rogers-Ramanujan Identities|Rogers-Ramanujan Identities]] — A staircase converts difference conditions into generating series with finite denominators.
- [[07 - Modular Forms/Concepts/Eta Function|Eta Function]] — The reciprocal product accounts for the shift by $1/24$.
- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]] — A bilateral sum with quadratic exponents can encode a signed partition count.
- [[07 - Modular Forms/Concepts/Modular Forms Definition|Modular Forms Definition]]
- [[07 - Modular Forms/Concepts/Hecke Operators|Hecke Operators]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

- Hardy's Lecture VI supplies the partition definition, generating function, Franklin argument, three congruence statements and proofs or outlines for the first two. The proof of Jacobi's cube in MF109, the recurrence calculation and the obstruction modulo $11$ are supplied independently. The congruence modulo $11$ is quoted. The first Rogers–Ramanujan identity is used here with a proof of its partition interpretation.
- The prime product and its length recurrence are independent applications of VI §6.3. Hardy's note on unrestricted prime partitions gives the logarithmic estimate only. The four-square recurrence is an independent consequence of Jacobi's formulas in IX §9.1.
- Kac's §13.6 supplies the eta product. Hardy's Lecture VIII supplies the asymptotic and exact series. Only the deduction of the leading asymptotic and the convergence check are given here. The defective recurrence in the notes to Lecture VIII is flagged above.
- The finite computations test the formulas through $1000$. Rank and crank equidistribution and the analytic theory of mock theta functions are external to the checked passages. The signed rank generating function is proved directly.
