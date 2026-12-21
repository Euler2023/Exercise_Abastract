---
title: "Exercise Rep44: Adjoint Map from SL2R to the Lorentz Group"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - adjoint-representation
  - lorentz-group
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Miscellaneous Ex. M.8, printed p. 288, PDF p. 300"
created: 2026-08-24
---

# Exercise Rep44: Adjoint Map from SL2R to the Lorentz Group

## Problem Statement

> [!question] Miscellaneous Exercise M.8
> Two-dimensional space-time is the space of real three-dimensional column vectors, with Lorentz form $(Y,Y')=Y^{\mathsf T}I_{2,1}Y'=y_1y'_1+y_2y'_2-y_3y'_3$. The space $W$ of real trace-zero $2\times2$ matrices has basis $B=(w_1,w_2,w_3)$, where
>
> $$
> w_1=\begin{pmatrix}1&0\\0&-1\end{pmatrix},
> \quad
> w_2=\begin{pmatrix}0&1\\1&0\end{pmatrix},
> \quad
> w_3=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
> $$
>
> (a) Show that if $A=BY$ and $A'=BY'$ are trace-zero matrices, the Lorentz form carries over to $(A,A')=y_1y'_1+y_2y'_2-y_3y'_3=\frac12\operatorname{trace}(AA')$.
>
> (b) The group $SL_2$ operates by conjugation on $W$. Use this operation to define a homomorphism $\varphi:SL_2\to O_{2,1}$ whose kernel is $\{\pm I\}$.
>
> (c) Prove that $O_{2,1}$ has four connected components and that the image of $\varphi$ is the component containing the identity.

## Hints

> [!hint]- Hint 1
> Use cyclicity of trace for invariance and the signs of determinant and the last time coordinate for components.

> [!hint]- Hint 2
> Lift spatial rotations using half angles. Determine what conjugation by a positive diagonal matrix does to $w_2,w_3$.

## Solution

> [!success]- Solution
> ### Approach
> Match the image of the time axis by lifting a boost and a rotation, then lift the remaining stabilizer to prove surjectivity onto the identity component.
>
> ### Proof
> **(a)** For
>
> $$
> A=\begin{pmatrix}y_1&y_2+y_3\\y_2-y_3&-y_1\end{pmatrix},
> $$
>
> direct multiplication gives
>
> $$
> \frac12\operatorname{tr}(AA')=y_1y'_1+y_2y'_2-y_3y'_3.
> $$
>
> **(b)** Conjugation preserves trace and satisfies
>
> $$
> \operatorname{tr}\bigl((PAP^{-1})(PA'P^{-1})\bigr)=\operatorname{tr}(AA'),
> $$
>
> so its matrix in the basis $B$ defines $\varphi(P)\in O_{2,1}$. Composing conjugations gives $\varphi(PQ)=\varphi(P)\varphi(Q)$. A kernel element commutes with $w_1$, so it is diagonal. Commuting with $w_2$ makes its diagonal entries equal. Conversely scalars act trivially, and determinant one leaves $\{\pm I\}$.
>
> **(c)** For $Q\in O_{2,1}$, both $\det Q\in\{\pm1\}$ and the sign of the third coordinate of $Qe_3$ are locally constant. The latter is defined because
>
> $$
> q_{33}^2=1+q_{13}^2+q_{23}^2.
> $$
>
> To prove that each sign class is path connected, first suppose $q_{33}>0$ and write $Qe_3=(u,s)$, with $u\in\mathbb R^2$ and $s=\sqrt{1+\lVert u\rVert^2}$. Define
>
> $$
> B(u)=
> \begin{pmatrix}
> I_2+\dfrac{uu^{\mathsf T}}{1+s}&u\\
> u^{\mathsf T}&s
> \end{pmatrix}.
> $$
>
> Put $M=I_2+uu^{\mathsf T}/(1+s)$. The identities $Mu=su$ and $M^2=I_2+uu^{\mathsf T}$ show by block multiplication that $B(u)^{\mathsf T}I_{2,1}B(u)=I_{2,1}$. Also $B(u)e_3=(u,s)$ and $B(0)=I$. Thus $t\mapsto B(tu)$ is a path in $O_{2,1}$ from $I$ to $B(u)$; its determinant is constantly $1$.
>
> The matrix $B(u)^{-1}Q$ fixes $e_3$ and preserves its orthogonal complement, so it has the form $\operatorname{diag}(R,1)$ with $R\in O_2$ and $\det R=\det Q$. Within $O_2$, each determinant class is path connected: $SO_2$ is parametrized by rotations, and the determinant-negative class is its translate by a fixed reflection. Combining such a path with $t\mapsto B(tu)\operatorname{diag}(R,1)$ joins $Q$ to a fixed representative of its sign class.
>
> Left multiplication by $\operatorname{diag}(1,1,-1)$ transports the time-negative sign classes to the time-positive ones, so they too are path connected. All four pairs $(\delta,\varepsilon)$ occur, for example at $\operatorname{diag}(\delta\varepsilon,1,\varepsilon)$. Since the two signs are locally constant, no connected subset can cross between these four classes. They are therefore exactly the four connected components, and also the four path components.
>
> **Identifying the image.** The group $SL_2(\mathbb R)$ is path connected. Applying Gram–Schmidt to its columns writes any element as a rotation times an upper triangular matrix with diagonal $a,a^{-1}$ for $a>0$. Varying the rotation angle, $\log a$, and the remaining entry linearly to zero gives a path to $I$. The continuous image therefore lies in the $(+,+)$ component.
>
> Conversely put $R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ and $D_t=\operatorname{diag}(e^{t/2},e^{-t/2})$. Multiplying on the given basis gives
>
> $$
> \varphi(R_\theta)=\operatorname{diag}(R_{2\theta},1),\qquad
> \varphi(D_t)=\begin{pmatrix}
> 1&0&0\\0&\cosh t&\sinh t\\0&\sinh t&\cosh t
> \end{pmatrix}.
> $$
>
> Indeed $R_\theta$ fixes $w_3$ by conjugation and sends $w_1$ to $\cos(2\theta)w_1+\sin(2\theta)w_2$. The diagonal matrix multiplies the upper and lower off-diagonal entries by $e^t$ and $e^{-t}$.
>
> Given $Q$ in the $(+,+)$ component, write $Qe_3=(u,s)$ as above. Take $\sinh t=\|u\|$ and rotate the spatial vector $(0,\sinh t)$ to $u$ through an angle $2\theta$ (use $0$ when $u=0$). Then $\cosh t=s$, so $C=\varphi(R_\theta D_t)$ has $Ce_3=Qe_3$. The matrix $C^{-1}Q$ fixes $e_3$ and has determinant one, hence is $\operatorname{diag}(R_\beta,1)=\varphi(R_{\beta/2})$ for some $\beta$. This gives a preimage for every $Q$ in the component.
>
> $\square$

## Related Concepts

- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|Path Connectedness and Path Components]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Indefinite Bilinear Forms and Lorentz Groups|Indefinite Bilinear Forms and Lorentz Groups]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep14 - SL2C Action on Hermitian Matrices and Lorentz Space|Rep14]] — Compare the four-dimensional Lorentz action on Hermitian matrices.
- [[06 - Representation Theory/Exercises/Exercise Rep43 - Topological Structure of SL2R|Rep43]] — An explicit factorization gives the topology of the source group.
- [[06 - Representation Theory/Exercises/Exercise Rep47 - Complex Spin Isomorphism from the Adjoint Representation|Rep47]] — The analogous complex action reaches the full special orthogonal group.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA294 - Fixed-Trace Quadrics in SL2R|LA294]] — The same Lorentz form describes the quadrics of fixed trace.

## Notes

- This is the real split analogue of the spin map $SU_2\to SO_3$.
- **Source status:** The basis, form, and all three parts of M.8 were visually checked at [S1, Ch. 9, Misc. Ex. M.8, printed p. 288, PDF p. 300]. The trace calculation, kernel, and component proof are independent.
