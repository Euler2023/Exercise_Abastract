---
title: Arithmetic Tensor Geometry
aliases:
  - ATG
  - Simultaneous Adelic Comparison
topic: linear-algebra
tags:
  - concept
  - definition
  - linear-algebra
  - number-theory
  - tensors
created: 2026-12-21
source: "OpenAI, Simultaneous adelic comparison and arithmetic tensor geometry, preprint, 14 December 2026, Definitions 1.1–1.2, Theorem 1.3, Lemma 2.1 and Corollary 2.2, printed pp. 2–3, 12, 14, PDF pp. 2–3, 12, 14"
source_status: verified-bounded
status: not-started
---

# Arithmetic Tensor Geometry

The matrices $A=\operatorname{diag}(2,6)$ and $B=\operatorname{diag}(1,12)$ both have determinant $12$. Their cokernels have the same order, yet only one is cyclic. How much information about this difference survives when we measure divisibility one prime at a time? What replaces the determinant for an array with three indices?

## Definition

**Arithmetic tensor geometry (ATG)**, as used here, studies how the value of a tensor depends on the positions of its indices and the valuations of its coefficients. The simultaneous adelic comparison theorem bounds the total expected loss at finite places by the size of the tensor at infinity.

> [!info] Placed tensors and allowed maps (ATG, §1.1 and Definition 1.1, printed p. 2, PDF p. 2)
> Assign each index of a finite array over a field $k$ to a point of the plane. Group the indices at the same point by taking their [[04 - Linear Algebra and Modules/Concepts/Tensor Product|tensor product]] in the coordinate bases. For a finite nonempty set $S$ containing all the positions, write
> $$
> T\in\bigotimes_{x\in S} V_x .
> $$
> Insert a one-dimensional factor at any unused point. A **restriction** applies $\bigotimes_{x\in S}f_x$ for linear maps $f_x:V_x\to W_x$. It is integral if every matrix entry has nonnegative valuation. A **direct sum on $S$** puts the summands in disjoint coordinate blocks at every point, using the [[04 - Linear Algebra and Modules/Concepts/Direct Sum|direct sum]] of the factor spaces there.

Let $w=W(S)$ be half the perimeter of the convex hull of $S$, counting a segment twice. One point has weight zero, a pair has weight equal to its distance, and the vertices of a unit equilateral triangle have weight $3/2$. All logarithms are natural.

> [!info] Definition 1.2 (ATG, §1.1, printed p. 2, PDF p. 2) — Tensor functional
> Fix a real additive nonarchimedean [[08 - Arithmetic Geometry/Concepts/Valuations and Places#Definition|valuation]] $\nu$ on $k$, possibly trivial, with $\nu(0)=+\infty$. A tensor functional $\Pi$ is real on nonzero placed tensors and has $\Pi(0)=-\infty$. It satisfies three rules.
>
> 1. $\Pi(T\otimes U)=\Pi(T)+\Pi(U)$ with all positions retained, and $\Pi(c)=-\nu(c)$ on scalars.
> 2. An integral map at a single point cannot increase $\Pi$.
> 3. For finitely many summands $T_i$ on the same $S$, with at least one summand, the direct sum rule is
> $$
> \Pi\left(\bigoplus_{S,i}T_i\right)=
> \begin{cases}
> w\log\displaystyle\sum_i \exp(\Pi(T_i)/w),&w>0,\\
> \max_i\Pi(T_i),&w=0 .
> \end{cases}
> $$
> Use $\exp(-\infty)=0$ and $\log 0=-\infty$.

## Intuition

Why put indices at different points? With both at one point we may contract $e_i\otimes e_j$ to $\delta_{ij}$. At separate points a restriction to scalars has coefficients $a_i b_j$. Its coefficient matrix has rank at most one, so it cannot perform that contraction in dimension greater than one.

Two choices of valuation give two views of the same array over $\overline{\mathbb Q}$ [ATG, §1.2, printed pp. 2–3, PDF pp. 2–3].

- A **geometric functional** $H$ uses the trivial valuation. It also scales linearly when all positions are dilated by a common positive factor.
- A **local functional** $P_\lambda$ at a [[08 - Arithmetic Geometry/Concepts/Valuations and Places#Places|place]] $v$ above $p$ uses $\nu(c)=-\lambda\log|c|_v$, with $|p|_v=p^{-1}$ and $\lambda>0$. For a nonzero integer $c$, a scalar block therefore contributes $-\lambda v_p(c)\log p$, where $v_p(p)=1$.

For the functionals in Theorem 1.3 the **loss** is $L_T(\lambda)=H(T)-P_\lambda(T)$. On an integer scalar $c\ne0$, the sum of the losses is exactly $\lambda\log|c|$ by the [[08 - Arithmetic Geometry/Concepts/Valuations and Places#Product Formula|product formula]]. The theorem extends this comparison to arrays.

## Key Properties

**Invertible integral changes.** If a restriction and its inverse are integral, applying monotonicity in both directions gives equality. Thus unimodular row and column operations preserve all the matrix values below. The Frobenius norm can still change.

**Diagonal blocks.** Take $d\ge2$ distinct points of weight $w>0$ and $q$ nonzero integers $a_i$. Applying the scalar and direct sum rules to $U=\sum_{i=1}^q a_i e_i^{\otimes d}$ gives
$$
H(U)=w\log q,\qquad
P_{p,\lambda}(U)=w\log\sum_{i=1}^q p^{-\lambda v_p(a_i)/w}.
$$
Here every allowed local functional at the same prime gives the same answer. Differentiating this finite sum at zero gives the **first-order loss**
$$
D_p(U)=\lim_{\lambda\downarrow0}\frac{L_U(\lambda)}{\lambda}
=\frac{\log p}{q}\sum_{i=1}^q v_p(a_i).
$$
The factor $w$ cancels. Placement still affects the values at positive scale.

**Integer matrices.** Place the two indices of a nonzero integer matrix $T$ at distance one. By the Smith normal form theorem, unimodular operations give positive [[04 - Linear Algebra and Modules/Concepts/Finitely Generated Modules#Structure Theorem|invariant factors]] $d_1\mid\cdots\mid d_q$, where $q$ is the rational rank. Zero rows and columns can be removed and reinserted by integral maps. The diagonal formulas with $w=1$ now give
$$
\begin{aligned}
H(T)&=\log q,\qquad
P_{p,\lambda}(T)=\log\sum_{i=1}^q p^{-\lambda v_p(d_i)},\\
qD_p(T)&=\log p\sum_i v_p(d_i)
\ \ge\ \bigl(q-\operatorname{rank}_{\mathbb F_p}(T\bmod p)\bigr)\log p .
\end{aligned}
$$
Indeed, the rank drop counts the positive exponents, while the sum counts their multiplicities. See [ATG, “Rank and height” and the calculation following Corollary 2.2, printed pp. 3, 14, PDF pp. 3, 14].

## Examples

### Same determinant, different cokernels

For the opening matrices put $C_m=\mathbb Z/m\mathbb Z$. Reading off the diagonal gives the following comparison.

| Quantity | $A=\operatorname{diag}(2,6)$ | $B=\operatorname{diag}(1,12)$ |
|---|---|---|
| Cokernel | $C_2\oplus C_6$ | $C_{12}$ |
| Exponents at $2$ | $1,1$ | $0,2$ |
| Rank modulo $2$ | $0$ | $1$ |
| $D_2$ | $\log 2$ | $\log 2$ |
| $P_{2,1}$ | $\log(1/2+1/2)=0$ | $\log(1+1/4)=\log(5/4)$ |

Both have $D_3=(\log3)/2$ and all other first-order losses vanish. The first-order data recover the order $12$ through $2\sum_pD_p=\log12$. The positive-scale value distinguishes the two groups. Independently, every element of $C_2\oplus C_6$ is killed by $6$, whereas $C_{12}$ has an element of order $12$.

### Moving from a matrix to a triangle

Keep the coefficients of $A$ and put $U=2e_1^{\otimes3}+6e_2^{\otimes3}$ at the vertices of a unit equilateral triangle. At $3$ the two exponents are $0$ and $1$, so
$$
P_{3,\lambda}(A)=\log(1+3^{-\lambda}),\qquad
P_{3,\lambda}(U)=\tfrac32\log(1+3^{-2\lambda/3}).
$$
The two first-order losses agree. The triangle has $H(U)=\tfrac32\log2$ and $\|U\|_{\mathrm F}=\sqrt{40}$. The first-order comparison below reads
$$
\sum_p D_p(U)=\tfrac12\log 12 < \tfrac12\log40.
$$
For general integral diagonal blocks the left side is $\frac1q\sum_i\log|a_i|$. Thus the comparison here bounds a geometric mean by the Euclidean norm of the coefficient vector.

## Theorems

### What is simultaneous about the comparison?

> [!abstract] Theorem 1.3 (ATG, §1.2, printed p. 3, PDF p. 3) — Simultaneous adelic comparison
> There exist one geometric functional $H$ over $\overline{\mathbb Q}$ and, for each prime $p$, a Borel probability law on pairs $(v,P_1)$ of a place $v\mid p$ of $\overline{\mathbb Q}$ and a scale-one local functional there. On every number field $K$ the probability of restricting to $u\mid p$ is $[K_u:\mathbb Q_p]/[K:\mathbb Q]$.
>
> For a pair in the support and a list $\mathbf x$ of positions, the formula
> $$
> P_\lambda(T,\mathbf x)=\lambda P_1(T,\mathbf x/\lambda)
> $$
> gives a local functional at scale $\lambda>0$, continuous in $\lambda$ for each fixed placed tensor. For every nonzero placed tensor $T$ with algebraic integer entries, and every $\lambda>0$,
> $$
> P_\lambda(T)\le H(T),\qquad
> \sum_p\mathbb E_{p}\bigl[H(T)-P_\lambda(T)\bigr]\le\lambda h_\infty(T).
> $$
> The first inequality holds throughout the support at each prime. The expectation uses the law above and its scaling formula. For any number field $K$ containing the entries, with $\sigma$ running through all complex embeddings,
> $$
> h_\infty(T)=\frac1{[K:\mathbb Q]}\sum_{\sigma:K\hookrightarrow\mathbb C}\log\|\sigma T\|_{\mathrm F},
> \qquad
> \|T\|_{\mathrm F}=\left(\sum_I |T_I|^2\right)^{1/2}.
> $$

**Proof status.** The existence theorem is imported from the preprint. The same law works across tensors and scales. One can compare a tensor and its restrictions at a common realization before taking expectations. For general tensors the theorem bounds the sum of **expected** losses. The diagonal examples above have deterministic values because the axioms already determine them.

### What survives as the scale goes to zero?

> [!abstract] Corollary 2.2 (ATG, printed p. 14, PDF p. 14) — First-order loss
> Fix a nonzero placed tensor $T$ with algebraic integer entries and the laws of Theorem 1.3. At each prime and each pair in the support, $L_T$ is concave and nondecreasing on $(0,\infty)$ and $L_T(\lambda)/\lambda$ is nonincreasing. The limit
> $$
> D_T=\lim_{\lambda\downarrow0}L_T(\lambda)/\lambda\in[0,+\infty]
> \qquad\text{satisfies}\qquad
> \sum_p\mathbb E_p D_T\le h_\infty(T).
> $$
> For this fixed $T$ it is finite almost surely at each prime.

**Proof following the source.** Lemma 2.1 [ATG, printed p. 12, PDF p. 12] gives joint convexity of $P_1$ in the positions for a fixed nonzero array. For $\lambda=s\lambda_1+(1-s)\lambda_2$ with $0<s<1$, write $\mathbf x/\lambda$ as the convex combination of $\mathbf x/\lambda_i$ with weights $s\lambda_1/\lambda$ and $(1-s)\lambda_2/\lambda$. Multiplying the convexity inequality by $\lambda$ shows that $P_\lambda$ is convex in $\lambda$. Thus $L_T$ is concave. It is nonnegative by Theorem 1.3, so a negative secant slope would force a negative value farther to the right. For $0<u<v$, interpolate between $\epsilon\in(0,u)$ and $v$, discard the nonnegative term involving $L_T(\epsilon)$ and let $\epsilon\downarrow0$. This gives $L_T(u)\ge(u/v)L_T(v)$. Divide the comparison by $\lambda$ and use monotone convergence for the expectations and the prime sum.

### What if diagonalization introduces denominators?

> [!example] Multiplication in the group ring of $C_2$
> Put $C=\sum_{g,h\in C_2}e_g\otimes e_h\otimes e_{g+h}$ at the vertices of the unit equilateral triangle. Its four entries equal to $1$ give $\|C\|_{\mathrm F}=2$. Apply $F=\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)$ to each index. The entry at $(a,b,c)$ becomes
> $$
> \sum_{g,h=0}^1(-1)^{(a+c)g+(b+c)h}
> =4\,\mathbf 1_{a=b=c}.
> $$
> Since $F^{-1}=F/2$, this transformation is reversible for the trivial valuation and at all odd primes. Thus $H(C)=\tfrac32\log2$ and the odd primes contribute zero loss. At $2$ the inverse has denominators. Instead select $g=0$ by an integral map on the first index. The remaining matrix is the identity of size two, so $P_\lambda(C)\ge\log2$ by monotonicity. Combining this with Theorem 1.3 gives
> $$
> 0\le\mathbb E_2 L_C(\lambda)
> \le\min\{\tfrac12,\lambda\}\log2 .
> $$
> The term $\tfrac12\log2$ comes from a restriction at one point. The term $\lambda\log2$ comes from the global comparison. Neither step computes the exact local value at $2$.

### How many scales recover the Smith factors?

> [!abstract] Proposition — One exact value at each prime for a matrix of known rank
> Let $T$ be an integer matrix of rational rank $q>0$ placed at distance one. Choose an integer $b>q$. For each prime $p$ take $\lambda_p=\log b/\log p$. The exact values $P_{p,\lambda_p}(T)$ for all $p$ determine every nonzero Smith factor.

**Proof.** Write $m_e=\#\{i:v_p(d_i)=e\}$ for the multiplicities at a fixed prime. Then
$$
\exp(P_{p,\lambda_p}(T))=\sum_{e\ge0}m_e b^{-e}.
$$
This finite base-$b$ expansion has digits $0\le m_e\le q<b$. Take the integer part to recover $m_0$, subtract it, multiply by $b$ and repeat. Sorting the recovered exponents in increasing order at each prime matches them to $d_1,\ldots,d_q$ by divisibility. Only finitely many primes contribute positive exponents. Multiplying the prime powers recovers the factors. This is an exact determination statement. Rounding can hide a digit far out in the expansion.

For $A$ and $B$ take $b=3$. At $p=2$ the exponentials are $2/3$ and $1+1/9$. Their terminating ternary expansions $0.2_3$ and $1.01_3$ recover the two different exponent lists in the table.

There is a useful shortcut when the cokernel is finite and cyclic. Then only the last Smith factor can exceed one. The single sum $qD_p(T)/\log p$ already gives its exponent at $p$. This is why first-order loss suffices for multiplication by $t-1$ on the augmentation ideal in [[02 - Ring Theory/Exercises/Exercise R426 - Augmentation Ideals Modulo Their Squares|R426]].

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product]] explains how indices at the same point are grouped.
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]] supplies the blocks used in the functional rule.
- [[04 - Linear Algebra and Modules/Concepts/Finitely Generated Modules#Structure Theorem|Finitely Generated Modules]] identifies the cokernel from its invariant factors.
- [[08 - Arithmetic Geometry/Concepts/Valuations and Places#Product Formula|Valuations and Places]] explains how a scalar's local contributions add up.

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

- **[ATG]** OpenAI, [Simultaneous adelic comparison and arithmetic tensor geometry](https://github.com/openai/math/blob/main/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/paper.pdf), preprint dated 14 December 2026. The title page, Definitions 1.1–1.2, Theorem 1.3, Lemma 2.1 and Corollary 2.2 were checked against printed pp. 1–3, 12, 14, PDF pp. 1–3, 12, 14. The scope here is the comparison theorem and its use for integral arrays.
- Theorem 1.3 and Lemma 2.1 are external inputs. The first-order argument follows the preprint. Smith normal form over $\mathbb Z$ is a separate algebraic input. The worked pair, diagonal triangle and base-$b$ recovery argument are independent derivations. The $C_2$ calculation specializes the group multiplication example in R426.
- The comparison concerns numerical values of placed tensors. In [[02 - Ring Theory/Exercises/Exercise R469 - Frobenius Rigidity of Integral Group Rings|R469]] the equation $\Phi_2(x)=x^2$ supplies the orbit. Diagonal tensors built from its coefficients give a size bound. The equation itself must be justified separately.
