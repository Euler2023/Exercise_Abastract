---
title: Cyclic Vectors and Companion Matrices
aliases:
  - Cyclic Modules and Companion Matrices
  - Companion Matrix
  - Rational Canonical Form
topic: linear-algebra
tags:
  - concept
  - linear-algebra
  - cyclic-modules
  - companion-matrices
created: 2026-08-28
source: "Michael Artin, Algebra, 2nd ed., Ch. 14, §14.8, printed pp. 433–435, PDF pp. 445–447; Serge Lang, Algebra, rev. 3rd ed., Ch. XIV, §2, printed p. 557, PDF p. 572"
source_status: verified
status: not-started
---

# Cyclic Vectors and Companion Matrices

## Definition

Let $T:V\to V$ be a linear operator over a field $F$. A vector $v\in V$ is **cyclic** if

$$
V=\operatorname{span}_F\{v,Tv,T^2v,\ldots\}.
$$

Equivalently, after making $V$ an $F[t]$-module by $t\cdot w=T(w)$, the element $v$ generates $V$ as an $F[t]$-module.

## Companion Matrix

If

$$
f(t)=t^n+a_{n-1}t^{n-1}+\cdots+a_1t+a_0
$$

and $V\cong F[t]/(f)$, then $1,t,\ldots,t^{n-1}$ is an $F$-basis. Multiplication by $t$ has companion matrix

$$
C_f=
\begin{pmatrix}
0&0&\cdots&0&-a_0\\
1&0&\cdots&0&-a_1\\
0&1&\ddots&0&-a_2\\
\vdots&\ddots&\ddots&\vdots&\vdots\\
0&\cdots&0&1&-a_{n-1}
\end{pmatrix}.
$$

Its characteristic and minimal polynomials are both $f$.

## Rational Canonical Form

> [!info] Rational canonical form
> For $A\in M_n(F)$, $n\ge 1$, let $t$ act on $F^n$ by $t\cdot v=Av$. The **invariant factors** are the unique monic nonconstant polynomials $q_1\mid q_2\mid\cdots\mid q_r$ for which
> $$
> F^n\cong\bigoplus_{i=1}^r F[t]/(q_i)
> $$
> as $F[t]$-modules. The **rational canonical form** of $A$ is the block diagonal matrix $\operatorname{diag}(C_{q_1},\ldots,C_{q_r})$.

The [[04 - Linear Algebra and Modules/Concepts/Finitely Generated Modules#Structure Theorem|structure theorem for finitely generated modules over a PID]] applies because $F[t]$ is a Euclidean domain and an $F$-basis of $F^n$ also generates it over $F[t]$. A free summand would already have infinite dimension over $F$. On each summand, the basis $1,t,\ldots,t^{\deg q_i-1}$ gives the [[#Companion Matrix|companion matrix]] $C_{q_i}$. Concatenating these bases gives the displayed form. An invertible $F$-linear map $P$ from the module for $A$ to the module for $B$ respects multiplication by $t$ precisely when $PA=BP$, or $B=PAP^{-1}$. Thus the invariant factors classify similarity over $F$ without any splitting assumption.

For example, $I_2$ has two invariant factors $t-1,t-1$ because each coordinate line is a copy of $F[t]/(t-1)$. Its rational canonical form has two blocks of size one.

## Intuition and Key Properties

- A cyclic vector packages the whole operator into one orbit under repeated application of $T$.
- A finite-dimensional cyclic $F[t]$-module has the form $F[t]/(f)$ for one monic polynomial $f$.
- An operator is cyclic exactly when its [[#Rational Canonical Form|rational canonical form]] has one companion block.
- For a vector $v$ in an $n$-dimensional space, cyclicity can be tested by the nonvanishing of

$$
\det(v,Tv,\ldots,T^{n-1}v).
$$

## Example

For

$$
f(t)=t^3+3t+2,
$$

the companion matrix is

$$
\begin{pmatrix}0&0&-2\\1&0&-3\\0&1&0\end{pmatrix}.
$$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Canonical Forms|Matrix Representation — Canonical Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Finitely Generated Modules|Finitely Generated Modules]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

The equivalence between an $F[t]$-module and a linear operator, the cyclic quotient $F[t]/(f)$, and Artin's companion-matrix convention were checked against [S1, Ch. 14, §14.8, printed pp. 433–435, PDF pp. 445–447]. The determinant test and concise interpretation are independent expansions.

Lang gives the companion block and proves existence and uniqueness of the invariant factors from the module structure theorem [S2, Ch. XIV, §2, Theorem 2.1, printed p. 557, PDF p. 572]. The block description and identity-matrix example above are independent explanations.
