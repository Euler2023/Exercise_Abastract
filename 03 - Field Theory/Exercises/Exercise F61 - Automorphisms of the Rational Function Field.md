---
title: "Exercise F61: Automorphisms of the Rational Function Field"
topic: field-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - field-theory
  - rational-functions
  - automorphisms
source: "Michael Artin, Algebra, 2nd ed., Ch. 15, Fields, Miscellaneous Ex. M.6, printed p. 476, PDF p. 488"
created: 2026-08-28
---

# Exercise F61: Automorphisms of the Rational Function Field

## Problem Statement

> [!question] Miscellaneous Exercise *M.6
> **(a)** Prove that a rational function $f(t)$ that generates the field $\mathbb C(t)$ of all rational functions defines a bijective map $T'\to T'$.
>
> **(b)** Prove a rational function $f(x)$ generates the field of rational functions $\mathbb C(x)$ if and only if it is of the form $(ax+b)/(cx+d)$, with $ad-bc\ne0$.
>
> **(c)** Identify the group of automorphisms of $\mathbb C(x)$ that are the identity on $\mathbb C$.

## Hints

> [!hint]- Hint 1
> Relate the degree of the rational map defined by $f$ to the extension degree $[\mathbb C(t):\mathbb C(f)]$.

## Solution

> [!success]- Solution
> ### Approach
> A rational generator must have degree one, so describe its numerator and denominator by a nonsingular matrix.
>
> ### Proof
> **(a)** The rational function $f$ defines a map between the projective lines $T\cong\mathbb P^1_t$ and $T'\cong\mathbb P^1_f$. Its degree equals the function-field degree
>
> $$
> \deg(f)=[\mathbb C(t):\mathbb C(f)].
> $$
>
> If $f$ generates $\mathbb C(t)$, this degree is $1$. A degree-one map of projective lines has a rational inverse and is bijective.
>
> **(b)** Write $f=P/Q$ in lowest terms. The associated projective map has degree $\max(\deg P,\deg Q)$. Thus $\mathbb C(f)=\mathbb C(x)$ exactly when this degree is $1$, which is precisely when
>
> $$
> f(x)=\frac{ax+b}{cx+d}
> $$
>
> with $ad-bc\ne0$. Conversely, for such a function,
>
> $$
> x=\frac{df-b}{a-cf},
> $$
>
> so $\mathbb C(x)=\mathbb C(f)$ directly.
>
> **(c)** A $\mathbb C$-automorphism is determined by the image of $x$, and that image must be another generator. Part (b) therefore gives
>
> $$
> \boxed{\operatorname{Aut}_{\mathbb C}\mathbb C(x)\cong PGL_2(\mathbb C).}
> $$
>
> Write $m_M(x)=(ax+b)/(cx+d)$ for the fractional map associated with $M=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, and let $\sigma_M$ be the field substitution $r(x)\mapsto r(m_M(x))$. Then
> $$
> (\sigma_M\circ\sigma_N)(x)=m_N(m_M(x))=m_{NM}(x).
> $$
> Thus direct field substitutions reverse the order of matrix multiplication. The displayed group isomorphism uses $[M]\mapsto\sigma_{M^{-1}}$. Scalar multiples give the same fractional map, and the inverse-matrix convention makes composition agree with multiplication in $PGL_2(\mathbb C)$.

## Related Concepts

- [[03 - Field Theory/Concepts/Function Fields|Function Fields]]
- [[08 - Arithmetic Geometry/Concepts/Riemann Surfaces|Riemann Surfaces]]
- [[05 - Galois Theory/Concepts/Automorphisms|Automorphisms]]
- [[03 - Field Theory/Concepts/Field Extensions|Field Extensions]]
- [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy|Branch Points and Monodromy]]
- [[07 - Modular Forms/Concepts/Modular Functions|Modular Functions]]
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]
- [[07 - Modular Forms/Concepts/Modular Group|Modular Group]]
- [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|Complex Tori and Isogenies]]
- [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein Series]]
- [[07 - Modular Forms/Concepts/Discriminant Function|Discriminant Function]]
- [[08 - Arithmetic Geometry/Concepts/Weierstrass Elliptic Functions|Weierstrass Elliptic Functions]]
- [[07 - Modular Forms/Concepts/Modular Forms Definition|Modular Forms Definition]]
- [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|Modular Curve Charts and Cusp Widths]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]
- [[07 - Modular Forms/Concepts/Riemann Zeta Function|Riemann Zeta Function]]

## Related Exercises

- [[03 - Field Theory/Exercises/Exercise F62 - Automorphisms of K of X over an Arbitrary Field|F62]] — Use the degree of a rational function to classify automorphisms over an arbitrary base field.
- [[05 - Galois Theory/Exercises/Exercise Gal119 - Degree of Rational Functions and Automorphisms of Rational Function Fields|Gal119]] — Compare the field-degree proof for a reduced quotient with the geometric argument on the projective line.
- [[07 - Modular Forms/Exercises/Exercise MF7 - j-Invariant|MF7]] — Parts (a) and (c) explain why $j$ is invariant and separates modular orbits.
- [[07 - Modular Forms/Exercises/Exercise MF42 - The Laurent Expansion of j|MF42]] — Use the first two Laurent coefficients to distinguish $j$ from other generators with a pole at the cusp.
- [[08 - Arithmetic Geometry/Exercises/Exercise AG92 - Degree One Meromorphic Functions and Genus|AG92]] — A meromorphic generator of degree one forces a compact curve to have genus zero.
- [[08 - Arithmetic Geometry/Exercises/Exercise AG115 - The Invariant of the Universal Elliptic Curve|AG115]] — The universal equation realizes the coordinate $j$ itself as an elliptic curve invariant.
- [[05 - Galois Theory/Exercises/Exercise Gal13 - A4 Mobius Group and Its Fixed Field|Gal13]] — Two generators of the invariant field on the quotient sphere differ by a fractional linear map.
- [[02 - Ring Theory/Exercises/Exercise R171 - A Common Principalizing Ideal Characterizes Similarity|R171]] — Equality of the modular coordinate on two imaginary quadratic ideal lattices detects equality of their ideal classes.
- [[05 - Galois Theory/Exercises/Exercise Gal118 - Degree Two Extensions over Subfields Not Algebraic over Intersection|Gal118]] — The field generated by the modular invariant differs from the rational function field in the argument.

## Notes

> [!example] What does the classical modular invariant measure?
> For $\tau$ in the [[07 - Modular Forms/Concepts/Modular Group#Action on Upper Half-Plane|upper half-plane]] $\mathbb H=\{\tau\in\mathbb C:\operatorname{Im}\tau>0\}$, the [[07 - Modular Forms/Concepts/j-Invariant|classical modular invariant]] $j(\tau)$ is the invariant of the [[08 - Arithmetic Geometry/Concepts/Complex Tori and Isogenies|complex elliptic curve]] $E_\tau=\mathbb C/(\mathbb Z+\mathbb Z\tau)$. It records the isomorphism class of $E_\tau$. If $\gamma=\begin{pmatrix}a&b\\c&d\end{pmatrix}\in\mathrm{SL}_2(\mathbb Z)$, then $\gamma\tau=(a\tau+b)/(c\tau+d)$. Multiplying the lattice of $E_{\gamma\tau}$ by $c\tau+d$ recovers the original lattice, so $j(\gamma\tau)=j(\tau)$.
>
> **Definition and normalization.** Put $q=e^{2\pi i\tau}$. Write $E_4,E_6$ for the [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein series]] of weights $4,6$ with constant term $1$, and use the normalized [[07 - Modular Forms/Concepts/Discriminant Function|modular discriminant]]
> $$
> \Delta=\frac{E_4^3-E_6^2}{1728}=q\prod_{n\ge1}(1-q^n)^{24}.
> $$
> Then
> $$
> j(\tau)=\frac{E_4(\tau)^3}{\Delta(\tau)}
> =1728\,\frac{E_4(\tau)^3}{E_4(\tau)^3-E_6(\tau)^2}
> =q^{-1}+744+O(q).
> $$
> Indeed $E_4=1+240q+O(q^2)$ gives $E_4^3=1+720q+O(q^2)$ and $\Delta=q(1-24q+O(q^2))$. In Diamond and Shurman's convention the [[08 - Arithmetic Geometry/Concepts/Weierstrass Elliptic Functions|Weierstrass equation]] is $y^2=4x^3-g_2x-g_3$, with $g_2=60G_4$, $g_3=140G_6$ for the lattice sums $G_k(\tau)=\sum_{(m,n)\in\mathbb Z^2\setminus\{(0,0)\}}(m\tau+n)^{-k}$, $k=4,6$. The normalization is $E_k=G_k/(2\zeta(k))$ with $\zeta$ the [[07 - Modular Forms/Concepts/Riemann Zeta Function|Riemann zeta function]]. Their discriminant is $\Delta_{\rm DS}=g_2^3-27g_3^2=(2\pi)^{12}\Delta$, so their $1728g_2^3/\Delta_{\rm DS}$ gives the same $j$ [S7, §§1.1–1.2, printed pp. 6–7, 20, PDF pp. 21–22, 35, and §7.5, printed p. 285, PDF p. 298].
>
> **Why a rational function field appears.** The numerator and denominator of $E_4^3/\Delta$ are [[07 - Modular Forms/Concepts/Modular Forms Definition|modular forms]] of weight $12$. Their transformation factors cancel. Thus $j$ is a weight-zero [[07 - Modular Forms/Concepts/Modular Functions|modular function]], holomorphic on $\mathbb H$ with a simple pole at the [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|cusp]] $q=0$. In particular, $j$ fails the cusp holomorphy condition for a modular form of weight zero. On the compact [[07 - Modular Forms/Concepts/Modular Curves and Moduli|modular curve]] $X(1)=\mathrm{PSL}_2(\mathbb Z)\backslash\mathbb H\ \cup\{\infty\}$ it is the only pole. Hence $j:X(1)\to\mathbb P^1$ has degree one and $\mathbb C(X(1))=\mathbb C(j)$ [S7, §3.2, printed pp. 72–73, PDF pp. 86–87].
>
> **Application of (b) and (c).** Every other [[07 - Modular Forms/Concepts/Modular Functions#Hauptmodul|generator]] is $(aj+b)/(cj+d)$ with complex coefficients and $ad-bc\ne0$. For example, $1/j$ generates the field, while $\mathbb C(j^2)$ has index two. Here $\mathrm{PGL}_2(\mathbb C)$ changes the coordinate on the sphere. The [[07 - Modular Forms/Concepts/Modular Group|modular group]] $\mathrm{PSL}_2(\mathbb Z)$ acts on $\tau$ and fixes every rational function of $j$.
>
> Keeping the pole at the cusp forces $c=0$, leaving $\alpha j+\beta$. Its expansion starts with $\alpha q^{-1}+(744\alpha+\beta)$. Matching both coefficients of $j$ forces $\alpha=1$ and $\beta=0$.

- **Routing:** Field Theory is primary because generator degree in $\mathbb C(x)$ identifies all automorphisms of the rational function field.
- **Source notation:** The printed map in part (a) is $T'\to T'$, rechecked at printed p. 476 / PDF p. 488. The primes are interpreted under §15.9's convention of discarding finite exceptional sets. The solution uses the extension to the projective line, on which a degree-one rational map is bijective everywhere; this is an explicit stronger interpretation, not a claim that the source defines $T$ to be projective.
- **Artin and Lang comparison:** The degree equality used in part (a) has a complete independent algebraic proof over an arbitrary field in [[03 - Field Theory/Exercises/Exercise F62 - Automorphisms of K of X over an Arbitrary Field|F62]], based on Lang IV Exercise 10 [S2, printed p. 214, PDF p. 229]. See also [[05 - Galois Theory/Exercises/Exercise Gal119 - Degree of Rational Functions and Automorphisms of Rational Function Fields|Gal119]], Lang VI Exercise 35 [S2, printed p. 326, PDF p. 341]. These are exercise solutions in this vault, not proofs supplied by Lang's exercise statements. The equality is not asserted as a numbered theorem proved in Artin §15.9.
- **Source status:** [S1, Ch. 15, Misc. *M.6, printed p. 476, PDF p. 488]. The algebraic classification is independent.
