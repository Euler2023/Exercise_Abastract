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
source: "Michael Artin, Algebra, 2nd ed., Ch. 14, §14.8 and Ex. 8.2, printed pp. 433–435 and 440, PDF pp. 445–447 and 452; Serge Lang, Algebra, rev. 3rd ed., Ch. XIV, §2, printed pp. 558–559, PDF pp. 573–574; Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., Appendix A, Theorem A.5, printed p. 412, PDF p. 416"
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

## Intuition

Subtract the eigenvalue on a block. The remaining shift sends $e_j$ to $e_{j-1}$ for $j>1$ and kills $e_1$. A chain of length $n$ therefore contributes $\min(r,n)$ dimensions to the kernel of the $r$th power of this shift.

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
- The largest block size for $\lambda$ is the exponent of $t-\lambda$ in the minimal polynomial.
- A nilpotent operator with square zero has only blocks of sizes one and two.

For each eigenvalue $\lambda$, define $d_r=\dim\ker(T-\lambda I)^r$ for $r\ge0$. Blocks with other eigenvalues give invertible shifts. Thus $d_r-d_{r-1}$ counts the $\lambda$-blocks of size at least $r$. In particular $d_1$ counts all of them. The least power killing every $\lambda$-block is their maximum size, hence precisely the exponent in the minimal polynomial.

## Examples

### Example

Multiplication by $t$ on $F[t]/(t-\lambda)^3$ has one block $J_3(\lambda)$.

For a complex block $J_n(\lambda)=\lambda I+N$, the two summands commute and $N^n=0$. Its [[06 - Representation Theory/Concepts/Exponential Map#Computing Exponentials|exponential]] is $e^\lambda\sum_{j=0}^{n-1} N^j/j!$, so the nilpotent part contributes only a polynomial.

> [!warning] Source issue — repeated eigenvalues
> Lang’s Remark 1 claims that when the minimal polynomial splits with simple roots, the resulting diagonal matrix has “$n$ distinct elements on the diagonal” [S2, Ch. XIV, §2, printed p. 559, PDF p. 574]. Diagonalizability only forces each Jordan block to have size one. For example, $I_2$ has minimal polynomial $t-1$ and two equal diagonal entries.

## Theorems

> [!abstract] Theorem A.5 (Hall) — Generalized eigenspaces
> For $A\in M_n(\mathbb C)$, $\mathbb C^n$ is the [[04 - Linear Algebra and Modules/Concepts/Direct Sum|direct sum]] of the invariant generalized eigenspaces $W_\lambda=\bigcup_{k\ge1}\ker(A-\lambda I)^k$. There is a basis of generalized eigenvectors. On $W_\lambda$, $A=\lambda I+N_\lambda$ where $N_\lambda$ is nilpotent. [S10, printed p. 412, PDF p. 416]

**Independent deduction.** Group the Jordan blocks by eigenvalue. The shift on the $\lambda$-blocks has $n$th power zero, and on all other blocks $A-\lambda I$ is invertible. This proves the description and explains why [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms#Nilpotent and Global Boundaries|matrix logarithms]] can be constructed blockwise without choosing individual Jordan chains.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Canonical Forms|Matrix Representation — Canonical Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Cyclic Vectors and Companion Matrices|Cyclic Vectors and Companion Matrices]]
- [[04 - Linear Algebra and Modules/Concepts/Diagonalization|Diagonalization]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|Matrix Centralizers and Similarity]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms|Matrix Logarithms]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

The module–operator correspondence and the cyclic primary model were checked against [S1, Ch. 14, §14.8 and Ex. 8.2, printed pp. 433–435 and 440, PDF pp. 445–447 and 452]. Lang constructs a block in Theorem 2.4 and states the algebraically closed case in Corollary 2.5 [S2, Ch. XIV, §2, printed pp. 558–559, PDF pp. 573–574]. Lang puts the ones below the diagonal. Reversing the chain gives the convention above. The split-field argument and counterexample here are independent. The module structure theorem and Cayley–Hamilton are imported inputs. Hall states Theorem A.5 in Appendix A. The kernel counts and deduction from Jordan blocks are independent.
