---
title: "Daily Exercise List: 2026-12-05"
date: 2026-12-05
type: daily-exercise-list
tags:
  - daily-exercise-list
---

# Daily Exercise List: 2026-12-05

## Random Review

<!-- exercise-manager:exercises:start -->
1. [ ] [[04 - Linear Algebra and Modules/Exercises/Exercise LA156 - Power-Method Approximation of a Dominant Eigenvalue|Exercise LA156: Power-Method Approximation of a Dominant Eigenvalue]] <!-- exercise-manager:unit 9d9243344a1c1ad48d62e0ba9ae7cb569feb9d7419ea46094935b457581526a1 -->

   **Source:** Michael Artin, Algebra, 2nd ed., Ch. 4, Miscellaneous Problems, Ex. M.3, printed p. 130, PDF p. 142

   > [!question] Exercise M.3
   > Compute the largest eigenvalue of $A=\begin{pmatrix}3&1\\3&4\end{pmatrix}$ to three-place accuracy using a method based on Exercise M.2.

2. [ ] [[04 - Linear Algebra and Modules/Exercises/Exercise LA123 - When Every Vector Is an Eigenvector|Exercise LA123: When Every Vector Is an Eigenvector]] <!-- exercise-manager:unit b915d34c3a19af364dac3ca5d23ce3773963dc8153faeacc7a4ee4d8008242ac -->

   **Source:** Michael Artin, Algebra, 2nd ed., Ch. 4, §4, Ex. 4.8, printed p. 127, PDF p. 139

   > [!question] Exercise 4.8
   > Let $T$ be a linear operator on a finite-dimensional vector space for which every nonzero vector is an eigenvector. Prove that $T$ is multiplication by a scalar.

3. [ ] [[01 - Group Theory/Exercises/Exercise G188 - Automorphism Groups and Inner Automorphisms|Exercise G188: Automorphism Groups and Inner Automorphisms]] <!-- exercise-manager:unit 2060ab63149fe01b8920882cf5e9c55dfd8db8e6f81ce119ed4bc55a84e8fd58 -->

   **Source:** Michael Artin, Algebra, 2nd ed., Ch. 6, Miscellaneous Ex. M.2, printed p. 193, PDF p. 205; Serge Lang, Algebra, rev. 3rd ed., Ch. I, Groups, Exercise 6, printed p. 75, PDF p. 90

   > [!question] Miscellaneous Exercise M.2
   > (a) Prove that the set $\operatorname{Aut}G$ of automorphisms of a group $G$ forms a group, the law of composition being composition of functions.
   >
   > (b) Prove that the map $\varphi:G\to\operatorname{Aut}G$ defined by $g\mapsto$ conjugation by $g$ is a homomorphism, and determine its kernel.
   >
   > (c) The automorphisms obtained as conjugation by a group element are called inner automorphisms. Prove that the set of inner automorphisms, the image of $\varphi$, is a normal subgroup of $\operatorname{Aut}G$.
   
   > [!question] Lang Exercise 6
   > Prove that the group of inner automorphisms of a group $G$ is normal in $\operatorname{Aut}(G)$.
<!-- exercise-manager:exercises:end -->

## Systematic Progress

<!-- exercise-manager:systematic:start -->
1. [ ] [[04 - Linear Algebra and Modules/Exercises/Exercise LA274 - Polar Decomposition|Exercise LA274: Polar Decomposition]] <!-- exercise-manager:systematic-unit f3956f5cff40a3471bad0ac2d8ba05cabffcc2e9b982cb6480b79598a7086a41 -->

   **Source:** Michael Artin, Algebra, 2nd ed., Ch. 8, Miscellaneous Ex. M.8, printed pp. 259–260, PDF pp. 271–272

   > [!question] Miscellaneous Problem M.8
   > Let $A$ be a nonsingular complex matrix.
   >
   > **(a)** Prove that there is a unique positive Hermitian matrix $B$ such that $B^2=A^*A$.
   >
   > **(b)** Prove that $AB^{-1}$ is unitary.
   >
   > **(c)** Deduce that $A$ can be written $A=UP$, where $U$ is unitary and $P$ is positive Hermitian.
   >
   > **(d)** Prove that this decomposition is unique.
   >
   > **(e)** Describe the orbit space for left multiplication of $U_n$ on $GL_n(\mathbb C)$.

2. [ ] [[04 - Linear Algebra and Modules/Exercises/Exercise LA275 - Positive Spanning and Half Spaces|Exercise LA275: Positive Spanning and Half Spaces]] <!-- exercise-manager:systematic-unit 58211a8559c5bb61269a37e5d0a7370d9f28acfd4f592eea762986fa30d9e82e -->

   **Source:** Michael Artin, Algebra, 2nd ed., Ch. 8, Miscellaneous Ex. M.9, printed p. 260, PDF p. 272

   > [!question] Miscellaneous Problem M.9
   > Let $S=\{v_1,\ldots,v_k\}$ be a finite set of nonzero vectors in a real inner-product space $V$.
   >
   > **(a)** Show that $S$ is not contained in a closed half space if and only if, for every nonzero $w\in V$, some $v_i$ satisfies $v_i\cdot w<0$.
   >
   > **(b)** If $S$ is not contained in a closed half space, prove that deleting any one vector leaves a set that spans $V$.
   >
   > **(c)** Prove that the following conditions are equivalent:
   >
   > 1. $S$ is not contained in a closed half space.
   > 2. Every vector of $V$ is a linear combination of the $v_i$ with positive coefficients.
   > 3. The vectors $v_i$ span $V$, and $0$ is a linear combination of them with positive coefficients.

3. [ ] [[04 - Linear Algebra and Modules/Exercises/Exercise LA276 - Fourier Interpolation and Fourier Eigenvalues|Exercise LA276: Fourier Interpolation and Fourier Eigenvalues]] <!-- exercise-manager:systematic-unit c022cf0c27594af62b661297a97fa6632f44da8a27d39aba73b3401b8abd4566 -->

   **Source:** Michael Artin, Algebra, 2nd ed., Ch. 8, Miscellaneous Ex. M.10, printed p. 260, PDF p. 272

   > [!question] Miscellaneous Problem M.10
   > Let $\zeta=e^{2\pi i/n}$, and let $A=(a_{ij})$ be the $n\times n$ Fourier matrix indexed by $0\le i,j<n$, with $a_{ij}=\zeta^{ij}$. Given complex numbers $b_0,\ldots,b_{n-1}$, find a polynomial $f$ of degree at most $n-1$ such that $f(\zeta^\nu)=b_\nu$.
   >
   > **(a)** Express the coefficients of $f$ using $A^{-1}=n^{-1}A^*$.
   >
   > **(b)** Show that $A$ is symmetric and normal, and compute $A^2$ and $A^4$.
   >
   > **(c)** Determine the eigenvalues of $A$.
<!-- exercise-manager:systematic:end -->

<!-- Continue the source in order here. This section is preserved on re-export. -->

## Notes
