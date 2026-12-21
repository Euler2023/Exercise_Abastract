---
title: "Exercise Rep5: sl₂ Representation Classification"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-theory
source: "Introduction to Lie Algebras"
created: 2026-01-19
---

# Exercise Rep5: sl₂ Representation Classification

## Problem Statement

> [!question] Problem
> Let $\mathfrak{sl}_2(\mathbb{C})$ have the standard basis $\{e, f, h\}$ with relations:
> $$
> [h, e] = 2e, \quad [h, f] = -2f, \quad [e, f] = h
> $$
>
> **(a)** Let $V$ be a finite-dimensional $\mathfrak{sl}_2$-representation. Prove that:
> - The eigenvalues of $h$ are integers
> - If $v$ is an eigenvector of $h$ with eigenvalue $\lambda$, then $e \cdot v$ (if nonzero) has eigenvalue $\lambda + 2$
>
> **(b)** Prove that every finite-dimensional irreducible representation has a **highest weight vector**: a vector $v_0$ with $e \cdot v_0 = 0$ and $h \cdot v_0 = n \cdot v_0$ for some $n \in \mathbb{Z}_{\geq 0}$.
>
> **(c)** For the irreducible representation $V_n$ with highest weight $n-1$, explicitly describe:
> - A basis $\{v_0, v_1, \ldots, v_{n-1}\}$
> - The action of $e$, $f$, $h$ on this basis
>
> **(d)** Verify that $V_4$ (4-dimensional irreducible) satisfies $\dim V_4 = 4$ using the Casimir operator.

## Hints

> [!hint]- Hint 1 (Part a)
> Use the relation $[h, e] = 2e$. If $h \cdot v = \lambda v$, compute $h \cdot (e \cdot v)$.

> [!hint]- Hint 2 (Part b)
> Consider the eigenvalues of $h$. Since $V$ is finite-dimensional, there are finitely many. What happens when you keep applying $e$?

> [!hint]- Hint 3 (Part c)
> Start with $v_0$ (highest weight) and define $v_k = f^k \cdot v_0$. Use the commutation relations to find $e \cdot v_k$.

> [!hint]- Hint 4 (Part d)
> The Casimir operator $\Omega = 2ef - h + \frac{h^2}{2}$ acts on $V_n$ by the scalar $\frac{(n-1)(n+1)}{2}$.

## Solution

> [!success]- Solution
> ### Approach
> Raise an arbitrary weight vector to the end of its string. The first vanishing lowering step determines the highest weight and hence the length of that string.
>
> ### Proof
> **(a) Integer eigenvalues and weight shifting**
>
> Let $h \cdot v = \lambda v$. Compute:
> $$
> h \cdot (e \cdot v) = [h, e] \cdot v + e \cdot (h \cdot v) = 2e \cdot v + \lambda (e \cdot v) = (\lambda + 2)(e \cdot v)
> $$
>
> So $e$ raises the eigenvalue by 2. Similarly, $f$ lowers it by 2.
>
> Start with any eigenvector $v$ of weight $\lambda$. There is a last nonzero vector $u=e^r v$ since the successive nonzero vectors have distinct weights. Write $\mu=\lambda+2r$. Then $eu=0$. Similarly there is a last nonzero vector $f^m u$. For $k\ge1$,
> $$
> ef^k u=k(\mu-k+1)f^{k-1}u.
> $$
> Indeed the coefficient starts at $\mu$ and increases by $\mu-2k$ from step $k$ to $k+1$, by $ef=fe+h$. Setting $k=m+1$ gives $(m+1)(\mu-m)f^m u=0$, hence $\mu=m$ and $\lambda=m-2r$ is integral.
>
> **(b) Existence of a highest weight vector**
>
> Every nonzero complex finite-dimensional representation has an eigenvector of $h$. The vector $u$ obtained above is a highest weight vector of nonnegative weight $m$. Its string $u,fu,\ldots,f^m u$ is independent by distinct weights, and its span is invariant under $e,f,h$ by the preceding formulas. In an irreducible representation this span is all of $V$.
>
> ---
>
> **(c) Explicit structure of $V_n$**
>
> Let $v_0$ be the highest weight vector with $h \cdot v_0 = (n-1) v_0$.
> Define $v_k = f^k \cdot v_0$ for $k = 0, 1, \ldots, n-1$.
>
> **Action of $h$:**
> $$
> h \cdot v_k = h \cdot f^k \cdot v_0 = (n-1-2k) v_k
> $$
>
> **Action of $f$:**
> $$
> f \cdot v_k = v_{k+1} \quad (v_n = 0)
> $$
>
> **Action of $e$:**
> We compute using $[e, f] = h$:
> $$
> e \cdot v_k = e \cdot f \cdot v_{k-1} = (f \cdot e + h) \cdot v_{k-1} = f \cdot (e \cdot v_{k-1}) + (n-1-2(k-1)) v_{k-1}
> $$
>
> By induction, $e \cdot v_k = k(n-k) v_{k-1}$.
>
> **Summary:**
> - $h \cdot v_k = (n-1-2k) v_k$
> - $f \cdot v_k = v_{k+1}$
> - $e \cdot v_k = k(n-k) v_{k-1}$
> - $e \cdot v_0 = 0$, $f \cdot v_{n-1} = 0$
>
> ---
>
> **(d) Verification using Casimir**
>
> For $V_4$, highest weight is $n-1 = 3$ (so $n = 4$).
>
> Since $ef=fe+h$, the Casimir is $\Omega=2ef-h+h^2/2=2fe+h+h^2/2$. On $v_k$ its scalar is
> $$
> 2k(n-k)+(n-1-2k)+\tfrac12(n-1-2k)^2=\tfrac12(n^2-1).
> $$
> On the highest weight vector of weight $3$ this is $3+9/2=15/2$. Thus the positive dimension $n$ from the string calculation satisfies $n^2=16$, giving $n=4$.

## Related Concepts

- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep8 - Weyl Denominator for sl2|Rep8]] — The character lists these weights using highest weight as the index instead of dimension.
- [[06 - Representation Theory/Exercises/Exercise Rep6 - Lie Bracket Verification|Rep6]] — The matrix computation fixes the signs in $ef-fe=h$.

## Notes

- **Correction.** The previous hint and calculation used $2ef+h+h^2/2$. For $[e,f]=h$ this gives $27/2$ on the highest vector of weight $3$. The correct sign in the $ef$ ordering gives $15/2$.
