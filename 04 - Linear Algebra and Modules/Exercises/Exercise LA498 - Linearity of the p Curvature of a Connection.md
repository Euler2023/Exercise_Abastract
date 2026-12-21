---
title: "Exercise LA498: Linearity of the p Curvature of a Connection"
topic: module-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - module-theory
  - lang-algebra
source: "Serge Lang, Algebra, rev. 3rd ed., Ch. XIX, Exercise 15, printed p. 757, PDF p. 772"
created: 2026-09-29
---

# Exercise LA498: Linearity of the p Curvature of a Connection

## Problem Statement

> [!question] Lang XIX.15
> Let $A/R$ be a commutative algebra and $E$ an $A$-module with connection $\nabla$. Assume that $R$ has characteristic $p$. Define
> $$
> \psi:\operatorname{Der}(A/R)\longrightarrow\operatorname{End}_R(E),\qquad
> \psi(D)=(\nabla(D))^p-\nabla(D^p).
> $$
> Prove that $\psi(D)$ is $A$-linear. Thus the image of $\psi$ is actually in $\operatorname{End}_A(E)$.
>
> **Source hint:** Use Leibniz's formula and the definition of a connection.

> [!info] Connection and Leibniz formula in the printed hint
> In the commutative setting of Exercise 13, a connection satisfies $\nabla(ax)=a\nabla(x)+da\otimes x$. Contracting the differential factor by $db\mapsto D(b)$ gives the $R$-linear operator $\nabla_D=\nabla(D)$ with $\nabla_D(ax)=D(a)x+a\nabla_D(x)$ [S2, Ch. XIX, Ex. 13, printed pp. 755–756, PDF pp. 770–771].
>
> Exercise 14 asks for $D^n(ab)=\sum_{i=0}^n\binom ni D^i(a)D^{n-i}(b)$ and the consequence that $D^p$ is a derivation in prime characteristic $p$ [S2, Ch. XIX, Ex. 14, printed p. 757, PDF p. 772]. All powers here denote iterated composition.

## Hints

> [!hint]- Hint 1
> Prove a mixed Leibniz rule for $\nabla_D^n(ax)$.

> [!hint]- Hint 2
> The endpoint terms involving $D^p(a)x$ cancel in the difference.

## Solution

> [!success]- Solution
> ### Approach
> Compare the scalar terms in the iterated connection rule with those of the connection along $D^p$ to prove linearity of their difference.
>
> ### Proof
> **Proof scope:** Independent derivation
>
> Fix $D\in\operatorname{Der}(A/R)$ and put $L=\nabla_D$. For every integer $n\ge0$ we claim
> $$
> L^n(ax)=\sum_{i=0}^n\binom ni D^i(a)L^{n-i}(x).
> $$
> For $n=0$ this reads $ax=ax$. Applying $L$ to the $i$-th product in the sum gives
> $$
> L\bigl(D^i(a)L^{n-i}(x)\bigr)
> =D^{i+1}(a)L^{n-i}(x)+D^i(a)L^{n+1-i}(x).
> $$
> The coefficient of $D^j(a)L^{n+1-j}(x)$ becomes $\binom n{j-1}+\binom nj=\binom{n+1}j$, counting missing terms as zero. This proves the formula by induction.
>
> For $n=p$, the interior binomial coefficients are multiples of the prime $p$, which annihilates $A$ and $E$ because $p\cdot1_R=0$. Consequently
> $$
> L^p(ax)=D^p(a)x+aL^p(x).
> $$
> The same induction with $E=A$ and $L=D$ uses only the ordinary product rule. It gives $D^p(ab)=D^p(a)b+aD^p(b)$. Composition preserves $R$-linearity, and $D^p$ vanishes on the image of $R$, so $D^p\in\operatorname{Der}(A/R)$. We may therefore write
> $$
> \nabla_{D^p}(ax)=D^p(a)x+a\nabla_{D^p}(x).
> $$
> Subtracting proves $\psi(D)(ax)=a\psi(D)(x)$. Both operators are additive, hence $\psi(D)$ is $A$-linear, as required.
>
> **Commutator interpretation.** Let $M_a$ denote multiplication by $a$ on $E$. Then $[L,M_a]=M_{D(a)}$. Left and right composition by $L$ commute on $\operatorname{End}_R(E)$, so the binomial theorem in characteristic $p$ gives $(\operatorname{ad}L)^p=\operatorname{ad}(L^p)$ for $\operatorname{ad}L(T)=[L,T]$. Iterating the bracket thus gives $[L^p,M_a]=M_{D^p(a)}=[\nabla_{D^p},M_a]$. Equivalently, $\psi(D)$ commutes with every scalar multiplication $M_a$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Connections and Curvature]]
- [[02 - Ring Theory/Concepts/Universal Derivations and Kahler Differentials]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA497 - Connections Curvature and Commutators|LA497]] — Constructs $\nabla_D$ by contraction and compares commutators with the curvature.
- [[02 - Ring Theory/Exercises/Exercise R315 - Iterated Leibniz Rule in Prime Characteristic|R315]] — Derives the iterated Leibniz formula and proves that $D^p$ is a derivation.

## Notes

- **Source status:** [S2, Ch. XIX, Ex. 15, printed p. 757, PDF p. 772]. The original page image was checked; the solution above is an independent derivation.
- The assertion is linearity in the argument $x\in E$ for a fixed $D$. It does not claim that $D\mapsto\psi(D)$ is an $A$-linear map.
