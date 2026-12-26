---
title: "Exercise LA713: A Matrix Exponential Realizing the sl2 Reflection"
topic: linear-algebra
difficulty: intermediate
status: not-started
tags:
  - exercise
  - linear-algebra
  - matrix-exponential
  - lie-algebras
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 11, Section 11.8, Exercise 10, printed p. 343, PDF p. 348"
source_refs:
  - "S10/ch-11/sec-8/ex-10"
created: 2026-12-26
---

# Exercise LA713: A Matrix Exponential Realizing the sl2 Reflection

## Problem Statement

> [!question] Original Chapter 11, Exercise 10
> In this exercise, we give an alternative verification of the identity (11.19). Since the left-hand side of (11.19) is expressed in purely Lie-algebraic terms, we may do the calculation in any Lie algebra isomorphic to $\langle X_\alpha,Y_\alpha,H_\alpha\rangle$, for example, in $\mathfrak{sl}(2;\mathbb C)$ itself. That is to say, it suffices to prove the formula with $X_\alpha=X$, $Y_\alpha=Y$, and $H_\alpha=H$, where $X$, $Y$, and $H$ are the usual basis elements for $\mathfrak{sl}(2;\mathbb C)$.
>
> Show that
> $$
> \exp\left[\frac{\pi}{2}(\operatorname{ad}_X-\operatorname{ad}_Y)\right](H)
> =e^{\frac{\pi}{2}(X-Y)}He^{-\frac{\pi}{2}(X-Y)}=-H,
> $$
> as claimed.

> [!info] Background — Standard basis and the reflection in Proposition 11.35
> Hall uses
> $$
> X=\begin{pmatrix}0&1\\0&0\end{pmatrix},\qquad
> Y=\begin{pmatrix}0&0\\1&0\end{pmatrix},\qquad
> H=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
> $$
> Their brackets are $[H,X]=2X$, $[H,Y]=-2Y$ and $[X,Y]=H$ [S10, §4.6, unnumbered basis and (4.11), printed p. 96, PDF p. 107].
>
> Let $K$ be a connected compact matrix Lie group with maximal torus $T$ and Lie algebras $\mathfrak k,\mathfrak t$, respectively. Use an $\operatorname{Ad}(K)$-invariant inner product on $\mathfrak g=\mathfrak k_{\mathbb C}$ that is real on $\mathfrak k$ [S10, Chapter 11 introduction, printed p. 310, PDF p. 315]. Proposition 11.35 realizes the reflection perpendicular to each real root $\alpha$ by an element of the normalizer of $T$. Its proof chooses $Y_\alpha=X_\alpha^*$ and $x=\exp(\frac{\pi}{2}(X_\alpha-Y_\alpha))$. With $D_\alpha=\operatorname{ad}_{X_\alpha}-\operatorname{ad}_{Y_\alpha}$, (11.18) identifies $\operatorname{Ad}_x$ on $\mathfrak t$ with $e^{(\pi/2)D_\alpha}$. The proof checks that $D_\alpha$ annihilates $\alpha^\perp$ in $\mathfrak t$ and gives
> $$
> \begin{aligned}
> e^{(\pi/2)D_\alpha}(H_\alpha)
> &=e^{i\pi}(iX_\alpha+iY_\alpha+H_\alpha)/2\\
> &\quad-e^{-i\pi}(iX_\alpha+iY_\alpha-H_\alpha)/2\\
> &=-H_\alpha.
> \end{aligned}
> \tag{11.19}
> $$
> [S10, §11.7, proof of Proposition 11.35, printed pp. 336–337, PDF pp. 341–342.]

> [!warning] Source issue — Real and complex coroots
> Definition 11.34 gives $[B,X_\alpha]=i\langle\alpha,B\rangle X_\alpha$ for $B\in\mathfrak t$ and defines the real coroot $H_{\mathrm r}=2\alpha/\langle\alpha,\alpha\rangle$ [S10, §11.7, printed p. 335, PDF p. 340]. Thus $[H_{\mathrm r},X_\alpha]=2iX_\alpha$. The identification with the usual triple in the question and the eigenvectors used to obtain (11.19) require $H_{\mathrm c}=-iH_{\mathrm r}$.
>
> Indeed, the corresponding Chapter 7 root is $\gamma=-i\alpha$, since the inner product is linear in its second variable. On the semisimple summand, Theorem 7.19 gives the triple with $[X_\alpha,Y_\alpha]=H_{\mathrm c}=2\gamma/\langle\gamma,\gamma\rangle$ and the brackets (4.11) [S10, §7.3, Definition 7.13, printed p. 176, PDF p. 183, Theorem 7.19, (7.7) and (7.9), printed p. 178, PDF p. 185, and §11.7, printed p. 336, PDF p. 341]. The intervening (7.8) prints $\langle\gamma,X_\gamma\rangle=2$ in this notation. The preceding bracket comparison gives $\langle\gamma,H_{\mathrm c}\rangle=2$.
>
> The final sign change in (11.19) holds for both coroots. The calculation below uses the usual triple first and then passes to the real coroot.

## Hints

> [!hint]- Hint 1
> Set $A=X-Y$. Compute $A^2$ and compare $AH$ with $HA$.

> [!hint]- Hint 2
> Separate the even and odd powers in $e^{tA}$. To relate conjugation to the adjoint exponential, differentiate $e^{tA}He^{-tA}$.

## Solution

> [!success]- Solution
> ### Approach
> Exponentiating $X-Y$ at $\pi/2$ exchanges the two eigenlines of $H$. Compute that matrix explicitly and show that its conjugation action is the required operator exponential.
>
> ### Proof
> **The operator identity.** Write $A=X-Y$ and $D=\operatorname{ad}_A=\operatorname{ad}_X-\operatorname{ad}_Y$, so $D(B)=AB-BA$. For $F(t)=e^{tA}He^{-tA}$, differentiation of the convergent exponential series gives
> $$
> F'(t)=AF(t)-F(t)A=D(F(t)).
> $$
> Since $D$ commutes with every power of itself, the derivative of $e^{-tD}F(t)$ is zero. Its value at $t=0$ is $H$, so $e^{tD}(H)=e^{tA}He^{-tA}$.
>
> **The matrix calculation.** We have
> $$
> A=\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
> A^2=-I,\qquad AH=-(X+Y)=-HA.
> $$
> Summing the even and odd powers separately gives $e^{tA}=(\cos t)I+(\sin t)A$. Hence $e^{(\pi/2)A}=A$ and $e^{-(\pi/2)A}=-A=A^{-1}$. It follows that
> $$
> e^{(\pi/2)D}(H)=AHA^{-1}=-HAA^{-1}=-H.
> $$
>
> **Transfer to the root subalgebra.** Let $\varphi$ send $X,Y,H$ to $X_\alpha,Y_\alpha,H_{\mathrm c}$, respectively. The bracket relations give $\varphi D=D_\alpha\varphi$. Iterating and summing the series yields $\varphi e^{tD}=e^{tD_\alpha}\varphi$. Thus the adjoint exponential at $t=\pi/2$ negates $H_{\mathrm c}$ and, by complex linearity, also $H_{\mathrm r}=iH_{\mathrm c}$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Root Systems|Root Systems]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups#Unitary Matrices|Unitary Matrices]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA673 - A Trace Zero Formula for Two by Two Exponentials|LA673]] — The general trace-zero exponential reduces to the sine and cosine formula here because $\det A=1$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA684 - The Binomial Formula for Iterated Matrix Commutators|LA684]] — Expanding powers of the commutator gives a series proof of the same operator identity.
- [[06 - Representation Theory/Exercises/Exercise Rep188 - Reversing the Weights of sl2|Rep188]] — The product $e^Xe^{-Y}e^X$ gives the same matrix $A$ and reverses the weights in a representation.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA709 - The Normalizer of the Diagonal Torus in SU(n)|LA709]] — For $n=2$ the matrix $A$ represents the transposition in the normalizer of the diagonal torus.

## Notes

- **Source and proof.** Hall proves (11.19) by decomposing the coroot into eigenvectors and asks for a matrix verification. The calculation and the explicit conversion between coroot conventions are independent.
- **Check on the eigenvectors.** For $S=X_\alpha+Y_\alpha$ the brackets give $D_\alpha S=2H_{\mathrm c}$ and $D_\alpha H_{\mathrm c}=-2S$. Consequently $D_\alpha(iS\pm H_{\mathrm c})=\pm2i(iS\pm H_{\mathrm c})$, which explains both phases in (11.19).
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 11|Hall Chapter 11]]
