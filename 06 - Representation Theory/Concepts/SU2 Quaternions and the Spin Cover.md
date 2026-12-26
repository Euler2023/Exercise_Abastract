---
title: SU2, Quaternions, and the Spin Cover
aliases:
  - Unit Quaternions and SU2
  - Spin Double Cover of SO3
topic: representation-theory
tags:
  - concept
  - representation-theory
  - special-unitary-group
  - quaternions
  - spin-representation
  - hopf-map
created: 2026-08-24
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, §§9.3–9.4, printed pp. 266–272 and 284, PDF pp. 278–284 and 296. The Hopf bundle comparison is independently derived."
source_status: verified
status: not-started
---

# SU2, Quaternions, and the Spin Cover

How much of a rotation is determined by its first column? For the column $e_1$, a rotation can still turn the other two columns through any angle. The [[#The Spin Homomorphism|spin homomorphism]] turns a phase $\theta$ in $SU_2$ into a rotation through $2\theta$. The [[#The Hopf fibration|Hopf fibration]] explains where that phase comes from.

## Definition

The [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Unitary Matrices|special unitary group]] in dimension two is

$$
SU_2=\{P\in M_2(\mathbb C):P^*P=I,\ \det P=1\}.
$$

Each unit vector $y=(\alpha,\beta)^{\mathsf T}\in\mathbb C^2$ is the first column of exactly one element of $SU_2$,

$$
P(y)=
\begin{pmatrix}
\alpha&-\overline\beta\\
\beta&\overline\alpha
\end{pmatrix},
\qquad
|\alpha|^2+|\beta|^2=1.
$$

Indeed, the second column must be a unit multiple of $(-\overline\beta,\overline\alpha)^{\mathsf T}$, and the determinant forces that multiple to be $1$. Taking the first column and forming $P(y)$ are continuous inverse maps between $SU_2$ and $S^3$.

Artin writes the top row as $(a,b)$, so $\alpha=a=x_0+ix_1$ and $\beta=-\overline b=-x_2+ix_3$. The imaginary basis vectors are the following elements of the [[01 - Group Theory/Concepts/Quaternion Group|quaternion group]].

$$
\mathbf i=\begin{pmatrix}i&0\\0&-i\end{pmatrix},\quad
\mathbf j=\begin{pmatrix}0&1\\-1&0\end{pmatrix},\quad
\mathbf k=\begin{pmatrix}0&i\\i&0\end{pmatrix}.
$$

Thus $P(y)=x_0I+x_1\mathbf i+x_2\mathbf j+x_3\mathbf k$ is a unit quaternion. The equator $E=\{x_0=0\}\cap S^3$ is the unit sphere in the imaginary space $V=\operatorname{span}_{\mathbb R}(\mathbf i,\mathbf j,\mathbf k)$ [S1, §9.3, (9.3.1)–(9.3.3) and (9.3.7), printed pp. 266–267, PDF pp. 278–279].

> [!note] Coordinate convention
> The earlier version used $\beta=x_2-ix_3$, which replaces Artin's $\mathbf j,\mathbf k$ by $-\mathbf j,-\mathbf k$. Both choices satisfy $\mathbf i\mathbf j=\mathbf k$. All coordinates below use Artin's ordered basis, with $i$ denoting the complex scalar.

## Intuition

Conjugating by $P$ rotates $V$. This is precisely the [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|adjoint action]] of $SU_2$ on $\mathfrak{su}_2$. Replacing $P$ by $-P$ leaves the whole rotation unchanged. If we remember only the image of $\mathbf i$, we can replace $P$ by any $PD$ with $D$ diagonal in $SU_2$. This distinction between two lifts of a rotation and a whole circle of lifts of a direction is the key to [[04 - Linear Algebra and Modules/Exercises/Exercise LA289 - Fibres of the First-Column Map on SO3|LA289]].

## Key Properties

### Quaternion Product

For scalar-vector pairs $(x_0,x)$ and $(y_0,y)$, quaternion multiplication is

$$
(x_0,x)(y_0,y)
=(x_0y_0-x\cdot y,\ x_0y+y_0x+x\times y).
$$

This follows by expanding in the basis above, where $\mathbf i^2=\mathbf j^2=\mathbf k^2=-I$ and the cyclic products give the third basis vector. The determinant of the quaternion matrix is $x_0^2+\|x\|^2$. Multiplicativity of the determinant gives multiplicativity of the norm, so multiplication by a unit quaternion is a real linear isometry.

## Examples

> [!example] A longitude and its centralizer
> For $A\in E$, the longitude $L_A=\{\cos\theta\,I+\sin\theta\,A:\theta\in\mathbb R\}$ is a circle subgroup by $A^2=-I$ and the angle addition formulas. The [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation#Definition|centralizer]] of each noncentral member is exactly $L_A$. Indeed, the product formula shows that two quaternions commute precisely when their imaginary parts have zero cross product. For a noncentral member this forces the other imaginary part to be parallel to $A$.
>
> In particular $T=L_{\mathbf i}$ consists of $D_\theta=\operatorname{diag}(e^{i\theta},e^{-i\theta})$ [S1, §9.3, Proposition 9.3.9(b),(d) and Examples 9.3.10, first item, printed p. 268, PDF p. 280]. The centralizer calculation is independent.

> [!example] A quarter-turn
> Take $P=D_{\pi/4}$. Conjugation fixes $\mathbf i$ and sends $\mathbf j$ to $\mathbf k$ by (9.4.7) [S1, §9.4, printed p. 272, PDF p. 284]. The element $D_{5\pi/4}=-P$ gives the same quarter-turn, whereas $D_0=I$ gives the identity rotation with the same first column.

## Theorems

### The Spin Homomorphism

> [!abstract] Theorem 9.4.1 (Artin, §9.4) — The spin homomorphism
> **(a)** For $P\in SU_2$ let $\gamma_P(X)=PXP^*$ on $V$, the real space of trace-zero skew-Hermitian $2\times2$ matrices. The map $\gamma:P\mapsto\gamma_P$ is a surjective [[01 - Group Theory/Concepts/Group Homomorphisms|homomorphism]] $SU_2\to SO_3$ with kernel $\{\pm I\}$.
>
> **(b)** If $P=\cos\theta\,I+\sin\theta\,A$ with $A\in E$ and $0<\theta<\pi$, then $\gamma_P$ rotates $E$ about $A$ through $2\theta$ [S1, Ch. 9, printed p. 269, PDF p. 281].

**Proof sketch following Artin.** Conjugation preserves $V$ and its inner product $-\tfrac12\operatorname{tr}(XY)$. Its determinant is $1$ by continuity and connectedness of $S^3$. Composition gives $\gamma_P\gamma_Q=\gamma_{PQ}$. An element in the kernel commutes with both $\mathbf i$ and $\mathbf j$, hence is $\pm I$. For the diagonal longitude one computes

$$
\gamma_{D_\theta}(\mathbf i)=\mathbf i,\qquad
\gamma_{D_\theta}(\mathbf j)=\cos(2\theta)\mathbf j+\sin(2\theta)\mathbf k.
$$

This calculation holds for every real $\theta$. Proposition 9.3.5 below allows us to conjugate $\mathbf i$ to any $A\in E$, giving the same angle about $A$. Every rotation has an axis and angle, so all rotations occur. See Lemmas 9.4.4–9.4.5 and the proof of Theorem 9.4.1, especially (9.4.7) [S1, printed pp. 271–272, PDF pp. 283–284]. The axis-angle description is used here without proof.

The map $\gamma$ (also written $\varphi$) is the spin double cover. Its fibres are antipodal pairs, giving $SO_3\simeq S^3/\{\pm1\}=\mathbb{RP}^3$ [S1, §9.4, (9.4.2), printed p. 270, PDF p. 282].

**Which representations descend?** The kernel is discrete and $SU_2\simeq S^3$ is simply connected, so this is the [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|universal cover]]. A representation factors through $SO_3$ precisely when $-I$ acts as the identity. In $\operatorname{Sym}^m(\mathbb C^2)$ the action on each product of $m$ vectors is $(-1)^m$. Thus exactly the even degrees descend. The corresponding [[06 - Representation Theory/Concepts/sl2 Representations|infinitesimal representation]] has highest weight $m$.

### Conjugacy Classes

> [!abstract] Proposition 9.3.5 (Artin, §9.3) — Latitudes
> For $-1<c<1$, the elements of $SU_2$ of trace $2c$ form one [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|conjugacy class]], the latitude $x_0=c$. The remaining classes are $\{I\}$ and $\{-I\}$, which together form the center [S1, printed p. 267, PDF p. 279].

**Proof following Lemma 9.3.6 on the same page.** The characteristic polynomial $t^2-2ct+1$ fixes the eigenvalues $\lambda,\overline\lambda$. Choose a unit eigenvector $y$ for $\lambda$. Unitarity makes its orthogonal complement invariant, so $P(y)$ diagonalizes the element with the prescribed eigenvalue order. Equal traces therefore give conjugate elements, and conjugacy preserves trace. The two extreme latitudes are singletons. For $|c|<1$ the imaginary part has length $\sqrt{1-c^2}$, so the class is a $2$-sphere.

**Consequence for rotations.** The latitudes $c$ and $-c$ have the same image since $\gamma_P=\gamma_{-P}$. For an angle $0<\alpha<\pi$, the latitude $c=\cos(\alpha/2)>0$ contains exactly one of the two lifts of each rotation in the class. At $\alpha=\pi$ both lifts lie on the equator. Thus the two types of classes in $SO_3$ are homeomorphic to $S^2$ and $\mathbb{RP}^2$, respectively, by compactness and the Hausdorff property. The identity is a singleton.

### The Hopf fibration

The spin cover and the [[06 - Representation Theory/Concepts/Hopf Fibration|Hopf fibration]] remember different amounts of a rotation. For a unit column $y\in\mathbb C^2$, let $c(R)=Re_1$ and $e_1=\mathbf i$. Then

$$
SU_2\xrightarrow{\ \gamma\ }SO_3\xrightarrow{\ c\ }S^2,\qquad
(c\circ\gamma)(P(y))=P(y)\mathbf iP(y)^*=i(2yy^*-I).
$$

The projection $yy^*$ determines the line $\mathbb C y$. Right multiplication by $D_\theta$ sends $y$ to $e^{i\theta}y$ and preserves the line. Thus the composite has fibers $P_0T$ in $S^3$. Passing to $SO_3$ identifies opposite points on each circle, and (9.4.7) sends its phase $e^{i\theta}$ to the rotation parameter $e^{2i\theta}$.

The [[06 - Representation Theory/Concepts/Hopf Fibration#From a unit vector to a rotation|coordinate calculation]] converts the slope formula of [[04 - Linear Algebra and Modules/Exercises/Exercise LA284 - Hopf Map from Unit Vectors to Complex Lines|LA284]] into the first column in [[04 - Linear Algebra and Modules/Exercises/Exercise LA289 - Fibres of the First-Column Map on SO3|LA289]]. The [[06 - Representation Theory/Concepts/Hopf Fibration#The two circle bundles over the sphere|unit tangent bundle description]] identifies the resulting circle of rotations. Its [[06 - Representation Theory/Concepts/Hopf Fibration#Why there is no global section|transition function]] explains why a continuous global choice of rotation is impossible.

## Related Concepts

- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]] identifies the fundamental group of the rotation group from its two lifts.
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]] interprets the spin map as conjugation on the Lie algebra.
- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]] explains the symmetric powers and their highest weights.
- [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations|Fiber Bundles and Fibrations]] compares the rotation group with the circle fiber in the first-column map.
- [[06 - Representation Theory/Concepts/Hopf Fibration|Hopf Fibration]] — The first column of the spin rotation records the complex line of a unit vector.
- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]] — For conjugation the stabilizer is a centralizer, and its left cosets give the Hopf circles.
- [[01 - Group Theory/Concepts/Quaternion Group|Quaternion Group]]
- [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|Conjugacy Classes, Centralizers, and the Class Equation]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups|Topology of Matrix Groups]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

- **Artin's results.** S1 is Michael Artin, *Algebra*, 2nd ed. The matrix model, latitudes and longitudes follow §9.3, printed pp. 266–268, PDF pp. 278–280. The argument for Proposition 9.3.5 expands Lemma 9.3.6. Theorem 9.4.1 is stated on printed p. 269, PDF p. 281. The sketch above follows the proof on printed pp. 271–272, PDF pp. 283–284, using the axis-angle description of rotations. The antipodal quotient is (9.4.2), printed p. 270, PDF p. 282.
- **Independent calculations.** The scalar-vector product, centralizers, rotation classes and parity test are derived here. The universal cover argument uses simple connectedness of the three-sphere and the covering criterion cited on the linked page. The comparison of Exercises 2.3 and 4.2 [S1, printed p. 284, PDF p. 296] is summarized above. [[06 - Representation Theory/Concepts/Hopf Fibration#Source and Proof Status|Hopf Fibration]] gives the full derivation and distinguishes the treatments by Hatcher, Hall and Artin. We use the quotient topology and the compact-to-Hausdorff continuous bijection theorem without proof.

