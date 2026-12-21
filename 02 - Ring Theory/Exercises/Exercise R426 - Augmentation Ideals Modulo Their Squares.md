---
title: "Exercise R426: Augmentation Ideals Modulo Their Squares"
topic: ring-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - ring-theory
  - group-rings
source: "Shachar Carmeli, Thomas Nikolaus, and Allen Yuan, Maps between spherical group rings, Inventiones mathematicae, 2026, Lemma 2.26 (purely algebraic assertion), unpaginated online-first version, PDF p. 16"
paper_refs:
  - "paper/carmeli-nikolaus-yuan-2026/lemma-2.26"
created: 2026-10-26
---

# Exercise R426: Augmentation Ideals Modulo Their Squares

## Problem Statement

> [!question] Adapted and generalized from Lemma 2.26
> Let $A$ be a commutative ring with identity and let $M$ be an abelian group, written additively. The group ring $A[M]$ consists of finite sums $\sum_m a_m[m]$, with $[m][n]=[m+n]$ and $[0]=1$. Define the augmentation and its kernel by
> $$
> \epsilon:A[M]\longrightarrow A,\qquad
> \epsilon\left(\sum_m a_m[m]\right)=\sum_m a_m,\qquad
> J=\ker\epsilon.
> $$
> Regard $A$ as an abelian group when forming $A\otimes_{\mathbb Z}M$.
>
> (a) Prove that $J$ has $A$-basis $u_m=[m]-1$ for $m\ne0$, and that
> $$
> u_{m+n}-u_m-u_n=u_mu_n.
> $$
>
> (b) Construct mutually inverse $A$-linear maps proving
> $$
> A\otimes_{\mathbb Z}M\cong J/J^2,\qquad
> a\otimes m\longmapsto a([m]-1)+J^2.
> $$
> In particular, verify well-definedness and injectivity rather than only showing that the displayed images generate.
>
> (c) For $M=C_n=\mathbb Z/n\mathbb Z$, with $n\ge2$, identify $A[C_n]$ with $A[t]/(t^n-1)$ and prove that $J/J^2\cong A/nA$, with $1+nA$ corresponding to $t-1+J^2$. Give the answers for $A=\mathbb Z$, for $A=\mathbb F_p$ and $n=p^r$ with $r\ge1$, and for $A=\mathbb Q$. Check the case $A=\mathbb F_2$, $n=2$ directly.

## Hints

> [!hint]- Hint 1
> Compare coefficients of the basis elements $[m]$ for $m\ne0$. Modulo $J^2$, part (a) makes $m\mapsto[m]-1$ additive.

> [!hint]- Hint 2
> On an element $z=\sum_m a_m[m]\in J$, try $\theta(z)=\sum_m a_m\otimes m$. Evaluate $\theta(u_mu_n)$, then check both compositions. For part (c), use $a\otimes\bar s\mapsto sa+nA$.

## Solution

> [!success]- Solution
> ### Approach
> Map each group element to its difference from unity and recover the coefficient-weighted group sum modulo the ideal square.
>
> ### Proof
> **Proof scope:** Independent derivation of the purely algebraic part of Lemma 2.26, extended to arbitrary commutative coefficient rings and abelian groups. No delta-ring structure or finiteness assumption is used.
>
> **(a) A basis and its first-order relations.** If $z=\sum_m a_m[m]\in J$, then $\sum_m a_m=0$. Therefore
> $$
> z=\sum_{m\ne0}a_m([m]-1).
> $$
> This proves generation. If a finite sum $\sum_{m\ne0}b_m([m]-1)$ is zero, its coefficient at $[m]$, for each $m\ne0$, is $b_m$. Since the $[m]$ form the defining $A$-basis of $A[M]$, every $b_m$ vanishes. Thus the indicated family is a basis of $J$.
>
> Expanding the product gives
> $$
> u_mu_n=[m+n]-[m]-[n]+1=u_{m+n}-u_m-u_n.
> $$
> This identity also holds when $m=0$ or $n=0$, with $u_0=0$.
>
> **(b) The two inverse maps.** The function
> $$
> A\times M\longrightarrow J/J^2,\qquad
> (a,m)\longmapsto au_m+J^2
> $$
> is additive in $a$. It is additive in $m$ by part (a), since $u_mu_n\in J^2$. Hence the universal property of the tensor product gives a homomorphism
> $$
> F:A\otimes_{\mathbb Z}M\longrightarrow J/J^2.
> $$
> It is $A$-linear for the action on the first tensor factor.
>
> Define an $A$-linear map on the group ring by its unique coefficient expansion:
> $$
> \theta\left(\sum_m a_m[m]\right)=\sum_m a_m\otimes m.
> $$
> Tensor additivity and $1\otimes0=0$ give
> $$
> \begin{aligned}
> \theta(u_mu_n)
> &=1\otimes(m+n)-1\otimes m-1\otimes n+1\otimes0\\
> &=0.
> \end{aligned}
> $$
> By part (a), each element of $J$ is a finite $A$-linear combination of the $u_m$. Consequently each element of $J^2$ is a finite $A$-linear combination of products $u_mu_n$, and $\theta(J^2)=0$. Restricting $\theta$ to $J$ therefore induces
> $$
> G:J/J^2\longrightarrow A\otimes_{\mathbb Z}M.
> $$
> For a pure tensor,
> $$
> GF(a\otimes m)=\theta(a([m]-1))=a\otimes m.
> $$
> For $z=\sum_m a_m[m]\in J$, the other composition is
> $$
> FG(z+J^2)=\sum_m a_m([m]-1)+J^2
> =z-\epsilon(z)+J^2=z+J^2.
> $$
> Thus $F$ and $G$ are inverse isomorphisms.
>
> **(c) Cyclic groups and coefficient dependence.** Sending $t$ to the basis element $[\bar1]$ induces $A[t]/(t^n-1)\cong A[C_n]$. Polynomial division by the monic polynomial $t^n-1$ gives unique representatives of degree below $n$, matching the $n$ group-ring basis elements. The augmentation is evaluation at $t=1$, so $J=(t-1)$ in this presentation.
>
> The maps
> $$
> \begin{aligned}
> A\otimes_{\mathbb Z}\mathbb Z/n\mathbb Z&\longrightarrow A/nA,
> &a\otimes\bar s&\longmapsto sa+nA,\\
> A/nA&\longrightarrow A\otimes_{\mathbb Z}\mathbb Z/n\mathbb Z,
> &a+nA&\longmapsto a\otimes\bar1
> \end{aligned}
> $$
> are well defined and inverse: changing $s$ by $n$ changes $sa$ by an element of $nA$, while $(nb)\otimes\bar1=b\otimes n\bar1=0$. Combining with part (b) proves the claimed identification and specifies its generator.
>
> The three requested answers are
> $$
> J/J^2\cong
> \begin{cases}
> \mathbb Z/n\mathbb Z,&A=\mathbb Z,\\
> \mathbb F_p,&A=\mathbb F_p,\ n=p^r,\\
> 0,&A=\mathbb Q.
> \end{cases}
> $$
> In the last case $n$ is invertible, so $nA=A$; the conclusion is $J=J^2$, not necessarily $J=0$.
>
> For the direct check in characteristic two, $t^2-1=(t-1)^2$. Writing $v=t-1$ gives
> $$
> \mathbb F_2[C_2]\cong\mathbb F_2[v]/(v^2),\qquad
> J=(v),\qquad J^2=0.
> $$
> Hence $J/J^2$ is one-dimensional over $\mathbb F_2$, as predicted.
>
> #### Second proof via arithmetic tensor geometry
>
> **Strategy.** Use the basis and product identity in (a). Over $\mathbb Z$, detect the order of the class of $t-1$ one prime at a time. Finite cyclic quotients then detect injectivity for finitely generated groups. A finite-support argument and extension of scalars finish (b) and (c). This is an independent application of the two-point case of arithmetic tensor geometry (ATG). The reference is in Notes.
>
> **The local test.** Place the two indices of a nonzero integer matrix $S$ at distance one. For each prime $p$ and scale $\lambda>0$, write $P_{p,\lambda}$ for the local tensor functional and normalize $v_p(p)=1$, so $|a|_p=p^{-v_p(a)}$ for $a\ne0$. Integer row and column maps give
> $$
> P_{p,\lambda}(BSC)\le P_{p,\lambda}(S)
> $$
> whenever the product is defined. Unimodular changes of basis give equality by applying the inverse maps. If the nonzero Smith factors are $s_1,\ldots,s_q$, Smith reduction and the direct sum rule therefore give
> $$
> H(S)=\log q,\qquad
> P_{p,\lambda}(S)=\log\left(\sum_{j=1}^q p^{-\lambda v_p(s_j)}\right).
> $$
> Here $H$ uses the trivial valuation and all logarithms are natural. See [ATG, Definitions 1.1–1.2 and the matrix calculation after Theorem 1.3, printed/PDF pp. 2–3].
>
> **The cyclic calculation over the integers.** Write $I$ for the augmentation ideal in $\mathbb Z[C_n]=\mathbb Z[t]/(t^n-1)$, $u=t-1$, $u_i=t^i-1$ and $q=n-1$. Since $u_i=u(1+\cdots+t^{i-1})$ for $i\ge1$, we have $I=(u)$. Thus
> $$
> T:I\longrightarrow I,\qquad z\longmapsto uz,\qquad
> \operatorname{coker}T=I/I^2.
> $$
> Part (a) gives $\bar u_i=i\bar u$ and $n\bar u=\bar u_n=0$. Consequently $I/I^2$ is cyclic of some order $d\mid n$, possibly $1$. Its finiteness gives $T$ full rank. By the Smith normal form theorem its factors are $q-1$ copies of $1$ followed by $d$, since a cyclic cokernel has at most one nontrivial invariant factor.
>
> To rule out $d<n$, put
> $$
> v=\sum_{i=1}^{n-1}u_i=1+t+\cdots+t^{n-1}-n.
> $$
> Replacing $u_{n-1}$ in the basis of (a) by $v$ is unimodular since its last coordinate is $1$. In this domain basis the last column of $T$ is
> $$
> T(v)=(t-1)(1+t+\cdots+t^{n-1}-n)=-nu.
> $$
> Hence $TV=B D_n$, where $V$ is unimodular, $D_n=\operatorname{diag}(1,\ldots,1,n)$ has size $q$, and $B$ is integral with last column $-u$ in the original coordinates. The local test gives
> $$
> \begin{aligned}
> \log(q-1+p^{-\lambda v_p(d)})
> &=P_{p,\lambda}(T)=P_{p,\lambda}(TV)\\
> &\le P_{p,\lambda}(D_n)=\log(q-1+p^{-\lambda v_p(n)}).
> \end{aligned}
> $$
> Since the exponential term decreases with the valuation, $v_p(d)\ge v_p(n)$ at every prime. Thus $n\mid d$ and $d=n$. This includes $q=1$. We have proved that $\bar 1\mapsto\bar u$ identifies $C_n$ with $I/I^2$.
>
> **What the loss measures.** Differentiate the displayed matrix formula at scale zero as in [ATG, Corollary 2.2 and the following calculation, printed/PDF p. 14]. For this $T$ the first-order loss is
> $$
> D_p(T)=\lim_{\lambda\downarrow0}\frac{H(T)-P_{p,\lambda}(T)}{\lambda}
> =\frac{v_p(n)\log p}{n-1},\qquad
> (n-1)\sum_p D_p(T)=\log |I/I^2|.
> $$
> For $C_{p^r}$, reduction of $T$ modulo $p$ loses one rank for every $r\ge1$, whereas $(n-1)D_p(T)/\log p$ recovers $r$. The proof uses the matrix rules of ATG. In this case they also follow from ordinary integral linear algebra.
>
> **Passage to arbitrary groups.** For an abelian group $M$ let $I_M\subseteq\mathbb Z[M]$ be its augmentation ideal. Part (a) gives a natural surjection
> $$
> \eta_M:M\longrightarrow I_M/I_M^2,\qquad m\longmapsto\overline{[m]-1}.
> $$
> If $M$ is finitely generated and $m\ne0$, the structure theorem for finitely generated abelian groups gives a homomorphism $f:M\to C_n$ with $f(m)\ne0$. Project to a nonzero cyclic coordinate, reducing a nonzero integer coordinate $k$ modulo $|k|+1$ if necessary. The induced group-ring map sends $I_M^2$ into $I_{C_n}^2$ and $\eta_M(m)$ to $\eta_{C_n}(f(m))\ne0$.
>
> For general $M$, a relation $[m]-1=\sum_j x_jy_j$ with $x_j,y_j\in I_M$ uses only finitely many terms. The subgroup $L$ generated by $m$ and all their supports is finitely generated. Each factor still has augmentation zero in $\mathbb Z[L]$, and the equation holds there by independence of the group basis. Injectivity for $L$ gives $m=0$.
>
> **Change of coefficients and the inverse.** The splitting $\mathbb Z[M]=\mathbb Z\oplus I_M$ identifies $J$ with $A\otimes_{\mathbb Z}I_M$. Tensor the right-exact sequence
> $$
> I_M\otimes_{\mathbb Z} I_M\xrightarrow{\mathrm{mult}}I_M
> \longrightarrow I_M/I_M^2\longrightarrow0
> $$
> with $A$ over $\mathbb Z$. The first map becomes $J\otimes_A J\to J$ with image $J^2$. Thus $A\otimes_{\mathbb Z}\eta_M$ followed by the cokernel identification gives exactly $F$ in (b). Its inverse is induced by $A\otimes_{\mathbb Z}\eta_M^{-1}$ and sends $\overline{\sum_m a_m[m]}$ to $\sum_m a_m\otimes m$ by (a). This construction proves well-definedness without assuming flatness. The two composites fix, respectively, every pure tensor and every $\bar u_m$.
>
> For $C_n$, tensoring $\mathbb Z\xrightarrow{n}\mathbb Z\to C_n\to0$ gives $(A/nA,\bar1)\cong(J/J^2,\bar u)$. This yields $\mathbb Z/n\mathbb Z$, $\mathbb F_p$ for $n=p^r$, and $0$ over $\mathbb Q$. The direct check for $\mathbb F_2[C_2]$ in (c) above applies unchanged.

## Related Concepts

- [[06 - Representation Theory/Concepts/Group Algebra|Group Algebra]]
- [[02 - Ring Theory/Concepts/Ideals|Ideals]]
- [[02 - Ring Theory/Concepts/Quotient Rings|Quotient Rings]]
- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product]]
- [[04 - Linear Algebra and Modules/Concepts/Arithmetic Tensor Geometry|Arithmetic Tensor Geometry]] gives the two-point matrix test used in the second proof and the comparison for group multiplication tensors.
- [[02 - Ring Theory/Concepts/Universal Derivations and Kahler Differentials|Universal Derivations and Kahler Differentials]]
- [[04 - Linear Algebra and Modules/Concepts/Finitely Generated Modules#Structure Theorem|Invariant factors over a PID]]
- [[01 - Group Theory/Concepts/Abelian Groups#Classification Theorems|Finitely generated abelian groups]]
- [[02 - Ring Theory/Concepts/Delta Rings and Frobenius Lifts|Delta rings and Frobenius lifts]]
- [[06 - Representation Theory/Concepts/Characters#Orthogonality Relations|Character orthogonality]]

## Related Exercises

- [[02 - Ring Theory/Exercises/Exercise R427 - Square-Zero Ideals in Delta Rings|R427]] proves the two square-zero identities that recover the extra operation in Lemma 2.26.
- [[02 - Ring Theory/Exercises/Exercise R469 - Frobenius Rigidity of Integral Group Rings|R469]] proves Theorem 2.34 using one Frobenius lift and gives a separate descent argument for the strict-unit fibers in Proposition 6.3.

## Notes

- **[CNY]** Shachar Carmeli, Thomas Nikolaus and Allen Yuan, [Maps between spherical group rings](https://doi.org/10.1007/s00222-026-01446-0), *Inventiones mathematicae* **246** (2026), 1023–1074. All CNY page references here use the unpaginated online-first PDF in the vault's source ledger.
- **[ATG]** OpenAI, [Simultaneous adelic comparison and arithmetic tensor geometry](https://github.com/openai/math/blob/main/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/paper.pdf), preprint, 14 December 2026. Definitions 1.1–1.2 give the tensor rules (printed/PDF p. 2), Theorem 1.3 and “Rank and height” give the comparison and the matrix case (p. 3), and Corollary 2.2 gives the first-order bound (p. 14). The applications to this exercise and the unit argument below are independent derivations.
- **Source and adaptation.** Lemma 2.26 [CNY, PDF p. 16] assumes a delta ring $A$ and a finite abelian $p$-group $M$. Both exercise proofs treat its algebraic isomorphism for arbitrary commutative $A$ and abelian $M$. The extra delta operation is discussed separately below.
- **Source precision:** The source proof describes $J$ as free with generators $[m]-1$ for $m\in M$. The term with $m=0$ is zero; a basis is indexed by $M\setminus\{0\}$. Part (a) states and proves that precise basis claim. The isomorphism in the source statement is unaffected.
- **Routing:** Products of augmentation-ideal generators and the quotient by their square do the main work. The tensor-product interpretation is a cross-topic module-theoretic link.
- **Method boundary:** This is an ordinary group-ring calculation. It does not establish the paper's theorem about maps of spherical group rings or use spectra, completeness, or a lifting theorem.

### How far does adelic comparison reach?

> [!info]- The extra operation in Lemma 2.26
> In the setting of [CNY, Lemma 2.26, PDF p. 16], $A$ is a $\delta_p$-ring and $M$ is a finite abelian $p$-group. The additional input is the prescribed $\delta_p$-structure. The augmentation is a $\delta_p$-map and $\delta_p([m])=0$ by construction from $\mathbb Z[M]$. Hence $J$ and $J^2$ are $\delta_p$-ideals. Apply the square-zero identities in $A[M]/J^2$ to obtain
> $$
> 0=\delta_p(1+\bar u_m)=\delta_p(\bar u_m)-\bar u_m,\qquad
> \delta_p(a\bar u_m)=\varphi_A(a)\bar u_m.
> $$
> Additivity on $J/J^2$ gives $\varphi_A\otimes\mathrm{id}_M$ under (b). This argument uses [CNY, Construction 2.3, Lemma 2.9(3) and Proposition 2.10, PDF pp. 7–9] and works even with $p$-torsion in $A$.
>
> The ordinary multiplication tensor cannot determine that operation. On $A=\mathbb Z[e]/(e^2)$ take the two Frobenius lifts $\varphi_b(e)=pb e$ fixing the integers, for $b=0,1$. Both lift Frobenius modulo $p$ and give delta structures because $A$ is torsion-free. For $M=C_{p^2}$ the same group ring and augmentation yield $\delta_{p,b}(e\bar u)=bp e\bar u$. These values differ since $pe\ne0$ in $A/p^2A$.

> [!example]- A three-index comparison for the algebraic rigidity step
> **Target.** For finitely generated abelian groups $N,M$, [CNY, Theorem 2.34, PDF pp. 19–20] identifies maps of $\widehat\delta$-rings $\mathbb Z[N]\to\mathbb Z[M]$ with group homomorphisms $N\to M$. Here is an independent argument for the key unit assertion. It needs only compatibility with Frobenius at $2$.
>
> For these group rings a $\widehat\delta$-map is determined by its underlying ring map. Their additive groups are free, so derived reduction modulo $p^j$ is discrete. The transition maps are surjective, so the derived inverse limit has no higher derived limit term. Taking coefficients embeds the resulting ordinary completion additively into a product of copies of $\mathbb Z_p$, one per group element. In particular it is torsion-free. On these discrete completions, compatibility with $\delta_p$ is a property of the induced map and is equivalent to commuting with the Frobenius lift [CNY, Definitions 2.1, 2.29 and the discussion before Construction 2.3, PDF pp. 6–7, 18].
>
> **The orbit.** For a $\widehat\delta$-map $f:\mathbb Z[N]\to\mathbb Z[M]$ and $n\in N$, let $x=f([n])=\sum_m a_m[m]$. It is a unit. Write $\Phi([m])=[2m]$ and extend $\mathbb Z$-linearly. By [CNY, Construction 2.3 and Definitions 2.29, 2.33, PDF pp. 7, 18–19], compatibility gives $\Phi(x)=x^2$ in the $2$-completion. The equality holds in $\mathbb Z[M]$ since every coefficient in the kernel would be divisible by every power of $2$.
>
> Let $*$ send $[m]$ to $[-m]$, let $\tau$ extract the coefficient of $[0]$, and write $\|x\|_1=\sum_m |a_m|$. Set
> $$
> z_k=(xx^*)^{2^k}=\Phi^k(xx^*)=\sum_{m\in S_k} b_{k,m}[m],
> \qquad c_k=\tau(z_k),\qquad s_k=|S_k|,
> $$
> where $S_k$ is the support. The equality follows by iterating $\Phi(x)=x^2$ and commuting $\Phi$ with $*$. Merging coefficients under $\Phi$ gives $s_k\le s_0$. The triangle inequality for convolution gives $\|z_k\|_1\le\|xx^*\|_1\le\|x\|_1^2$. Since $z_k=z_k^*$,
> $$
> c_0=\sum_m a_m^2\ge1,\qquad
> c_{k+1}=\tau(z_k^2)=\sum_m b_{k,m}^2\ge c_k^2.
> $$
>
> **Adelic comparison.** At the vertices of a unit equilateral triangle put the diagonal tensor $U_k=\sum_{m\in S_k}b_{k,m}e_m^{\otimes3}$. Its weight is the half-perimeter $w=3/2$. The direct sum rule gives
> $$
> H(U_k)=w\log s_k,\qquad
> P_{p,\lambda}(U_k)=w\log\sum_{m\in S_k}|b_{k,m}|_p^{\lambda/w}.
> $$
> Differentiation at scale zero gives $D_p(U_k)=\frac{\log p}{s_k}\sum_{m\in S_k} v_p(b_{k,m})$, independent of the choice of local functional. Apply [ATG, Theorem 1.3 and Corollary 2.2, printed/PDF pp. 3, 14] to these nonzero integral tensors. Since $c_k\ge c_0^{2^k}>0$, it occurs in the support. Each other nonzero coefficient has absolute value at least $1$. The product formula for nonzero integers now gives
> $$
> \begin{aligned}
> \frac{2^k\log c_0}{s_0}
> &\le \frac{\log c_k}{s_k}
> \le \frac1{s_k}\sum_{m\in S_k}\log|b_{k,m}|\\
> &=\sum_p D_p(U_k)
> \le\log\|U_k\|_{\mathrm F}
> \le 2\log\|x\|_1.
> \end{aligned}
> $$
> The upper bound is independent of $k$, so $c_0=1$. Integral coefficients force $x=\pm[m]$, and $\Phi(x)=x^2$ rules out the minus sign. The images of the group basis consequently define a unique group homomorphism. Conversely a group homomorphism induces a ring map commuting with every prescribed Frobenius lift, hence a $\widehat\delta$-map on these torsion-free group rings.
>
> **What the comparison contributes.** On these diagonal tensors the adelic bound reduces to comparing the geometric mean of the absolute nonzero coefficients with the Euclidean norm. In fact $c_k\le\|z_k\|_1\le\|x\|_1^2$ already suffices. The decisive input is the Frobenius orbit. This is an alternative proof of the algebraic step, with an elementary specialization of the comparison inequality.

> [!note]- What the three-index multiplication tensor measures
> For a finite abelian group $K$ of order $r$, put its multiplication tensor
> $$
> C_K=\sum_{g,h\in K} e_g\otimes e_h\otimes e_{g+h}
> $$
> at the vertices of a unit equilateral triangle. Here we use the group basis for the output and the dual bases for the inputs. Write $L_{p,\lambda}=H-P_{p,\lambda}$ for the loss. We derive the following bound for $\lambda>0$ using the probability law at $p$ in [ATG, Theorem 1.3, printed/PDF p. 3].
> $$
> 0\le\mathbb E L_{p,\lambda}(C_K)
> \le\min(\lambda,1/2)\,v_p(r)\log p.
> $$
> Indeed, Fourier transformation on the three indices gives entries
> $$
> \sum_{g,h}\chi(-g)\psi(-h)\rho(g+h)
> =r^2\,\mathbf 1_{\chi=\psi=\rho}
> $$
> by character orthogonality for $\chi,\psi,\rho\in\widehat K$. The transformed tensor is $r^2$ times a diagonal tensor of size $r$. Invertibility over $\overline{\mathbb Q}$ and the direct sum rule give $H(C_K)=\tfrac32\log r$. At $p\nmid r$ the character matrices and their inverses are integral at every place above $p$, since their entries are roots of unity and the inverse matrices are the conjugate transposes divided by $r$. The scalar $r^2$ is a unit there, so the loss vanishes.
>
> For any $p$, write $K=K_p\oplus K'$ with $|K_p|=r_p=p^{v_p(r)}$ and $p\nmid |K'|$. The tensor factors as $C_{K_p}\otimes C_{K'}$, so all loss at $p$ comes from $C_{K_p}$. Selecting $g=0$ in that tensor produces an identity matrix of size $r_p$ between sites at distance one. Monotonicity gives $P_{p,\lambda}(C_{K_p})\ge\log r_p$, hence loss at most $\tfrac12\log r_p$. Also $\|C_{K_p}\|_{\mathrm F}=r_p$ since it has $r_p^2$ entries equal to $1$ and all others zero. Simultaneous adelic comparison bounds the sum of expected losses by $\lambda\log r_p$. This proves the other bound.

> [!warning]- Why the multiplication tensor alone misses rigidity
> Fix the multiplication tensor $C_K$ of a finite abelian group $K$ as above. For any unit $x\in\mathbb Z[K]$, the tensor of $(a,b)\mapsto xab$ is $C_x=(\mathrm{id}\otimes\mathrm{id}\otimes L_x)C_K$, where $L_x$ is multiplication by $x$. Both $L_x$ and $L_{x^{-1}}$ are integral. The two tensors therefore have identical geometric and local values at every placement and scale by [ATG, Definitions 1.1–1.2, printed/PDF p. 2].
>
> In $\mathbb Z[C_5]$, take $x=-1+t+t^4$. It has augmentation $1$ and $x(-1+t^2+t^3)=1$ modulo $t^5-1$. For $\Phi(t)=t^2$ we find
> $$
> x^2=3-2t+t^2+t^3-2t^4\ne -1+t^2+t^3=\Phi(x).
> $$
> Thus this family of tensor values cannot distinguish a group element from this unit. The obstruction concerns this encoding only.
>
> **Spectral boundary.** The unit argument addresses the algebraic image condition used in [CNY, Proposition 6.4, PDF p. 50]. For finitely generated abelian $N,M$, the full statement [CNY, Theorem 1.1 and Corollary 6.6, PDF pp. 2, 50] also asserts that the space of $E_\infty$-maps $\mathbb S[N]\to\mathbb S[M]$ is discrete with a unique component per homomorphism. The comparison of strict units with ordinary units in Proposition 6.3 (PDF pp. 49–50) requires separate spectral input. Contractibility of the nonempty lifting spaces remains outside these tensor arguments.
