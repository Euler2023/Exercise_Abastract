---
title: "Exercise Rep209: The Real and Complex Decompositions of so4"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - root-systems
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 4, printed p. 194, PDF p. 201"
source_refs:
  - "S10/ch-7/sec-8/ex-4"
created: 2026-12-26
---

# Exercise Rep209: The Real and Complex Decompositions of so4

## Problem Statement

> [!question] Original Chapter 7, Exercise 4
> Using the root space decomposition in Sect. 7.7.2, show that the Lie algebra $\mathfrak{so}(4;\mathbb C)$ is isomorphic to the Lie algebra direct sum $\mathfrak{sl}(2;\mathbb C)\oplus\mathfrak{sl}(2;\mathbb C)$. Then show that $\mathfrak{so}(4)$ is isomorphic to $\mathfrak{su}(2)\oplus\mathfrak{su}(2)$.

> [!info] The four roots and the compact real form
> A real Lie subalgebra $\mathfrak k$ of a complex semisimple Lie algebra $\mathfrak g$ is a compact real form if it is isomorphic to the Lie algebra of a compact matrix Lie group and each $Z\in\mathfrak g$ has a unique expression $Z=A+iB$ with $A,B\in\mathfrak k$ [S10, §7.1, Definition 7.2, printed p. 170, PDF p. 177]. Here $\mathfrak g$ consists of complex skew-symmetric matrices and $\mathfrak k=\mathfrak{so}(4)$ consists of the real ones.
>
> In §7.7.2 specialize (7.22) to two blocks. Put
> $$
> J=\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
> D(a,b)=\operatorname{diag}(aJ,bJ),\qquad
> M(C)=\begin{pmatrix}0&C\\-C^{\mathsf T}&0\end{pmatrix}.
> $$
> The $D(a,b)$ with $a,b\in\mathbb C$ form the Cartan subalgebra $\mathfrak h$. With inner product $\operatorname{tr}(A^*B)/2$, Hall identifies $D(a,b)$ with $i(a,b)$. The roots in (7.23) are $\pm(e_1+e_2)$ and $\pm(e_1-e_2)$. In that order the root vectors are $M(C_j)$, where
> $$
> \begin{aligned}
> C_1&=\begin{pmatrix}1&i\\ i&-1\end{pmatrix},& C_2&=\overline{C_1},\\
> C_3&=\begin{pmatrix}1&-i\\ i&1\end{pmatrix},& C_4&=\overline{C_3}.
> \end{aligned}
> $$
> The corresponding eigenvalues on $D(a,b)$ are $i(a+b),-i(a+b),i(a-b),-i(a-b)$ [S10, §7.7.2, printed p. 190, PDF p. 197].
>
> For roots $\gamma,\delta$, Proposition 7.17 gives $[\mathfrak g_\gamma,\mathfrak g_\delta]\subseteq\mathfrak g_{\gamma+\delta}$, which vanishes if $\gamma+\delta$ is nonzero and is absent from the root list [S10, §7.3, printed p. 177, PDF p. 184].

> [!warning] Source issue in the coroot normalization
> Equation (7.8) following Theorem 7.19 prints $\langle\alpha,X_\alpha\rangle=2$. The preceding line equates $[H_\alpha,X_\alpha]=2X_\alpha$ with $\langle\alpha,H_\alpha\rangle X_\alpha$. Since $X_\alpha\ne0$, the intended equality is $\langle\alpha,H_\alpha\rangle=2$, consistent with $H_\alpha=2\alpha/\langle\alpha,\alpha\rangle$ in (7.9) [S10, §7.3, printed p. 178, PDF p. 185]. The calculation below checks the normalization directly.

## Hints

> [!hint]- Hint 1
> Group each root with its negative. What can the bracket of two root vectors from different pairs be?

> [!hint]- Hint 2
> Write $C_1$ and $C_3$ as outer products of the vectors $(1,i)^{\mathsf T}$ and $(1,-i)^{\mathsf T}$. For a positive root vector $E$, try $F=-\overline E$ and compute $[E,F]$ after scaling $E$ by $1/2$.

> [!hint]- Hint 3
> Entrywise conjugation fixes the real skew-symmetric matrices. Determine the involution it induces on the standard basis $E_{12},E_{21},\operatorname{diag}(1,-1)$ in each copy of $\mathfrak{sl}(2;\mathbb C)$.

## Solution

> [!success]- Solution
> ### Approach
> Construct a normalized triple for each pair of opposite roots. The two triples commute, and the chosen signs make entrywise conjugation correspond to the compact conjugation on each copy of $\mathfrak{sl}(2;\mathbb C)$.
>
> ### Proof
> **Two triples from the root spaces.** For $\sigma\in\{1,-1\}$ set
> $$
> \begin{aligned}
> u&=(1,i)^{\mathsf T},& v_\sigma&=(1,\sigma i)^{\mathsf T},\\
> A_\sigma&=\tfrac12 u v_\sigma^{\mathsf T},&
> H_\sigma&=-iD(1,\sigma),\\
> E_\sigma&=M(A_\sigma),& F_\sigma&=-\overline{E_\sigma}.
> \end{aligned}
> $$
> The matrices $2A_1,2A_{-1}$ are Hall's $C_1,C_3$. Since $Ju=iu$ and $Jv_\sigma=\sigma i v_\sigma$, the upper right block of $[D(a,b),E_\sigma]$ is
> $$
> aJA_\sigma-bA_\sigma J=i(a+\sigma b)A_\sigma.
> $$
> The lower left block is its negative transpose. Using the conjugate vectors in $F_\sigma$ negates this eigenvalue. Substitution of $a=-i$, $b=-\sigma i$ gives
> $$
> [H_\sigma,E_\sigma]=2E_\sigma,\qquad [H_\sigma,F_\sigma]=-2F_\sigma.
> $$
> For the remaining bracket write $A=A_\sigma$. Block multiplication gives
> $$
> [E_\sigma,F_\sigma]=\operatorname{diag}
> \bigl(A\overline A^{\mathsf T}-\overline A A^{\mathsf T},
> A^{\mathsf T}\overline A-\overline A^{\mathsf T}A\bigr).
> $$
> Since $u^{\mathsf T}\overline u=v_\sigma^{\mathsf T}\overline v_\sigma=2$, these blocks are
> $$
> \tfrac12(u\overline u^{\mathsf T}-\overline u u^{\mathsf T})=-iJ,\qquad
> \tfrac12(v_\sigma\overline v_\sigma^{\mathsf T}-\overline v_\sigma v_\sigma^{\mathsf T})=-\sigma iJ.
> $$
> Thus $[E_\sigma,F_\sigma]=H_\sigma$. The map $\phi_\sigma$ sending $E_{12},E_{21},\operatorname{diag}(1,-1)$ to $E_\sigma,F_\sigma,H_\sigma$ preserves the three standard brackets, so it is a Lie algebra homomorphism.
>
> **The complex direct sum.** The four root vectors lie in distinct nonzero joint eigenspaces. Concretely $D(1,2)$ acts by commutators on them with four distinct eigenvalues $3i,-3i,-i,i$. The two independent $H_\sigma$ span the zero eigenspace since these six vectors already account for $\dim_{\mathbb C}\mathfrak{so}(4;\mathbb C)=\binom42=6$. Thus each $\phi_\sigma$ is injective and their images are complementary.
>
> A sum of one root from each pair is $\pm2e_1$ or $\pm2e_2$, so Proposition 7.17 kills all cross brackets of root vectors. The eigenvalue formula above gives $[H_\sigma,E_{-\sigma}]=[H_\sigma,F_{-\sigma}]=0$, and the two $H_\sigma$ commute. Hence
> $$
> \Phi(U,V)=\phi_1(U)+\phi_{-1}(V)
> $$
> is a complex Lie algebra isomorphism from $\mathfrak{sl}(2;\mathbb C)\oplus\mathfrak{sl}(2;\mathbb C)$ onto $\mathfrak{so}(4;\mathbb C)$.
>
> **The real direct sum.** Entrywise conjugation acts by
> $$
> \overline{E_\sigma}=-F_\sigma,\qquad
> \overline{F_\sigma}=-E_\sigma,\qquad
> \overline{H_\sigma}=-H_\sigma.
> $$
> On the three corresponding basis elements of $\mathfrak{sl}(2;\mathbb C)$ the conjugate-linear map $\tau(U)=-U^*$ acts by exactly these exchanges and signs. Consequently
> $$
> \overline{\Phi(U,V)}=\Phi(\tau(U),\tau(V)).
> $$
> Bijectivity of $\Phi$ now identifies the fixed points in both directions. On the target they are the real skew-symmetric matrices. On each source factor they are the traceless skew-Hermitian matrices. Restricting $\Phi$ gives the real Lie algebra isomorphism
> $$
> \mathfrak{su}(2)\oplus\mathfrak{su}(2)\cong\mathfrak{so}(4).
> $$

## Related Concepts

- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Root Space Decomposition|Root Space Decomposition]]
- [[06 - Representation Theory/Concepts/Root Systems#Classical Root Systems|Classical Root Systems]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Complexification and Real Forms|Complexification and Real Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Classical Linear Groups|Classical Linear Groups]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep31 - Lie Algebras of Four Classical Groups|Rep31]] — The differentiated form equations distinguish the ordinary transpose in the orthogonal algebra from the conjugate transpose in the unitary algebra.
- [[06 - Representation Theory/Exercises/Exercise Rep173 - Distinct Real Forms of sl2|Rep173]] — The compact and split real forms have the same complexification, which explains the need to check the conjugation transported by $\Phi$.
- [[06 - Representation Theory/Exercises/Exercise Rep213 - Simplicity of Complex so5|Rep213]] — In dimension five the additional short roots prevent the orthogonal splitting into two root pairs.
- [[01 - Group Theory/Exercises/Exercise G382 - Even Signed Permutations as the Weyl Group of Type D|G382]] — For $D_2$ the two reflections associated to these orthogonal root directions commute and generate a group of order four.

## Notes

- **Source and proof.** Hall poses both isomorphisms on printed p. 194 / PDF p. 201. The independent proof uses the specified root spaces and Proposition 7.17, computes normalized brackets, and identifies the compact real forms by their fixed points.
- **Signs.** Entrywise conjugation sends $E_\sigma$ to $-F_\sigma$. The minus sign is essential for the compact conjugation $U\mapsto-U^*$ on each source factor.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
