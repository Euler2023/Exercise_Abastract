---
title: Rogers-Ramanujan Identities
aliases:
  - Rogers–Ramanujan Identities
  - Rogers-Ramanujan Continued Fraction
  - Finite Rogers Identities
topic: modular-forms
tags:
  - concept
  - definition
  - modular-forms
  - q-series
  - partitions
  - hardy-ramanujan
created: 2026-12-26
source: "G. H. Hardy, Ramanujan (Cambridge, 1940), VI §§6.8–6.17, printed pp. 90–99, PDF pp. 95–104, VII §§7.6–7.8, printed pp. 107–111, PDF pp. 112–116, XII §12.2, printed pp. 212–213, PDF pp. 217–218"
source_status: verified
status: not-started
---

# Rogers-Ramanujan Identities

There are five ways to partition $9$ with successive parts differing by at least two. There are also five ways using only parts congruent to $1$ or $4$ modulo five. Why should a restriction on **neighbors** agree with a restriction on **individual parts**?

Start with [[#Two ways to count nine]]. The [[#Two theta numerators]] explain the modulus. For the equality of the counts, read [[#The finite sums]] followed by [[#How the cosine substitutions prove both identities]]. [[#Where Jackson enters]] gives the alternative argument in Lecture VII. For practice, follow the [[#Suggested study order|six exercises in order]].

## Definition

Let $(a;q)_n=\prod_{i=0}^{n-1}(1-aq^i)$, $P_n=(q;q)_n$, $P_0=1$, and $E(q)=P_\infty$. We abbreviate $\prod_{j=1}^k(a_j;q)_n$ by $(a_1,\ldots,a_k;q)_n$, also for $n=\infty$. For $s=0,1$ put
$$
R_s(q)=\sum_{n\ge0}\frac{q^{n(n+s)}}{P_n},\qquad
C_s(q)=\frac{1}{(q^{1+s},q^{4-s};q^5)_\infty}.
$$
The **Rogers–Ramanujan identities** assert that $R_s=C_s$ for both values of $s$. Work with [[02 - Ring Theory/Concepts/Formal Power Series|formal power series]] or with $|q|<1$. For $|q|\le r<1$ the bound $|P_n|\ge\prod_{i\ge1}(1-r^i)>0$ gives normal convergence of the two sums.

## Intuition

In a [[07 - Modular Forms/Concepts/Partition Function|partition]] with $n$ parts and gaps at least two, the smallest allowed staircase is
$$
(2n-1+s,2n-3+s,\ldots,1+s).
$$
Its size is $n(n+s)$. Subtracting it leaves a weakly decreasing list of $n$ nonnegative integers. Transposing this residual diagram gives a partition with parts at most $n$, counted by $1/P_n$. Reversing the construction recovers the original partition. This explains $R_s$. Independent geometric series for each permitted part give $C_s$.

Hardy illustrates the first staircase in VI §6.9 [printed pp. 91–92, PDF pp. 96–97]. With $n=4$ the rows $(7,5,3,1)$ become $(11,8,6,2)$ after adding $(4,3,3,1)$. The case $s=1$ adds one box to each compulsory row.

## Key Properties

### Two theta numerators

Write $J(z;Q)=\sum_{j\in\mathbb Z}(-1)^j z^jQ^{j(j-1)/2}$ as in the [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi Triple Product]]. In the product $E(q)C_s(q)$ the factors from two residue classes cancel. The remaining three classes give
$$
\begin{aligned}
E(q)C_0(q)&=J(q^2;q^5)=1-q^2-q^3+q^9+q^{11}-\cdots,\\
E(q)C_1(q)&=J(q;q^5)=1-q-q^4+q^7+q^{13}-\cdots.
\end{aligned}
$$
The exponents are $(5j^2-j)/2$ and $(5j^2-3j)/2$. The symmetry $J(z;Q)=J(Q/z;Q)$ follows by $j\mapsto-j$. Thus the second numerator can equally be written $J(q^4;q^5)$. These are the right-hand numerators of (6.10.1)–(6.10.2) [Hardy, VI §6.10, printed pp. 92–93, PDF pp. 97–98].

In [[06 - Representation Theory/Exercises/Exercise Rep10 - Euler Pentagonal Theorem|Rep10]], the corresponding three classes cover **all** positive exponents modulo three. Modulo five they leave a reciprocal product. The [[06 - Representation Theory/Exercises/Exercise Rep9 - Jacobi Triple Product|first identity in Rep9]] accounts for both products. We still have to show that the gap series $R_s$ give these numerators.

## Examples

### Two ways to count nine

Here $1^9$ denotes nine copies of the part $1$.

| Rule for $s=0$ | Partitions of $9$ |
|---|---|
| Gaps at least two | $9$, $8+1$, $7+2$, $6+3$, $5+3+1$ |
| Parts in classes $1,4$ | $9$, $6+1+1+1$, $4+4+1$, $4+1+1+1+1+1$, $1^9$ |

For $s=1$ the two lists have different numbers of **one-part** partitions. The gap rule admits $9$ and the residue rule excludes it. Equality of the full generating functions does not imply equality for each length. See [[07 - Modular Forms/Exercises/Exercise MF110 - Gap Conditions and Residues Modulo Five|MF110]] for both enumerations and the recurrence with a length variable.

### The adjacent exercise in Kac

In Kac's Exercise 10.10 [S9, §10.11, printed p. 185, PDF p. 208], the two nonnegative highest weight labels must satisfy $k_1\ne k_2$. Its product omits $0,\pm(k_1+1)$ modulo $k_1+k_2+2$. At $(k_1,k_2)=(2,1)$ it retains $\pm1$ modulo five and yields $C_0$. At $(3,0)$ it retains $\pm2$ and yields $C_1$. This comparison uses only the product in the exercise. Its assertion about graded dimensions is a separate representation-theoretic problem.

## Theorems

### The finite sums

> [!abstract] Finite Rogers identities (Hardy, VI §6.16, (6.16.5)–(6.16.6))
> For $n\ge0$ and $s=0,1$, set $a_j=(-1)^j q^{j(3j-1)/2}$ and interpret $1/P_k$ as zero for $k<0$. Then
> $$
> D_{n,s}=\sum_{j=-n-s}^{n}\frac{a_jq^{sj}}{P_{n-j}P_{n+j+s}}=\frac1{P_n}.
> $$
> This is a bilateral rewriting of the two finite sums [printed p. 98, PDF p. 103]. Multiply by $P_nP_{n+s}$ and pair $j$ with $-j-s$ to recover Hardy's forms. The first sum has a single fixed index $0$.

**Independent proof.** Write $A_j,B_j$ for the summands of $D_{n,0},D_{n,1}$. Reflection of the denominators gives $q^jA_j=A_{-j}$ and $q^j B_j=-q^{-j-1}B_{-j-1}$. Thus weighting the first sum by $q^j$ preserves it and weighting the second annihilates it. Use $1/P_{k-1}=(1-q^k)/P_k$ for $k\ge0$ to obtain
$$
\begin{aligned}
D_{n,0}&=\sum_j q^jA_j=\sum_j(1-q^{n+1+j})B_j=D_{n,1},\\
D_{n,1}&=\sum_{j=-n-1}^{n+1}
\frac{(q^j-q^{n+1})a_j}{P_{n+1-j}P_{n+1+j}}
=(1-q^{n+1})D_{n+1,0}.
\end{aligned}
$$
The enlarged endpoint in each sum contributes zero. Since $D_{0,0}=1$, induction proves both identities. Hardy uses the equivalent recurrence (6.16.4). Taking $n\to\infty$ after multiplication by $P_nP_{n+s}$ gives Euler's pentagonal series in both cases [printed pp. 98–99, PDF pp. 103–104].

### How the cosine substitutions prove both identities

> [!abstract] Rogers–Ramanujan identities (Hardy, VI §6.8, (6.8.1)–(6.8.2))
> For $|q|<1$ or coefficientwise in $q$,
> $$
> \begin{aligned}
> \sum_{n\ge0}\frac{q^{n^2}}{P_n}
> &=\prod_{k\ge0}\frac1{(1-q^{5k+1})(1-q^{5k+4})},\\
> \sum_{n\ge0}\frac{q^{n(n+1)}}{P_n}
> &=\prod_{k\ge0}\frac1{(1-q^{5k+2})(1-q^{5k+3})}.
> \end{aligned}
> $$
> [Printed p. 90, PDF p. 95.]

> [!tip] Work through the proof in MF111
> [[07 - Modular Forms/Exercises/Exercise MF111 - From Finite Rogers Sums to Both Infinite Products#Problem Statement|MF111, Part I]] uses $A_n=D_{n,0}$ and $B_n=D_{n,1}$. From these same finite sums, the proof below separates even and odd Fourier powers. The [[07 - Modular Forms/Exercises/Exercise MF111 - From Finite Rogers Sums to Both Infinite Products#Solution|detailed solution of MF111]] uses Durfee rectangles in Parts II–III and cancels the remaining product factors in Part IV.

**Proof adapted from Hardy's second route.** Write $w=e^{i\theta}$ to compare with Hardy, then treat $w$ as a Laurent variable. Work in powers of $q^{1/2}$. Apply the triple product at $z=-q^{1/2}w$ and expand each of the last two factors by the single-product recurrence in [[07 - Modular Forms/Concepts/Jacobi Triple Product#Where does the third product come from|the proof of Jacobi's formula]]. This gives
$$
\frac{\sum_{\ell\in\mathbb Z} w^\ell q^{\ell^2/2}}{E(q)}
=\prod_{m\ge1}(1+wq^{m-1/2})(1+w^{-1}q^{m-1/2})
=\sum_{u,v\ge0}\frac{w^{u-v}q^{(u^2+v^2)/2}}{P_uP_v}.
$$

> [!warning] Source issue in (6.13.4)
> At printed p. 96, PDF p. 101, the term $2x^{9/2}\cos 2\theta$ in (6.13.4) should read $2x^{9/2}\cos 3\theta$, as in the unnumbered formula immediately above. Indeed the powers $w^3,w^{-3}$ pair to $2\cos 3\theta$.

Hardy replaces cosine coefficients by prescribed weights [VI §§6.13–6.15, (6.13.1)–(6.14.4), printed pp. 95–97, PDF pp. 100–102]. The following single linear operation implements both choices. Kill the parity opposite to $s$ and send
$$
w^{2j+s}\longmapsto(-1)^jq^{j(j-1)/2-s/2}.
$$
Apply this rule **after** expansion. It is linear and need not preserve products. The weights lower degree by at most $1/2$, so every output coefficient receives finitely many contributions. For example the even pair $w^{2j}+w^{-2j}$ with $j>0$ maps to $(-1)^jq^{j(j-1)/2}(1+q^j)$. The odd pair $w^{2j+1}+w^{-2j-1}$ maps to $(-1)^jq^{j(j-1)/2-1/2}(1-q^{2j+1})$, including Hardy's extra normalization $q^{-1/2}$.

The left side becomes
$$
\frac1{E(q)}\sum_{j\in\mathbb Z}(-1)^j q^{(5j^2+(4s-1)j)/2}
=\frac{J(q^{2+2s};q^5)}{E(q)}=C_s(q).
$$
On the right write $u=n+j+s,v=n-j$. This gives all pairs of the desired parity once since $n=(u+v-s)/2\ge0$. The exponent becomes
$$
\frac{u^2+v^2+j(j-1)-s}{2}=n(n+s)+\frac{j(3j-1)}2+sj.
$$
The sum is $\sum_{n\ge0}q^{n(n+s)}D_{n,s}=R_s(q)$ by the finite identities. This proves both assertions. [[07 - Modular Forms/Exercises/Exercise MF111 - From Finite Rogers Sums to Both Infinite Products|MF111]] gives a second derivation using partition rectangles.

### Where Jackson enters

> [!abstract] Terminating Jackson summation (Hardy, VII §§7.6–7.7)
> Hardy equates (7.6.4) and (7.6.7) under (7.6.5) [printed pp. 108–110, PDF pp. 113–115]. For $0<q<1$, $b=q^N$ with $N\in\mathbb Z_{\ge0}$, $a^2bcdefq=1$, and generic nonzero parameters avoiding poles, his identity in modern notation is
> $$
> \begin{aligned}
> &\sum_{j=0}^N\frac{1-aq^{2j}}{1-a}
> \frac{(a;q)_j q^j}{P_j}
> \prod_{t\in(b,c,d,e,f)}\frac{(t^{-1};q)_j}{(atq;q)_j}\\
> &\quad=\frac{(aq,aqde,aqec,aqcd;q)_N}
> {(aqc,aqd,aqe,aqcde;q)_N}.
> \end{aligned}
> $$
> The product uses all five entries with multiplicity. The factor $(q^{-N};q)_j$ terminates the series. Hardy proves the summation in §7.7 by polynomial interpolation. We use it here as an alternative input.

**Specialization in §7.8** [printed pp. 110–111, PDF pp. 115–116]. Put $c=d=e=\varepsilon$ and $f=a^{-2}q^{-N-1}\varepsilon^{-3}$. The three small parameters contribute leading factors $(-1)^j q^{j(j-1)/2}\varepsilon^{-j}$ each. The last ratio contributes $(-1)^j a^j q^{Nj-j(j-1)/2}\varepsilon^{3j}$. Their product tends to $a^j q^{Nj+j(j-1)}$. Using
$$
(q^{-N};q)_j=(-1)^jq^{-Nj+j(j-1)/2}\frac{P_N}{P_{N-j}}
$$
gives the finite identity
$$
\sum_{j=0}^N a_j a^j
\frac{1-aq^{2j}}{1-a}\frac{(a;q)_j}{P_j}
\frac{P_N}{P_{N-j}(aq^{N+1};q)_j}=(aq;q)_N.
$$
The limit is termwise because the sum terminates. At $a=1$ take the removable limit. For $j>0$ the middle two factors give $(1-q^{2j})/(1-q^j)=1+q^j$. For $j=0$ they give exactly $1$. This is (6.16.5). At $a=q$ multiply through by $1-q$ to obtain (6.16.6). These finite identities also hold formally by equality of rational functions.

> [!warning] Source issue at the end of printed p. 110 (PDF p. 115)
> The unnumbered sum in §7.8 starts at $j=0$ with a factor $1+q^j$. Read the initial term separately as $1$ and start the weighted terms at $j=1$. For $N=1$ the printed expression gives $2-q$ while $(q;q)_1=1-q$. The first term in (6.16.5) is correct.

### From the first proof to the continued fraction

Hardy's other proof uses auxiliary series $G_1,G_2$ [VI §§6.11–6.12, (6.11.1), (6.11.8), (6.12.1)–(6.12.2), printed pp. 93–95, PDF pp. 98–100]. For $k=1,2$ Hardy takes
$$
G_k(a,q)=\sum_{n\ge0}
(-1)^n a^{2n}q^{n(5n+1)/2-kn}
(1-a^k q^{2kn})\frac{(a;q)_n}{P_n}.
$$
At $a=q$ the ratio $(q;q)_n/P_n$ is one. The two terms from $1-q^{k(2n+1)}$ have opposite signs. They correspond to indices $-n$ and $n+1$ of $J(q^k;q^5)$. More explicitly, for $h=5-2k$, the exponents are $(5n^2+hn)/2$ and $(5(n+1)^2-h(n+1))/2$. Hence $G_2(q,q)=J(q^2;q^5)$ and $G_1(q,q)=J(q;q^5)$.

Hardy proves (6.11.8) by shifting the index in a difference of two series. We use that step as an input. Dividing $G_k(a,q)$ by $(a;q)_\infty$ gives functions $H_k$ satisfying $H_1(a)=H_2(aq)$ and $H_2(a)=H_2(aq)+aH_2(aq^2)$. With $H_2(0)=1$, coefficient comparison forces $[a^n]H_2=q^{n(n-1)}/P_n$. At $a=q$ we find $H_1(q)=R_1(q)$ and $H_2(q)=R_0(q)$. The denominator is $E(q)$, so these are exactly the two required identities.

> [!abstract] Continued fraction (Hardy, VI §6.17, unnumbered)
> In formal power series the quotient is
> $$
> \frac{R_0(q)}{R_1(q)}
> =\frac{J(q^2;q^5)}{J(q;q^5)}
> =1+\dfrac{q}{1+\dfrac{q^2}{1+\dfrac{q^3}{1+\cdots}}}.
> $$
> [Printed p. 99, PDF p. 104.]

**Proof.** Set $F(a)=\sum_{n\ge0}a^n q^{n^2}/P_n$. In $F(a)-F(aq)$ the factor $1-q^n$ cancels the last factor of $P_n$ for $n>0$, giving $aqF(aq^2)$. Thus $U(a)=F(a)/F(aq)$ satisfies $U(a)=1+aq/U(aq)$. Iterating from $a=1$ gives the fraction because $F(1)=R_0$ and $F(q)=R_1$. Each successive substitution pushes any error in a unit tail to strictly higher degree. The quotient of theta numerators follows by cancelling $E(q)$.

## Related Concepts

- [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi Triple Product]] gives the two residue products.
- [[07 - Modular Forms/Concepts/Partition Function|Partition Function]] explains why $1/P_n$ counts partitions with at most $n$ rows.
- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]] identifies the cosine expansion with $\theta_3$.

## Exercises

### Suggested study order

1. [[06 - Representation Theory/Exercises/Exercise Rep9 - Jacobi Triple Product|Rep9]] — Use the first matrix to derive the triple product from the affine denominator.
2. [[07 - Modular Forms/Exercises/Exercise MF108 - A Finite Proof of the Jacobi Triple Product|MF108]] — Prove the same product by centering a finite polynomial and recover Euler’s specialization.
3. [[06 - Representation Theory/Exercises/Exercise Rep10 - Euler Pentagonal Theorem|Rep10]] — Use the pentagonal series to compute the partition numbers needed in MF110.
4. [[07 - Modular Forms/Exercises/Exercise MF109 - The Jacobi Cube and Partition Congruences|MF109]] — Remove the factor $1-z$ and use the resulting cube identity to prove partition congruences modulo five and seven.
5. [[07 - Modular Forms/Exercises/Exercise MF110 - Gap Conditions and Residues Modulo Five|MF110]] — Translate the gap conditions and residue classes into series. Part II(e) isolates the two equalities still to prove.
6. [[07 - Modular Forms/Exercises/Exercise MF111 - From Finite Rogers Sums to Both Infinite Products|MF111]] — Prove both equalities by pairing the finite sums, removing a Durfee rectangle and cancelling the three residue classes.

If you already know the triple product and the pentagonal recurrence, go straight from MF110 to MF111. MF109 is a separate application to congruences.

### Exercises linking to this note

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

Hardy, *Ramanujan* (Cambridge, 1940), VI §§6.8–6.17 [printed pp. 90–99, PDF pp. 95–104], gives both proofs and the continued fraction. The lecture notes on printed p. 100, PDF p. 105, identify the theta input. XII §12.2 [printed pp. 212–213, PDF pp. 217–218] states it. The paired finite sums and the Laurent-variable version of the cosine proof above are independent reconstructions. VII §§7.6–7.8 [printed pp. 107–111, PDF pp. 112–116] supply the alternative Jackson route. The general interpolation proof is left in the source. Neither the direct proof here nor MF111 depends on that summation.
