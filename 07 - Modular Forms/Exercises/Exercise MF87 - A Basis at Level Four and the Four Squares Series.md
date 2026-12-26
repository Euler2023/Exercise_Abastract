---
title: "Exercise MF87: A Basis at Level Four and the Four Squares Series"
topic: modular-forms
difficulty: intermediate
status: not-started
tags:
  - exercise
  - modular-forms
source: "Fred Diamond and Jerry Shurman, A First Course in Modular Forms, GTM 228, Springer, 2005, corrected fourth printing 2016, Ch. 4, Section 4.6, Exercise 4.6.4, printed p. 133, PDF p. 147"
source_refs:
  - "S7/ch-4/sec-6/ex-4"
created: 2026-10-28
---

# Exercise MF87: A Basis at Level Four and the Four Squares Series

## Problem Statement

> [!question] Original Exercise 4.6.4
> Use results from Chapter 3 to show that $\mathcal S_2(\Gamma_0(4))=0$ and that $\dim(\mathcal M_2(\Gamma_0(4)))=2$. This section shows that $E_2^{\mathbf 1_1,\mathbf 1_1,2}$ and $E_2^{\mathbf 1_1,\mathbf 1_1,4}$ form a basis of $\mathcal M_2(\Gamma_0(4))$; the function $\theta(\tau,4)$ from the beginning of Section 1.2 lies in $\mathcal M_2(\Gamma_0(4))$ as well. Show that $\theta(\tau,4)$ is a scalar multiple of $E_2^{\mathbf 1_1,\mathbf 1_1,4}$. Show that $E_2^{\mathbf 1_1,\mathbf 1_1,4}-3E_2^{\mathbf 1_1,\mathbf 1_1,2}$ is a scalar multiple of the function
> $$
> f(\tau)=\sum_{\substack{n\ge1\\n\ \mathrm{odd}}}\sigma_1(n)q^n
> $$
> (which is not a cusp form despite vanishing at infinity). Thus $\theta(\tau,4)$ and $f(\tau)$ form a basis of $\mathcal M_2(\Gamma_0(4))$. (A hint for this exercise is at the end of the book.)

> [!info] Notation and inputs from Diamond–Shurman
> Write $M_k=\mathcal M_k$ and $S_k=\mathcal S_k$. With $q=e^{2\pi i\tau}$, the coefficient $r(n,4)$ of $q^n$ in $\theta(\tau,4)$ counts ordered integer quadruples of squared norm $n$, including all signs. The series belongs to $M_2(\Gamma_0(4))$ [S7, §1.2, printed pp. 11–12, 17, PDF pp. 26–27, 32].
>
> For a congruence subgroup with no elliptic points, projection degree $d$ to $X(1)$ and $c$ cusps, Theorems 3.1.1 and 3.5.1 give $g=1+d/12-c/2$, $\dim S_2=g$ and $\dim M_2=g-1+c$ [S7, printed pp. 68, 87–88, PDF pp. 82, 101–102]. For $\Gamma_0(N)$ the cusp count is $\sum_{d\mid N}\phi(\gcd(d,N/d))$ [S7, §3.8, printed p. 103, PDF p. 117].
>
> Here $\mathbf 1_1$ is the character of modulus one. For $t=2,4$, §4.6 and Theorem 4.6.2 give the weight-two Eisenstein forms $F_t=E(\tau)-tE(t\tau)$ with $E=E_2^{\mathbf 1_1,\mathbf 1_1}$ [S7, printed pp. 132–133, PDF pp. 146–147]. The normalization in this section gives positive-index coefficients $2\sigma_1(n)$ for $E$, where $\sigma_1(n)=\sum_{0<d\mid n}d$.

## Hints

> [!hint]- Printed hint for 4.6.4 (S7, Appendix A, printed p. 420, PDF p. 431)
> To show that $\theta(\tau,4)$ and $E_2^{\mathbf 1_1,\mathbf 1_1,4}(\tau)$ are proportional, it suffices to show that in both cases the first Fourier coefficient is $8$ times the zeroth. The difference $E_2^{\mathbf 1_1,\mathbf 1_1,4}(\tau)-3E_2^{\mathbf 1_1,\mathbf 1_1,2}(\tau)$ leads to the expression $\sum_{\substack{m\mid n\\4\nmid m}}m-3\sum_{\substack{m\mid n\\2\nmid m}}m$, and this is $-2\sigma_1(n)$ for odd $n$ and is $0$ for even $n$.

> [!hint]- Hint 1
> The index is $6$, the cusp count is $3$, and there are no elliptic points of orders two or three.

> [!hint]- Hint 2
> Use the constant and first coefficient to identify the theta series. For the other equality distinguish odd indices from $n=2^rm$.

## Solution

> [!success]- Solution
> ### Approach
> Find a basis from independent initial coefficients and express the four-square theta series in that basis.
>
> ### Proof
> This proof uses the dimension and modularity results above.
>
> The index of $\Gamma_0(4)$ is $4(1+1/2)=6$. To see this directly, identify the cosets $\Gamma_0(4)\gamma$ by the bottom row of $\gamma$ modulo $4$, up to a unit. Indeed $\Gamma_0(4)$ is the stabilizer of the projective row $(0,1)$ under right multiplication. Of the $16$ pairs modulo $4$, exactly $12$ have an odd entry. The two units act freely on these, giving six projective rows. Each has a representative with one entry equal to $1$, which lifts to a bottom row of a determinant-one integer matrix. Since $-I\in\Gamma_0(4)$ the projection degree is also six.
>
> The cusp count formula gives $\sum_{d\mid4}\phi(\gcd(d,4/d))=1+1+1=3$. There are no elliptic points of order two because a determinant-one matrix in $\Gamma_0(4)$ of trace zero would require $a^2+1\equiv0\pmod4$ for its top left entry $a$. Trace $\pm1$ for order three would require $a^2\mp a+1\equiv0\pmod4$, also impossible on all four residues. The genus formula therefore gives $g=1+6/12-3/2=0$. The weight-two dimension theorem gives $\dim S_2=g=0$ and $\dim M_2=g-1+3=2$.
>
> Put $E=E_2^{\mathbf 1_1,\mathbf 1_1}=-1/12+2\sum_{n\ge1}\sigma_1(n)q^n$ and $F_t=E-tE(t\tau)=E_2^{\mathbf 1_1,\mathbf 1_1,t}$. Their initial terms are $F_2=1/12+2q+\cdots$ and $F_4=1/4+2q+\cdots$. The determinant of their constant and first coefficient pairs is $-1/3\ne0$. Hence they are a basis of the two-dimensional space.
>
> The four-squares theta series has constant $1$ and coefficient $8$ at $q$, because the vectors of squared length one are the eight signed coordinate vectors in $\mathbb Z^4$. Write $\theta=aF_2+bF_4$. Comparing the two coefficients gives $a+3b=12$ and $a+b=4$, hence $a=0,b=4$. Therefore $\theta(\tau,4)=4F_4$.
>
> Taking the coefficient of $q^n$ for $n\ge1$ gives
> $$
> r(n,4)=8\bigl(\sigma_1(n)-4\sigma_1(n/4)\bigr)
> =8\sum_{\substack{0<d\mid n\\4\nmid d}}d,
> $$
> where a divisor sum at a nonintegral index is zero. Indeed the divisors divisible by four are precisely $4e$ with $e\mid n/4$. For $n=0$ the zero vector gives $r(0,4)=1$.
>
> The difference $F_4-3F_2$ has zero constant and coefficient at $n\ge1$ equal to
> $$
> -4\bigl(\sigma_1(n)-3\sigma_1(n/2)+2\sigma_1(n/4)\bigr),
> $$
> with nonintegral indices contributing zero. If $n$ is odd, the parenthesis is $\sigma_1(n)$. If $n=2m$ with $m$ odd, it is $(3-3)\sigma_1(m)=0$. For $n=2^rm$ with $r\ge2$, $m$ odd, it is
> $$
> \bigl((2^{r+1}-1)-3(2^r-1)+2(2^{r-1}-1)\bigr)\sigma_1(m)=0.
> $$
> Thus $F_4-3F_2=-4f$. The divisor expression in the printed hint is half the Fourier coefficient because $E$ carries a factor of $2$. In particular $f$ is a modular form, is nonzero because its first coefficient is $1$, and is not cuspidal because the entire cusp space is zero. The forms $\theta$ and $f$ are independent by their constant coefficients, so they form a basis. Vanishing at infinity alone does not imply vanishing at the other two cusps.

## Related Concepts

- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]]
- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]]
- [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]]
- [[07 - Modular Forms/Concepts/Eisenstein Series]]
- [[07 - Modular Forms/Concepts/Modular Forms Definition]]
- [[07 - Modular Forms/Concepts/L-functions]]

## Related Exercises

- [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares|MF21]] — Splitting the four coordinates into two pairs expresses $r(n,4)$ as the additive convolution of two copies of $r(n,2)$.
- [[07 - Modular Forms/Exercises/Exercise MF94 - Theta Series and Sums of Two Six and Eight Squares|MF94]] — The same comparison with a basis of Eisenstein series gives three more exact formulas at level four.
- [[07 - Modular Forms/Exercises/Exercise MF113 - From Two Squares to Four by Ramanujan's Method|MF113]] — Ramanujan's Lambert series calculation recovers the four-square divisor sum from the two-square formula.

## Notes

- **Source and proof status.** The statement and Appendix A hint are transcribed from S7, printed pp. 133, 420, PDF pp. 147, 431. The solution is an independent derivation. Section 1.2 also derives the four-square formula using the series $G_{2,t}$ [printed p. 19, PDF p. 34].
- **Learning status.** The status remains `not-started`.
- **Archive navigation.** [[00 - Home/Diamond-Shurman Modular Forms Exercise Archive|Diamond–Shurman Exercise Archive]].
