---
title: Exponential Map
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
created: 2026-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 5, §5.4, and Ch. 9, §9.5, printed pp. 145–150 and 272–275, PDF pp. 157–162 and 284–287. Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., §§3.5, 3.8, 4.1, 5.3–5.6 and 11.2, printed pp. 60, 70–72, 79, 113–119, 316, PDF pp. 72, 82–84, 90, 123–129, 321"
source_status: partially-verified
status: not-started
---

# Exponential Map

## Definition

> [!info] Definition (Matrix Exponential)
> For a real or complex square matrix $X$, the **matrix exponential** is the sum
> $$
> e^X = \exp(X) = \sum_{k=0}^{\infty} \frac{X^k}{k!} = I + X + \frac{X^2}{2!} + \frac{X^3}{3!} + \cdots
> $$

In any [[04 - Linear Algebra and Modules/Concepts/Hilbert-Schmidt Norm|submultiplicative matrix norm]] the tail from $k=1$ is bounded termwise by $\|X\|^k/k!$. This gives absolute convergence and uniform convergence on bounded sets.

## Intuition

The curve $A(t)=e^{tX}$ solves $A'=XA$, $A(0)=I$ by differentiation of the series. Multiplying any other solution on the left by $e^{-tX}$ gives a constant, proving uniqueness. The tangent matrix determines the whole flow, although the value at $t=1$ need not determine its tangent.

## The Lie Group-Lie Algebra Connection

> [!info] Definition (General Exponential Map)
> For a [[06 - Representation Theory/Concepts/Lie Groups|Lie group]] $G$ with [[06 - Representation Theory/Concepts/Lie Algebras|Lie algebra]] $\mathfrak{g}$, the map
> $$
> \exp: \mathfrak{g} \to G
> $$
> is defined by $\exp(X) = \gamma(1)$ where $\gamma$ is the unique one-parameter subgroup with $\gamma'(0) = X$.

For matrix Lie groups, this coincides with the matrix exponential.

## Key Properties

### Algebraic Properties

| Property | Formula |
|----------|---------|
| $\exp(0)$ | $= I$ (identity) |
| $\exp(tX)$ | One-parameter subgroup |
| $\frac{d}{dt}\exp(tX)\big\vert_{t=0}$ | $= X$ |
| $\exp(X)^{-1}$ | $= \exp(-X)$ |
| $\exp((s+t)X)$ | $= \exp(sX)\exp(tX)$ |

### When Does $e^X e^Y = e^{X+Y}$?

> [!warning] Commutativity suffices, but the converse can fail
> If $[X,Y]=0$, the binomial theorem applied to the absolutely convergent series gives $e^Xe^Y=e^{X+Y}$.
>
> For a counterexample to the converse, take $P=\operatorname{diag}(1,0)$ and $Q=P+E_{12}$, where $E_{12}$ is the upper off-diagonal matrix unit. Each of $P,Q,P+Q$ has two distinct integer eigenvalues, hence is diagonalizable. With $X=2\pi iP$ and $Y=2\pi iQ$ this gives $e^X=e^Y=e^{X+Y}=I$, although $[X,Y]=-4\pi^2 E_{12}\ne0$.

### Baker-Campbell-Hausdorff Formula

> [!abstract] Theorem 5.3 (Hall, §5.3) — Baker–Campbell–Hausdorff
> For $X,Y\in M_n(\mathbb C)$ of sufficiently small norm, take the [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms|matrix logarithm]] defined near $I$. Write $\operatorname{ad}_X(A)=[X,A]=XA-AX$ and $g(z)=\log(z)/(1-z^{-1})$, extended by $g(1)=1$. Then
> $$
> \log(e^Xe^Y)=X+\int_0^1 g\big(e^{\operatorname{ad}_X}e^{t\operatorname{ad}_Y}\big)(Y)\,dt.
> $$
> The Taylor series for $g$ at $1$ acts on operators near the identity. The smallness condition keeps both series in their domains for the entire path [S10, printed pp. 113–114, PDF pp. 123–124, (5.8)].

Hall proves the integral formula by differentiating $e^{Z(t)}=e^Xe^{tY}$ for $Z(t)=\log(e^Xe^{tY})$ and solving for $Z'(t)$ using the [[#Differential|differential of the exponential]] [S10, §5.5, printed pp. 117–118, PDF pp. 127–128]. The expansion through total degree three is
$$
\log(e^Xe^Y)=X+Y+\tfrac12[X,Y]
+\tfrac1{12}[X,[X,Y]]-\tfrac1{12}[Y,[X,Y]]+O((\|X\|+\|Y\|)^4).
$$
Hall derives these terms in §5.6 [S10, printed pp. 118–119, PDF pp. 128–129]. For strictly upper triangular $n\times n$ matrices the full BCH series terminates in degree at most $n-1$. In particular, the cubic truncation suffices for $n\le4$. Each nonzero product of $k$ factors must advance at least $k$ columns, so all words of length $n$ vanish. Scaling both matrices by $t$ turns the logarithm and the full BCH series into polynomials that agree near $t=0$, hence also at $t=1$.

## Examples

> [!example] Example 1: Diagonal Matrices
> $$
> \exp\begin{pmatrix} a & 0 \\ 0 & b \end{pmatrix} = \begin{pmatrix} e^a & 0 \\ 0 & e^b \end{pmatrix}
> $$

> [!example] Example 2: Nilpotent Matrix
> For $N$ nilpotent ($N^k = 0$ for some $k$), the series terminates:
> $$
> \exp\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
> $$

> [!example] Example 3: Rotations ($\mathfrak{so}_2 \to \text{SO}(2)$)
> $$
> X = \begin{pmatrix} 0 & -\theta \\ \theta & 0 \end{pmatrix} \implies e^X = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
> $$

> [!example] Example 4: $\mathfrak{sl}_2$ Elements
> For $h = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$:
> $$
> e^{th} = \begin{pmatrix} e^t & 0 \\ 0 & e^{-t} \end{pmatrix}
> $$

> [!example] Example 5: $\mathfrak{su}_2 \to \text{SU}(2)$
> For a unit vector $\vec n\in\mathbb R^3$ and the Pauli matrices $\vec\sigma$, let $X=i\theta\,\vec n\cdot\vec\sigma$ with $\theta\in\mathbb R$. Then
> $$
> e^X = \cos\theta \cdot I + i\sin\theta \cdot \vec{n} \cdot \vec{\sigma}
> $$

## Theorems

The derivative at zero explains the local chart. Whether one chart reaches a given group element is a global question, as rotations and real traceless logarithms illustrate.

## Surjectivity

> [!abstract] Corollary 3.47 (Hall, §3.8)
> Every element of a connected matrix Lie group is a finite product of exponentials of its Lie algebra elements [S10, printed pp. 71–72, PDF pp. 83–84].

**Independent proof.** The subgroup generated by the image contains an identity neighborhood by [[#Local Diffeomorphism]]. It is open by translation and closed because the other cosets are open. Connectedness gives the whole group. The argument applies to abstract Lie groups with the same local chart theorem. One exponential need not suffice.

### Examples of Non-Surjectivity

> [!example] $\text{SL}_2(\mathbb{R})$
> The matrix $\begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$ has no real traceless logarithm. The eigenvalues of a real traceless $2\times2$ logarithm must be opposite and exponentiate to $-1$. They are distinct odd multiples of $\pi i$, so the logarithm would be diagonalizable over $\mathbb C$ and exponentiate to $-I$. See [[04 - Linear Algebra and Modules/Exercises/Exercise LA691 - Image of the Exponential Map for SL2R|LA691]] for the whole image.

### Compact Connected Groups

> [!abstract] Corollary 11.10 (Hall, §11.2) — Surjectivity
> If $K$ is a connected compact matrix Lie group, the exponential map $\exp:\mathfrak k\to K$ is surjective [S10, printed p. 316, PDF p. 321].

**Hall's proof.** Given $x\in K$, the [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|torus theorem]] puts $x$ in a maximal torus $T$. In coordinates on $(S^1)^r$ write $x=(e^{i\theta_1},\ldots,e^{i\theta_r})$. The vector $(i\theta_1,\ldots,i\theta_r)$ corresponds to a logarithm in $\mathfrak t\subseteq\mathfrak k$. The torus and ambient exponentials agree there, since they give the same one-parameter subgroups. The same argument works for abstract compact connected Lie groups given the corresponding torus theorem.

## Local Diffeomorphism

> [!abstract] Theorem
> The exponential map is a **local diffeomorphism** near $0 \in \mathfrak{g}$:
> $$
> \exp: U \xrightarrow{\sim} V
> $$
> for some neighborhoods $U \ni 0$ in $\mathfrak{g}$ and $V \ni e$ in $G$.

**Proof.** The derivative at zero is the identity, since $\exp(tX)=I+tX+O(t^2)$. Apply the smooth inverse function theorem. In the matrix case Corollary 3.44 supplies the chart with inverse given by the local logarithm [S10, §3.8, printed p. 70, PDF p. 82]. Convergence of that series alone does not ensure membership in a particular Lie algebra, as [[04 - Linear Algebra and Modules/Exercises/Exercise LA682 - A Convergent Matrix Logarithm Outside the Lie Algebra|LA682]] illustrates.

## Differential

> [!abstract] Theorem 5.4 (Hall, §5.4) — Derivative of Exponential
> For $X,Y\in M_n(\mathbb C)$ let $F(z)=(1-e^{-z})/z$ with $F(0)=1$. Then
> $$
> (d\exp)_X(Y)=\left.\frac{d}{dt}e^{X+tY}\right|_{t=0}
> =e^X F(\operatorname{ad}_X)(Y),\qquad
> F(A)=\sum_{k=0}^{\infty}\frac{(-1)^k A^k}{(k+1)!}.
> $$
> Along a smooth matrix path $X(t)$, substitute $X(t)$ for $X$ and $X'(t)$ for $Y$ [S10, printed pp. 114–115, PDF pp. 124–125, (5.10)–(5.11)].

Hall proves the formula using the product rule and a Riemann sum [S10, printed pp. 115–116, PDF pp. 125–126]. The series makes sense even when $A$ is singular. **Left translation** by $e^{-X}$ identifies the tangent vector at $e^X$ with $F(\operatorname{ad}_X)(Y)$ at the identity. The factor $e^X$ matters even in the scalar case, where $(d\exp)_x(y)=e^xy$ and the translated derivative is $y$.

For a noncommuting example take $X=\operatorname{diag}(\pi i,-\pi i)$ and $Y=E_{12}$. Then $[X,Y]=2\pi iY$, so $F(\operatorname{ad}_X)(Y)=F(2\pi i)Y=0$. In contrast, at $X=0$ every direction survives because $F(0)=1$.

More generally, triangularizing $\operatorname{ad}_X$ over $\mathbb C$ makes the diagonal of $F(\operatorname{ad}_X)$ equal to $F$ of its diagonal entries. Thus the derivative is invertible exactly when the spectrum of $\operatorname{ad}_X$ misses $2\pi i(\mathbb Z\setminus\{0\})$. For real Lie algebras take the spectrum after complexification.

## Connection to Representations

> [!abstract] Proposition 4.4 (Hall, §4.1), exponential identity
> If $\rho:G\to\operatorname{GL}(V)$ is a finite-dimensional real or complex representation of a matrix Lie group [S10, printed p. 79, PDF p. 90], then
> $$
> d\rho: \mathfrak{g} \to \mathfrak{gl}(V)
> $$
> is a representation of the Lie algebra satisfying
> $$
> \rho(\exp(X)) = e^{d\rho(X)}
> $$

This follows from Theorem 3.28 applied to $\rho$ [S10, §3.5, printed p. 60, PDF p. 72]. For connected $G$ the product theorem then determines $\rho$ uniquely. The converse requires checking [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|integration and periods]].

## Computing Exponentials

### Method 1: Diagonalization
If $X = PDP^{-1}$ with $D$ diagonal:
$$
e^X = P e^D P^{-1}
$$

### Method 2: Jordan Form
For a [[04 - Linear Algebra and Modules/Concepts/Jordan Canonical Form|Jordan block]] $J_\lambda=\lambda I+N$ of size $n$ with ones on the superdiagonal, the scalar part commutes with $N$ and $N^n=0$. Thus
$$
e^{J_\lambda}=e^\lambda\sum_{j=0}^{n-1}\frac{N^j}{j!},\qquad
(e^{J_\lambda})_{rs}=
\begin{cases}e^\lambda/(s-r)!&s\ge r,\\0&s<r.\end{cases}
$$

### Method 3: Cayley-Hamilton
By Cayley–Hamilton every partial sum of the exponential series lies in the span of $I,X,\ldots,X^{n-1}$. This finite-dimensional subspace is closed, so the limit belongs to it as well. For instance if $\operatorname{tr}X=0$ in size two, then $X^2=-\det(X)I$. Writing $d^2=-\det X$ and grouping the absolutely convergent series into even and odd powers gives
$$
e^X=\cosh(d)I+\frac{\sinh(d)}{d}X,
$$
where the quotient is $1$ at $d=0$. Both coefficients are unchanged by $d\mapsto-d$. See [[04 - Linear Algebra and Modules/Exercises/Exercise LA673 - A Trace Zero Formula for Two by Two Exponentials|LA673]].

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Diagonalization|Diagonalization]] reduces a matrix exponential to scalar exponentials when an eigenbasis exists.
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]] explains why conjugating by the exponential of $X$ acts by the exponential of the bracket operator.
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]] uses BCH to construct local homomorphisms.
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]] explains how an invertible differential yields sheets when the target group is connected.
- [[04 - Linear Algebra and Modules/Concepts/Hilbert-Schmidt Norm|Hilbert-Schmidt Norm]] supplies the estimates for the matrix series.
- [[04 - Linear Algebra and Modules/Concepts/Jordan Canonical Form|Jordan Canonical Form]] reduces evaluation to individual blocks.
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms|Matrix Logarithms]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Canonical Forms|Matrix Representation — Canonical Forms]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Hall proves Theorems 5.3 and 5.4 in §§5.5 and 5.4, respectively, and derives the cubic expansion in §5.6. The counterexample to the converse, the triangular truncation argument and the examples of the differential are independent calculations. The two-dimensional Cayley–Hamilton formula follows directly by summation. Corollary 11.10 uses Theorem 11.9 in the matrix setting. The abstract torus theorem remains an external input. The remaining sections retain their earlier partial verification against Artin.
