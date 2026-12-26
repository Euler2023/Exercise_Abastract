---
title: Exponential Map
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
created: 2026-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 5, §5.4, and Ch. 9, §9.5, printed pp. 145–150 and 272–275, PDF pp. 157–162 and 284–287. Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., Ch. 5, §§5.3–5.6, printed pp. 113–119, PDF pp. 123–129, and §11.2, Corollary 11.10, printed p. 316, PDF p. 321"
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

This series always converges for any matrix $X$.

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

## Surjectivity

> [!abstract] Theorem
> For a **connected** Lie group $G$:
> - Every $g \in G$ can be written as $g = \exp(X_1) \cdots \exp(X_k)$
> - The exponential map is **not** always surjective onto $G$

### Examples of Non-Surjectivity

> [!example] $\text{SL}_2(\mathbb{R})$
> The matrix $\begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$ is NOT in the image of $\exp$.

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

## Connection to Representations

> [!abstract] Theorem
> If $\rho: G \to \text{GL}(V)$ is a representation of Lie group $G$, then:
> $$
> d\rho: \mathfrak{g} \to \mathfrak{gl}(V)
> $$
> is a representation of the Lie algebra, and:
> $$
> \rho(\exp(X)) = e^{d\rho(X)}
> $$

This allows us to study Lie group representations via Lie algebra representations.

## Computing Exponentials

### Method 1: Diagonalization
If $X = PDP^{-1}$ with $D$ diagonal:
$$
e^X = P e^D P^{-1}
$$

### Method 2: Jordan Form
For Jordan block $J_\lambda$ of size $n$:
$$
e^{J_\lambda} = e^\lambda \begin{pmatrix} 1 & 1 & \frac{1}{2!} & \cdots \\ 0 & 1 & 1 & \cdots \\ \vdots & & \ddots & \end{pmatrix}
$$

### Method 3: Cayley-Hamilton
Use $X^n = c_0 I + c_1 X + \cdots + c_{n-1} X^{n-1}$ to reduce infinite series.

## Related Concepts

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
```

## Source and Proof Status

Hall proves Theorems 5.3 and 5.4 in §§5.5 and 5.4, respectively, and derives the cubic expansion in §5.6. The counterexample to the converse, the triangular truncation argument and the examples of the differential are independent calculations. Corollary 11.10 uses Theorem 11.9 in the matrix setting. The abstract torus theorem remains an external input. The remaining sections retain their earlier partial verification against Artin.
