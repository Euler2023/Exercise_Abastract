---
title: Matrix Representation
aliases:
  - Matrix Units
  - Matrix Unit
  - Elementary Matrices
  - Special Matrices
topic: linear-algebra
tags:
  - concept
  - definition
  - linear-algebra
created: 2026-01-19
source: "Michael Artin, Algebra, 2nd ed., Ch. 1, §§1.1–1.2, printed pp. 6 and 9–11, PDF pp. 18 and 21–23; Ch. 4, §§4.2–4.3, printed pp. 104–110, PDF pp. 116–122; §4.6, printed p. 117, PDF p. 129; Serge Lang, Algebra, rev. 3rd ed., Ch. XIV, §2, printed pp. 557–559, PDF pp. 572–574"
source_status: partially-verified
status: not-started
---

# Matrix Representation

## Basic Matrix Notation

Let $F$ be a [[03 - Field Theory/Concepts/Field Definition#Definition|field]] and let $m,n\ge1$. The [[04 - Linear Algebra and Modules/Concepts/Vector Spaces#Definition|vector space]] $M_{m\times n}(F)$ consists of all $m\times n$ matrices $A=(a_{ij})$ with entries in $F$. The first index specifies the row and the second specifies the column. Write $M_n(F)$ when $m=n$.

Throughout this note, vectors in $F^n$ are columns. The [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Standard Coordinate Basis|standard coordinate vector]] $e_j$ has a $1$ in position $j$ and zeros elsewhere. Its entries are given by the **[[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Standard Coordinate Basis|Kronecker delta]]**
$$
\delta_{ij}=
\begin{cases}
1,&i=j,\\
0,&i\ne j.
\end{cases}
$$
Thus $(e_j)_i=\delta_{ij}$. Each $\delta_{ij}$ is a scalar.

## Matrix Units

> [!info] Definition (Matrix Unit)
> For $1\le i\le m$ and $1\le j\le n$, the **matrix unit** $E_{ij}\in M_{m\times n}(F)$ has a single $1$ in row $i$, column $j$, and zeros elsewhere:
> $$
> (E_{ij})_{k\ell}=\delta_{ki}\delta_{\ell j}.
> $$
> Its size is determined by the ambient matrix space.

For example, in $M_{2\times3}(F)$,
$$
E_{23}=\begin{pmatrix}0&0&0\\0&0&1\end{pmatrix}.
$$
Thus $e_j$ is an $n\times1$ column vector, whereas $E_{ij}$ is an $m\times n$ matrix. Artin writes the latter as $e_{ij}$. This note uses uppercase $E_{ij}$ to distinguish these two objects. For $n>1$, a matrix unit in $M_n(F)$ cannot be a [[02 - Ring Theory/Concepts/Ring Definition#Units and Zero Divisors|unit of the ring]]. Its [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Kernel and Image|image]] lies in the line $Fe_i$, so it cannot be invertible.

Every matrix has the expansion
$$
A=\sum_{i=1}^m\sum_{j=1}^n a_{ij}E_{ij}.
$$
Looking at entry $(i,j)$ shows both that this expansion equals $A$ and that its coefficients are unique. Hence the $mn$ matrix units form the [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Standard Matrix Basis|standard basis of the matrix space]].

For compatible sizes, the basic multiplication rules are
$$
E_{ij}^{m\times n}e_k^{(n)}=\delta_{jk}e_i^{(m)},\qquad
E_{ij}^{m\times n}E_{k\ell}^{n\times p}
=\delta_{jk}E_{i\ell}^{m\times p}.
$$
Here superscripts indicate sizes, not powers. The first formula follows because $E_{ij}$ reads coordinate $j$ and puts it in position $i$. To prove the second, apply both sides to each $e_s^{(p)}$: both produce $\delta_{\ell s}\delta_{jk}e_i^{(m)}$.

For square units, this also gives
$$
E_{ij}=e_i e_j^{\mathsf T},\qquad
E_{ij}^2=\delta_{ij}E_{ij},\qquad
I_n=\sum_{i=1}^n E_{ii}.
$$
In particular, $E_{ii}$ is [[02 - Ring Theory/Concepts/Nilpotent and Idempotent Elements#Definition|idempotent]] since $E_{ii}^2=E_{ii}$. For $i\ne j$, $E_{ij}$ is [[02 - Ring Theory/Concepts/Nilpotent and Idempotent Elements#Definition|nilpotent]] since $E_{ij}^2=0$. See [[04 - Linear Algebra and Modules/Exercises/Exercise LA33 - Products with Matrix Units|Exercise LA33]] for extraction of rows, columns, and entries by matrix units.

## Special Matrices

> [!info] Definitions (Basic Matrix Patterns)
> The following conditions describe the entries of a matrix. Except for the zero matrix, the matrices in this table are square, with size $n\times n$.
>
> | Name | Definition |
> |------|------------|
> | Zero matrix $0_{m\times n}$ | Every entry equals $0$. |
> | Identity matrix $I_n$ | $(I_n)_{ij}=\delta_{ij}$. |
> | Scalar matrix $cI_n$ | Every diagonal entry equals the same scalar $c\in F$, and every off-diagonal entry is $0$. |
> | Diagonal matrix $\operatorname{diag}(d_1,\ldots,d_n)$ | Entry $(i,i)$ is $d_i$, and $a_{ij}=0$ whenever $i\ne j$. |
> | Upper triangular matrix | $a_{ij}=0$ whenever $i>j$. |
> | Lower triangular matrix | $a_{ij}=0$ whenever $i<j$. |
> | Strictly upper triangular matrix | $a_{ij}=0$ whenever $i\ge j$, including the diagonal. |
> | Strictly lower triangular matrix | $a_{ij}=0$ whenever $i\le j$, including the diagonal. |
> | Upper unitriangular matrix | Upper triangular, with $a_{ii}=1$ for every $i$. |
> | Lower unitriangular matrix | Lower triangular, with $a_{ii}=1$ for every $i$. |

The diagonal entries are allowed to vanish in a diagonal or triangular matrix. Scalar matrices are a special case of diagonal matrices; $I_n$ and $0_{n\times n}$ are scalar matrices. A matrix that is both upper and lower triangular is diagonal, since the two conditions force every off-diagonal entry to vanish. For $A\in M_{m\times n}(F)$,
$$
I_mA=A=AI_n,
$$
as follows directly from the Kronecker-delta entries of the two identity matrices.

Upper unitriangular means $I_n+N$ with $N$ strictly upper triangular; its diagonal entries are $1$, whereas a strictly upper triangular matrix has diagonal entries $0$. The lower triangular versions have the same distinction.

> [!example] Distinguishing the Patterns
> Over $\mathbb R$,
> $$
> \begin{pmatrix}2&0\\0&3\end{pmatrix}
> \quad\text{is diagonal but not scalar},\qquad
> \begin{pmatrix}2&5\\0&3\end{pmatrix}
> \quad\text{is upper triangular but not diagonal}.
> $$
> The matrix $\begin{pmatrix}0&5\\0&0\end{pmatrix}$ is strictly upper triangular.

[[01 - Group Theory/Concepts/Symmetric Groups#Permutation Matrices|Permutation matrices]] have exactly one $1$ in each row and column, with all other entries $0$. Over $\mathbb R$, they are orthogonal matrices.

Other common conditions use the [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms#Transpose and Conjugate Transpose|transpose or conjugate transpose]]. In the following table, every matrix is square:

| Name | Scalar field | Definition |
|------|--------------|------------|
| [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms#Symmetric Matrices\|Symmetric matrix]] | Any field $F$ | $A^{\mathsf T}=A$, equivalently $a_{ij}=a_{ji}$. |
| [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms#Hermitian Matrices\|Hermitian matrix]] | $\mathbb C$ | $H^*=H$, where $H^*=\overline H^{\mathsf T}$. |
| [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Orthogonal Matrices\|Orthogonal matrix]] | $\mathbb R$ | $Q^{\mathsf T}Q=I_n$, equivalently $Q^{-1}=Q^{\mathsf T}$. |
| [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Unitary Matrices\|Unitary matrix]] | $\mathbb C$ | $U^*U=I_n$, equivalently $U^{-1}=U^*$. |

For real matrices, Hermitian means symmetric and unitary means orthogonal. Symmetry or Hermitian symmetry compares a matrix with its transpose or adjoint; orthogonality or unitarity compares the transpose or adjoint with its inverse. These conditions are distinct. Definitions, proofs, and examples are given in the linked sections.

## Elementary Matrices

> [!info] Definition (Elementary Matrix)
> An **elementary matrix** is obtained from the [[#Special Matrices|identity matrix]] $I_n$ by one elementary row operation. Left multiplication by this matrix performs that operation on any matrix with $n$ rows. In the table, $i\ne j$, $a\in F$, and $c\in F^\times$. The symbols $E_{ij}$ denote [[#Matrix Units|matrix units]].

| Row operation | Elementary matrix | Inverse |
|---------------|-------------------|---------|
| Add $a$ times row $j$ to row $i$ | $T_{ij}(a)=I_n+aE_{ij}$ | $T_{ij}(-a)$ |
| Swap rows $i,j$ | $S_{ij}=I_n-E_{ii}-E_{jj}+E_{ij}+E_{ji}$ | $S_{ij}$ |
| Multiply row $i$ by $c\ne0$ | $D_i(c)=I_n+(c-1)E_{ii}$ | $D_i(c^{-1})$ |

The row effects follow from the entries of these matrices: $(T_{ij}(a)A)_{ik}=a_{ik}+a\,a_{jk}$, the two affected rows of $S_{ij}A$ are exchanged, and row $i$ of $D_i(c)A$ is scaled by $c$. All other rows stay fixed. Each inverse reverses the corresponding operation, so all three types are invertible. The nonzero condition on $c$ is essential.

For right multiplication, $AT_{ij}(a)$ adds $a$ times **column $i$ to column $j$**. This follows from $Ae_i e_j^{\mathsf T}$: it places column $i$ of $A$ in column $j$ and makes the other columns zero. Similarly, $AS_{ij}$ swaps columns $i,j$, and $AD_i(c)$ scales column $i$.

> [!warning] Matrix units and elementary matrices
> $E_{ij}$ and $I_n+aE_{ij}$ are different objects. For $i\ne j$, the first has square zero and is singular, while the second is an invertible elementary matrix. A permutation matrix for a single [[01 - Group Theory/Concepts/Symmetric Groups#Cycle Notation|transposition]] is elementary. A general permutation matrix need not come from one elementary row operation.

If row operations $R_1,\ldots,R_r$ are performed in that order, with elementary matrices $Q_1,\ldots,Q_r$, the final matrix is
$$
Q_r\cdots Q_2Q_1A.
$$
The matrix nearest to $A$ acts first. See [[04 - Linear Algebra and Modules/Exercises/Exercise LA34 - Elementary Matrices in a Row Reduction|Exercise LA34]] for a worked reduction and [[04 - Linear Algebra and Modules/Concepts/Determinants#Row Reduction|how row operations affect the determinant]].

## Definition

> [!info] Definition (Matrix of a Linear Transformation)
> Let $T: V \to W$ be a [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|linear transformation]] between finite-dimensional $F$-vector spaces, with [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Ordered Bases and Coordinates|ordered bases]] $\mathcal{B} = (v_1, \ldots, v_n)$ for $V$ and $\mathcal{C} = (w_1, \ldots, w_m)$ for $W$. The **matrix of $T$** with respect to $\mathcal{B}$ and $\mathcal{C}$ is:
> $$
> [T]_{\mathcal{B}}^{\mathcal{C}} = [a_{ij}] \in M_{m \times n}(F)
> $$
> where $T(v_j) = \sum_{i=1}^m a_{ij} w_i$.

## Intuition

### Why Linear Transformations Have Matrices

Let $T:V\to W$ be linear between finite-dimensional vector spaces over the same field $F$. Fix ordered bases $\mathcal B=(v_1,\ldots,v_n)$ of $V$ and $\mathcal C=(w_1,\ldots,w_m)$ of $W$. Every input $v$ has a unique expansion $v=\sum_{j=1}^n x_jv_j$. Linearity then gives $T(v)=\sum_{j=1}^n x_jT(v_j)$. So the $n$ images $T(v_j)$ determine the map on all of $V$. [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Ordered Bases and Coordinates|Ordered bases and coordinates]] · [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Key Properties|Linearity]]

Write $T(v_j)=\sum_{i=1}^m a_{ij}w_i$. Put the coordinates of $T(v_j)$ in column $j$ of $A=(a_{ij})$. Substituting these expansions gives
$$
T(v)=\sum_{j=1}^n x_jT(v_j)
=\sum_{i=1}^m\left(\sum_{j=1}^n a_{ij}x_j\right)w_i.
$$
The inner sum is exactly entry $i$ of $A[v]_{\mathcal B}$, so $[T(v)]_{\mathcal C}=A[v]_{\mathcal B}$. The coordinate column $[v_j]_{\mathcal B}$ has a single $1$ in position $j$, so evaluating the identity at $v_j$ forces column $j$ to be $[T(v_j)]_{\mathcal C}$. This proves uniqueness for the chosen bases. The matrix has $m$ rows for output coordinates and $n$ columns for input basis vectors. Its entries depend on the [[#Change of Basis|choice of bases]].

> [!example] A Cyclic Coordinate Permutation
> Let $\sigma$ be a permutation of $\{1,\ldots,n\}$. Its [[01 - Group Theory/Concepts/Symmetric Groups#Action on Coordinates|action on coordinates]] defines $T_\sigma:F^n\to F^n$ by moving the coordinate in position $j$ to position $\sigma(j)$. Thus $(T_\sigma x)_i=x_{\sigma^{-1}(i)}$. For $x,y\in F^n$ and $\alpha,\beta\in F$, every output coordinate satisfies
> $$
> \bigl(T_\sigma(\alpha x+\beta y)\bigr)_i
> =\alpha x_{\sigma^{-1}(i)}+\beta y_{\sigma^{-1}(i)}
> =\bigl(\alpha T_\sigma x+\beta T_\sigma y\bigr)_i.
> $$
> Hence $T_\sigma$ is linear. Because $T_\sigma T_\tau$ and $T_{\sigma\tau}$ both send $e_j$ to $e_{\sigma(\tau(j))}$, the assignment $\sigma\mapsto T_\sigma$ is a [[01 - Group Theory/Concepts/Group Homomorphisms#Definition|group homomorphism]] into $GL_n(F)$, with $T_{\sigma^{-1}}$ inverse to $T_\sigma$.
>
> For $\sigma=(123)$, the map is $T_\sigma(x_1,x_2,x_3)=(x_3,x_1,x_2)$. It sends $e_1$ to $e_2$, $e_2$ to $e_3$, and $e_3$ to $e_1$. These images give the columns of its matrix in the standard basis.
> $$
> A=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix},
> \qquad
> A\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}
> =\begin{pmatrix}x_3\\x_1\\x_2\end{pmatrix}.
> $$
> This is the three-cycle matrix in [[04 - Linear Algebra and Modules/Exercises/Exercise LA138 - Three Complex Diagonalizations|Exercise LA138(b)]].

#### Beyond Finite-Dimensional Vector Spaces

**Any field.** The proof works over every field $F$, including a [[03 - Field Theory/Concepts/Finite Fields#Definition|finite field]] such as $\mathbb F_2$. It uses only the field operations and the existence of a basis.

**Modules over a ring.** Over a [[02 - Ring Theory/Concepts/Ring Definition#Definition|commutative ring]] $R$, a [[04 - Linear Algebra and Modules/Concepts/Module Homomorphisms#Definition|homomorphism]] between finite [[04 - Linear Algebra and Modules/Concepts/Free Modules#Characterizations|free modules]] over $R$ has a unique matrix once the two ordered bases are fixed. The same column rule works over a noncommutative ring for free [[04 - Linear Algebra and Modules/Concepts/Module Definition#Right Modules and Bimodules|right modules]] by writing the coefficients on the right of the basis vectors. For free [[04 - Linear Algebra and Modules/Concepts/Module Definition#Definition|left modules]], use row coordinates and multiply by the matrix on the right.

For [[04 - Linear Algebra and Modules/Concepts/Finitely Generated Modules#Definition|finitely generated modules]] written as [[04 - Linear Algebra and Modules/Concepts/Quotient Modules#Definition|quotients]] $R^n/K$ and $R^m/L$ over a commutative ring, choose a lift in $R^m$ for the image of each standard generator of $R^n$. These lifts are the columns of a matrix $A$. The rule $x+K\mapsto Ax+L$ is [[04 - Linear Algebra and Modules/Concepts/Module Homomorphisms#Mapping property|well-defined]] exactly when $A(K)\subseteq L$, since two representatives differ by an element of $K$. Different lifts can induce the same map. For example, both $(2)$ and $(6)$ induce the map $\mathbb Z/2\mathbb Z\to\mathbb Z/4\mathbb Z$ sending $1\bmod 2$ to $2\bmod 4$. Both send $2\mathbb Z$ into $4\mathbb Z$, and their difference is divisible by $4$. With infinite generating sets, the same construction uses a matrix with finite support in each column, since a free module consists of finite linear combinations of its basis vectors. [[04 - Linear Algebra and Modules/Concepts/Finitely Generated Modules#Presentations|Module presentations]]

**Infinite-dimensional algebra.** With [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Definition|Hamel bases]], every vector has finite support. Each column still records the image of one basis vector and has finitely many nonzero entries. Any input therefore uses only a finite sum of columns. With the row vectors used in [[04 - Linear Algebra and Modules/Concepts/Infinite Matrices#Relation to Infinite-Dimensional Linear Maps|Infinite Matrices]], this condition becomes row-finiteness.

**Functional analysis.** Let $T:H_1\to H_2$ be a bounded linear operator between separable Hilbert spaces with [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Bases and Norm Convergence|orthonormal bases]] $(e_j)$ and $(f_i)$. Define $a_{ij}$ as the $i$th coordinate of $Te_j$ in $(f_i)$. For $x=\sum_j x_j e_j$, with convergence in [[04 - Linear Algebra and Modules/Concepts/Inner Product Spaces#Induced Structures|norm]], boundedness lets $T$ pass through the norm limit of the partial sums. Taking the $i$th output coordinate, which is continuous, gives
$$
Tx=\lim_{N\to\infty}\sum_{j=1}^N x_jTe_j,
\qquad (Tx)_i=\sum_j a_{ij}x_j .
$$
On $\ell^2$, consider the diagonal array $\operatorname{diag}(1,2,3,\ldots)$. It is already unbounded on finite-support sequences, since it sends the unit vector $e_j$ to $je_j$. Its formal product with $(1/j)_{j\ge 1}\in\ell^2$ is the constant sequence $(1,1,\ldots)$, outside $\ell^2$.

The norm-limit argument also applies to bounded linear maps between Banach spaces with [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Bases and Norm Convergence|Schauder bases]], which give unique norm-convergent expansions. Even separable Banach spaces may lack a Schauder basis. [Enflo, Acta Mathematica 130 (1973), Theorem 1, printed p. 310, PDF p. 2](https://projecteuclid.org/journals/acta-mathematica/volume-130/issue-none/A-counterexample-to-the-approximation-problem-in-Banach-spaces/10.1007/BF02392270.pdf#page=2)

## Key Properties

Use fixed ordered bases in each space. Take [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Space of Linear Transformations|sums and scalar multiples]] of maps with the same domain and codomain. For [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Key Properties|composition]], use the same basis for the intermediate space.

1. $[T(v)]_{\mathcal{C}} = [T]_{\mathcal{B}}^{\mathcal{C}} [v]_{\mathcal{B}}$
2. $[S \circ T]_{\mathcal{B}}^{\mathcal{D}} = [S]_{\mathcal{C}}^{\mathcal{D}} [T]_{\mathcal{B}}^{\mathcal{C}}$
3. $[T + S] = [T] + [S]$
4. $[\alpha T] = \alpha [T]$
5. When $\dim V=\dim W$, $T$ is [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Types of Linear Transformations|invertible]] iff its square matrix $[T]$ is invertible.

## Change of Basis

> [!info] Definition (Change of Basis Matrix)
> For ordered bases $\mathcal{B}=(v_1,\ldots,v_n)$ and $\mathcal{B}'=(v'_1,\ldots,v'_n)$ of $V$, define
> $$
> P=\begin{pmatrix}[v'_1]_{\mathcal B}&\cdots&[v'_n]_{\mathcal B}\end{pmatrix}.
> $$
> Thus its columns describe the **new basis in old coordinates**, and
> $$
> [v]_{\mathcal B}=P[v]_{\mathcal B'},\qquad
> [v]_{\mathcal B'}=P^{-1}[v]_{\mathcal B}.
> $$

Indeed, writing $v=\sum_j x'_jv'_j$ and taking old coordinates gives $[v]_{\mathcal B}=\sum_j x'_j[v'_j]_{\mathcal B}$. Since both coordinate maps are [[04 - Linear Algebra and Modules/Concepts/Linear Transformations#Types of Linear Transformations|isomorphisms]], $P$ is invertible. Specifying this direction is necessary before writing a similarity formula.

> [!abstract] Proposition 4.3.5(a) (Artin) — Similar matrices
> Let $T:V\to V$ be a linear operator. If $[T]_{\mathcal{B}} = A$ and $[T]_{\mathcal{B}'} = A'$, then:
> $$
> A' = P^{-1}AP.
> $$
> Matrices related this way are called **[[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity#Definition|similar]]**.
>
> **Proof.** For every $v$, the old and new coordinates of $T(v)$ satisfy
> $$
> PA'[v]_{\mathcal B'}=[T(v)]_{\mathcal B}
> =A[v]_{\mathcal B}=AP[v]_{\mathcal B'}.
> $$
> Hence $PA'=AP$, and multiplying on the left by $P^{-1}$ gives the formula. Conversely every invertible $P$ specifies a new basis by its columns, as in part (b) [S1, printed p. 109, PDF p. 121]. $\square$

## Invariants Under Similarity

Similar matrices share:
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinant]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity#Trace|Trace]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors#Characteristic Polynomial|Characteristic polynomial]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues]]
- [[04 - Linear Algebra and Modules/Concepts/Rank and Nullity|Rank]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity#Minimal Polynomial|Minimal polynomial]]

## Examples

> [!example] Example 1: Derivative operator
> Let $D:P_2\to P_2$ be [[02 - Ring Theory/Concepts/Polynomial Derivations#Definition|formal differentiation]] on $P_2=F[x]_{\le 2}$. In the [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Standard Monomial Basis|standard monomial basis]] $(1,x,x^2)$, the images $0,1,2x$ give
> $$
> [D] = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}
> $$

> [!example] Example 2: Rotation
> In the standard basis of $\mathbb R^2$, [[01 - Group Theory/Concepts/Orthogonal Transformations of the Plane#Rotations and Reflections|rotation through an angle]] $\theta$ about the origin has matrix
> $$
> [R_\theta] = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
> $$

> [!example] Example 3: Change of basis
> Over $\mathbb R$, let $\mathcal B=(e_1,e_2)$ and $\mathcal B'=((1,1)^{\mathsf T},(1,-1)^{\mathsf T})$. The [[#Change of Basis|change-of-basis matrix]] and its inverse are
> $$
> P=\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad
> P^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}.
> $$
> For $v=(3,1)^{\mathsf T}$, old coordinates are $(3,1)^{\mathsf T}$ and new coordinates are $P^{-1}(3,1)^{\mathsf T}=(2,1)^{\mathsf T}$. Indeed, $v=2(1,1)^{\mathsf T}+(1,-1)^{\mathsf T}$.

## Canonical Forms

Each form represents $A\in M_n(F)$ in a suitable basis. The [[#Change of Basis|change of basis]] gives $P^{-1}AP$ with $P$ in the [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Definition|general linear group]] $GL_n(F)$.

| Form | When it exists over $F$ | What it records |
|------|--------------------------|-----------------|
| [[04 - Linear Algebra and Modules/Concepts/Diagonalization#Definition\|Diagonal]] | $A$ has an eigenbasis over $F$. | [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors#Definition\|Eigenvalues]] with multiplicities, up to order. |
| [[04 - Linear Algebra and Modules/Concepts/Jordan Canonical Form#Definition\|Jordan]] | The [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors#Characteristic Polynomial\|characteristic polynomial]] splits over $F$, as it always does over $\mathbb C$. | Eigenvalues and Jordan block sizes, up to block order. |
| [[04 - Linear Algebra and Modules/Concepts/Cyclic Vectors and Companion Matrices#Rational Canonical Form\|Rational canonical]] | Always, over any field $F$. | [[04 - Linear Algebra and Modules/Concepts/Cyclic Vectors and Companion Matrices#Companion Matrix\|Companion blocks]] in invariant-factor order. |

## Theorems

> [!abstract] Proposition (independent) — Products of strict triangular matrices
> A product of $r\ge1$ strictly upper triangular $n\times n$ matrices has zero $(i,j)$ entry whenever $j-i<r$. In particular every product of $n$ such matrices vanishes, even if the factors differ.

**Proof.** An entry in the matrix product is a sum over intermediate indices. A nonzero term requires a chain $i=i_0<i_1<\cdots<i_r=j$, so $j-i\ge r$. Reversing the inequalities proves the lower triangular version. This explains why the exponential of a strictly upper triangular complex matrix and the [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms#Nilpotent and Global Boundaries|logarithm of a unitriangular matrix]] reduce to finite sums.

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Infinite Matrices|Infinite Matrices]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|Matrix Centralizers and Similarity]]
- [[04 - Linear Algebra and Modules/Concepts/Linear Transformations|Linear Transformations]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension|Basis and Dimension]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]
- [[04 - Linear Algebra and Modules/Concepts/Diagonalization|Diagonalization]]
- [[01 - Group Theory/Concepts/Symmetric Groups#Permutation Matrices|Symmetric Groups — Permutation Matrices]]
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory]] (group homomorphisms to $GL(V)$)

### Applications

- [[04 - Linear Algebra and Modules/Concepts/Hilbert-Schmidt Norm#Definition|Hilbert-Schmidt Norm]] measures the size of a complex matrix in orthonormal coordinates.
- [[06 - Representation Theory/Concepts/Exponential Map#Computing Exponentials|Exponential Map]] evaluates the matrix series using canonical forms.
- [[04 - Linear Algebra and Modules/Concepts/Quadratic Forms#Change of Basis and Congruence|Quadratic Forms]] explains why changing the basis of a form gives a congruence.
- [[04 - Linear Algebra and Modules/Concepts/Indefinite Bilinear Forms and Lorentz Groups#Column Criterion|Indefinite Bilinear Forms and Lorentz Groups]] gives the column criterion for an indefinite orthogonal matrix.
- [[04 - Linear Algebra and Modules/Concepts/Perfect Pairings over Finite Local Rings#Matrix Criterion|Perfect Pairings over Finite Local Rings]] tests a pairing by its matrix on a finite free module.
- [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms|Matrix Logarithms]]
- [[04 - Linear Algebra and Modules/Concepts/Jordan Canonical Form|Jordan Canonical Form]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

This note has a named source with printed-page and physical-PDF-page provenance, and the cited bounded slice was checked for the core definitions or results used here. Because the note may also contain independent exposition or claims beyond that slice, its overall status remains partially verified unless a claim-level audit is recorded.

The zero, identity, diagonal, and upper triangular definitions were checked on [S1, Ch. 1, §1.1, printed p. 6, PDF p. 18]. The matrix-unit and standard-vector definitions, expansions, and product rules were checked on [S1, Ch. 1, §1.1, (1.1.21)–(1.1.25), printed pp. 9–10, PDF pp. 21–22]. The three elementary types, their row effects, and the source proof of invertibility are in [S1, Ch. 1, §1.2, (1.2.3)–(1.2.5), Lemma 1.2.6, printed pp. 10–11, PDF pp. 22–23]. All these pages were rendered and visually inspected.

The scalar, lower triangular, strict triangular, and unitriangular terminology is explicitly defined here by its entry conditions. The entrywise basis verification, basis-vector multiplication proof, right-multiplication effects, and numerical examples are independent explanations for this vault.

The added Hermitian/orthogonal/unitary comparison summarizes the definitions checked in [S1, Ch. 8, §8.3, printed p. 233, PDF p. 245; Ch. 9, §9.1, printed pp. 261–262, PDF pp. 273–274]. Their linked concept sections contain the source locators, independent equivalence proofs, and examples.

The proof and coordinate-permutation example in the section on why linear transformations have matrices are independent derivations based on the linked vault notes.

The extension to free modules, the quotient construction, and the operator-coordinate formula are independent derivations. The Hilbert-space argument uses the orthonormal basis expansion and the continuity of the inner product. The Banach-space counterexample invokes Enflo's Theorem 1. [Melrose, Hilbert Spaces, Corollary 3.1 and Theorem 3.2, printed pp. 66 and 69, PDF pp. 2 and 5](https://math.mit.edu/~rbm/18.102Sp20/Chapter3.pdf#page=5)

The canonical-form table uses Artin's eigenbasis criterion [S1, §4.6, printed p. 117, PDF p. 129] and Lang's invariant factors and Jordan blocks [S2, Ch. XIV, §2, Theorems 2.1 and 2.4, Corollary 2.5, printed pp. 557–559, PDF pp. 572–574]. The linked notes explain the split-polynomial condition and the block conventions.

The matrix representation and change-of-basis conventions were visually checked against [S1, Ch. 4, §4.2, Proposition 4.2.5, printed p. 105, PDF p. 117; (4.2.12) and Proposition 4.2.13, printed p. 106, PDF p. 118; §4.3, Proposition 4.3.5 and its proof, printed p. 109, PDF p. 121]. The earlier vault text had reversed the coordinate direction while retaining the other direction's similarity formula; the definition and example now consistently use the new-basis-in-old-coordinates convention. This was a vault inconsistency, not an error in Artin. The proof above is independently presented.
