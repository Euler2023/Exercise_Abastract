---
title: Conjugacy Classes Centralizers and the Class Equation
aliases:
  - Conjugacy Classes
  - Centralizers
  - Class Equation
topic: group-theory
tags:
  - concept
  - definition
  - group-theory
  - conjugacy-classes
  - centralizers
  - class-equation
created: 2026-08-24
source: "Michael Artin, Algebra, 2nd ed., Ch. 7, Section 2, printed pp. 195–197, PDF pp. 207–209"
source_status: verified
status: not-started
---

# Conjugacy Classes, Centralizers, and the Class Equation

## Definition

> [!info] Conjugation
> A group $G$ [[01 - Group Theory/Concepts/Group Actions|acts]] on itself by conjugation.
>
> $$
> g*x=gxg^{-1}.
> $$

> [!info] Centralizer and conjugacy class
> The [[01 - Group Theory/Concepts/Group Actions#Stabilizers|stabilizer]] and orbit of $x$ under conjugation are respectively
>
> $$
> Z_G(x)=\{g\in G:gx=xg\},\qquad
> C(x)=\{gxg^{-1}:g\in G\}.
> $$

Artin writes the centralizer as $Z(x)$. The subscripted notation distinguishes it from the center

$$
Z(G)=\{z\in G:zg=gz\text{ for every }g\in G\}.
$$

## Intuition

Conjugation is change of coordinates internal to a group. A conjugacy class collects objects that become one another after such a change. The centralizer measures the symmetries that leave one object unchanged. In a finite group, a larger centralizer gives a smaller class.

## Key Properties

1. A [[01 - Group Theory/Concepts/Normal Subgroups|normal subgroup]] is a union of conjugacy classes containing the identity.
2. A [[01 - Group Theory/Concepts/Group Homomorphisms|homomorphism]] sends conjugates to conjugates; a surjective homomorphism maps each conjugacy class onto the class of its image.
3. The power map $x\mapsto x^n$ maps $C(x)$ onto $C(x^n)$.
4. Conjugate elements have the same order and the same values under every conjugacy-invariant quantity.
5. For $G\leq\mathrm{GL}_n(F)$ the [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|similarity]] matrix must belong to $G$. Solve $PA=AP$ and then impose $P\in G$. For example, $\operatorname{diag}(1,2)$ and $\operatorname{diag}(2,1)$ are similar over $\mathbb R$, but conjugation in the diagonal subgroup fixes each matrix.

## Examples

> [!example] $S_3$
> The identity, the two $3$-cycles, and the three transpositions are the three conjugacy classes:
>
> $$
> 6=1+2+3.
> $$

> [!example] $D_5$
> In [[01 - Group Theory/Concepts/Dihedral Groups|the dihedral group]] $D_5=\langle r,s\rangle$, conjugating by $s$ inverts rotations. Conjugating $r^ks$ by $r$ adds $2$ to $k$ modulo $5$, so all reflections lie in one class. The class equation is $10=1+2+2+5$.

## Theorems

### Orbit–Stabilizer Formula

> [!abstract] Formula (7.2.4) and Proposition 7.2.5 (Artin, §7.2)
> For finite $G$ and $x\in G$, $|G|=|Z_G(x)|\,|C(x)|$. The centralizer contains $x$ and $Z(G)$. The class of $x$ is a singleton exactly when $x\in Z(G)$ [S1, printed p. 196, PDF p. 208].

**Proof.** Two elements $a,b$ give the same conjugate exactly when $b^{-1}a$ commutes with $x$. Thus the [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|left cosets]] of $Z_G(x)$ correspond bijectively to $C(x)$. The inclusions follow from commutation. A singleton orbit means every element commutes with $x$.

### The Class Equation

> [!abstract] Formulas (7.2.6)–(7.2.7) (Artin, §7.2)
> The order of a finite group is the sum of its conjugacy class sizes [S1, printed p. 196, PDF p. 208].

**Proof.** The classes partition $G$. Let $R$ contain one representative of each noncentral class. Separating the singleton classes gives

$$
|G|=\sum_C|C|=|Z(G)|+\sum_{x\in R}[G:Z_G(x)].
$$

For any subset $S\subseteq G$, its centralizer is the intersection $\bigcap_{x\in S} Z_G(x)$. Its normalizer consists of $g$ with $gSg^{-1}=S$. The action of the normalizer on $S$ by conjugation has the centralizer as its kernel, so the latter is normal in the former.

## Related Concepts

- [[06 - Representation Theory/Concepts/Characters|Characters]] uses class sizes to convert the character inner product to a sum over conjugacy classes.
- [[01 - Group Theory/Concepts/Group Actions|Group Actions]]
- [[01 - Group Theory/Concepts/Normal Subgroups|Normal Subgroups]]
- [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|Cosets and Lagrange's Theorem]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|Matrix Centralizers and Similarity]]
- [[08 - Arithmetic Geometry/Concepts/Branch Points and Monodromy#Infinity, Lang, and the Galois Boundary|Branch Points and Monodromy]] — Deck transformations centralize the monodromy action on a fibre.
- [[01 - Group Theory/Concepts/Heisenberg Group|Heisenberg Group]]
- [[01 - Group Theory/Concepts/Dihedral Groups|Dihedral Groups]]
- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]]
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover#Conjugacy Classes|SU2, Quaternions, and the Spin Cover]] — For $-2<t<2$, the elements of $\mathrm{SU}(2)$ with trace $t$ form a single conjugacy class. Each has a circle as its centralizer.

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin gives conjugation and its orbits in (7.2.1)–(7.2.3), the results above and the $S_3$ calculation in (7.2.9) [S1, §7.2, printed pp. 195–197, PDF pp. 207–209]. The proofs restate the orbit argument. The subset criterion, diagonal counterexample and $D_5$ computation are independent.
