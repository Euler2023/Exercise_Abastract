---
title: sl₂ Representations
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
created: 2026-01-19
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., Example 4.10, printed p. 82, PDF p. 93; Theorems 4.32 and 4.34, printed pp. 96–100, PDF pp. 107–111; Theorem 5.6, printed p. 119, PDF p. 129; Theorem C.1, printed p. 428, PDF p. 430"
source_status: partially-verified
status: not-started
---

# sl₂ Representations

## Definition

### The Lie Algebra $\mathfrak{sl}_2$

> [!info] Definition
> $\mathfrak{sl}_2(\mathbb{C})$ is the [[06 - Representation Theory/Concepts/Lie Algebras|Lie algebra]] of $2 \times 2$ traceless complex matrices.
>
> **Standard basis**:
> $$
> e = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad f = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}, \quad h = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
> $$
>
> **Bracket relations**:
> $$
> [h, e] = 2e, \quad [h, f] = -2f, \quad [e, f] = h
> $$

We study finite-dimensional complex [[06 - Representation Theory/Concepts/Representations of Lie Algebras|representations]], writing $xv$ for $\pi(x)v$. Hall calls $e,f,h$ respectively $X,Y,H$ in (4.11) [S10, §4.6, printed p. 96, PDF p. 107].

## Intuition

If $hv=\lambda v$, the first bracket gives $h(ev)=(\lambda+2)ev$ and the second gives $h(fv)=(\lambda-2)fv$. Distinct eigenvalues give independent vectors, so a finite-dimensional module forces each chain to stop. The third bracket then determines its length. The same argument applied to a root and its negative controls weight strings in [[06 - Representation Theory/Concepts/Root Systems|root systems]].

### Finite-Dimensional Representations

> [!info] Hall's indexing
> This page indexes $V_n$ by **dimension**. Hall indexes $V_m$ by **polynomial degree** in Example 4.10 [S10, printed p. 82, PDF p. 93]. His space has basis $z_1^{m-k}z_2^k$ for $0\le k\le m$, so his $V_m$ corresponds to $V_{m+1}$ here. In particular, the $V_1$ in [[06 - Representation Theory/Exercises/Exercise Rep186 - Diagonal and Independent Actions on a Tensor Square|Hall's Exercise 12]] has dimension two [S10, §4.9, printed p. 106, PDF p. 117]. Hall's action is by precomposition with $U^{-1}$, so the polynomial variables are dual coordinates.

## Key Properties

### The Standard Representation ($V_2$)

The **defining representation** on $\mathbb{C}^2$:
$$
\rho(e) = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad \rho(f) = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}, \quad \rho(h) = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
$$

### Weight Space Decomposition

> [!info] Definition (Weight)
> For a module $M$, a [[06 - Representation Theory/Concepts/Weights and Weight Spaces|weight]] is an eigenvalue of $h$. We write
> $$
> M_\lambda = \{v \in M : h \cdot v = \lambda v\}
> $$
> for the **weight space** for weight $\lambda$.

> [!abstract] Theorem 4.34(1)–(4) (Hall, §4.6) — Arbitrary finite-dimensional modules
> All eigenvalues of $h$ are integers, and those of eigenvectors killed by $e$ are nonnegative. Both $e$ and $f$ act nilpotently. The operator $S=\exp(e)\exp(-f)\exp(e)$ satisfies $ShS^{-1}=-h$. If $k$ occurs, so do $-|k|,-|k|+2,\ldots,|k|$ [S10, printed p. 99, PDF p. 110].

In particular $S$ is an isomorphism $M_k\to M_{-k}$, so reflected multiplicities agree. The operators $e,f$ send $M_k$ into $M_{k+2},M_{k-2}$ respectively. Diagonalizability of $h$ on every such module also follows from [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Complete Reducibility|complete reducibility]] and the irreducible strings below.

### Structure of $V_n$

Here $V_n$ denotes the irreducible of dimension $n$, distinct from the notation $M_\lambda$ for a weight space. Its action is (4.16) in dimension indexing [S10, printed p. 98, PDF p. 109].
- **Dimension**: $n$
- **Weights** $n-1-2k$ for $0\le k<n$
- **Highest weight**: $n-1$
- **Basis**: $v_0, v_1, \ldots, v_{n-1}$ where $v_k = f^k \cdot v_0$

**Actions**:
$$
h \cdot v_k = (n-1-2k) v_k
$$
$$
f \cdot v_k = v_{k+1} \quad (v_n = 0)
$$
$$
e \cdot v_k = k(n-k) v_{k-1} \quad (v_{-1} = 0)
$$

## Examples

> [!example] Example 1: Trivial Representation ($V_1$)
> One-dimensional with $e, f, h$ all acting as zero.
> Weight: $0$.

> [!example] Example 2: Standard Representation ($V_2$)
> Two-dimensional on $\mathbb{C}^2$.
> Weights: $1, -1$.
> Basis: $v_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, $v_1 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$.

> [!example] Example 3: Adjoint Representation ($V_3$)
> Three-dimensional on $\mathfrak{sl}_2$ itself via the [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|adjoint action]].
> Weights: $2, 0, -2$.
> Basis: $e$ (weight 2), $h$ (weight 0), $f$ (weight -2). The ordered string obtained by lowering from $e$ is $e,-h,-2f$.

> [!example] Example 4: Symmetric Powers ($V_{n+1} \cong \text{Sym}^n(V_2)$)
> The $(n+1)$-dimensional irreducible is isomorphic to $\text{Sym}^n(\mathbb{C}^2)$.
> Basis: $x^n, x^{n-1}y, \ldots, xy^{n-1}, y^n$ (homogeneous polynomials of degree $n$).

Here $x,y$ are vectors of the standard module, so $e=x\partial_y$, $f=y\partial_x$, $h=x\partial_x-y\partial_y$. Hall's dual model is isomorphic through $v\mapsto\det(v,{-})$, which intertwines because the group preserves determinants.

## Theorems

### Highest Weight Theory

> [!info] Definition
> A **highest weight vector** is a nonzero $v \in V$ satisfying
> 1. $h \cdot v = \lambda v$ for some $\lambda$ (the highest weight)
> 2. $e \cdot v = 0$

> [!abstract] Theorem 4.32 (Hall, §4.6) — Classification
> For every $n\ge1$ there is, up to isomorphism, exactly one irreducible complex module $V_n$ of dimension $n$. It is the polynomial model of degree $n-1$ [S10, statement and proof, printed pp. 96–99, PDF pp. 107–110].

**Derivation.** Start with any eigenvector of $h$ in a nonzero irreducible module and raise until reaching $v_0\ne0$ with $ev_0=0$, $hv_0=\lambda v_0$. Put $v_k=f^kv_0$. The relation $ef=fe+h$ gives by induction

$$
ev_k=k(\lambda-k+1)v_{k-1}\qquad(k\ge1).
$$

Indeed the coefficient increases by $\lambda-2k$ from step $k$ to $k+1$. At the first $n$ with $v_n=0$ this gives $\lambda=n-1$. The preceding vectors are independent by their distinct weights. Their span is invariant under the three generators and thus equals the module. The vector $v_0$ spans the kernel of $e$, since all intermediate raising coefficients are nonzero.

### Construction

For existence take $m=n-1$ and $v_0=x^m$ in the symmetric power above. Then $f^kv_0=m!x^{m-k}y^k/(m-k)!$ for $0\le k\le m$. Every nonzero submodule contains an $h$-eigenvector, necessarily a multiple of some $v_k$. Raising to the top and lowering again gives the full basis. This proves irreducibility and constructs the module with any prescribed highest weight $m\in\mathbb Z_{\ge0}$.

### Casimir Operator

> [!info] Definition
> In the [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Universal Enveloping Algebra|universal enveloping algebra]], the relation $ef-fe=h$ gives the following equivalent expressions for the **Casimir element** in this normalization.
> $$
> \Omega = ef + fe + \frac{h^2}{2} = 2ef - h + \frac{h^2}{2} = 2fe + h + \frac{h^2}{2}.
> $$

> [!abstract] Property
> $\Omega$ commutes with all of $\mathfrak{sl}_2$ and acts on $V_n$ by the scalar:
> $$
> \Omega|_{V_n} = \frac{(n-1)(n+1)}{2} = \frac{n^2 - 1}{2}
> $$

To check this, use $[a,bc]=[a,b]c+b[a,c]$. Both $ef$ and $fe$ commute with $h$. Also $[e,ef+fe]=eh+he$ and $[f,ef+fe]=-hf-fh$, canceled respectively by $[e,h^2/2]$ and $[f,h^2/2]$. On $v_0$ the term $2fe$ vanishes, leaving the scalar $(n-1)+(n-1)^2/2$. Commutation with $f$ gives the same scalar on each $f^kv_0$.

### Tensor Products

> [!abstract] Theorem C.1 (Hall, Appendix C) — Clebsch–Gordan decomposition
> For $m,n\ge1$ the diagonal action gives, in dimension indexing [S10, printed p. 428, PDF p. 430],
> $$
> V_m \otimes V_n \cong V_{m+n-1} \oplus V_{m+n-3} \oplus \cdots \oplus V_{|m-n|+1}
> $$
>
> (All irreducibles from $m+n-1$ down to $|m-n|+1$ in steps of 2)

**Independent character check.** Write $p_d(t)=t^{d-1}+t^{d-3}+\cdots+t^{1-d}$. Tensor weights add. For $m\ge n$, multiplying $p_m p_n$ by $t-t^{-1}$ gives $(t^m-t^{-m})p_n$, which equals $\sum_{j=0}^{n-1}(t^{m+n-1-2j}-t^{-(m+n-1-2j)})$. Cancel $t-t^{-1}$. Complete reducibility and the distinct leading powers of the $p_d$ now determine the summands uniquely.

> [!example] Examples
> - $V_2 \otimes V_2 \cong V_3 \oplus V_1$ (spin $\frac{1}{2} \otimes \frac{1}{2} = 1 \oplus 0$)
> - $V_3 \otimes V_2 \cong V_4 \oplus V_2$
> - $V_3 \otimes V_3 \cong V_5 \oplus V_3 \oplus V_1$

### Connection to $SU(2)$ and Physics

The complexification is $\mathfrak{su}_2\otimes_{\mathbb R}\mathbb C\cong\mathfrak{sl}_2(\mathbb C)$ [S10, (3.17), printed p. 66, PDF p. 78]. Restriction to $\mathfrak{su}_2$ integrates uniquely because [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|$SU(2)$ is simply connected]] [S10, §5.7, Theorem 5.6, printed p. 119, PDF p. 129]. The table uses $\hbar=1$.

| Math notation | Physics notation |
|---------------|-----------------|
| $V_n$ | Spin $\frac{n-1}{2}$ |
| $h$ | $2J_z$ |
| $e$ | $J_+$ (raising) |
| $f$ | $J_-$ (lowering) |
| Weights | $2m$ where $m$ is magnetic quantum number |

## Related Concepts

- [[06 - Representation Theory/Concepts/Weyl Character Formula|Weyl Character Formula]] recovers a complete weight string from the two endpoints.
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]] explains the action on $V_3$.
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2 Quaternions and the Spin Cover]] describes the group realizing these modules.
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]
- [[06 - Representation Theory/Concepts/Root Systems|Root Systems]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Hall proves the classification and supplies the general weight-string results in Theorems 4.32 and 4.34. In the proof of Theorem 4.32 he leaves the direct check of the brackets in (4.16) as an exercise. The symmetric-power construction here realizes them by derivations. The integration and tensor product theorems are cited above. The character calculation uses Hall's later Theorem 10.9 [S10, printed p. 275, PDF p. 281]. The Casimir computation is independent and the physics notation is contextual.
