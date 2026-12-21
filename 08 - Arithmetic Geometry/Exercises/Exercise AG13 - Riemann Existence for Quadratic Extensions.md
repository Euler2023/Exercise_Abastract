---
title: "Exercise AG13: Riemann Existence for Quadratic Extensions"
topic: arithmetic-geometry
difficulty: advanced
status: not-started
tags:
  - exercise
  - arithmetic-geometry
  - function-fields
  - quadratic-extensions
  - riemann-existence
source: "Michael Artin, Algebra, 2nd ed., Ch. 15, Section 9, Ex. 9.4, printed p. 475, PDF p. 487"
created: 2026-08-10
---

# Exercise AG13: Riemann Existence for Quadratic Extensions

## Problem Statement

> [!question] Exercise
> Prove the Riemann Existence Theorem for quadratic extensions.
>
> **Hint:** Show that, up to isomorphism, a quadratic extension of $F$ is described by the finite set $\{p_1,\ldots,p_k\}$ of its true branch points.

## Hints

> [!hint]- Hint 1
> Complete the square to write a quadratic extension of $\mathbb C(t)$ as $\mathbb C(t)(\sqrt a)$.

> [!hint]- Hint 2
> Multiplying $a$ by a square does not change the extension. Reduce every zero and pole order modulo $2$.

## Solution

> [!success]- Solution
> ### Approach
> Reduce the defining rational function modulo squares and track odd orders, including the order at infinity.
>
> ### Proof
> Put $F=\mathbb C(t)$. Because $\operatorname{char}F=0$, every nontrivial quadratic extension has the form
> $$
> K=F(\sqrt a),\qquad a\in F^\times/F^{\times2}.
> $$
> A finite point $p\in\mathbb C$ is a true branch point exactly when the valuation $v_p(a)$ is odd. Multiplying $a$ by a square changes every valuation by an even integer, so it does not change this set.
>
> Factor the numerator and denominator of $a$. After removing square factors, and using that every nonzero complex constant is a square, the square class of $a$ has a unique representative
> $$
> a_B(t)=\prod_{p\in B}(t-p),
> $$
> where $B$ is the finite set of finite points at which $v_p(a)$ is odd. Thus
> $$
> K\cong F\left(\sqrt{\prod_{p\in B}(t-p)}\right).
> $$
> For a nontrivial quadratic extension, $B$ is nonempty in the affine plane; otherwise the square class is trivial.
> A loop around any $p\in B$ changes the sign of the square root, so its gluing permutation is $(12)$. At points outside $B$, the local order is even and the two branches return to themselves.
>
> Conversely, given a finite set $B$, the displayed equation constructs a two-sheeted covering with true branch set $B$ in the affine $t$-plane. Its gluing data are forced: every true branch point has permutation $(12)$. Hence any two connected quadratic coverings with the same $B$ have identical gluing data and are isomorphic. Algebraically, if $a$ and $b$ have the same odd valuations, then $a/b$ has even valuation at every point of $\mathbb P^1$; a rational function on $\mathbb P^1$ with even divisor is a square up to a complex constant, and that constant is also a square. Therefore $F(\sqrt a)\cong F(\sqrt b)$.
>
> This proves existence and uniqueness for quadratic extensions. On the projective line, infinity is a branch point exactly when $|B|$ is odd; consequently the total number of projective branch points is even.

## Related Concepts

- [[03 - Field Theory/Concepts/Function Fields|Function Fields]]
- [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces|Riemann Surfaces]]
- [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy|Branch Points and Monodromy]]
- [[03 - Field Theory/Concepts/Field Extensions|Field Extensions]]
- [[08 - Arithmetic Geometry/Concepts/Valuations and Places|Valuations and Places]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]
- [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|Modular Curve Charts and Cusp Widths]]

## Related Exercises
- [[05 - Galois Theory/Exercises/Exercise Gal119 - Degree of Rational Functions and Automorphisms of Rational Function Fields|Gal119]] — Factoring $j-1728$ on the Legendre line exhibits the quadratic subfield fixed by the even permutations.
- [[08 - Arithmetic Geometry/Exercises/Exercise AG12 - Cubic Function Fields with Two Branch Points|AG12]] — The cyclic cubic and the quadratic sign quotient are successive maps in $X(2)\to X(2)/A_3\to X(1)$.
- [[08 - Arithmetic Geometry/Exercises/Exercise AG14 - Computing Branch Points and Monodromy|AG14]] — Taking the signs of the three branch permutations detects exactly the two branch values of the quadratic quotient.
- [[05 - Galois Theory/Exercises/Exercise Gal87 - Galois Groups of Six Rational Function Cubics|Gal87]] — The discriminant of the cubic in (d) cuts out the double cover branched at $1728$ and infinity.
- [[03 - Field Theory/Exercises/Exercise F131 - Valuations of a Rational Function Field and the Constant Field Condition|F131]] — Orders at finite places and at infinity determine the branch values of a quadratic extension of the complex rational function field.
- [[02 - Ring Theory/Exercises/Exercise R445 - Quadratic Function Fields and Even Valuations|R445]] — The parity of local orders tests ramification in a quadratic extension, including a Weierstrass double cover of the line.

## Notes

> [!example] A quadratic intermediate modular curve
> The [[07 - Modular Forms/Concepts/j-Invariant#The Legendre parameter and level two|Legendre parameter]] $\lambda$ orders the three nonzero points of order two. Keeping only the parity of that ordering gives the intermediate cover $X(2)/A_3\to X(1)$ of [[07 - Modular Forms/Concepts/Modular Curves and Moduli|modular curves]] [level-two action from Diamond–Shurman, S7, §7.5, printed p. 284, PDF p. 297]. Indeed, put
> $$
> w=8\,\frac{(\lambda+1)(2\lambda-1)(\lambda-2)}{\lambda(\lambda-1)}.
> $$
> The two transpositions $\lambda\mapsto1-\lambda,1/\lambda$ each negate $w$. Squaring and substituting the [[07 - Modular Forms/Concepts/j-Invariant|modular invariant]] gives $w^2=j-1728$. The two odd orders of $j-1728$ on $X(1)$ are $1$ at $1728$ and $-1$ at the [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|cusp]]. These are exactly the two [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy|branch points]]. The order-three stabilizer at $j=0$ acts by even permutations and contributes no branch point to this double cover.

The proof is complete for degree $2$ over $\mathbb C(t)$. It imports only elementary valuation/divisor facts for rational functions. It does not prove the general degree-$n$ Riemann Existence Theorem stated in S1.
