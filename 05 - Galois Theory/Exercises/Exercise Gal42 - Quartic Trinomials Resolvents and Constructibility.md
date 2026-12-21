---
title: "Exercise Gal42: Quartic Trinomials, Resolvents, and Constructibility"
topic: galois-theory
difficulty: advanced
status: not-started
tags: [exercise, galois-theory, quartic-polynomials, constructibility]
source: "Michael Artin, Algebra, 2nd ed., Ch. 16, Section 9, Ex. 9.9, printed p. 508, PDF p. 520"
created: 2026-08-12
---

# Exercise Gal42: Quartic Trinomials, Resolvents, and Constructibility

## Problem Statement

> [!question] Exercise 9.9
> (a) Determine the discriminant and resolvent cubic of $x^4+rx+s$. (b) Determine the Galois groups of $x^4+8x+12$ and $x^4+8x-12$. (c) Are the roots of $x^4+x-5$ ruler-and-compass constructible?

> [!info] Resolvent convention
> For roots $a,b,c,d$ of the quartic, Artin takes the resolvent roots to be $ab+cd$, $ac+bd$ and $ad+bc$ [S1, Eq. (16.9.7), printed p. 495, PDF p. 507]. Their pairwise differences factor into differences of quartic roots, giving equal discriminants [S1, printed p. 496, PDF p. 508].

## Hints

> [!hint]- Hint 1
> Group the roots into pairs and write $f(x)=(x^2-ux+p)(x^2+ux+q)$. Compare the coefficients and eliminate $u,p,q$ in favor of $p+q$.

> [!hint]- Hint 2
> A rational factorization into two monic quadratics would supply a rational resolvent root. When both the quartic and the cubic are irreducible, which integers must divide the order of the splitting-field group?

## Solution

> [!success]- Solution
> ### Approach
> Use the three pairings of the quartic roots to derive the resolvent, then combine its irreducibility with the discriminant test.
>
> ### Proof
> **(a)** For the pairing $(a,b),(c,d)$ put $u=a+b=-(c+d)$, $p=ab$ and $q=cd$. Expanding $(x^2-ux+p)(x^2+ux+q)=f(x)$ gives
> $$
> p+q=u^2,\qquad r=u(p-q),\qquad s=pq.
> $$
> Hence $\beta=p+q$ satisfies $r^2=\beta(\beta^2-4s)$. This holds for each pairing. For distinct quartic roots the three values are distinct since, for instance, $(ab+cd)-(ac+bd)=(a-d)(b-c)$. Thus the monic resolvent is
> $$
> g(y)=y^3-4sy-r^2.
> $$
> This identity also holds for repeated roots by specialization from indeterminate $r,s$, since both sides have polynomial coefficients in $r,s$ by symmetry. The three squared differences of the resolvent roots together give all six squared differences of the quartic roots. Applying the depressed cubic discriminant formula $\operatorname{disc}(y^3+Py+Q)=-4P^3-27Q^2$ gives
> $$
> \Delta(f)=\Delta(g)=256s^3-27r^4.
> $$
>
> **Group test for (b) and (c).** In each case $f$ has no rational root and $g$ is irreducible over $\mathbb Q$. A factorization of $f$ into two monic rational quadratics would make the sum of their constant terms a rational root of $g$. Thus $f$ is irreducible. In its splitting field, the Galois group $G\le S_4$ acts transitively on the four roots of $f$ and on the three roots of $g$. Orbit-stabilizer gives $12\mid |G|$, so $G$ is $A_4$ or $S_4$. Indeed an index-two subgroup of $S_4$ is the kernel of the sign map since all transpositions are conjugate and generate $S_4$. The Vandermonde product changes by the sign of the permutation and squares to $\Delta(f)$, so $G=A_4$ exactly when $\Delta(f)$ is a rational square.
>
> **(b)** For $f=x^4+8x+12$, the expression $(x^2-2)^2+4(x+1)^2+4$ rules out real roots. The resolvent $y^3-48y-64$ takes the residues $1,4,3,4,3$ at $0,1,2,3,4$ modulo five. It is a cubic without a root modulo five, hence irreducible over $\mathbb Q$. Since $\Delta=331776=576^2$, the group is $\boxed{A_4}$.
>
> For $f=x^4+8x-12$, a rational root would be integral and even by reduction modulo two. At an even integer $f$ is congruent to $4$ modulo sixteen. Its resolvent $y^3+48y-64$ is strictly increasing and changes sign between $1$ and $2$, so its only real root is nonintegral. The monic cubic is therefore irreducible over $\mathbb Q$. Here $\Delta=-552960$, giving $\boxed{S_4}$.
>
> **(c)** The polynomial $x^4+x-5$ has no root modulo two. The resolvent $y^3+20y-1$ is congruent to $-1$ at every integer modulo three, so it too has no rational root. With $\Delta=-32027$, the group is $\boxed{S_4}$.
>
> A constructible number lies in a tower of quadratic extensions. The normal closure of such a tower has degree a power of two, since at each step one may adjoin the square roots of all conjugate radicands over the preceding normal closure. If one root of this irreducible quartic were constructible, its splitting field would lie in such a normal extension. Its degree $24$ cannot divide a power of two, so no root is constructible. $\square$

## Related Concepts

- [[05 - Galois Theory/Concepts/Quartic Resolvents and Galois Groups|Quartic Resolvents and Galois Groups]]
- [[05 - Galois Theory/Concepts/Ruler and Compass|Ruler and Compass Constructions]]

## Notes

- **Correction to the earlier solution.** The proposed factor $y-8$ of $y^3-48y-64$ fails because $g(8)=64$. This changed the first group in part (b) from the previously reported Klein four group to $A_4$.
- **Source and proof status.** The problem was checked at [S1, Ch. 16, Ex. 9.9, printed p. 508, PDF p. 520]. The derivation uses the depressed cubic discriminant formula, the orbit theorem for roots of an irreducible polynomial in a Galois extension, and the quadratic-tower criterion for constructibility.
