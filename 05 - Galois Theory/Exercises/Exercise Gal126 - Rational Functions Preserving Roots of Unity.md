---
title: "Exercise Gal126: Rational Functions Preserving Roots of Unity"
topic: galois-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - galois-theory
  - roots-of-unity
  - rational-functions
  - heights
  - diophantine-geometry
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. VI, Galois Theory, Exercise 42, printed pp. 328-329, PDF pp. 343-344"
created: 2026-09-12
---

# Exercise Gal126: Rational Functions Preserving Roots of Unity

## Problem Statement

> [!question]
> Let $f(z)$ be a rational function with coefficients in a finite extension of the rationals. Assume that there are infinitely many roots of unity $\zeta$ such that $f(\zeta)$ is a root of unity. Show that there exists an integer $n$ such that $f(z) = c z^n$ for some constant $c$ (which is in fact a root of unity).
> 
> *Remark:* This exercise can be generalized as follows: Let $\Gamma_0$ be a finitely generated multiplicative group of complex numbers. Let $\Gamma$ be the group of all complex numbers $\gamma$ such that $\gamma^m$ lies in $\Gamma_0$ for some integer $m \ne 0$. Let $f(z)$ be a rational function with complex coefficients such that there exist infinitely many $\gamma \in \Gamma$ for which $f(\gamma)$ lies in $\Gamma$. Then again, $f(z) = c z^n$ for some $c$ and $n$. (Cf. *Fundamentals of Diophantine Geometry*.)

## Hints

> [!hint]- Hint 1
> Consider a pair $(\zeta,\eta)$ with $\eta=f(\zeta)$ and let $N$ be the least common multiple of their orders. A unit modulo $N$ acts on both coordinates by the same power.

> [!hint]- Hint 2
> If the powers of $2$ dividing $N$ are bounded, square the odd-order parts. Otherwise, for each fixed $r$ use the exponent $1+N/2^r$ when $2^{r+1}\mid N$.

> [!hint]- Hint 3
> The coefficient field has only finitely many embeddings. Extract a rational function identity from infinitely many pairs and count distinct nonzero finite zeros and poles.

## Solution

> [!success]- Solution
> ### Approach
> Use cyclotomic automorphisms to obtain either a squaring identity or infinitely many rescaling identities. Both exclude zeros and poles away from $0$ and $\infty$.
>
> ### Proof
> Choose the infinitely many distinct pairs $(\zeta,\eta)$ in the question, with $\eta=f(\zeta)$. Write $N$ for the least common multiple of their two orders, varying with the pair. Let $D(h)$ be the set of distinct zeros and poles of a nonzero rational function $h$ in $\mathbb C^\times$. It is finite.
>
> For any $a$ coprime to $N$, the cyclotomic Galois theorem gives an automorphism acting by the $a$th power on the $N$th roots of unity. By the extension theorem for field embeddings, it extends to the algebraic closure of $\mathbb Q$. Applying it to our equation gives
> $$
> g(\zeta^a)=\eta^a,
> $$
> where $g$ is a conjugate of $f$ under an embedding of its coefficient field. Only finitely many $g$ occur. Each has $|D(g)|=|D(f)|$, since the automorphism permutes algebraic numbers and preserves distinctness.
>
> #### Bounded powers of two
>
> Suppose $N=2^e m$ with $m$ odd and $e\le E$ throughout the family. Choose $a\equiv 1\pmod{2^e}$ and $a\equiv2\pmod m$ by the Chinese remainder theorem. This is a unit modulo $N$, and both $\xi=\zeta^{a-2}$ and $\theta=\eta^{a-2}$ have order dividing $2^E$. Some triple $(g,\xi,\theta)$ occurs infinitely often. Consequently
> $$
> g(\xi z^2)=\theta f(z)^2
> $$
> as rational functions, since the two sides agree at infinitely many distinct inputs. The left side has $2|D(g)|$ distinct nonzero finite zeros and poles, since every nonzero complex number has two distinct square roots. The right side has $|D(f)|$. Hence $D(f)$ is empty.
>
> #### Unbounded powers of two
>
> Fix $r\ge1$. Infinitely many pairs have $2^{r+1}\mid N$. Put $a=1+N/2^r$, which is odd and congruent to $1$ modulo each odd prime dividing $N$. Now $\xi=\zeta^{N/2^r}$ and $\theta=\eta^{N/2^r}$ are $2^r$th roots of unity. At least one has exact order $2^r$, since at least one original order contains the full power of two dividing $N$.
>
> For each $r$, choose a triple occurring infinitely often as before. It gives an identity
> $$
> g(\xi z)=\theta f(z).
> $$
> The triples for different $r$ are distinct because the least common multiple of the two scalar orders is $2^r$. A fixed $g$ therefore works for infinitely many distinct $\xi$, as $g$ and $\xi$ determine $\theta$ uniquely. If $w\in D(f)$, then all those $\xi w$ lie in the finite set $D(g)$, a contradiction.
>
> In either case, factoring the numerator and denominator over $\mathbb C$ leaves only powers of $z$. Thus $f(z)=cz^n$ for some $n\in\mathbb Z$, and $c=\eta\zeta^{-n}$ is a root of unity. $\square$

## Related Concepts

- [[05 - Galois Theory/Concepts/Cyclotomic Extensions|Cyclotomic Extensions]]
- [[08 - Arithmetic Geometry/Concepts/Heights|Heights]]
- [[02 - Ring Theory/Concepts/Polynomial Rings|Polynomial Rings]]
- [[03 - Field Theory/Concepts/Field Extensions|Field Extensions]]

## Related Exercises

- [[05 - Galois Theory/Exercises/Exercise Gal119 - Degree of Rational Functions and Automorphisms of Rational Function Fields|Gal119]] — Compare how substitution in a rational function controls the number of preimages.

## Notes

- **Solution correction.** Values of modulus one on a circle do not imply that every zero is an algebraic integer. For example, $(2z-1)/(2-z)$ has modulus one there and vanishes at $1/2$. The former height argument lacked the required integrality and control at finite places.
- **Source and scope.** The exercise and its remark are on [S2, Ch. VI, Exercise 42, printed p. 329, PDF p. 344], the second page of the range in the source field. The proof above is independent and uses the cyclotomic Galois theorem, extension of embeddings and the Chinese remainder theorem. Lang's further statement about division groups is recorded in the question and is outside this proof.
