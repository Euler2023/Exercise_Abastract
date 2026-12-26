---
title: "Exercise MF94: Theta Series and Sums of Two Six and Eight Squares"
topic: modular-forms
difficulty: advanced
status: not-started
tags:
  - exercise
  - modular-forms
source: "Fred Diamond and Jerry Shurman, A First Course in Modular Forms, GTM 228, Springer, 2005, corrected fourth printing 2016, Ch. 4, Section 4.8, Exercise 4.8.7, printed pp. 142–143, PDF pp. 156–157"
source_refs:
  - "S7/ch-4/sec-8/ex-7"
created: 2026-10-28
---

# Exercise MF94: Theta Series and Sums of Two Six and Eight Squares

## Problem Statement

> [!question] Original Exercise 4.8.7
> (a) Recall the function $\theta(\tau,k)$ from Section 1.2. Similarly to that section’s argument that $\theta(\tau,4)\in\mathcal M_2(\Gamma_0(4))$, show that $\theta(\tau,2)\in\mathcal M_1(\Gamma_1(4))$ and consequently $\theta(\tau,s)\in\mathcal M_{s/2}(\Gamma_1(4))$ for all even $s\ge 2$.
>
> (b) Use results from Chapter 3 to show that $\mathcal S_{s/2}(\Gamma_1(4))=\{0\}$ for $s=2,6,8$. It follows that $\theta(\tau,s)$ is a linear combination of Eisenstein series for these values of $s$. Use results from Chapter 3 to compute $\dim(\mathcal M_{s/2}(\Gamma_1(4)))$ in each case. (Hints for this exercise are at the end of the book.)
>
> (c) Recall from Section 1.2 the notation $r(n,k)$ for the number of ways of representing the positive integer $n$ as a sum of $k$ squares. Use Theorem 4.8.1 to show that
> $$
> r(n,2)=4\sum_{\substack{0<m\mid n\\m\ \mathrm{odd}}}(-1)^{(m-1)/2}.
> $$
> Similarly, use Theorem 4.5.2 to find formulas for $r(n,6)$ and $r(n,8)$.
>
> (d) The proof of Proposition 5.9.1 to follow will establish that the Fourier coefficients of any cusp form $f\in\mathcal S_k(\Gamma)$ satisfy $|a_n(f)|\le Cn^{k/2}$ for some $C$. Let $s\ge 10$ be even. Argue that the Fourier coefficients of the Eisenstein series in $\mathcal M_{s/2}(\Gamma_1(4))$ dominate those of the cusp forms in $\mathcal S_{s/2}(\Gamma_1(4))$ as $n\to\infty$, and so the methods of this exercise give an asymptotic solution to the $s$ squares problem by ignoring the cusp forms.

> [!info] Notation and inputs from Diamond–Shurman
> Write $M_k=\mathcal M_k$, $S_k=\mathcal S_k$ and $q=e^{2\pi i\tau}$. Section 1.2 defines $r(n,k)$ by counting all ordered integer vectors of squared norm $n$, including their signs. Then $\theta(\tau,k)=\sum_{n\ge0}r(n,k)q^n=\theta(\tau,1)^k$. The one-variable transformation and Proposition 1.2.4 give the method used for four squares [S7, printed pp. 11–12, 17, PDF pp. 26–27, 32].
>
> For $\Gamma_1(4)$, Figure 3.4 gives genus zero and the dimensions in weights $k\ge3$ as $(k-1\pm3)/2$ for even $k$ and $(k-1\pm2)/2$ for odd $k$, with $+$ for $M_k$ and $-$ for $S_k$. Theorem 3.6.1 gives $\dim M_1=c_{\mathrm{reg}}/2$ and $\dim S_1=0$ when $-I$ is absent and the number of regular cusps exceeds $2g-2$ [S7, §§3.6, 3.8–3.9, printed pp. 91, 103, 108, PDF pp. 105, 117, 122].
>
> For $k=1$ or $k\ge3$, use primitive characters $\psi,\varphi$ of conductors $u,v$ with $(\psi\varphi)(-1)=(-1)^k$. The Eisenstein basis at level four consists of $E_k^{\psi,\varphi,t}(\tau)=E_k^{\psi,\varphi}(t\tau)$ for $tuv\mid4$, taking unordered character pairs at weight one. The coefficient of $q^n$ in the unscaled series for $n>0$ is $2\sum_{0<d\mid n}\psi(n/d)\varphi(d)d^{k-1}$ [S7, Theorems 4.5.1–4.5.2 and §4.8 including Theorem 4.8.1, printed pp. 129, 140–141, PDF pp. 143, 154–155].

> [!warning] Scope of part (d)
> The relative asymptotic in §4.8 concerns the Eisenstein component of $\theta(\tau,s)$ [S7, printed p. 142, PDF p. 156]. An arbitrary basis element can have infinitely many zero coefficients. For example $E_6(2\tau)$ has no odd powers of $q$. The bound for the cusp component is in the **proof** of Proposition 5.9.1 [S7, printed p. 201, PDF p. 215]. A lower bound for the representation count will justify the comparison.

## Hints

> [!hint]- Printed hints for 4.8.7 (S7, Appendix A, printed p. 420, PDF p. 431)
> For (b) See Figure 3.4 and Theorem 3.6.1. For (c), $\mathcal M_1(\Gamma_1(4))=\mathbb C E_1^{\chi,\mathbf 1,1}$ where $\chi$ is the nontrivial character of $(\mathbb Z/4\mathbb Z)^*$. A basis of $\mathcal M_3(\Gamma_1(4))$ is $\{E_3^{\chi,\mathbf 1,1},E_3^{\mathbf 1,\chi,1}\}$. A basis of $\mathcal M_4(\Gamma_1(4))$ is $\{E_4^{\mathbf 1,\mathbf 1,1},E_4^{\mathbf 1,\mathbf 1,2},E_4^{\mathbf 1,\mathbf 1,4}\}$. Here all three basis elements contribute to $\theta(\tau,8)$.

> [!hint]- Hint 1
> The two-variable theta has character $\chi_{-4}$ at level four. Its powers have the required weights.

> [!hint]- Hint 2
> Compare the first coefficients in the Eisenstein bases of dimensions one, two and three.

> [!hint]- Hint 3
> In part (d), reserve four coordinates. Can you force the remaining target for these squares to be at least $n/2$ and indivisible by four?

## Solution

> [!success]- Solution
> ### Approach
> Establish the theta transformation laws and compare the first coefficients in each Eisenstein basis. For larger even exponents, use the four-square formula to bound the full count from below.
>
> ### Proof
> **(a) The transformation law.** We use the Poisson transformation in §1.2 as an input.
>
> Write $\Theta(\tau)=\sum_{n\in\mathbb Z}q^{n^2}$, $F=\Theta^2$, so $\theta(\tau,s)=\Theta(\tau)^s$. Gaussian Poisson summation gives $\Theta(-1/(4\tau))=(-2i\tau)^{1/2}\Theta(\tau)$, with the analytic square root positive on the imaginary axis. Consequently, for $W\tau=-1/(4\tau)$, $F(W\tau)=-2i\tau F(\tau)$. Also $F(\tau+1)=F(\tau)$ directly from the series. Put $U=\begin{pmatrix}1&0\\4&1\end{pmatrix}$. Since $U=W T^{-1}W$ as fractional linear maps, applying these two identities gives
> $$
> F(U\tau)=(-2i)(W\tau-1)(-2i\tau)F(\tau)=(4\tau+1)F(\tau).
> $$
> Here $T=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ and $S=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. To see that $\Gamma(2)=\langle-I,T^2,ST^2S^{-1}\rangle$, use powers of the last two matrices to add even multiples of either row to the other. The first column has one odd and one even entry. While both are nonzero, reduce the larger absolute value to at most the smaller by choosing the nearest even multiple. Equality is impossible by parity. The column therefore reduces to $(\pm1,0)^{\mathsf T}$ by coprimality. The remaining matrix is a signed even power of $T$.
>
> Conjugation by $\begin{pmatrix}0&1/2\\-1&0\end{pmatrix}$ from Exercise 3.9.4 [S7, printed p. 108, PDF p. 122] sends $T^2,ST^2S^{-1}$ to $U^{-1},T$. Indeed it sends $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ to $\begin{pmatrix}d&-c/2\\-2b&a\end{pmatrix}$. It takes $\Gamma(2)$ into $\Gamma_0(4)$, and the same operation takes $\Gamma_0(4)$ back into $\Gamma(2)$. Thus $\Gamma_0(4)=\langle-I,T,U\rangle$. The matrices $T,U$ have diagonal entries $1$ modulo $4$, while multiplying by the central $-I$ changes them to $-1$ modulo $4$. Hence $\Gamma_1(4)=\langle T,U\rangle$.
>
> The displayed transformations give the weight-one law on $\Gamma_1(4)$. The series is holomorphic on $\mathcal H$ and at infinity. Each coefficient $r(n,2)$ is at most $(2\lfloor\sqrt n\rfloor+1)^2$ by counting points in a containing square. Rewriting the series in $q_4=e^{2\pi i\tau/4}$ inserts zeros and preserves polynomial growth. Proposition 1.2.4 therefore gives holomorphy at every cusp. Taking products gives every even $s$.
>
> **(b)** The curve for $\Gamma_1(4)$ has genus zero, two regular cusps and one irregular cusp at $1/2$. Since $-I\notin\Gamma_1(4)$ and $2>2g-2$, the weight-one criterion gives $\dim M_1=1$, $S_1=0$. The odd formula at weight three gives $\dim M_3=2$, $\dim S_3=0$. The even formula at weight four gives $\dim M_4=3$, $\dim S_4=0$. These are the three requested cases.
>
> **(c)** Put $\chi=\chi_{-4}$, equal to zero on even integers and $(-1)^{(d-1)/2}$ on odd integers $d$. Write $1$ for the character of conductor one. To compute the constants use $L(1-j,\chi)=-B_{j,\chi}/j$ [S7, §4.7, (4.29) and the evaluation just before (4.33), printed pp. 135, 137, PDF pp. 149, 151]. Its generating function is
> $$
> \sum_{j\ge0}B_{j,\chi}\frac{t^j}{j!}
> =\frac{t(e^t-e^{3t})}{e^{4t}-1}
> =-\frac{t}{2\cosh t}=-\frac t2+\frac{t^3}4+O(t^5).
> $$
> Hence $L(0,\chi)=1/2$ and $L(-2,\chi)=-1/2$. The weight-one series has constant $L(0,\chi)$ and coefficients $2\sum_{d\mid n}\chi(d)$. Thus the one-dimensional comparison of constants gives $\Theta^2=2E_1^{1,\chi}$, yielding $r(n,2)=4\sum_{d\mid n}\chi(d)$ for $n>0$.
>
> At weight three, set $A(n)=\sum_{d\mid n}\chi(n/d)d^2$, $B(n)=\sum_{d\mid n}\chi(d)d^2$. Theorems 4.5.1 and 4.5.2 give a basis consisting of the series with coefficients $2A(n)$ and $2B(n)$. Their constants are respectively zero and $L(-2,\chi)=-1/2$. Comparing constant and $q$ coefficients with $1+12q+\cdots$ gives
> $$
> \Theta^6=8E_3^{\chi,1}-2E_3^{1,\chi},\qquad
> \boxed{r(n,6)=16A(n)-4B(n).}
> $$
> The two basis vectors have independent constant and first coefficients, so the comparison determines the whole form. At weight four, rescale each form of the printed hint to constant one. The three independent forms $E_4(\tau),E_4(2\tau),E_4(4\tau)$ form a basis since their first nonconstant exponents are $1,2,4$. The coefficients of $q$ and $q^2$ in $\Theta^8$ are $16$ and $4\binom82=112$. Thus the coefficients $a,b,c$ of the three basis forms solve $240a=16$, $240(9a+b)=112$, $a+b+c=1$, giving
> $$
> \Theta^8=\frac{E_4(\tau)-2E_4(2\tau)+16E_4(4\tau)}{15}.
> $$
> Since $E_4=1+240\sum_{n\ge1}\sigma_3(n)q^n$,
> $$
> \boxed{r(n,8)=16\bigl(\sigma_3(n)-2\sigma_3(n/2)+16\sigma_3(n/4)\bigr)=16\sum_{d\mid n}(-1)^{n+d}d^3,}
> $$
> with nonintegral-argument divisor sums interpreted as zero. For odd $n$ all signs are positive. For even $n$ the signed sum is twice the contribution of even divisors minus the total, hence $16\sigma_3(n/2)-\sigma_3(n)$. This equals the first expression inside the parentheses since $\sigma_3(n)=9\sigma_3(n/2)-8\sigma_3(n/4)$, by summing powers of $8$ in the divisor sum. At $n=1$ the formulas give $4,12,16$, agreeing with choosing one coordinate $\pm1$.
>
> **(d) A lower bound from four squares.** Fix $k=s/2\ge5$ and write $\Theta^s=E+C$ with $E$ Eisenstein and $C$ cuspidal. The quoted estimate gives $a_n(C)=O_s(n^{k/2})$. We need a lower bound for $r(n,s)=a_n(E)+a_n(C)$.
>
> Reserve the last four coordinates, using the convolution in [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares|MF21]]. Let $h=s-4$ and take each of the first $h$ coordinates in the interval $|x_i|\le\sqrt{n/(2h)}$. When $4\nmid n$, require all $h$ coordinates to be even. When $4\mid n$, require $x_1$ to be odd and all the others even. Each prescribed parity allows at least a constant times $\sqrt n$ choices for fixed $h$ and large $n$. There are therefore $\gg_s n^{h/2}$ such ordered blocks.
>
> The remaining target $m=n-\sum_{i=1}^h x_i^2$ satisfies $m\ge n/2$. It is congruent to $n$ modulo $4$ in the first case and to $-1$ in the second. Hence $4\nmid m$ and the four-square formula in [[07 - Modular Forms/Exercises/Exercise MF87 - A Basis at Level Four and the Four Squares Series|MF87]] gives $r(m,4)=8\sigma_1(m)\ge8m$ [S7, §1.2, printed p. 19, PDF p. 34]. Distinct blocks yield disjoint sets of full representations. Consequently
> $$
> r(n,s)\gg_s n^{h/2+1}=n^{k-1},\qquad
> \frac{a_n(E)}{r(n,s)}
> =1-\frac{a_n(C)}{r(n,s)}=1+O_s(n^{1-k/2}).
> $$
> The exponent is negative. This proves the claimed relative asymptotic. The Eisenstein contribution is computable in the finite basis of Theorem 4.5.2.
>
> **Alternative proof of (d) using the singular series.** This argument imports the classical formula for the Eisenstein coefficients of the sum of $s$ squares, here with $s=2k\ge10$,
> $$
> a_n(E)=\frac{\pi^k}{\Gamma(k)}n^{k-1}\mathfrak S_s(n),\qquad
> \mathfrak S_s(n)=\sum_{q\ge1}q^{-s}\sum_{\substack{a\ (q)\\\gcd(a,q)=1}}e^{-2\pi ian/q}\left(\sum_{x\ (q)}e^{2\pi iax^2/q}\right)^s.
> $$
> Here $q$ is an integer modulus. For the inner sum $G(a,q)$ with $(a,q)=1$, expand $|G|^2$ and write one variable as $x+h$ and the other as $x$. Summing $e^{2\pi i(2ah)x/q}$ over $x$ leaves
> $$
> |G(a,q)|^2=q\sum_{\substack{h\bmod q\\q\mid2h}}e^{2\pi iah^2/q}.
> $$
> For odd $q$ only $h=0$ remains, so $|G|=\sqrt q$. For even $q$ the extra term at $h=q/2$ contributes the sign $(-1)^{aq/2}$, giving $|G|=0$ for $q\equiv2\pmod4$ and $|G|=\sqrt{2q}$ for $4\mid q$. Consequently the absolute sum of all terms after $q=1$ is at most
> $$
> \sum_{q\ge3}q^{1-k}+2^k\sum_{4\mid q}q^{1-k}
> \le\zeta(k-1)-1-2^{1-k}+2^{2-k}\zeta(k-1)<1\quad(k\ge5).
> $$
> For the last inequality use $\zeta(4)=\pi^4/90<1.083$, giving a bound below $0.156$ at $k=5$. All summands decrease with $k$. Pairing $a$ with $-a$ shows that the sum is real. Thus $\mathfrak S_s(n)$ is bounded below by a positive constant uniformly in $n$. It follows that
> $$
> \frac{a_n(C)}{a_n(E)}=O(n^{1-k/2})\longrightarrow0,\qquad \frac{a_n(E)}{r(n,s)}\longrightarrow1.
> $$
> See [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Twenty-four squares|the case of twenty-four squares]] for a concrete instance of the decomposition in part (d).

## Related Concepts

- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]]
- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]]
- [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]]
- [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein Series]]
- [[07 - Modular Forms/Concepts/Modular Forms Definition|Modular Forms Definition]]
- [[07 - Modular Forms/Concepts/L-functions|L-functions]]

## Related Exercises

- [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares|MF21]] — The block decomposition with $s-4$ and $4$ coordinates gives the lower bound in part (d).
- [[07 - Modular Forms/Exercises/Exercise MF87 - A Basis at Level Four and the Four Squares Series|MF87]] — At weight two the same basis comparison gives the four-square formula used in part (d).
- [[07 - Modular Forms/Exercises/Exercise MF113 - From Two Squares to Four by Ramanujan's Method|MF113]] — Ramanujan's identity converts the two-square divisor sum in part (c) into the four-square formula.
- [[07 - Modular Forms/Exercises/Exercise MF115 - The Goldbach Singular Series from Finite Fourier Sums|MF115]] — Finite Fourier sums also encode local conditions for prime pairs, where the summands differ from the quadratic Gauss sums in part (d).
- [[02 - Ring Theory/Exercises/Exercise R145 - When a Gaussian Prime Is Associate to Its Conjugate|R145]] — The Gaussian prime factorization distinguishes the three possible prime-index coefficients of the two-square series.
- [[02 - Ring Theory/Exercises/Exercise R186 - Which Norm Ellipse Represents a Split Prime|R186]] — Counting lattice points on each ellipse gives the coefficients by the same method as counting sums of two squares.
- [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums|MF112]] — The coefficient check in Part III exhibits the nonzero cusp contribution to twenty-four squares.

## Notes

- **Source and proof status.** The statement and Appendix A hints are transcribed from S7, printed pp. 142–143, 420, PDF pp. 156–157, replacing the abbreviated wording in the earlier note. The solution is independently derived.
- **Proof inputs for (d).** The first proof uses the four-square formula and the cusp coefficient bound. Only the alternative proof imports the identification of the Eisenstein coefficient with the singular series. The Gauss sum magnitudes are derived there directly.
- **Routing.** The main tools are modular forms and Fourier coefficient comparisons.
- **Learning status.** The status remains `not-started`.
- **Archive navigation.** [[00 - Home/Diamond-Shurman Modular Forms Exercise Archive|Diamond–Shurman Exercise Archive]].
