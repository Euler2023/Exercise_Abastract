---
title: "Exercise LA289: Fibres of the First-Column Map on SO3"
topic: linear-algebra
difficulty: beginner
status: not-started
tags:
  - exercise
  - linear-algebra
  - special-orthogonal-group
  - fibres
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Section 4, Ex. 4.2, printed p. 284, PDF p. 296"
created: 2026-08-24
---

# Exercise LA289: Fibres of the First-Column Map on SO3

## Problem Statement

> [!question] Exercise 4.2
> The rotation group $SO_3$ may be mapped to a $2$-sphere by sending a rotation matrix to its first column. Describe the fibres of this map.

> [!info] Artin's model of the rotation group
> Identify $e_1,e_2,e_3$ with $\mathbf i,\mathbf j,\mathbf k$, where $\mathbf i=\operatorname{diag}(i,-i)$. The unit sphere in their real span is the equator $E$ of $SU_2\simeq S^3$. It is a single conjugacy class by Proposition 9.3.5 [S1, Ch. 9, §9.3, (9.3.3) and (9.3.7), printed pp. 266–267, PDF pp. 278–279].
>
> By [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover#The Spin Homomorphism|Theorem 9.4.1(a)–(b)]], $\gamma:P\mapsto\gamma_P$, with $\gamma_P(X)=PXP^*$, maps $SU_2$ onto $SO_3$ with kernel $\{\pm I\}$. For $A\in E$ and $0<\theta<\pi$, the element $P=\cos\theta\,I+\sin\theta\,A$ gives a rotation about $A$ through $2\theta$ [S1, Ch. 9, §9.4, printed p. 269, PDF p. 281].

## Hints

> [!hint]- Hint 1
> The first column of a rotation $R$ is $Re_1$. Write $R=\gamma_P$. Which quaternion represents this column?

> [!hint]- Hint 2
> If $P$ and $P_0$ send $\mathbf i$ to the same point by conjugation, what does $P_0^{-1}P$ commute with?

> [!hint]- Hint 3
> Find the matrices in $SU_2$ preserving the two eigenspaces of $\mathbf i$. Track what happens to their angle parameter under $\gamma$.

## Solution

> [!success]- Solution
> ### Approach
> Lift the first-column map to $SU_2$. Compute a fibre there using the centralizer of $\mathbf i$, then identify the rotations represented by that fibre.
>
> ### Proof
> #### Conjugation on Artin's equator
> Write $c(R)=Re_1$. In the ordered basis $(\mathbf i,\mathbf j,\mathbf k)$ the first column of $\gamma_P$ is the coordinate vector of $\gamma_P(\mathbf i)$. Thus the composite is
>
> $$
> h=c\circ\gamma:SU_2\longrightarrow E,\qquad h(P)=P\mathbf iP^*.
> $$
>
> Fix any $v\in E$. Proposition 9.3.5 gives a $P_0\in SU_2$ with $P_0\mathbf iP_0^*=v$, since both matrices have trace zero. Then
>
> $$
> h(P)=v
> \iff (P_0^{-1}P)\mathbf i=\mathbf i(P_0^{-1}P)
> \iff P_0^{-1}P\in C_{SU_2}(\mathbf i).
> $$
>
> The eigenvalues $i,-i$ of $\mathbf i$ are distinct, so a commuting matrix preserves each coordinate line and is diagonal. Conversely, every diagonal matrix commutes with $\mathbf i$. Imposing unitarity and determinant one gives Artin's diagonal longitude [S1, §9.3, Examples 9.3.10, first item, printed p. 268, PDF p. 280].
>
> $$
> T=C_{SU_2}(\mathbf i)
> =\{D_\theta=\operatorname{diag}(e^{i\theta},e^{-i\theta}):\theta\in\mathbb R\}.
> $$
>
> Hence $h^{-1}(v)=P_0T$. This is a great circle in $S^3$ since $P_0D_\theta=\cos\theta\,P_0+\sin\theta\,P_0\mathbf i$ and left multiplication by a unit quaternion preserves lengths and angles.
>
> #### From the great circle to the required fibre
> Put $R_0=\gamma_{P_0}$. Every rotation lifts by Theorem 9.4.1(a), so $c^{-1}(v)=\gamma(P_0T)=R_0\gamma(T)$. Each $\gamma_{D_\theta}$ fixes $\mathbf i$ and sends $\mathbf j$ to $\cos(2\theta)\mathbf j+\sin(2\theta)\mathbf k$ by direct multiplication [S1, §9.4, (9.4.7), printed p. 272, PDF p. 284]. Thus $\gamma(T)$ consists of **all** rotations about $e_1$. Writing $\rho_\phi$ for plane rotation through $\phi$, we obtain
>
> $$
> \boxed{c^{-1}(v)=R_0H_1,\qquad
> H_1=\{\operatorname{diag}(1,\rho_\phi):\phi\in\mathbb R\}\cong SO_2.}
> $$
>
> Each fibre is a **left coset** homeomorphic to a circle. Left translation by $R_0$ has continuous inverse given by $R_0^{-1}$, and $\rho_\phi$ is determined continuously by $(\cos\phi,\sin\phi)$. On the lifted circle $\gamma$ identifies precisely $P_0D_\theta$ and $P_0D_{\theta+\pi}=-P_0D_\theta$. In circle coordinates it is $z\mapsto z^2$.
>
> #### Alternative proof by completing an orthonormal frame
> For $v\in S^2$, choose a unit vector $u\in v^\perp$. The columns $v,u,v\times u$ form a positively oriented orthonormal basis, so $R_0=(v\;\;u\;\;v\times u)$ belongs to $SO_3$. Then
>
> $$
> Re_1=v\iff R_0^{-1}Re_1=e_1\iff R_0^{-1}R\in H_1.
> $$
>
> Indeed, a rotation fixing $e_1$ restricts to an orientation-preserving orthogonal map on $e_1^\perp$, and each such map extends by fixing $e_1$. This recovers $R_0H_1$ directly. The second column runs around the unit circle in $v^\perp$, and the third is forced by the orientation.
>
> $\square$

## Related Concepts

- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]] — Conjugation represents each rotation by two antipodal unit quaternions.
- [[06 - Representation Theory/Concepts/Hopf Fibration|Hopf Fibration]] — The spin cover identifies opposite points of each Hopf circle to give a fibre of the first-column map.
- [[06 - Representation Theory/Concepts/Fiber Bundles and Fibrations|Fiber Bundles and Fibrations]] — Completing the first column continuously near any given direction gives local product coordinates.
- [[09 - Set Theory and Foundations/Concepts/Fibers of a Map|Fibers of a Map]] — Fixing the output here means prescribing the first column of a rotation.
- [[01 - Group Theory/Concepts/Group Actions#Stabilizers|Stabilizers]] — The orbit map has target $S^2$ and uses the stabilizer of $e_1$ in place of a homomorphism kernel.
- [[01 - Group Theory/Concepts/Cosets and Lagrange Theorem|Cosets and Lagrange Theorem]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups|Topology of Matrix Groups]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA284 - Hopf Map from Unit Vectors to Complex Lines|LA284]] — The common phase of a unit vector parametrizes the lifted circle $P_0T$.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA287 - Great Circles as Cosets in SU2|LA287]] — Every great circle is a coset of some longitude, while these fibres all use the same longitude $T$.
- [[01 - Group Theory/Exercises/Exercise G130 - Centralizer of j in SU2|G130]] — Replacing $\mathbf i$ by $\mathbf j$ gives the centralizer of a different point on the equator.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA290 - Matrix of the Spin Rotation|LA290]] — The first column of the full rotation matrix computes $h(P)$.

## Notes

- **Which map is the Hopf fibration?** The Hopf map is $S^3\simeq SU_2\xrightarrow{\gamma}SO_3\xrightarrow{c}S^2$ taken as a composite. The exercise asks about $c$ on $SO_3\simeq\mathbb{RP}^3$ [S1, §9.4, (9.4.2), printed p. 270, PDF p. 282]. Its total space is obtained by identifying antipodal points on each Hopf circle. Both orbit spaces $SU_2/T$ and $SO_3/H_1$ are homeomorphic to $S^2$ since their induced maps are continuous bijections from compact spaces to a Hausdorff space.
- **Terminology correction.** $R_0H_1$ is a left coset even though we multiply $R_0$ on the right by elements of $H_1$ [S1, Ch. 2, §2.8, (2.8.1), printed p. 56, PDF p. 68]. The earlier solution and the December 7–13, 2026 review snapshot called this a right coset, writing $P_0H_1$ for the same set. Here $P_0$ denotes a lift of $R_0$.
- **Source status.** Artin assigns Exercise 4.2 without prescribing a method [S1, Ch. 9, §9.4, printed p. 284, PDF p. 296]. Both proofs and the comparison with the Hopf map are independent derivations.

