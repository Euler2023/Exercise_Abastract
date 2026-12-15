---
title: Borel Subgroups
aliases:
  - Borel Subgroup
  - Borel Group
  - Standard Borel Subgroup
  - Positive Borel Group
  - Positive Borel Subgroup
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
  - algebraic-groups
created: 2026-12-15
source: "Lang, Algebra, rev. 3rd ed., Ch. XIII, §8, printed p. 537, PDF p. 552. Getz and Hahn, An Introduction to Automorphic Representations, §§1.5 and 1.9, printed pp. 14, 32 and 36, PDF pp. 31, 49 and 53. Serre, Galois Cohomology, Ch. III, §2.1, printed p. 129, PDF p. 136. Artin, Algebra, 2nd ed., Ch. 9, §9.5, Exs. 5.5–5.7, printed p. 285, PDF p. 297."
source_status: verified-with-corrections
status: not-started
---

# Borel Subgroups

The matrix in Rep20 comes from three choices. **Preserve a line** to get the triangular shape, **impose determinant one** to get reciprocal diagonal entries, and **stay in the component of the identity** to get a positive diagonal.

## Definition

> [!info] Lang's matrix definition
> Over a field $k$, the **standard Borel subgroup** of $GL_2(k)$ consists of all upper triangular matrices with nonzero diagonal entries. In $SL_2(k)$ we impose determinant one, giving
>
> $$
> B(k)=\left\{g(x,y)=\begin{pmatrix}x&y\\0&x^{-1}\end{pmatrix}
> \ \middle|\ x\in k^\times,\ y\in k\right\}.
> $$
>
> In either ambient group, Lang calls any conjugate of the corresponding standard subgroup a **Borel subgroup** [S2, Ch. XIII, §8, printed p. 537, PDF p. 552].

In Rep20, **positive** means $x>0$. The upper-right entry $y$ can have either sign or be zero. This extra inequality selects one component of $B(\mathbb R)$.

> [!info] Algebraic definition
> Let $H$ be a reductive algebraic group over a field $k$ with algebraic closure $\bar k$. A $k$-subgroup $B$ is a **Borel subgroup** if, after extending scalars to $\bar k$, it is maximal by inclusion among smooth, connected, [[01 - Group Theory/Concepts/Solvable Groups|solvable]] algebraic subgroups of $H_{\bar k}$. Connectedness here uses the [[08 - Arithmetic Geometry/Concepts/Zariski Topology|Zariski topology]]. [S11, §1.9, Definition 1.9.1, printed p. 32, PDF p. 49]

> [!abstract]- Serre's geometric definition
> Serre works over a perfect field with smooth algebraic groups of finite type. A subgroup $P$ of a linear algebraic group $L$ is **parabolic** if $L/P$ is a complete variety. A connected solvable parabolic subgroup is a Borel subgroup.
>
> When $k$ is algebraically closed and $L$ is connected, the Borel subgroups are exactly the maximal connected solvable subgroups, or equivalently the minimal parabolic subgroups [S6, Ch. III, §2 opening and §2.1, printed pp. 128–129, PDF pp. 135–136].

## Intuition

### Why upper triangular?

An invertible matrix preserves the line $ke_1$ exactly when its first column is a nonzero multiple of $e_1$. In dimension two this forces the lower-left entry to vanish. The line is fixed as a set, even when $e_1$ itself is rescaled.

In dimension $n$, replace the line by the **complete flag**

$$
0=V_0\subset V_1\subset\cdots\subset V_n=k^n,
\qquad V_j=\operatorname{span}(e_1,\ldots,e_j).
$$

Preserving every $V_j$ means that column $j$ lies in $V_j$ for each $j$. The stabilizer is therefore the group $B_n(k)$ of invertible upper triangular matrices, the standard Borel subgroup in $GL_n(k)$ [S11, §1.9, Example 1.15, printed p. 36, PDF p. 53]. Changing the basis by $P$ changes the stabilizer to $PB_n(k)P^{-1}$. In dimension two, membership in such a conjugate amounts to having the corresponding line as an eigenline.

### Why positive?

In the usual real topology, $B(\mathbb R)$ has coordinates $(x,y)\in\mathbb R^\times\times\mathbb R$. The sign of $x$ is continuous with values in the discrete set $\{1,-1\}$, so it is constant on each connected component. Each half-plane is convex in these coordinates, and the identity has coordinates $(1,0)$. Thus the group in Rep20 is

$$
G=B(\mathbb R)^\circ=\{g(x,y):x>0,\ y\in\mathbb R\}.
$$

For instance, $-I$ belongs to $B(\mathbb R)$ and lies outside $G$. Every continuous one-parameter subgroup of $B(\mathbb R)$ starts at $I$ and stays in $G$.

## Why the two definitions agree

> [!abstract] Theorem for the general linear group
> Let $k$ be an algebraically closed field of any characteristic, let $V=k^n$ with $n\ge 1$, and write $B_n=B_n(k)$. For a smooth closed algebraic subgroup $H$ of $GL(V)$ the following are equivalent.
>
> 1. $H$ is maximal by inclusion among Zariski-connected solvable algebraic subgroups.
> 2. $H$ is the full stabilizer of a complete flag in $V$.
> 3. $H=PB_nP^{-1}$ for some $P\in GL(V)$.

The key distinction is between **preserving a flag** and **being its full stabilizer**. Lie–Kolchin gives a flag preserved by $H$. Maximality then gives the full stabilizer. For the converse, the full stabilizer preserves only one complete flag, so there is no room to enlarge it while retaining connectedness and solvability.

We work with the $k$-points of smooth closed algebraic subgroups and [[08 - Arithmetic Geometry/Concepts/Connectedness and Connected Components|connectedness]] in the Zariski topology. The derived series on points uses ordinary commutator subgroups over this algebraically closed field [S11, §1.5, printed p. 14, PDF p. 31]. We prove the triangularization step even for connected matrix subgroups that need not be closed, since we will pass to images on quotient spaces.

### 1. Full flag stabilizers are connected and solvable

Given a complete flag $\mathcal F=(F_j)_{j=0}^n$, choose $f_j\in F_j\setminus F_{j-1}$. Since $\dim F_j=j$, the first $j$ vectors form a basis of $F_j$. If $P$ has columns $f_1,\ldots,f_n$, the column criterion above gives

$$
\operatorname{Stab}(\mathcal F)
=\{g\in GL(V):gF_j=F_j\text{ for every }j\}
=PB_nP^{-1}.
$$

Conversely, $PB_nP^{-1}$ stabilizes the flag $(PV_j)_j$ and is its full stabilizer. This proves the equivalence of 2 and 3. Conjugation is an algebraic isomorphism, so it suffices to check the properties of $B_n$.

**Closedness and connectedness.** The equations $g_{ij}=0$ for $i>j$ cut out $B_n$ inside $GL(V)$. In its $n(n+1)/2$ upper triangular coordinates it is the open set $\prod_i g_{ii}\ne0$ in affine space. This makes it smooth and [[08 - Arithmetic Geometry/Concepts/Irreducible Topological Spaces and Components|irreducible]], hence connected. Indeed, two nonempty basic opens in affine space meet because the product of their defining nonzero polynomials cannot vanish everywhere over the infinite field $k$. The same argument applies after multiplying by $\prod_i g_{ii}$.

**Solvability.** Taking diagonal entries is a homomorphism to the abelian group $(k^\times)^n$. Its kernel is the upper unitriangular group $U_1=I+J$, where $J$ is the algebra of strictly upper triangular matrices. Since $JV_j\subseteq V_{j-1}$ for $1\le j\le n$, we have $J^nV=0$ and hence $J^n=0$. For $r\ge1$ set $U_r=I+J^r$. Inversion preserves $U_r$ by the finite geometric series for $(I+X)^{-1}$. For $X,Y\in J^r$,

$$
(I+X)(I+Y)=I+X+Y+XY,\qquad XY\in J^{2r}\subseteq J^{r+1}.
$$

Thus $I+X\mapsto X+J^{r+1}$ maps $U_r$ homomorphically to the additive group $J^r/J^{r+1}$ with kernel $U_{r+1}$. The series $B_n\supseteq U_1\supseteq\cdots\supseteq U_n=\{I\}$ has abelian successive quotients.

### 2. Lie–Kolchin gives an invariant complete flag

Let $S\le GL(V)$ be Zariski connected and solvable. We first find a common eigenvector, then repeat the argument on quotients. The vector need only span an invariant line. Its eigenvalue may vary with the group element.

**A commuting family has a common eigenvector.** If all its members are scalar, take any nonzero vector. Otherwise a nonscalar member has a nonzero proper eigenspace because $k$ is algebraically closed. Every commuting member preserves that eigenspace, so induction on dimension gives a common eigenvector there.

**The commutator subgroup $D=[S,S]$ is connected.** For fixed $y\in S$, the map $x\mapsto xyx^{-1}y^{-1}$ is continuous. Its image is connected and contains $I$. The union $C$ of these images is therefore connected and is closed under inversion since $[x,y]^{-1}=[y,x]$. If $X,Y$ are connected sets containing $I$, then $XY$ is connected because every translate $xY$ meets the connected subset $X$ at $x$. Hence all $C^m$ are connected and contain $I$, as does their union $D$.

**Induct on the derived length of $S$.** The abelian case was just proved. Otherwise $D$ has smaller derived length, so there is $v\ne0$ with $dv=\chi(d)v$ for every $d\in D$. We claim that each $d$ acts by this same scalar on

$$
W=\operatorname{span}\{gv:g\in S\}.
$$

Fix $d\in D$ and choose a linear functional $\ell$ with $\ell(v)=1$. Normality gives $g^{-1}dg\in D$, so

$$
d(gv)=\lambda_d(g)\,gv,\qquad
\lambda_d(g)=\ell(g^{-1}dgv).
$$

The displayed formula makes $\lambda_d$ continuous on $S$. Its values lie among the finitely many eigenvalues of the fixed matrix $d$. A finite subset of $k$ is Zariski discrete, so connectedness forces $\lambda_d(g)=\lambda_d(I)=\chi(d)$. This proves the claim on a spanning set.

Now $W$ is $S$-invariant. Every commutator of the restricted operators on $W$ has determinant one. Since $D$ is generated by commutators, for $m=\dim W$ we get

$$
1=\det(d|_W)=\chi(d)^m\qquad(d\in D).
$$

The function $d\mapsto\chi(d)=\ell(dv)$ is continuous on the connected group $D$. The polynomial $T^m-1$ has only finitely many roots even when the characteristic divides $m$. Thus $\chi$ is constant and equals $1$ at $I$. Consequently $D$ acts trivially on $W$, and the restrictions of $S$ to $W$ commute. The commuting-family argument gives a common eigenvector for $S$.

**Pass to the quotient.** Let $L$ be the resulting invariant line. In a basis starting with a vector spanning $L$, the homomorphism $S\to GL(V/L)$ takes the lower-right block of each matrix and is therefore continuous. Its image is connected as a continuous image and solvable as a homomorphic image. By induction on dimension, starting with dimension one, it preserves a complete flag in $V/L$. Take inverse images under $V\to V/L$ and prepend $0$ to obtain an $S$-invariant complete flag in $V$.

### 3. Maximality in both directions

**From a maximal group to a flag stabilizer.** If $H$ satisfies 1, Step 2 gives an $H$-invariant flag $\mathcal F$. Then $H\subseteq\operatorname{Stab}(\mathcal F)$, and Step 1 shows that the right side is itself a connected solvable algebraic subgroup. Maximality forces equality.

**From a flag stabilizer to a maximal group.** First, the only nonzero $B_n$-invariant subspaces are $V_1,\ldots,V_n$. For such a subspace $M$, let $j$ be the largest index for which some $w\in M$ has $w_j\ne0$, and fix this $w$. Then $M\subseteq V_j$. For each $i<j$, the elementary shear $I+E_{ij}$ belongs to $B_n$, and

$$
(I+E_{ij})w-w=w_j e_i\in M.
$$

Thus $V_{j-1}\subseteq M$. Subtracting the first $j-1$ components of $w$ also gives $w_je_j\in M$, so $M=V_j$. In particular, the standard flag is the **unique** $B_n$-invariant complete flag.

If a connected solvable algebraic subgroup $S$ contains $B_n$, Step 2 gives an $S$-invariant complete flag. This flag is also $B_n$-invariant, so it must be the standard one. Hence $S\subseteq B_n$, proving equality. Conjugating gives the same conclusion for every $PB_nP^{-1}$. $\square$

> [!example] What fails without connectedness?
> In $GL_2(k)$ let $T$ be the invertible diagonal group and let $w$ swap $e_1,e_2$. The group $T\cup wT$ is solvable since $T$ is abelian and normal with quotient of order two. Its two cosets are disjoint closed subsets. A diagonal matrix with distinct entries forces any common invariant line to be a coordinate line, but $w$ exchanges the two lines. Thus this disconnected group preserves no complete flag.

## Key Properties

### Diagonal matrices act on shears

Write $d(x)=\operatorname{diag}(x,x^{-1})$ and $u(s)=\begin{pmatrix}1&s\\0&1\end{pmatrix}$. The matrices $u(s)$ are **unipotent** since $(u(s)-I)^2=0$. Direct multiplication gives

$$
g(x,y)=u(xy)d(x),\qquad d(x)u(s)d(x)^{-1}=u(x^2s).
$$

The homomorphism $g(x,y)\mapsto x$ has abelian kernel $U=\{u(s)\}$ and abelian image. Hence all commutators lie in $U$, and commutators of commutators are trivial. This proves solvability. The unique factorization above gives a semidirect product $G=U\rtimes D^+$ over the reals, where $D^+=\{d(x):x>0\}$.

> [!abstract]- Why is the triangular subgroup maximal in the algebraic definition for $SL_2$?
> Work over $\mathbb C$, the algebraic closure of $\mathbb R$. The coordinates $(x,y)$ identify $B$ with the open set $x\ne0$ in the affine plane, so it is smooth and Zariski connected. Any subgroup strictly containing $B(\mathbb C)$ contains an element $h$ moving $\mathbb C e_1$, since $B(\mathbb C)$ is the full stabilizer. Write $h(\mathbb C e_1)$ as the span of $(z,1)^{\mathsf T}$. Then $q=u(-z)h$ sends the first coordinate line to the second.
>
> Conjugating $U$ by $q$ gives all lower shears $v(s)=u(s)^{\mathsf T}$, since the shears in $U$ fix the first line pointwise and induce the identity on the quotient. Let $K$ be generated by both families of shears. For $r\ne0$,
>
> $$
> w(r)=u(r)v(-1/r)u(r)=\begin{pmatrix}0&r\\-1/r&0\end{pmatrix},
> \qquad w(r)w(1)^{-1}=d(r).
> $$
>
> Hence $d(2)\in K$. Taking $[a,b]=aba^{-1}b^{-1}$ gives $[d(2),u(s)]=u(3s)$ and $[d(2),v(s)]=v(-3s/4)$. Every generator of $K$ is a commutator in $K$, so its derived series never reaches the identity. A solvable group cannot contain $K$, proving maximality.

### Conjugacy by changing coordinates on a line

Label each line other than $\mathbb R e_1$ by the unique vector $(z,1)^{\mathsf T}$ on it with last coordinate $1$. Applying $g(x,y)$ and dividing by the last coordinate gives

$$
\binom{z}{1}\longmapsto\binom{xz+y}{x^{-1}}
=x^{-1}\binom{x^2z+xy}{1}.
$$

Thus $G$ acts by **orientation-preserving affine maps** $f(z)=mz+c$ with $m=x^2$ and $c=xy$. This action gives an isomorphism onto the positive affine group. Composition follows from the action on lines, and every $m>0,c\in\mathbb R$ gives a unique inverse choice $x=\sqrt m$, $y=c/\sqrt m$.

Conjugating by $h(z)=rz+s$ with $r>0$ gives

$$
hfh^{-1}(z)=mz+rc+(1-m)s.
$$

- If $x\ne1$, the map has a unique fixed point $p=c/(1-m)$. Moving $p$ to the origin removes the constant term. There is one conjugacy class for each such $x$.
- If $x=1$, the map is translation by $y$. Conjugation replaces $y$ by $ry$. Every positive scale occurs, giving exactly three classes represented by $I,u(1),u(-1)$.

### The Lie algebra and its flows

Differentiating $g(x(t),y(t))$ at $(x(0),y(0))=(1,0)$ gives $A=aH+bE$, where $a=x'(0)$, $b=y'(0)$ and

$$
H=\begin{pmatrix}1&0\\0&-1\end{pmatrix},
\qquad E=\begin{pmatrix}0&1\\0&0\end{pmatrix},
\qquad [H,E]=2E.
$$

The factor $2$ also appears in the velocity of the affine action. Differentiating $x(t)^2z+x(t)y(t)$ at zero gives $2az+b$. Since $A^2=a^2I$, separating the even and odd terms of the exponential series gives

$$
e^{tA}=
\begin{cases}
\cosh(at)I+\dfrac{\sinh(at)}a A,&a\ne0,\\
I+tA,&a=0.
\end{cases}
$$

The diagonal entries are $e^{at}$ and $e^{-at}$, so every such $A$ generates a flow in $G$. This identifies $\operatorname{Lie}(G)$ with the traceless upper triangular real matrices.

Over $\mathbb C$, the span of $H,E$ is a **Borel subalgebra**, meaning a maximal solvable Lie subalgebra. Its derived algebra is the abelian line $\mathbb C E$. Any strictly larger subalgebra in $\mathfrak{sl}_2(\mathbb C)$ has dimension three and hence contains $F=E^{\mathsf T}$. The brackets $[H,E]=2E$, $[H,F]=-2F$ and $[E,F]=H$ then span the whole algebra, so it is no longer solvable.

## Examples

> [!example] A dilation with a displaced center
> The matrix $g(2,3)$ acts by $z\mapsto4z+6$. Its fixed point is $-2$. Using the new coordinate $w=z+2$ gives $w\mapsto4w$, or equivalently $u(2)g(2,3)u(-2)=d(2)$.

> [!example] Why translation direction matters
> The flow $e^{tE}=u(t)$ contains both $u(1)$ and $u(-1)$, yet these elements are not conjugate in $G$. Even allowing $x<0$ in $B(\mathbb R)$ leaves the factor $x^2$ positive. In $GL_2(\mathbb R)$ the reflection $\operatorname{diag}(-1,1)$ does reverse the sign by conjugation. Its determinant is $-1$.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[01 - Group Theory/Concepts/Conjugacy Classes Centralizers and the Class Equation|Conjugacy Classes, Centralizers, and the Class Equation]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[08 - Arithmetic Geometry/Concepts/Quasi-split Unitary Groups|Quasi-split Unitary Groups]]

## Exercises

```dataview
TABLE status, difficulty, source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
SORT file.name ASC
```

## Source and Proof Status

- Lang gives the two-dimensional matrix definition, including conjugates [S2, Ch. XIII, §8, printed p. 537, PDF p. 552]. In his Exercise 23 the ambient $G$ is left unnamed [S2, Ch. XIII, printed p. 547, PDF p. 562]. The eigenline interpretation uses $G=GL_2(k)$.
- Serre states that in a connected linear algebraic group over an algebraically closed field, Borel subgroups are exactly the maximal connected solvable subgroups, equivalently the minimal parabolic subgroups, and that they are all conjugate [S6, Ch. III, §2.1, printed p. 129, PDF p. 136]. The proof above establishes conjugacy for $GL_n$ directly. It does not use the general conjugacy theorem or prove the characterization by minimal parabolics.
- Getz and Hahn give the derived subgroup convention [S11, §1.5, printed p. 14, PDF p. 31], the algebraic definition [S11, §1.9, Definition 1.9.1, printed p. 32, PDF p. 49] and the upper triangular example [S11, §1.9, Example 1.15, printed p. 36, PDF p. 53]. The proof of Lie–Kolchin and the two implications for $GL_n$ are independent derivations. The separate folded proof treats $SL_2$ over $\mathbb R$ after extension to $\mathbb C$.
- **Computational check of flag uniqueness.** Enumerating all subspaces of $\mathbb F_q^n$ for $q=2,3$ and $n=2,3,4$ gave exactly $V_0,\ldots,V_n$ invariant under every shear $I+E_{ij}$ with $i<j$. This tests only the field-independent subspace argument in Step 3.
- Artin gives the affine, determinant-one and general triangular matrix problems [S1, Ch. 9, §9.5, Exs. 5.5–5.7, printed p. 285, PDF p. 297]. “Positive Borel Group” is the vault's descriptive title for the group in Ex. 5.6. The flag interpretation, component argument, conjugacy classification and flow calculations here are independent derivations.

> [!warning] Source issue in the unipotence criterion
> Getz and Hahn state that an affine algebraic group is unipotent if and only if it has a faithful representation by upper triangular matrices [S11, §1.5, after Theorem 1.5.5, printed p. 14, PDF p. 31]. The converse fails as printed. The invertible diagonal group acts faithfully by upper triangular matrices, yet an element with a diagonal entry different from $1$ is not unipotent.
>
> The intended target is the **upper unitriangular** group, with every diagonal entry equal to $1$. Lie–Kolchin above gives upper triangular matrices for a connected solvable group and allows arbitrary nonzero diagonal entries. The proof does not use the faulty criterion.
