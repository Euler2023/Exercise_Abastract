---
title: Indefinite Bilinear Forms and Lorentz Groups
aliases:
  - Lorentz Groups
  - Indefinite Orthogonal Groups
topic: linear-algebra
tags:
  - concept
  - definition
  - linear-algebra
  - bilinear-forms
  - lorentz-groups
created: 2026-08-10
source: "Michael Artin, Algebra, 2nd ed., Ch. 8, §8.2, and Ch. 9, §9.1, printed pp. 231–232 and 261–262, PDF pp. 243–244 and 273–274; Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., §1.2.3 and Proposition 3.25, printed pp. 8, 59, PDF pp. 20, 71"
source_status: partially-verified
status: not-started
---

# Indefinite Bilinear Forms and Lorentz Groups

## Definition

For integers $p,q\ge0$ with $p+q=n\ge1$, put
$$
I_{p,q}=\operatorname{diag}(I_p,-I_q).
$$
The associated [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|symmetric bilinear form]] on $\mathbb R^n$ is
$$
\langle x,y\rangle_{p,q}=x^{\mathsf T}I_{p,q}y.
$$
It is **indefinite** when $p,q>0$, because $\langle x,x\rangle_{p,q}$ can be positive, negative, or zero for nonzero $x$.

The corresponding indefinite orthogonal group is
$$
O_{p,q}=\{P\in GL_n(\mathbb R):P^{\mathsf T}I_{p,q}P=I_{p,q}\}.
$$
The group $O_{3,1}$ is called the **Lorentz group** in Artin.

> [!warning] Source issue — size of the ambient group
> Artin prints $GL_n$ in the equation for $O_{3,1}$. Here $I_{3,1}$ forces $n=4$. Hall writes $O(p;q)$ for $O_{p,q}$, with the same order of signs. [S1, (9.1.5), printed p. 262, PDF p. 274. S10, §1.2.3, (1.5), printed p. 8, PDF p. 20]

## Intuition

When $p,q>0$, the vector $e_1+e_{p+1}$ has square zero but pairs to $1$ with $e_1$. Such a vector is isotropic. The form is still nondegenerate because $I_{p,q}$ is invertible.

## Key Properties

### Column Criterion

Write $P=(v_1\ \cdots\ v_n)$. Then the $(i,j)$ entry of $P^{\mathsf T}I_{p,q}P$ is
$$
v_i^{\mathsf T}I_{p,q}v_j=\langle v_i,v_j\rangle_{p,q}.
$$
Consequently, $P\in O_{p,q}$ exactly when
$$
\langle v_i,v_j\rangle_{p,q}=
\begin{cases}
1,&i=j\le p,\\
-1,&i=j>p,\\
0,&i\ne j.
\end{cases}
$$
Thus the columns form a basis that is orthonormal for the indefinite form, with $p$ positive and $q$ negative basis vectors.

## Examples

### Lorentz Boosts

The identity $\cosh^2t-\sinh^2t=1$ yields
$$
L_t=
\begin{pmatrix}
\cosh t&\sinh t\\
\sinh t&\cosh t
\end{pmatrix}
\in O_{1,1}.
$$
Embedding this block in the first and fourth coordinates gives an element of $O_{3,1}$. As $t\to\infty$ the entries are unbounded. The same embedding on coordinates $1,p+1$ shows that $O_{p,q}$ is [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups#Closed and Bounded Matrix Groups|noncompact]] whenever $p,q>0$.

## Theorems

> [!abstract] Proposition 3.25 (Hall, indefinite orthogonal case)
> With $g=I_{p,q}$, the Lie algebras of $O_{p,q}$ and its determinant-one subgroup coincide. They consist of the real matrices $X$ satisfying $gX^{\mathsf T}g=-X$. [S10, printed p. 59, PDF p. 71]

**Independent verification.** Differentiating $(e^{tX})^{\mathsf T}ge^{tX}=g$ at $t=0$ gives $X^{\mathsf T}g+gX=0$. Conversely this equation makes the derivative $(e^{tX})^{\mathsf T}(X^{\mathsf T}g+gX)e^{tX}$ vanish for every real $t$. The initial value is $g$. Taking determinants gives $(\det e^{tX})^2=1$, so continuity from $t=0$ forces determinant one.

## The Group $O_{1,1}$

For
$$
P=\begin{pmatrix}a&b\\c&d\end{pmatrix},
$$
the equation $P^{\mathsf T}I_{1,1}P=I_{1,1}$ is equivalent to
$$
a^2-c^2=1,\qquad d^2-b^2=1,\qquad ab-cd=0.
$$
Taking determinants gives $\delta=\det P\in\{1,-1\}$. Comparing $P^{-1}=I_{1,1}P^{\mathsf T}I_{1,1}$ with the adjugate divided by $\delta$ gives
$$
c=\delta b,qquad d=\delta a.
$$
Hence every element has the unique form
$$
P_{\delta,\varepsilon}(t)=
\varepsilon
\begin{pmatrix}
\cosh t&\sinh t\\
\delta\sinh t&\delta\cosh t
\end{pmatrix},
$$
where $\delta,\varepsilon\in\{1,-1\}$ and $t\in\mathbb R$. Indeed $a^2-b^2=1$ fixes $\varepsilon=\operatorname{sgn}a$ and $t=\operatorname{arsinh}(\varepsilon b)$. Conversely each such matrix satisfies the equations. The two signs are continuous and discrete, and each common fiber is the continuous image of $\mathbb R$. Hence the four fibers are precisely the [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|path components]].

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Quadratic Forms|Quadratic Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces|Inner Product Spaces]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Special Matrices|Matrix Representation — Special Matrices]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups|Topology of Matrix Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|Path Connectedness and Path Components]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

The definition of $O_{3,1}$ and its extension to $O_{p,q}$ are **stated in the source**. [S1, Ch. 9, §9.1, formula (9.1.5), printed p. 262, PDF p. 274] Hall states the Lie algebra criterion and leaves its verification to the reader. The derivative, column criterion, boost calculation and description of $O_{1,1}$ are independent derivations.
