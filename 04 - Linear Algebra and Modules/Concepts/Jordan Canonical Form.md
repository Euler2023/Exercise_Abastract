---
title: Jordan Canonical Form
aliases:
  - Jordan Form
  - Jordan Blocks
topic: linear-algebra
tags:
  - concept
  - linear-algebra
  - jordan-form
  - linear-operators
created: 2026-08-28
source: "Michael Artin, Algebra, 2nd ed., Ch. 14, §14.8 and Ex. 8.2, printed pp. 433–435 and 440, PDF pp. 445–447 and 452; Serge Lang, Algebra, rev. 3rd ed., Ch. XIV, §2, printed pp. 558–559, PDF pp. 573–574"
source_status: verified
status: not-started
---

# Jordan Canonical Form

## Definition

A Jordan block of size $n$ with eigenvalue $\lambda$ is

$$
J_n(\lambda)=
\begin{pmatrix}
\lambda&1&0&\cdots&0\\
0&\lambda&1&\ddots&\vdots\\
\vdots&\ddots&\ddots&\ddots&0\\
0&\cdots&0&\lambda&1\\
0&\cdots&\cdots&0&\lambda
\end{pmatrix}.
$$

A square matrix over $F$ admits a **Jordan canonical form** over $F$ exactly when its [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors#Characteristic Polynomial|characteristic polynomial]] splits into linear factors over $F$. This always holds over an algebraically closed field.

Indeed, a Jordan matrix is triangular, so its characteristic polynomial splits. Conversely, if the characteristic polynomial splits, the [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity#Minimal Polynomial|minimal polynomial]] also splits since it divides the characteristic polynomial by Cayley–Hamilton and polynomial division. The elementary-divisor form of the [[04 - Linear Algebra and Modules/Concepts/Finitely Generated Modules#Structure Theorem|module structure theorem]] then gives the cyclic summands below. Their elementary divisors determine the blocks up to order.

## Module Interpretation

Under the correspondence $t\cdot v=T(v)$, the block $J_n(\lambda)$ corresponds to the cyclic primary module

$$
F[t]/(t-\lambda)^n.
$$

The ordered basis

$$
(t-\lambda)^{n-1},(t-\lambda)^{n-2},\ldots,1
$$

is a Jordan chain. Thus block size records the exponent of a primary cyclic summand.

## Key Properties

- A block is diagonal exactly when its size is one.
- The number of Jordan blocks for $\lambda$ is $\dim\ker(T-\lambda I)$.
- The largest block size is the exponent of $t-\lambda$ in the minimal polynomial.
- A nilpotent operator with square zero has only blocks of sizes one and two.

## Example

Multiplication by $t$ on $F[t]/(t-\lambda)^3$ has one block $J_3(\lambda)$.

> [!warning] Source issue — repeated eigenvalues
> Lang’s Remark 1 claims that when the minimal polynomial splits with simple roots, the resulting diagonal matrix has “$n$ distinct elements on the diagonal” [S2, Ch. XIV, §2, printed p. 559, PDF p. 574]. Diagonalizability only forces each Jordan block to have size one. For example, $I_2$ has minimal polynomial $t-1$ and two equal diagonal entries.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Canonical Forms|Matrix Representation — Canonical Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Cyclic Vectors and Companion Matrices|Cyclic Vectors and Companion Matrices]]
- [[04 - Linear Algebra and Modules/Concepts/Diagonalization|Diagonalization]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

The module–operator correspondence and the cyclic primary model were checked against [S1, Ch. 14, §14.8 and Ex. 8.2, printed pp. 433–435 and 440, PDF pp. 445–447 and 452]. Lang constructs a block in Theorem 2.4 and states the algebraically closed case in Corollary 2.5 [S2, Ch. XIV, §2, printed pp. 558–559, PDF pp. 573–574]. Lang puts the ones below the diagonal. Reversing the chain gives the convention above. The split-field argument and counterexample here are independent. The module structure theorem, Cayley–Hamilton theorem, and kernel and minimal-polynomial properties are used without proof here.
