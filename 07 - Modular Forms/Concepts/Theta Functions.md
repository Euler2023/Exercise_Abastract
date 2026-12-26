---
title: Theta Functions
topic: modular-forms
tags:
  - concept
  - definition
  - modular-forms
created: 2026-01-19
source: "G. H. Hardy, Ramanujan (Cambridge, 1940), IX §§9.1–9.2, printed pp. 132–135, PDF pp. 137–140, §§9.16–9.17, printed pp. 153–155, PDF pp. 158–160, and XII §12.2, printed pp. 212–213, PDF pp. 217–218. Serge Lang, Algebraic Number Theory, 2nd ed., Ch. XIII, §§1–3, printed pp. 249–253, 257, PDF pp. 252–256, 260; Jürgen Neukirch, Algebraic Number Theory, Ch. VII, §§1–3, printed pp. 422–434, 443–452, PDF pp. 441–453, 462–471"
source_status: partially-verified
status: not-started
---

# Theta Functions

## Definition

Let $\operatorname{Im}\tau>0$. Use $q=e^{\pi i\tau}$, with $q^\alpha=e^{\pi i\alpha\tau}$ for rational $\alpha$. The **Jacobi theta constant** is
$$
\theta(\tau)=\theta_3(0,\tau)=\sum_{n\in\mathbb Z} q^{n^2}=1+2q+2q^4+2q^9+\cdots.
$$
For a positive definite integral [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|quadratic form]] $Q$ on a lattice $L$, the analogous series in this convention is $\theta_Q(\tau)=\sum_{v\in L}q^{Q(v)}$. The convention in the lattice note uses $q^2=e^{2\pi i\tau}$, so it evaluates our $\theta_Q$ at $2\tau$.

## Intuition

Why introduce a second variable when only the squares matter? The terms $n$ and $-n$ have equal weight $q^{n^2}$. Giving them factors $w^n,w^{-n}$ keeps the two indices distinguishable. At $w=e^{i\theta}$ they combine into $2\cos(n\theta)$. This is how Hardy separates the odd and even harmonics in the [[07 - Modular Forms/Concepts/Rogers-Ramanujan Identities#How the cosine substitutions prove both identities|proof of the two Rogers–Ramanujan identities]].

## Key Properties

### Jacobi's Four Theta Functions

For $z\in\mathbb C$ the four functions have the following series.

$$
\theta_1(z,\tau)=-i\sum_{n\in\mathbb Z}(-1)^n q^{(n+1/2)^2}e^{2\pi i(n+1/2)z},
$$

$$
\theta_2(z,\tau)=\sum_{n\in\mathbb Z}q^{(n+1/2)^2}e^{2\pi i(n+1/2)z},
$$

$$
\theta_3(z,\tau)=\sum_{n\in\mathbb Z}q^{n^2}e^{2\pi inz},
$$

$$
\theta_4(z,\tau)=\sum_{n\in\mathbb Z}(-1)^nq^{n^2}e^{2\pi inz}.
$$

They converge locally uniformly in $(z,\tau)$ since the Gaussian decay dominates any fixed exponential in $|n|$. The involution $n\mapsto-n-1$ gives $\theta_1(0,\tau)=0$. A definition using only that constant would lose the odd function of $z$.

### Ramanujan's notation

Hardy, XII §12.2 [printed p. 213, PDF p. 218], calls $\sum_{n\in\mathbb Z}q^{n^2}w^n$ by the name $\rho(w,q)$. His multiplicative argument is denoted here by $w=e^{2\pi iz}$ to distinguish it from the additive argument $z$. Then
$$
\rho(w,q)=\theta_3(z,\tau)=f(qw,q/w)=J(-qw;q^2).
$$
The last two functions are defined in [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi Triple Product]]. In particular $\phi(q)=\theta_3(0,\tau)$, $\phi(-q)=\theta_4(0,\tau)$ and $\theta_2(0,\tau)=2q^{1/4}\psi(q^2)$. For the last identity, pair $n$ with $-n-1$ and use $(n+1/2)^2=n(n+1)+1/4$.

## Examples

- In $\theta(\tau)^2=1+4q+4q^2+4q^4+8q^5+\cdots$, the eight signed ordered pairs at degree five are obtained from $(1,2)$ by signs and permutation.
- In $\theta(\tau)^4$ the coefficient of $q^2$ is $\binom42 2^2=24$, from choosing the two coordinates equal to $\pm1$.
- The $E_8$ root lattice with $Q(v)=(v,v)/2$ has theta series $E_4(\tau)$ in the $e^{2\pi i\tau}$ convention. This classical example uses the even unimodular lattice theorem and the dimension-one result for weight four as external inputs.

## Theorems

### Jacobi Triple Product

> [!abstract] Jacobi's factorization in symmetric coordinates (Hardy, XII §12.2, unnumbered)
> For $0<|q|<1$ and $w\ne0$,
> $$
> \sum_{n\in\mathbb Z} w^n q^{n^2}
> =\prod_{n\ge1}(1-q^{2n})(1+wq^{2n-1})(1+w^{-1}q^{2n-1}).
> $$
> [Printed pp. 212–213, PDF pp. 217–218.]

**Derivation.** In [[07 - Modular Forms/Concepts/Jacobi Triple Product#Where does the third product come from|the factorization for $J$]], put $Q=q^2$ and substitute $-qw$ for the Laurent variable. The signs cancel and $n+n(n-1)=n^2$. At $w=1$ each factor is nonzero, and the sum of deviations from $1$ converges absolutely, so $\theta(\tau)\ne0$.

### Relation to Eta Function

> [!abstract] Proposition (independent consequence of the triple product)
> With the [[07 - Modular Forms/Concepts/Eta Function|Dedekind eta function]] $\eta(\tau)=q^{1/12}E(q^2)$ and $E(t)=\prod_{n\ge1}(1-t^n)$,
> $$
> \begin{aligned}
> \theta_2(0,\tau)&=2\eta(2\tau)^2/\eta(\tau),\\
> \theta_3(0,\tau)&=\eta(\tau)^5/\bigl(\eta(\tau/2)^2\eta(2\tau)^2\bigr),\\
> \theta_4(0,\tau)&=\eta(\tau/2)^2/\eta(\tau).
> \end{aligned}
> $$

**Proof.** Gauss's identity gives $\psi(q^2)=E(q^4)^2/E(q^2)$. At $w=1$ the odd product $\prod_{j\ \mathrm{odd},\,j>0}(1+q^j)$ equals $E(q^2)^2/(E(q)E(q^4))$ by factoring $1-q^{2j}$. At $w=-1$ its counterpart is $E(q)/E(q^2)$. Squaring each odd product and multiplying by $E(q^2)$ gives the last two formulas after inserting the leading powers of $\eta$.

### Modular Properties

> [!abstract] Theta inversion and translation
> For $\operatorname{Im}\tau>0$,
> $$
> \theta(-1/\tau)=\sqrt{-i\tau}\,\theta(\tau),\qquad
> \theta(\tau+2)=\theta(\tau),
> $$
> with the holomorphic square root positive on the positive imaginary $\tau$-axis.

**Proof.** Lang applies Poisson summation to the Gaussian to obtain the unnumbered real-variable formula $\theta(i/y)=\sqrt y\,\theta(iy)$ for $y>0$ [S3, XIII §1, printed pp. 249–250, PDF pp. 252–253]. The identity theorem extends it to the upper half-plane. Translation by two fixes every term. These transformations describe weight $1/2$ with a theta multiplier. Translation by one changes $\theta_3(0,\tau)$ to $\theta_4(0,\tau)$.

### Applications to Number Theory

Write $r_k(n)$ for the number of ordered integer $k$-tuples of squared norm $n$, including signs and zero coordinates. In the variable $x$ of Hardy IX, put $\vartheta(x)=\sum_{m\in\mathbb Z}x^{m^2}$. Then $\theta(\tau)=\vartheta(q)$ for $q=e^{\pi i\tau}$. The coefficient of $x^n$ in $\vartheta(x)^k$ is $r_k(n)$, so $r_{i+j}=r_i*_+r_j$ by [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|additive convolution]]. This is the block split in [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares|MF21]]. In particular $r_k(0)=1$.

#### Sums of Squares

> [!abstract] Jacobi's four-square formula (Hardy IX §9.1, (9.1.2)–(9.1.3), printed p. 132, PDF p. 137)
> For $n\ge1$, $r_4(n)=8\sum_{d\mid n,\,4\nmid d}d$, where $d>0$.

Since $d=1$ contributes, every positive integer is a sum of four squares (Lagrange). For $n=2$ the formula gives $8(1+2)=24$, agreeing with the count above.

See [[07 - Modular Forms/Exercises/Exercise MF113 - From Two Squares to Four by Ramanujan's Method#Solution|MF113]] for Ramanujan's deduction by squaring a trigonometric series and [[07 - Modular Forms/Exercises/Exercise MF87 - A Basis at Level Four and the Four Squares Series#Solution|MF87]] for the modular comparison.

For an ordinary partition interpretation, put $B(x)=\prod_{4\nmid m,\,m\ge1}(1-x^m)^{-1}$. Then $(\vartheta(x)^4-1)/8=xB'(x)/B(x)$, since logarithmic differentiation contributes $mx^m/(1-x^m)$ per allowed part. See [[07 - Modular Forms/Concepts/Partition Function#Partitions with no part divisible by four|the coefficient recurrence]].

#### Two Squares

> [!abstract] Jacobi's two-square formula (Hardy IX §9.1, (9.1.1), printed p. 132, PDF p. 137)
> For $n\ge1$, $r_2(n)=4\sum_{d\mid n}\chi_{-4}(d)=4(d_1(n)-d_3(n))$, where $d_i(n)$ counts positive divisors congruent to $i$ modulo four. The character is zero on even numbers and is $1,-1$ on the classes $1,3$, respectively.

The identity $\vartheta(x)^2=1+4\sum_{d\ge1}\chi_{-4}(d)x^d/(1-x^d)$ in [Hardy IX §9.2, (9.2.2), printed p. 133, PDF p. 138](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=138) gives this sum on expanding the denominators. [[07 - Modular Forms/Exercises/Exercise MF113 - From Two Squares to Four by Ramanujan's Method#Solution|MF113, Part I]] proves the divisor formula independently by counting Gaussian norms, and [[07 - Modular Forms/Exercises/Exercise MF94 - Theta Series and Sums of Two Six and Eight Squares#Solution|MF94(c)]] gives another route.

#### Twenty-four squares

The first coefficient of $\vartheta(x)^{24}$ is $48$. The singular series contributes just $16/691$. In [Hardy IX §§9.16–9.17, printed pp. 153–155, PDF pp. 158–160](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=158) the remaining $33152/691$ comes from $-33152D(-x)/691$, with $D(x)=x\prod_{m\ge1}(1-x^m)^{24}$. Since $x=e^{\pi i\tau}$ here, $D(-x)=\Delta((\tau+1)/2)$ and $D(x^2)=\Delta(\tau)$. See [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Twenty-four squares|the full formula and modular proof]] and [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums#Solution|MF112, Part III]] for the independent coefficient check.

### Theta Functions and Quadratic Forms

In the arithmetic convention $\Theta_L(\tau)=\sum_{v\in L}e^{2\pi i\tau Q(v)}$, let $B$ be the positive definite integral Gram matrix of the polar form of $Q$ with even diagonal. Define the level $N$ as the least positive integer with $NB^{-1}$ integral with even diagonal. The classical theta modularity theorem for even rank $n$ gives a [[07 - Modular Forms/Concepts/Modular Forms Definition|modular form]] of weight $n/2$ on $\Gamma_0(N)$ with the discriminant character. Odd rank needs a half-integral weight multiplier. See [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Modularity|the lattice conventions]] for the scope of this external input.

## Related Concepts

- [[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]] gives the block identity for any number of factors.
- [[07 - Modular Forms/Concepts/Discriminant Function|Discriminant Function]] supplies both correction terms in the twenty-fourth power.

- [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi Triple Product]] converts the general theta series into products.
- [[07 - Modular Forms/Concepts/Rogers-Ramanujan Identities|Rogers-Ramanujan Identities]] uses the two parities of the Fourier expansion.
- [[07 - Modular Forms/Concepts/Modular Forms Definition|Modular Forms Definition]]
- [[07 - Modular Forms/Concepts/Eta Function|Eta Function]]
- [[07 - Modular Forms/Concepts/Partition Function|Partition Function]]
- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

Hardy supplies the notation and factorization in XII §12.2 [printed pp. 212–213, PDF pp. 217–218] and the cosine specialization in VI §6.13 [printed p. 96, PDF p. 101]. The four series fix our conventions. The eta ratios are derived above. Lang's real-variable inversion was checked in XIII §1. The broader Lang and Neukirch references in the metadata concern lattice theory. The representation counts follow Hardy IX §§9.1–9.2 and 9.16–9.17, with independent proofs linked above. The general level theorem and the $E_8$ example remain external inputs.
