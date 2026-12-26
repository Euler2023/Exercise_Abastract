---
title: "Exercise MF111: From Finite Rogers Sums to Both Infinite Products"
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
source: "Original problem adapted from G. H. Hardy, Ramanujan (Cambridge, 1940), Lecture VI, §6.8 (6.8.1)–(6.8.2), printed p. 90, PDF p. 95, §6.10 (6.10.1)–(6.10.2), printed pp. 92–93, PDF pp. 97–98, §6.16 (6.16.1)–(6.16.6), printed pp. 97–99, PDF pp. 102–104, and Lecture VII, §7.8, unnumbered finite sum, printed pp. 110–111, PDF pp. 115–116"
adaptation_refs:
  - "Hardy1940/lecture-6/sec-8"
  - "Hardy1940/lecture-6/sec-10"
  - "Hardy1940/lecture-6/sec-16"
  - "Hardy1940/lecture-7/sec-8"
created: 2026-12-26
---

# Exercise MF111: From Finite Rogers Sums to Both Infinite Products

## Problem Statement

> [!question] Adapted problem — Two series and the modulus five
> Why does adding $n$ to the exponent $n^2$ exchange the two pairs of nonzero residue classes modulo five? Prove, for $s=0,1$,
> $$
> R_s(q)=\sum_{n\ge0}\frac{q^{n(n+s)}}{P_n}
> =\prod_{\substack{m\ge1\\m\equiv\pm(s+1)\pmod 5}}\frac{1}{1-q^m}.
> $$
> Work coefficientwise over $\mathbb Z$ with formal variables. Write
> $$
> P_n=(q;q)_n=\prod_{i=1}^n(1-q^i),\qquad P_0=1,\qquad
> P_\infty=E(q)=\prod_{i\ge1}(1-q^i).
> $$
> Use the convention $1/P_k=0$ when $k<0$. Justify the changes of summation below.
>
> **I. Two finite sums.** For $j\in\mathbb Z$ set
> $$
> a_j=(-1)^j q^{j(3j-1)/2},\qquad b_j=q^j a_j.
> $$
> For $n\ge0$ define
> $$
> A_n=\sum_{j\in\mathbb Z}\frac{a_j}{P_{n-j}P_{n+j}},\qquad
> B_n=\sum_{j\in\mathbb Z}\frac{b_j}{P_{n-j}P_{n+1+j}}.
> $$
> 1. Find the index range of each sum. Show that multiplying each summand by $q^j$ leaves the first sum unchanged and makes the second sum zero.
> 2. Prove $A_n=B_n=(1-q^{n+1})A_{n+1}$ and evaluate both sums.
> 3. Pair the indices again to write $P_n^2 A_n$ and $P_nP_{n+1}B_n$ as sums over nonnegative indices. Check both formulas at $n=1$. Which classical identity do they both give in the coefficientwise limit as $n$ tends to infinity?
>
> **II. A Durfee rectangle.** For an integer $r\ge0$, take the largest $k$ such that the first $k$ rows of a partition each have length at least $k+r$. By removing a rectangle, prove
> $$
> \sum_{k\ge0}\frac{q^{k(k+r)}}{P_k P_{k+r}}=\frac{1}{E(q)}.
> $$
> For fixed $j\in\mathbb Z$ and $s\in\{0,1\}$ deduce
> $$
> \sum_{n\ge0}\frac{q^{n(n+s)}}{P_{n-j}P_{n+j+s}}
> =\frac{q^{j(j+s)}}{E(q)}.
> $$
>
> **III. A product from the same rectangle.** Let $Q,z$ be formal variables and put
> $$
> F(y)=\prod_{i\ge0}(1+yQ^i),\qquad
> J(z;Q)=\sum_{j\in\mathbb Z}(-1)^j z^j Q^{j(j-1)/2}.
> $$
> Determine the coefficients of $F(y)$ from $F(y)=(1+y)F(Qy)$. Compute the coefficient of $z^j$ in $F(-z)F(-Q/z)$ using Part II. Deduce a product for $J(z;Q)$.
>
> **IV. The two products.** Insert Part I into $R_s(q)$ and sum first over $n$. Express $E(q)R_s(q)$ as a specialization of $J$. Determine exactly which factors of $E(q)$ cancel for each $s$.

> [!info] Adaptation and source
> The two targets are the Rogers–Ramanujan identities in G. H. Hardy, *Ramanujan: Twelve Lectures on Subjects Suggested by His Life and Work* (Cambridge, 1940), Lecture VI, §6.8, (6.8.1)–(6.8.2) [printed p. 90, PDF p. 95]. Hardy rewrites the products as theta series divided by $E$ in §6.10, (6.10.1)–(6.10.2) [printed pp. 92–93, PDF pp. 97–98]. The finite targets in I.3 are his [(6.16.5)–(6.16.6)](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=103) [§6.16, printed p. 98, PDF p. 103], with his $x$ written as $q$.
>
> This is an original sequence of questions based on those results. The bilateral sums, the common rectangle argument and the order of the deductions are supplied here. Hardy's proof route is described in Notes.

> [!warning] Source issue — the first summand in §7.8
> In [Lecture VII, §7.8](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=115) [printed pp. 110–111, PDF pp. 115–116], the unnumbered sum at the bottom of p. 110 starts at index $0$ with a factor $1+q^j$ in our notation. Taken literally, its constant summand is $2$. The correct expression starts with $1$ followed by the sum over $1\le j\le n$, as in (6.16.5). Part I.3 accounts for this unpaired index.

## Hints

> [!hint]- Hint 1
> Exchange the two denominator factors. Which involution of $j$ does this in each sum? To compare successive sums, use $1/P_{k-1}=(1-q^k)/P_k$ for $k\ge0$, including the endpoint $k=0$.

> [!hint]- Hint 2
> Below the rectangle the rows have bounded length. To its right the number of rows is bounded. Transpose one of the two diagrams. For the shifted sum start at $n_0=\max(j,-j-s)$ and compare the two denominator indices there.

> [!hint]- Hint 3
> In the product $F(-z)F(-Q/z)$ let the two chosen powers have indices $a,b\ge0$. The coefficient of $z^j$ requires $a-b=j$. Take $k=\min(a,b)$ to produce a rectangle with $r=|j|$.

> [!hint]- Hint 4
> The quadratic exponents from Parts I and II add. Write the result as $5j(j-1)/2+cj$ to read off the variable $z=q^c$.

## Solution

> [!success]- Solution
> ### Approach
> Pairing the indices of the finite sums gives two recurrences. A partition rectangle then evaluates the inner sum after reversing the order of summation. The same rectangle also gives the Jacobi triple product, so the final residue classes can be read off by cancellation.
>
> ### Proof
> **I.1. Exchange the denominator factors.** The ranges are $-n\le j\le n$ for $A_n$ and $-n-1\le j\le n$ for $B_n$. Write $A_{n,j}, B_{n,j}$ for the respective summands. Direct substitution gives
> $$
> a_{-j}=q^j a_j,\qquad b_{-j-1}=-q^{2j+1}b_j.
> $$
> The first involution preserves the denominator of $A_{n,j}$, so $q^j A_{n,j}=A_{n,-j}$. The second preserves the denominator of $B_{n,j}$ and gives
> $$
> q^{-j-1}B_{n,-j-1}=-q^j B_{n,j}.
> $$
> It has no fixed integer. Summing gives $\sum_j q^j A_{n,j}=A_n$ and $\sum_j q^j B_{n,j}=0$. Even for negative $j$ these weighted summands have nonnegative powers, since the numerator exponents are $j(3j+1)/2$ and $3j(j+1)/2$ respectively.
>
> **I.2. Pass between the two sums.** For $k\ge0$ the identity $1/P_{k-1}=(1-q^k)/P_k$ holds also at $k=0$ by our convention. First increase the second denominator index, then the first. We get
> $$
> \begin{aligned}
> A_n&=\sum_{j=-n-1}^{n}(1-q^{n+1+j})B_{n,j}
> =B_n-q^{n+1}\sum_j q^j B_{n,j}=B_n,\\
> B_n&=\sum_{j=-n-1}^{n+1}(q^j-q^{n+1})A_{n+1,j}
> =(1-q^{n+1})A_{n+1}.
> \end{aligned}
> $$
> The extra endpoint in each line contributes zero. The first line uses the weighted version of $A_n$. Since $A_0=1$, induction gives
> $$
> A_n=B_n=\frac{1}{P_n}.
> $$
>
> **I.3. Recover the finite identities.** In $A_n$, the involution $j\mapsto-j$ leaves the single term $j=0$ fixed. In $B_n$, the pair $j,-j-1$ has exactly one nonnegative member. Multiplying the two evaluated sums by $P_n^2$ and $P_nP_{n+1}$ gives
> $$
> \begin{aligned}
> P_n
> &=1+\sum_{j=1}^n a_j(1+q^j)
> \frac{P_n^2}{P_{n-j}P_{n+j}},\\
> P_{n+1}
> &=\sum_{j=0}^n b_j(1-q^{2j+1})
> \frac{P_nP_{n+1}}{P_{n-j}P_{n+j+1}}.
> \end{aligned}
> $$
> For $n=1$ the first right side is $1-q(1+q)(1-q)/(1-q^2)=1-q$. Using $2$ as its initial term would give $2-q$. The second right side is
> $$
> (1-q)-q^2(1-q^3)\frac{1-q}{1-q^3}=(1-q)(1-q^2).
> $$
> For fixed $j$ the ratios of products tend coefficientwise to $1$. Only finitely many $j$ contribute at any fixed degree because the leading exponents grow quadratically. In bilateral notation the limits are $\sum_j a_j$ and $\sum_j b_j$, equal by $b_j=a_{-j}$. Thus both give Euler's pentagonal number theorem
> $$
> E(q)=\sum_{j\in\mathbb Z}(-1)^j q^{j(3j-1)/2}.
> $$
>
> **II. The rectangle.** A partition is a weakly decreasing list of positive integers, represented by left-aligned rows of that many boxes. Include the empty partition. Since a part of size $i$ contributes $1+q^i+q^{2i}+\cdots$, the generating function for partitions with parts at most $m$ is $1/P_m$. Transposing rows and columns gives the same series for partitions with at most $m$ rows. Without any bound the generating function is $1/E(q)$.
>
> Remove the largest rectangle described in Part II, allowing $k=0$. It contributes $q^{k(k+r)}$. The boxes to its right form a partition with at most $k$ rows. The rows below it have length at most $k+r$, since otherwise row $k+1$ would allow a larger rectangle. Conversely any such pair can be attached to the rectangle. The bottom rows cannot violate the decreasing order, and their length bound makes the chosen $k$ maximal. Thus
> $$
> \frac1{E(q)}=\sum_{k\ge0}\frac{q^{k(k+r)}}{P_kP_{k+r}}.
> $$
> For the shifted sum take $n_0=\max(j,-j-s)$, $r=|2j+s|$ and $n=n_0+k$. The denominator indices at $n_0$ are $0,r$ in some order. Smaller $n$ have a negative index. Also $n_0(n_0+s)=j(j+s)$ and $2n_0+s=r$. Hence
> $$
> \sum_{n\ge0}\frac{q^{n(n+s)}}{P_{n-j}P_{n+j+s}}
> =q^{j(j+s)}\sum_{k\ge0}\frac{q^{k(k+r)}}{P_kP_{k+r}}
> =\frac{q^{j(j+s)}}{E(q)}.
> $$
>
> **III. The Jacobi triple product.** Write $F(y)=\sum_{a\ge0}c_a y^a$ with $c_0=1$. For $a\ge1$ coefficient comparison in $F(y)=(1+y)F(Qy)$ gives $(1-Q^a)c_a=Q^{a-1}c_{a-1}$. Thus, writing $P_a(Q)=\prod_{i=1}^a(1-Q^i)$, we have
> $$
> c_a=\frac{Q^{a(a-1)/2}}{P_a(Q)}.
> $$
> In $F(-z)F(-Q/z)$ the terms indexed by $a,b\ge0$ have power $z^{a-b}$ and sign $(-1)^{a+b}$. Fix $a-b=j$. For $k=\min(a,b)$ the unordered pair of indices is $k,k+|j|$, and
> $$
> \frac{a(a-1)}2+\frac{b(b+1)}2
> =\frac{j(j-1)}2+ab
> =\frac{j(j-1)}2+k(k+|j|).
> $$
> By Part II with base $Q$, the coefficient of $z^j$ is therefore $(-1)^jQ^{j(j-1)/2}/E(Q)$. For any bounded $Q$-degree there are only finitely many pairs $a,b$ by the two quadratic exponents. Multiplication by $E(Q)$ gives the identity over Laurent polynomials in $z$ with formal series variable $Q$,
> $$
> J(z;Q)=\prod_{m\ge1}(1-Q^m)(1-zQ^{m-1})(1-z^{-1}Q^m).
> $$
>
> **IV. Sum and cancel.** Insert $A_n$ when $s=0$ and $B_n$ when $s=1$. At degree $d$ only $n$ with $n(n+s)\le d$ matter and each has a finite range of $j$. By Part II,
> $$
> \begin{aligned}
> R_s(q)
> &=\sum_{j\in\mathbb Z}a_jq^{sj}
> \sum_{n\ge0}\frac{q^{n(n+s)}}{P_{n-j}P_{n+j+s}}\\
> &=\frac{1}{E(q)}
> \sum_{j\in\mathbb Z}(-1)^j q^{(5j^2+(4s-1)j)/2}.
> \end{aligned}
> $$
> The exponent is $5j(j-1)/2+(2+2s)j$. Consequently
> $$
> E(q)R_s(q)=J(q^{2+2s};q^5).
> $$
> The substitution $z=q^c$, $Q=q^5$ with $c=2$ or $4$ is legitimate. In the two series for $F$ the new exponents are $5a(a-1)/2+ca$ and $5b(b-1)/2+(5-c)b$, tending to infinity. The three product exponents $5m$, $5(m-1)+c$, $5m-c$ are positive and increase with $m$.
>
> These exponents cover exactly the positive integers in the three classes $0,c,-c$ modulo five, each once. Dividing by $E(q)$ cancels those factors. When $s=0$ we remove $0,2,3$ and retain $1,4$. When $s=1$ we remove $0,4,1$ and retain $2,3$. This proves both products and explains the exchange of the two residue pairs.
>
> To compare the second numerator with the convention in [[07 - Modular Forms/Exercises/Exercise MF110 - Gap Conditions and Residues Modulo Five|MF110]], replace $j$ by $-j$. This changes $(5j^2+3j)/2$ into $(5j^2-3j)/2$, so $J(q^4;q^5)=J(q;q^5)$.

## Related Concepts

- [[07 - Modular Forms/Concepts/Rogers-Ramanujan Identities|Rogers-Ramanujan Identities]]
- [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi Triple Product]]
- [[07 - Modular Forms/Concepts/Partition Function|Partition Function]]
- [[02 - Ring Theory/Concepts/Formal Power Series|Formal Power Series]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep9 - Jacobi Triple Product|Rep9]] — The affine denominator formula gives the same triple product that Part III proves by partition rectangles.
- [[06 - Representation Theory/Exercises/Exercise Rep10 - Euler Pentagonal Theorem|Rep10]] — Specialization at base $q^3$ gives the pentagonal series recovered from both finite limits in Part I.
- [[07 - Modular Forms/Exercises/Exercise MF108 - A Finite Proof of the Jacobi Triple Product|MF108]] — Centering a finite binomial expansion gives a second proof of the factorization in Part III.
- [[07 - Modular Forms/Exercises/Exercise MF110 - Gap Conditions and Residues Modulo Five|MF110]] — The two series count partitions with gaps of at least two and smallest part at least $1+s$, while the products encode the residue classes found in Part IV.

## Notes

- **Compare the proofs.** In [[07 - Modular Forms/Concepts/Rogers-Ramanujan Identities#The finite sums|the concept page's finite sums]], $D_{n,0}=A_n$ and $D_{n,1}=B_n$. After Part I, compare Parts II–IV with [[07 - Modular Forms/Concepts/Rogers-Ramanujan Identities#How the cosine substitutions prove both identities|the cosine proof of both identities]].
- **Hardy's route.** Lecture VI uses a theta formula in §6.13 just before (6.13.4) [printed p. 96, PDF p. 101]. The cosine substitutions in §6.14 yield (6.14.2) and (6.14.4) [printed pp. 96–97, PDF pp. 101–102]. Hardy evaluates their coefficients via (6.16.1)–(6.16.4) and records the two finite sums in (6.16.5)–(6.16.6), followed by the pentagonal limit [printed pp. 97–99, PDF pp. 102–104]. In §7.8 he recovers those finite sums from Jackson's identity by specialization, first with $a=1$ and then with $a=q$ [printed pp. 110–111, PDF pp. 115–116].
- **Proof status.** The proof here derives all four parts independently, including the triple product and every rearrangement needed for the formal identities. Taking the limit in Part I alone gives the same series twice. The shift in the rectangle in Part II preserves the difference between the two sums.
- **Finite check.** Direct rational arithmetic verified both paired formulas and both bilateral evaluations for $0\le n\le9$ at $q=1/2,2/3,-3/5$. Independently expanding the two series, residue products and theta numerators through degree $120$ gave matching coefficients. The coefficients of $q^{120}$ in $R_0$ and $R_1$ were $304433$ and $190741$, respectively.
