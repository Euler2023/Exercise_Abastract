---
title: "Exercise Gal17: A Quartic Generator for a Quadratic Tower"
topic: galois-theory
difficulty: advanced
status: not-started
tags: [exercise, galois-theory, primitive-elements]
source: "Michael Artin, Algebra, 2nd ed., Ch. 16, Section 6, Ex. 6.3, printed p. 507, PDF p. 519"
created: 2026-08-12
---

# Exercise Gal17: A Quartic Generator for a Quadratic Tower

## Problem Statement

> [!question] Exercise 6.3
> Let $K\supset L\supset F$ be a chain of degree-two extensions. Show $K$ is generated over $F$ by a root of an irreducible quartic $x^4+bx^2+c$.

> [!info] Standing assumption
> From Section 16.4 onward Artin works with finite extensions of fields of characteristic zero [S1, printed p. 484, PDF p. 496]. The argument below works whenever the characteristic differs from two.

## Hints

> [!hint]- Hint 1
> Complete the square at each step of the tower. Seek an element of $K\setminus L$ whose square lies in $L\setminus F$.

> [!hint]- Hint 2
> Write $L=F(u)$ with $u^2=d\in F$. If a generator over $L$ has square in $F$, try multiplying it by $1+u$.

## Solution

> [!success]- Solution
> ### Approach
> Choose a generator over the middle field whose square generates that field over the base, then eliminate the intermediate radical.
>
> ### Proof
> In a quadratic extension of characteristic different from two, a generator $z$ with minimal polynomial $X^2+aX+b$ can be replaced by $z+a/2$, whose square is $a^2/4-b$. Applying this twice gives
> $$
> L=F(u),\quad u^2=d\in F,\qquad
> K=L(v),\quad v^2=r+su,\quad r,s\in F.
> $$
> For $s\ne0$, take $\alpha=v$. For $s=0$, we have $r=v^2\ne0$ and $1+u\ne0$ since $u\notin F$. Set $\alpha=(1+u)v$. Then $L(\alpha)=K$ and
> $$
> \alpha^2=r(1+d)+2ru\in L\setminus F
> $$
> because $2r\ne0$.
>
> In both cases write $\alpha^2=A+Bu$ with $A,B\in F$ and $B\ne0$. Now $u=(\alpha^2-A)/B$ belongs to $F(\alpha)$, so $F(\alpha)$ contains $L$ and hence equals $K$. Squaring $\alpha^2-A=Bu$ yields
> $$
> \alpha^4-2A\alpha^2+A^2-B^2d=0.
> $$
> By the tower law $[F(\alpha):F]=[K:L][L:F]=4$, so this monic quartic is the minimal polynomial of $\alpha$ and is irreducible. $\square$

## Related Concepts

- [[03 - Field Theory/Concepts/Field Extensions|Field Extensions]]
- [[03 - Field Theory/Concepts/Minimal Polynomials|Minimal Polynomials]]

## Notes

- **Correction to the earlier solution.** If $v^2=r\in F$, the proposed sum $v+u$ has square $r+d+2uv$ outside $L$ because $v\notin L$ and $2u\in L^\times$. Multiplication by $1+u$ keeps the square inside $L$.
- **Scope.** The chapter's characteristic-zero assumption covers the exercise. In characteristic two an even quartic has zero derivative, so it cannot be the minimal polynomial of a separable generator. For example, the finite-field tower $\mathbb F_2\subset\mathbb F_4\subset\mathbb F_{16}$ is separable.
- **Source and proof status.** The exercise was checked at [S1, Ch. 16, Ex. 6.3, printed p. 507, PDF p. 519]. The proof is independent.
