---
title: "Exercise MF113: From Two Squares to Four by Ramanujan's Method"
topic: modular-forms
difficulty: advanced
status: not-started
tags:
  - exercise
  - modular-forms
  - q-series
  - hardy-ramanujan
  - adapted-problem
  - theta-series
  - sums-of-squares
source: "Original problem adapted from G. H. Hardy, Ramanujan (Cambridge, 1940), Lecture IX, §9.1 (9.1.1)–(9.1.3), printed p. 132, PDF p. 137, and §9.2 (9.2.1)–(9.2.5) and proof, printed pp. 133–135, PDF pp. 138–140"
adaptation_refs:
  - "Hardy1940/lecture-9/sec-1"
  - "Hardy1940/lecture-9/sec-2"
created: 2026-12-26
---

# Exercise MF113: From Two Squares to Four by Ramanujan's Method

## Problem Statement

> [!question] Adapted problem — What happens when the two-square series is squared?
> For $n\ge0$ let $r_j(n)$ count the ordered integer tuples $(a_1,\ldots,a_j)$ with $\sum a_h^2=n$. Count signs separately and allow zeros. For a formal variable $q$, set
> $$
> \vartheta(q)=\sum_{a\in\mathbb Z}q^{a^2},\qquad
> u_m=\frac{q^m}{1-q^m}\quad(m\ge1).
> $$
> All divisors are positive. Let $d_b(n)$ count those congruent to $b$ modulo $4$.
>
> **I. The two-square series.**
> 1. Start from Jacobi's identity
> $$
> \vartheta(q)^2=1+4\sum_{m\ge1,\ m\ \mathrm{odd}}(-1)^{(m-1)/2}u_m.
> $$
> Deduce $r_2(n)=4(d_1(n)-d_3(n))$ for $n>0$. Express $r_4(n)$ as a convolution of $r_2$ with itself. Which terms involve $r_2(0)$?
> 2. Verify the starting identity independently. Factor $n$ in the Gaussian integers, count elements of norm $n$, and compare the count with the divisor sum.
>
> **II. Introduce an angle.** For $0<t<2\pi$ put
> $$
> c=\frac14\cot(t/2),\qquad S=c+\sum_{m\ge1}u_m\sin(mt).
> $$
> 1. Show that $S^2-c^2=\sum_{k\ge0}C_k\cos(kt)$ with only finitely many frequencies at each degree in $q$. Prove $C_0=\frac12\sum_{m\ge1}m u_m$.
> 2. For $k>0$ collect terms with $|m-n|=k$ and $m+n=k$. Show that $C_k=u_k(1+u_k-k/2)$.
> 3. Deduce Ramanujan's identity $S^2=T_1+T_2$, where
> $$
> T_1=c^2+\sum_{m\ge1}u_m(1+u_m)\cos(mt),\qquad
> T_2=\frac12\sum_{m\ge1}m u_m(1-\cos(mt)).
> $$
>
> **III. Specialize the angle.**
> 1. At $t=\pi/2$ show that $S=\vartheta(q)^2/4$ and
> $$
> T_1=\frac1{16}-\sum_{j\ge1,\ j\ \mathrm{odd}} j u_{2j}.
> $$
> 2. Evaluate $T_2$. Why do the multiples of four disappear from
> $$
> \vartheta(q)^4=1+8\sum_{\substack{m\ge1\\4\nmid m}}m u_m?
> $$
> Recover Jacobi's version with summands $m q^m/(1+(-1)^m q^m)$ inside the unrestricted sum.
>
> **IV. Count the representations.** Deduce separate formulas for $r_4(n)$ when $n>0$ is odd and when it is even. Verify $r_4(4)$ and $r_4(5)$ directly from the tuples.

> [!info] Adaptation and source
> G. H. Hardy, *Ramanujan: Twelve Lectures on Subjects Suggested by His Life and Work* (Cambridge, 1940), [Lecture IX, §9.1](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=137) [printed p. 132, PDF p. 137] gives the counting convention and Jacobi's divisor formulas (9.1.1)–(9.1.3). [Section 9.2](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=138) [printed pp. 133–135, PDF pp. 138–140] states (9.2.1)–(9.2.3) and presents Ramanujan's deduction of the fourth power from the square via (9.2.4)–(9.2.5). Here $q,t$ replace Hardy's $x,\theta$.
>
> The questions are an original adaptation. Hardy suggests Gaussian integers on p. 133. Part I.2 supplies that argument in full. Parts II–III reconstruct his trigonometric proof coefficientwise, proving the general identity before specializing it. The convolution and the checks in Part IV are added here.

> [!warning] Source issue — the positive frequencies
> In the first display on [printed p. 135, PDF p. 140](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=140), the sum from $|m-n|=k$ is printed as $\sum_{l=1}^\infty u_l k_{k+l}$. The two factors come from the same sine series, so it must be $\sum_{l=1}^\infty u_l u_{k+l}$. The next display uses the corrected product.

## Hints

> [!hint]- Hint 1
> A Gaussian integer $a+bi$ has norm $a^2+b^2$. For odd primes $p$, distinguish whether $-1$ has a square root modulo $p$. Pairing inverses in the product $(p-1)!$ helps when $p\equiv1\pmod4$.

> [!hint]- Hint 2
> Multiply the cross term $2c\sin(mt)$ by $2\sin(t/2)$ and telescope differences of sines. In the remaining square apply the product formula for two sines. Keep the diagonal $m=n$ separate.

> [!hint]- Hint 3
> For $k,l>0$ compare $u_{k+l}(1+u_l)$ with $u_k(u_l-u_{k+l})$. For $1\le l<k$ express $u_lu_{k-l}$ as a multiple of $u_k$. The two resulting finite sums nearly cancel.

> [!hint]- Hint 4
> Expand $u_{2m}(1+u_{2m})$ in powers of $q^{2m}$ and sum over $m$ first. To remove the plus sign in a denominator, use $x/(1+x)=x/(1-x)-2x^2/(1-x^2)$.

## Solution

> [!success]- Solution
> ### Approach
> In the coefficient of $q^n$ in a product $u_m u_l$, the indices $m,l$ need not divide $n$. The angle in $S$ groups those pairs by their sum and difference. At each positive frequency the resulting sums telescope to a single expression in $u_k$. Choosing $t=\pi/2$ then isolates the odd indices with the signs in the two-square formula.
>
> ### Proof
> **I.1. Read the coefficients.** Expanding the product $\vartheta^j$ amounts to choosing one integer in each coordinate. Only integers of absolute value at most $\sqrt n$ contribute to $q^n$, and its coefficient is $r_j(n)$. Since $u_m=\sum_{h\ge1}q^{mh}$, its coefficient at $n>0$ equals $1$ if $m\mid n$ and $0$ otherwise. Thus the given series yields
> $$
> r_2(n)=4\sum_{\substack{m\mid n\\m\ \mathrm{odd}}}(-1)^{(m-1)/2}
> =4(d_1(n)-d_3(n)).
> $$
> The only tuple representing zero is the zero tuple. Squaring $\vartheta^2$ gives
> $$
> r_4(n)=\sum_{a=0}^n r_2(a)r_2(n-a).
> $$
> For $n>0$ the two endpoints contribute $2r_2(n)$ in total. At $n=0$ there is just one term.
>
> **I.2. Verify the input without theta identities.** Write $N(z)=z\bar z$ on $\mathbb Z[i]$. It is multiplicative, with units precisely $\pm1,\pm i$ since these are the elements of norm $1$. For $w\ne0$ round each coordinate of $z/w$ to a nearest integer to get $v\in\mathbb Z[i]$. Then $N(z-vw)\le N(w)/2$. Thus the Euclidean algorithm gives a greatest common divisor as a linear combination. In particular an irreducible $\pi$ that does not divide $a$ is coprime to $a$. Multiplying a Bézout relation by $b$ shows that $\pi\mid ab$ forces $\pi\mid b$ in that case. Every nonzero nonunit factors by induction on the norm, and this prime property gives uniqueness by cancellation.
>
> Consider the rational primes in this ring.
>
> - We have $2=-i(1+i)^2$. The factor $1+i$ is irreducible since its norm is $2$.
> - If $p\equiv3\pmod4$, a proper factorization of $p$ would give two factors of norm $p$, since $N(p)=p^2$. Two squares cannot sum to $3$ modulo $4$, so $p$ remains prime.
> - If $p\equiv1\pmod4$, pairing each nonzero residue with its inverse leaves $1,-1$, giving $(p-1)!\equiv-1\pmod p$. Pairing $j$ with $p-j$ instead gives $(p-1)!\equiv h^2\pmod p$ for $h=((p-1)/2)!$, since $(p-1)/2$ is even. Thus $p\mid(h+i)(h-i)$, but $p$ divides neither factor since their imaginary parts are $\pm1$. It follows that $p$ is reducible, so there is a factor $\pi$ of norm $p$ and $p=\pi\bar\pi$. These factors are nonassociate. Indeed, if $a+bi$ is a unit times $a-bi$, then $a=0$, $b=0$ or $|a|=|b|$. Its norm would be a square or twice a square, impossible for an odd prime.
>
> Write $n=2^e\prod_{p\equiv1\ (4)}p^{a_p}\prod_{p\equiv3\ (4)}p^{b_p}$ over the odd primes dividing $n$. Any $z$ with $N(z)=n$ divides $n$ since $z\bar z=n$. In $z$ the exponent of $1+i$ is forced to be $e$. Each prime of the second product must have exponent $b_p/2$, which excludes odd $b_p$. For a prime of the first product the exponents of $\pi,\bar\pi$ sum to $a_p$, giving $a_p+1$ choices. Conversely these choices and one of the four units give all such $z$, without duplication. Hence the count is
> $$
> 4\prod_{p\equiv1\ (4)}(a_p+1)
> \prod_{p\equiv3\ (4)}\left(\sum_{j=0}^{b_p}(-1)^j\right).
> $$
> On odd integers the sign $(-1)^{(m-1)/2}$ is multiplicative by reduction modulo four. Summing it over the odd divisors gives exactly the product without the leading $4$. This proves the formula of I.1 independently. Reassembling its coefficients and the constant $1$ proves the starting identity.
>
> **II.1. The constant coefficient in the angle.** Put $A=\sum_{m\ge1}u_m\sin(mt)$, so $S^2-c^2=2cA+A^2$. The identity
> $$
> 2c\sin(mt)=\frac12+\sum_{j=1}^{m-1}\cos(jt)+\frac12\cos(mt)
> $$
> follows by multiplying the right side by $2\sin(t/2)$. Each interior term becomes $\sin((j+1/2)t)-\sin((j-1/2)t)$, leaving the average of $\sin((m-1/2)t)$ and $\sin((m+1/2)t)$, or $\sin(mt)\cos(t/2)$. Also
> $$
> A^2=\frac12\sum_{m,n\ge1}u_mu_n
> \bigl(\cos((m-n)t)-\cos((m+n)t)\bigr).
> $$
> At degree $D$ in $q$, the first expression for $2cA$ uses only $m\le D$, and $A^2$ uses only $m+n\le D$. Thus these expansions and all regroupings are finite in each degree.
>
> The constant term in $t$ comes from the half in $2c\sin(mt)$ and the diagonal $m=n$ in $A^2$. Consequently
> $$
> C_0=\frac12\sum_{m\ge1}u_m(1+u_m)
> =\frac12\sum_{m,h\ge1}h q^{mh}
> =\frac12\sum_{h\ge1}h u_h.
> $$
> Here $u_m(1+u_m)=q^m/(1-q^m)^2$ by the geometric series.
>
> **II.2. The positive frequencies.** For $k\ge1$ the cross term contributes $u_k/2+\sum_{l\ge1}u_{k+l}$. Each of $(m,n)=(k+l,l),(l,k+l)$ contributes half of $u_lu_{k+l}$ from the difference of the indices. The sum of the indices contributes with a minus sign. Hence
> $$
> C_k=\frac12u_k+\sum_{l\ge1}u_{k+l}(1+u_l)
> -\frac12\sum_{l=1}^{k-1}u_lu_{k-l}.
> $$
> Two identities reduce the products,
> $$
> \begin{aligned}
> u_{k+l}(1+u_l)&=u_k(u_l-u_{k+l}),\\
> u_lu_{k-l}&=u_k(1+u_l+u_{k-l})\qquad(1\le l<k).
> \end{aligned}
> $$
> For the first, $u_l-u_{k+l}=q^l(1-q^k)/((1-q^l)(1-q^{k+l}))$. For the second, $1+u_l+u_{k-l}=(1-q^k)/((1-q^l)(1-q^{k-l}))$. The difference sum telescopes to $\sum_{l=1}^k u_l$ since the omitted tail has arbitrarily high degree. We obtain
> $$
> C_k=u_k\left(\frac12+\sum_{l=1}^k u_l
> -\frac{k-1}{2}-\sum_{l=1}^{k-1}u_l\right)
> =u_k(1+u_k-k/2).
> $$
> This also covers $k=1$ with the empty sum.
>
> **II.3. Recombine the terms.** Return $c^2$ to the expression. The positive frequencies $u_k(1+u_k)\cos(kt)$ join $c^2$ to give $T_1$. The remaining terms $-k u_k\cos(kt)/2$ combine with $C_0$ to give $T_2$, proving (9.2.5).
>
> **III.1. Use the quarter turn.** Now $c=1/4$ and $\sin(m\pi/2)$ is zero for even $m$ and $(-1)^{(m-1)/2}$ for odd $m$. By Part I this gives $S=\vartheta^2/4$. The cosine vanishes for odd indices and equals $(-1)^j$ at $m=2j$. Thus
> $$
> \begin{aligned}
> T_1-\frac1{16}
> &=\sum_{j,h\ge1}(-1)^j h q^{2jh}
> =-\sum_{h\ge1}\frac{h q^{2h}}{1+q^{2h}}\\
> &=-\sum_{h\ge1}h u_{2h}+\sum_{h\ge1}2h u_{4h}
> =-\sum_{\substack{h\ge1\\h\ \mathrm{odd}}}h u_{2h}.
> \end{aligned}
> $$
> The last positive sum cancels exactly the even indices of the preceding sum.
>
> **III.2. Locate the missing multiples.** The factor $1-\cos(m\pi/2)$ equals $1$ at odd $m$, $2$ at $m\equiv2\pmod4$ and $0$ at multiples of four. Hence
> $$
> T_2=\frac12\sum_{m\ \mathrm{odd}}m u_m
> +\sum_{h\ \mathrm{odd}}2h u_{2h},
> $$
> with positive indices. Adding $T_1$ halves the second sum. This gives (9.2.4),
> $$
> \frac{\vartheta^4}{16}=S^2
> =\frac1{16}+\frac12\sum_{\substack{m\ge1\\4\nmid m}}m u_m.
> $$
> To recover (9.2.3), keep the odd terms and rewrite the even ones using $q^m/(1+q^m)=u_m-2u_{2m}$. Then
> $$
> \sum_{m\ge1}\frac{m q^m}{1+(-1)^m q^m}
> =\sum_{m\ge1}m u_m-\sum_{j\ge1}4j u_{4j}
> =\sum_{\substack{m\ge1\\4\nmid m}}m u_m.
> $$
> Multiplication by $8$ and addition of $1$ give the required series.
>
> **IV. Extract the counts.** For $n>0$ we obtain
> $$
> r_4(n)=8\sum_{\substack{d\mid n\\4\nmid d}}d
> =\begin{cases}
> 8\sum_{d\mid n}d & n\ \mathrm{odd},\\
> 24\sum_{d\mid n,\ d\ \mathrm{odd}}d & n\ \mathrm{even}.
> \end{cases}
> $$
> Indeed, for even $n$ the surviving divisors come in pairs $d,2d$ for odd $d\mid n$. Each pair has sum $3d$. In particular $r_4(4)=24$ and $r_4(5)=8(1+5)=48$.
>
> For $4$ one coordinate can be $\pm2$ with the others zero, giving $8$ tuples, or all four can have absolute value $1$, giving $16$. For $5$ there must be one coordinate of absolute value $2$, one of absolute value $1$, and two zeros. There are $4\cdot3$ placements and four choices of signs. Both direct counts agree.

## Related Concepts

- [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]]
- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]]
- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]]
- [[02 - Ring Theory/Concepts/Formal Power Series|Formal Power Series]]
- [[02 - Ring Theory/Concepts/Euclidean Domains|Euclidean Domains]]
- [[02 - Ring Theory/Concepts/Unique Factorization Domains|Unique Factorization Domains]]

## Related Exercises

- [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares|MF21]] — Splitting a tuple into two blocks gives Part I.1 for any pair of block lengths.
- [[07 - Modular Forms/Exercises/Exercise MF87 - A Basis at Level Four and the Four Squares Series|MF87]] — Comparing two coefficients in a space of weight-two modular forms gives another proof of the four-square formula.
- [[07 - Modular Forms/Exercises/Exercise MF94 - Theta Series and Sums of Two Six and Eight Squares|MF94]] — Eisenstein series give the two-square formula in Part I and extend the calculation to six and eight squares.
- [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums|MF112]] — Finite Fourier sums extract representation counts, while the auxiliary angle in Part II sorts the terms of a product by frequency.

## Notes

- **Proof status.** The Gaussian factorization argument and the coefficientwise justification are supplied here. The trigonometric calculation follows Ramanujan's proof as presented by Hardy in §9.2. The only number-theoretic input taken for granted is unique prime factorization of positive rational integers. No modular transformation law is used.
- **Finite check.** Direct enumeration of all tuples in $\{-10,\ldots,10\}^j$ for $j=2,4$ agreed with the divisor formulas for $1\le n\le100$ and gave one zero tuple in each dimension. At $n=100$ the counts were $12$ and $744$ respectively. Every coordinate of a tuple representing $n\le100$ lies in this range.
- **Further reading.** Why does the divisor sum need a correction when there are twenty-four squares? See [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Twenty-four squares|Twenty-four squares]] for the extra term.
