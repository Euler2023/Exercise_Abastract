---
title: Additive Representation Functions and Convolution
aliases:
  - Additive Representation Functions
  - Additive Representation Function
  - Additive Convolution
  - Cauchy Product of Counting Series
topic: modular-forms
tags:
  - concept
  - definition
  - modular-forms
  - additive-number-theory
  - q-series
  - hardy-ramanujan
created: 2026-12-26
source: "G. H. Hardy, Ramanujan (Cambridge, 1940), IX §§9.1–9.2, printed pp. 132–135, PDF pp. 137–140, and §§9.16–9.17, printed pp. 153–155, PDF pp. 158–160. Diamond and Shurman, A First Course in Modular Forms, corrected fourth printing (2016), §1.2, printed pp. 11, 21, PDF pp. 26, 36, and §5.7, printed p. 195, PDF p. 209"
source_status: verified
status: not-started
---

# Additive Representation Functions and Convolution

How many ways can two objects add to $10$? As **integer coordinates** with $a^2+b^2=10$ there are eight. As **square values** with $u+v=10$ there are two ordered pairs. As **primes** there are three ordered pairs but only two partitions. The product of two series is the same operation in all three calculations. What changes is the meaning of a term.

Start with [[#The coefficient at ten]]. For a computational test see [[#When does a finite Fourier sum recover a coefficient]]. For the route through Hardy's Lecture IX see [[#Suggested study order]].

## Definition

> [!info] Counting with multiplicities
> Let $w:X\to\mathbb Z_{\ge0}$ have finite fibers, and let $a(n)=\#w^{-1}(n)$. Its **additive representation function of order $k$** counts ordered tuples, allowing repetitions,
> $$
> R_{X,k}(n)=\#\{(x_1,\ldots,x_k)\in X^k:\textstyle\sum_i w(x_i)=n\}.
> $$
> We use $R_{X,0}(n)=\delta_0(n)=\mathbf1_{n=0}$. For sequences on nonnegative integers the **additive convolution** is
> $$
> (a*_+b)(n)=\sum_{j=0}^n a(j)b(n-j).
> $$

Write $A(x)=\sum_{n\ge0}a(n)x^n$ in the ring of [[02 - Ring Theory/Concepts/Formal Power Series|formal power series]]. Finite fibers make each coefficient finite for fixed $k$, even if zero is an allowed cost. The generating function for **all** lengths needs more care when $a(0)>0$.

## Intuition

A product chooses one term from each factor. Two choices of a term of degree $j$ can come from different objects. For Hardy's [[07 - Modular Forms/Concepts/Theta Functions|theta function]] $\vartheta(x)=\sum_{m\in\mathbb Z}x^{m^2}$, the coefficient of $x^9$ is two because $3$ and $-3$ both occur. The coefficient at zero is one. For the prime series $P(x)=\sum_{p\ \mathrm{prime}}x^p$, each nonzero coefficient is one and $P(0)=0$.

## Key Properties

- The convolution unit is $\delta_0$. Replacing $j$ by $n-j$ proves commutativity. Both ways to associate three factors sum $a(i)b(j)c(k)$ over $i+j+k=n$.
- Ordinary multiplication of generating series gives $[x^n]A(x)B(x)=(a*_+b)(n)$. It is enough to know both series through degree $n$.
- [[02 - Ring Theory/Concepts/Dirichlet Convolution and Mobius Inversion|Dirichlet Convolution and Mobius Inversion]] uses $uv=n$ and has unit $\mathbf1_{n=1}$. Both operations occur in the same problem. For $n>0$, $r_2(n)/4=\sum_{d\mid n}\chi_{-4}(d)$ is a divisor sum, but $r_4=r_2*_+r_2$ includes $r_2(0)=1$.
- For positive costs, marking each part with $u$ separates ordered lists, counted by $(1-uA(x))^{-1}$, from multisets, counted by $\prod_{j\ge1}(1-ux^j)^{-a(j)}$. The first series chooses a slot at each step. In the second, each of the $a(j)$ objects has its own multiplicity.

## Examples

### The coefficient at ten

| Objects in one slot | Relevant costs | Ordered pairs | After forgetting order |
|---|---|---|---|
| Integers with cost $m^2$ | $1,9$ with multiplicity two apiece | $2\cdot2\cdot2=8$ | $4$ signed pairs |
| Square values | $1,9$ once apiece | $2$ | $1$ pair |
| Primes | $3,5,7$ | $(3,7),(5,5),(7,3)$ | $2$ pairs |

For an arbitrary object set there are $[x^n]A(x^2)$ fixed pairs under interchange, since the *object itself* must be repeated. At total cost two the four signed pairs $(\pm1,\pm1)$ have the same cost pattern, yet only $(1,1)$ and $(-1,-1)$ are fixed. Thus three unordered signed pairs survive. The prime version is worked out in [[07 - Modular Forms/Concepts/Goldbach Partitions|Goldbach Partitions]].

### A computation that keeps the zero terms

Splitting four coordinates into two pairs gives $r_4(2)=1\cdot4+4\cdot4+4\cdot1=24$. Independently choose the two nonzero positions and signs, giving $\binom42 2^2$. Dropping either end of the convolution loses the configurations supported on one block.

## Theorems

### The block identity

> [!abstract] Proposition (independent generalization of Diamond–Shurman, Exercise 1.2.1)
> For the cost function above and $i,j,n\ge0$,
> $$
> R_{X,i+j}(n)=(R_{X,i}*_+R_{X,j})(n),\qquad
> R_{X,k}(n)=[x^n]A(x)^k.
> $$
> The case $X=\mathbb Z$, $w(m)=m^2$ is [S7, §1.2, printed p. 11, PDF p. 26, and Exercise 1.2.1, printed p. 21, PDF p. 36].

**Proof.** Split each tuple after slot $i$. Its first block has a unique cost $h$. For fixed $h$ every first block of that cost can be paired with every second block of cost $n-h$. Concatenating inverts the split. Sum over $h$ and take $j=1$ repeatedly, starting with the empty list. See [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares#Solution|the original block argument in MF21]].

### Why a divisor sum can have an additive convolution

> [!abstract] Corollary (independent consequence of Jacobi's formulas)
> Write $c(n)=\sum_{d\mid n}\chi_{-4}(d)$ for $n\ge1$, with $\chi_{-4}$ zero on even numbers and $1,-1$ on residues $1,3$ modulo four. Then
> $$
> c(n)+2\sum_{j=1}^{n-1}c(j)c(n-j)=\sum_{\substack{d\mid n\\4\nmid d}}d.
> $$

**Proof.** By [Hardy IX §9.1, (9.1.1)–(9.1.3), printed p. 132, PDF p. 137] and [[07 - Modular Forms/Exercises/Exercise MF113 - From Two Squares to Four by Ramanujan's Method#Solution|the detailed derivation in MF113]], $r_2(n)=4c(n)$ and $r_4(n)$ is eight times the sum on the right for $n>0$. In the block identity the two endpoints contribute $8c(n)$, and each interior term contributes $16c(j)c(n-j)$. Divide by eight. For $n=5$ the left side is $2+2(1+0+0+1)=6$.

For twenty-four slots the same product rule gives $r_{24}=r_8*_+r_8*_+r_8$. The [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Twenty-four squares|weight-twelve calculation]] shows why the corresponding divisor sum now needs a correction involving Ramanujan's $\tau(n)$.

A parallel identity is $\sigma_7(n)=\sigma_3(n)+120\sum_{j=1}^{n-1}\sigma_3(j)\sigma_3(n-j)$ for $n>0$, with $\sigma_a(n)=\sum_{d\mid n}d^a$. The two endpoints again supply the linear term. Here the series being squared is $E_4=1+240\sum_{n\ge1}\sigma_3(n)x^n$, whose square is $E_8$. See [[07 - Modular Forms/Exercises/Exercise MF18 - Bernoulli Numbers Zeta Values and Eisenstein Coefficients#Solution|MF18(c)]] [S7, (1.3), printed p. 6, PDF p. 21, and Exercise 1.1.7(c), printed p. 10, PDF p. 25].

### When does a finite Fourier sum recover a coefficient

> [!abstract] Proposition (independent finite Fourier filter)
> For $B(x)\in\mathbb C[x]$ of degree at most $D$, $\zeta=e^{2\pi i/M}$, $M\ge1$, and $0\le n\le D$,
> $$
> \frac1M\sum_{h=0}^{M-1}\zeta^{-nh}B(\zeta^h)
> =\sum_{\substack{0\le j\le D\\j\equiv n\pmod M}}[x^j]B(x).
> $$
> In particular $M>D$ suffices to recover every coefficient exactly.

**Proof.** On $x^j$ the average is a geometric sum with ratio $\zeta^{j-n}$. It is one if the ratio equals one and zero otherwise. Linearity gives the assertion. [[07 - Modular Forms/Exercises/Exercise MF60 - Translation Averaging Selects Fourier Indices|MF60]] uses the class zero for translations [S7, §5.7, Exercise 5.7.3, printed p. 195, PDF p. 209]. In [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums#Solution|MF112]] the failure at smaller $M$ is explicit. In [[07 - Modular Forms/Exercises/Exercise MF115 - The Goldbach Singular Series from Finite Fourier Sums|MF115]] retaining the entire congruence class is intentional.

## Related Concepts

- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]] relates $r_k$ to theta powers and divisor sums.
- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]] fixes the two analytic conventions for the formal variable.
- [[07 - Modular Forms/Concepts/Partition Function|Partition Function]] counts multiplicities with a product over allowed sizes.
- [[07 - Modular Forms/Concepts/Goldbach Partitions|Goldbach Partitions]] distinguishes ordering, repetitions and the local density of a sum.
- [[02 - Ring Theory/Concepts/Formal Power Series|Formal Power Series]] supplies coefficientwise multiplication.
- [[02 - Ring Theory/Concepts/Dirichlet Convolution and Mobius Inversion|Dirichlet Convolution and Mobius Inversion]] compares the two index sets for convolution.

## Exercises

### Suggested study order

1. **Count the objects.** [[07 - Modular Forms/Exercises/Exercise MF6 - Theta Series and Squares|MF6]] → [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares|MF21]] → [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums|MF112]] I–II. Check signs, zero coordinates and the difference between equality and congruence.
2. **Evaluate theta powers.** [[07 - Modular Forms/Exercises/Exercise MF113 - From Two Squares to Four by Ramanujan's Method|MF113]] → [[07 - Modular Forms/Exercises/Exercise MF87 - A Basis at Level Four and the Four Squares Series|MF87]] → [[07 - Modular Forms/Exercises/Exercise MF94 - Theta Series and Sums of Two Six and Eight Squares|MF94]] → [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums|MF112]] III. Compare the trigonometric and modular proofs, then return to [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Twenty-four squares|Ramanujan's correction]]. [[07 - Modular Forms/Exercises/Exercise MF109 - The Jacobi Cube and Partition Congruences|MF109]] supplies the cube identity used to bound the correction.
3. **Change the allowed parts.** [[07 - Modular Forms/Exercises/Exercise MF110 - Gap Conditions and Residues Modulo Five|MF110]] → [[07 - Modular Forms/Exercises/Exercise MF114 - Counting Prime Partitions by Length|MF114]] → [[07 - Modular Forms/Exercises/Exercise MF115 - The Goldbach Singular Series from Finite Fourier Sums|MF115]]. Keep length separate from total size and distinguish the exact count from the conjectural asymptotic. For a shorter route from [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares|MF21]], do [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums|MF112]] I–II and go directly to [[07 - Modular Forms/Exercises/Exercise MF114 - Counting Prime Partitions by Length|MF114]].

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

- [Hardy, IX §§9.1–9.2](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=137) [printed pp. 132–135, PDF pp. 137–140] supplies the square counts and Ramanujan's derivation. [IX §§9.16–9.17](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=158) [printed pp. 153–155, PDF pp. 158–160] supplies the twenty-four-square identity.
- [Diamond–Shurman, §1.2](file:///E:/project/math/ant/input/A%20first%20course%20in%20modular%20forms.pdf#page=26) [printed p. 11, PDF p. 26] states the convolution and assigns its proof in [1.2.1](file:///E:/project/math/ant/input/A%20first%20course%20in%20modular%20forms.pdf#page=36). [5.7.3](file:///E:/project/math/ant/input/A%20first%20course%20in%20modular%20forms.pdf#page=209) is the translation exercise. The general cost model, convolution corollary, examples and polynomial filter are independent derivations.
