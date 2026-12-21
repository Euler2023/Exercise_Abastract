---
title: "Exercise R469: Frobenius Rigidity of Integral Group Rings"
topic: ring-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - ring-theory
  - group-rings
  - delta-rings
source: "Shachar Carmeli, Thomas Nikolaus, and Allen Yuan, Maps between spherical group rings, Inventiones mathematicae, 2026, Theorem 2.34, unpaginated online-first version, PDF pp. 19–20"
paper_refs:
  - "paper/carmeli-nikolaus-yuan-2026/theorem-2.34"
created: 2026-12-21
---

# Exercise R469: Frobenius Rigidity of Integral Group Rings

## Problem Statement

> [!question] Theorem 2.34 of Carmeli, Nikolaus and Yuan
> Let $M,N$ be finitely generated abelian groups, written additively. Give their integral group rings the canonical $\widehat\delta$-structures. Prove that the natural map
> $$
> \begin{aligned}
> \operatorname{Hom}_{\mathrm{Ab}}(N,M)
> &\longrightarrow
> \operatorname{Hom}_{\widehat\delta\text{-}\mathrm{Ring}}(\mathbb Z[N],\mathbb Z[M]),\\
> h&\longmapsto \bigl([n]\mapsto[h(n)]\bigr)
> \end{aligned}
> $$
> is an isomorphism. Deduce that $\mathbb G_m^{\widehat\delta}(\mathbb Z[M])\cong M$.

**Notation and background.** In $\mathbb Z[G]$ the elements $[g]$ form a basis, $[g][h]=[g+h]$ and $[0]=1$. For each prime $p$ set
$$
\Phi_{p,G}\left(\sum_g a_g[g]\right)=\sum_g a_g[pg].
$$
This ring endomorphism lifts the $p$-th power map modulo $p$. On a $p$-torsion-free ring a Frobenius lift $\Phi_p$ determines $\delta_p(x)=(\Phi_p(x)-x^p)/p$. The canonical structure uses the displayed lifts [CNY, Definition 2.1 and Construction 2.3, PDF pp. 6–7].

A $\widehat\delta$-structure gives a $\delta_p$-structure on each derived $p$-completion. For these group rings, a morphism is a unital ring map whose completed maps commute with the indicated lifts. The proof below justifies this simplification. The rank-one units are the maps of $\widehat\delta$-rings out of $\mathbb Z[t,t^{-1}]=\mathbb Z[\mathbb Z]$, evaluated at $t$ [CNY, Definitions 2.29 and 2.33, PDF pp. 18–19].

**Additional challenge.** Prove that already $\Phi_{2,M}f=f\Phi_{2,N}$ characterizes these maps among unital ring maps. Decide whether one odd prime can replace $2$.

## Hints

> [!hint]- Hint 1
> For $x=f([n])$ write down the equation forced by compatibility at $2$. The basis element $[n]$ has an inverse.

> [!hint]- Hint 2
> Let $[m]^*=[-m]$ and let $\tau$ extract the coefficient at $[0]$. Which positive integer is $\tau(xx^*)$? Compare $\tau(y^2)$ and $\tau(y)^2$ when $y=y^*$.

> [!hint]- Hint 3
> Iterating $\Phi_2$ can merge support points. It never increases the sum of the absolute values of the coefficients. Compare this with repeated squaring of $xx^*$.

## Solution

> [!success]- Solution
> ### Approach
> Recover the label of each image $f([n])$ by bounding the coefficient at the identity in two ways. Squaring makes that coefficient grow rapidly, while doubling every label keeps it bounded.
>
> ### Proof
> #### Passing between integral and completed equations
> Write $A=\mathbb Z[G]$. Its additive group is free, so the derived reductions modulo $p^j$ are discrete. The transition maps are surjective, hence the derived inverse limit is the ordinary completion $A_p^\wedge$. Taking coefficients embeds this completion additively in $\prod_{g\in G}\mathbb Z_p$, because every residue class at every level is determined by its coefficients. It is torsion-free. Also $A\to A_p^\wedge$ is injective since $\bigcap_j p^j\mathbb Z=0$.
>
> Thus on the completions the equation for $\delta_p$ is equivalent to commutation with $\Phi_p$, by cancellation of $p$. Between these discrete rings this gives a property of the induced map, with no further choice of homotopies. An integral equation extends by continuity, and an equation on completions restricts to the integral one by injectivity. This proves the stated criterion for a $\widehat\delta$-map.
>
> #### A single prime detects each label
> Suppose $f$ commutes with the lifts at $2$. Fix $n\in N$ and put $x=f([n])=\sum_m a_m[m]$. It is a unit with inverse $f([-n])$. Suppressing the group subscript on $\Phi_2$, we have
> $$
> \Phi_2(x)=f([2n])=x^2.
> $$
> In fact every **nonzero** integral solution of this equation is a single basis element. Extend $[m]^*=[-m]$ linearly, put $\tau(y)=y_0$ for $y=\sum_m y_m[m]$, and set $\|y\|_1=\sum_m|y_m|$. Since $\Phi_2$ commutes with $*$, we get
> $$
> z_k=(xx^*)^{2^k}=\Phi_2^k(xx^*),\qquad
> z_k=z_k^*,\qquad c_k=\tau(z_k).
> $$
> Writing $z_k=\sum_m b_{k,m}[m]$ gives
> $$
> c_0=\sum_m a_m^2\ge1,\qquad
> c_{k+1}=\sum_m b_{k,m}b_{k,-m}
> =\sum_m b_{k,m}^2\ge c_k^2.
> $$
> On the other hand, $\Phi_2$ adds coefficients in each fiber of doubling. The triangle inequality there and for convolution gives
> $$
> c_0^{2^k}\le c_k\le\|z_k\|_1\le\|xx^*\|_1\le\|x\|_1^2.
> $$
> The right side is fixed. Therefore $c_0=1$, and integrality forces $x=\pm[m]$ for a unique $m$. For $x=-[m]$ we would have $-[2m]=[2m]$ in a free abelian group. Thus $x=[m]$. This includes the case of noninjective doubling.
>
> #### Recovering the map and the rank-one units
> Define $h(n)$ by $f([n])=[h(n)]$. Multiplicativity gives $[h(n+n')]=[h(n)+h(n')]$, so the basis property makes $h$ additive. The basis also determines $f$ uniquely. Conversely each additive $h$ gives a unital ring map and $h(pn)=ph(n)$ proves compatibility at every prime. The two constructions are inverse and natural in both groups. Pointwise multiplication on the images of the group basis corresponds to addition of homomorphisms.
>
> Taking $N=\mathbb Z$ identifies evaluation at $t$ with $m\mapsto[m]$ and gives the asserted group isomorphism. For any odd prime $p$, evaluation $t\mapsto-1$ into $\mathbb Z$ commutes with $\Phi_p$ since $(-1)^p=-1$. It does not come from a homomorphism $\mathbb Z\to0$.
>
> #### Alternative bound by simultaneous adelic comparison
> One can replace the direct bound on $c_k$ by a three-index tensor estimate. Put $S_k=\operatorname{supp} z_k$, $s_k=|S_k|$ and place
> $$
> U_k=\sum_{m\in S_k} b_{k,m} e_m^{\otimes3}
> $$
> at the vertices of a unit equilateral triangle. Here $1\le s_k\le s_0$ by the orbit formula. The direct sum rule with weight $w=3/2$ gives $H(U_k)=w\log s_k$ and $P_{q,\lambda}(U_k)=w\log\sum_{m\in S_k}|b_{k,m}|_q^{\lambda/w}$. Thus the first-order loss at a prime $q$ is
> $$
> D_q(U_k)=\lim_{\lambda\downarrow0}\frac{H(U_k)-P_{q,\lambda}(U_k)}{\lambda}
> =\frac{\log q}{s_k}\sum_{m\in S_k}v_q(b_{k,m}).
> $$
> The coefficient $c_k$ occurs, and every other nonzero coefficient is an integer of absolute value at least one. Using the product formula and [ATG, Corollary 2.2, printed/PDF p. 14] gives
> $$
> \begin{aligned}
> \frac{2^k\log c_0}{s_0}
> &\le\frac{\log c_k}{s_k}
> \le\frac{1}{s_k}\sum_{m\in S_k}\log|b_{k,m}|\\
> &=\sum_q D_q(U_k)
> \le\log\|U_k\|_{\mathrm F}
> \le 2\log\|x\|_1.
> \end{aligned}
> $$
> The last step uses $\|U_k\|_{\mathrm F}\le\|z_k\|_1$. Letting $k$ grow again forces $c_0=1$. For this diagonal family the adelic inequality reduces to bounding a geometric mean by the Euclidean norm.

## Related Concepts

- [[06 - Representation Theory/Concepts/Group Algebra|Group Algebra]] supplies the group basis and convolution, here over $\mathbb Z$.
- [[02 - Ring Theory/Concepts/Delta Rings and Frobenius Lifts|Delta Rings and Frobenius Lifts]] explains the relation between the two operations.
- [[02 - Ring Theory/Concepts/Ring Homomorphisms|Ring Homomorphisms]] gives the multiplicativity used to recover $h$.
- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product]] gives the multilinear construction used below.
- [[04 - Linear Algebra and Modules/Concepts/Arithmetic Tensor Geometry|Arithmetic Tensor Geometry]] explains the first-order loss of the diagonal tensors in the alternative bound.

## Related Exercises

- [[02 - Ring Theory/Exercises/Exercise R426 - Augmentation Ideals Modulo Their Squares|R426]] computes the first-order augmentation quotient and compares tensor invariants of the multiplication law.
- [[02 - Ring Theory/Exercises/Exercise R427 - Square-Zero Ideals in Delta Rings|R427]] studies the induced delta operation on a square-zero ideal, where cancellation of $p$ may fail.

## Notes

- **[CNY]** Shachar Carmeli, Thomas Nikolaus and Allen Yuan, [Maps between spherical group rings](https://doi.org/10.1007/s00222-026-01446-0), *Inventiones mathematicae* **246** (2026), 1023–1074. CNY locators use the unpaginated online-first PDF listed in the vault's research paper ledger. Theorem 2.34 is on PDF p. 19 and its proof on p. 20. The authors reduce to rank one and separate the free and finite parts. The single-prime proof and additional challenge above are independent derivations. The coefficient argument works for arbitrary abelian groups since each element has finite support.
- **[ATG]** OpenAI, [Simultaneous adelic comparison and arithmetic tensor geometry](https://github.com/openai/math/blob/main/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/paper.pdf), preprint, 14 December 2026. The tensor rules are in Definitions 1.1–1.2 and the comparison in Theorem 1.3 and Corollary 2.2 (printed/PDF pp. 2–3, 14). The application to the Frobenius orbit is an independent specialization.

### Encoding the Frobenius equation

For finite nonempty $S\subset M$ let $V=\mathbb Z\oplus\mathbb Z^{(S)}$ and let $W$ be the free span of labels in the $p$-fold sumset of $S$. The following integral map $V^{\otimes p}\to W$ is a tensor of order $p+1$ when the output is counted.
$$
T_{p,S}((t_1,x_1),\ldots,(t_p,x_p))
=x_1\cdots x_p-(t_2\cdots t_p)\Phi_p(x_1).
$$
It is linear separately in each argument. Mark the direct summand with $t=0$ and the vector $(1,0)$. Restricting every input to that summand gives multiplication. Inserting the marked vector in the last $p-1$ slots gives $-\Phi_p$. Repeating $(1,x)$ gives exactly $x^p-\Phi_p(x)$. The marked tensor records the equation, while the tensors $U_k$ measure the size of the resulting orbit.

For example, in $\mathbb Z[C_5]$ with generator $t$, the unit $x=-1+t+t^4$ has inverse $-1+t^2+t^3=\Phi_2(x)$. Yet $T_{2,C_5}((1,x),(1,x))=4-2t-2t^4\ne0$. The extra operation distinguishes this unit from a basis element.

### From strict units to Theorem 1.1

The algebra above identifies possible **images** of strict units. To settle **uniqueness of lifts and higher homotopy**, the argument below uses two spectral results from earlier sections of CNY. It gives a different deduction of Proposition 6.3 and Theorem 1.1, bypassing Theorem 6.1. Adelic comparison can be used at the image step. The spectral descent step still requires independent input.

> [!abstract]- Why marked tensors on ordinary coefficients leave a lifting problem
> Even all the marked tensors above only use $\pi_0$ and its specified endomorphisms. To see the limitation, fix any $d\ge0$, take $j>d$ and a prime $\ell$, and form the split square-zero extension
> $$
> R=\mathbb S[M],\qquad V=\Sigma^j H\mathbb F_\ell,\qquad B=R\oplus V
> $$
> with $R$ acting through augmentation and reduction modulo $\ell$. The maps $([p],p)$ on $B$ are commuting ring endomorphisms. Here $[p]$ multiplies labels by $p$ and the second entry acts on $V$ by multiplication by $p$. They respect the module action since $[p]$ preserves augmentation. Projection to $R$ is an equivalence through degree $d$ and preserves the ordinary Frobenius data.
>
> But the fiber of units over $1$ for this split extension is the additive infinite loop space of $V$ since products of two ideal terms vanish. The section and multiplication split $gl_1 B\simeq gl_1 R\oplus V$. Thus the strict units acquire a factor $\Omega^\infty F(H\mathbb Z,V)$ with
> $$
> \pi_j\Omega^\infty F(H\mathbb Z,V)
> = [H\mathbb Z,H\mathbb F_\ell]_{\mathrm{Sp}}
> =\mathbb F_\ell.
> $$
> On this factor the specified endomorphisms even act by multiplication by $p$. This example concerns prescribed endomorphisms on general ring spectra. The extension is outside the spherical group ring family, and no identification of these maps with a canonical Tate Frobenius is assumed. It rules out an inference from the ordinary tensors alone in this wider class.

> [!info]- A proof of Proposition 6.3 by descent along subgroups of index p
> **Goal and inputs.** For a finitely generated abelian group $M$, prove that $\mathbb G_m(\mathbb S[M])\to\mathbb G_m(H\mathbb Z[M])$ is an inclusion of components, and likewise for reduced strict units [CNY, Proposition 6.3, PDF pp. 49–50]. Here $H\mathbb Z[M]$ means the Eilenberg–Mac Lane ring of $\mathbb Z[M]$. We import the cyclic case of Corollary 4.13(3) and the Frobenius formulas of Propositions 5.7–5.8. We prove the descent needed below directly.
>
> **1. Isolate the fiber at the identity.** Write $F$ for the function spectrum and $\mathcal G(R)=\Omega^\infty\mathbb G_m(R)$ for strict units of a connective commutative ring spectrum $R$. By [CNY, Definitions 3.2–3.3, PDF p. 25],
> $$
> \mathcal G(R)=\operatorname{Map}_{\mathrm{CAlg}}(\mathbb S[\mathbb Z],R)
> \simeq\Omega^\infty F(H\mathbb Z,gl_1 R).
> $$
> Put $U(R)=\tau_{\ge1}gl_1 R$. Applying the mapping space functor to $U(R)\to gl_1 R\to H((\pi_0R)^\times)$ gives
> $$
> K(R):=\operatorname{fib}_1\bigl(\mathcal G(R)\to(\pi_0R)^\times\bigr)
> \simeq\Omega^\infty F(H\mathbb Z,U(R)).
> $$
> Indeed the target mapping space is discrete and evaluation at $1\in\mathbb Z$ identifies it with the ordinary units. Translation identifies each nonempty fiber with $K(R)$. Its contractibility gives both injectivity on components and vanishing of higher homotopy.
>
> **2. Reduce the fiber to one prime at a time.** For a finitely generated abelian group $G$ put $X=\mathbb S[G]$ and $A_p(G)=X^\wedge_p$. The underlying spectrum of $X$ is a wedge of spheres. Serre's finiteness theorem for positive stable stems gives
> $$
> \pi_0 A_p(G)=\mathbb Z[G]^\wedge_p,\qquad
> \pi_i A_p(G)=\bigoplus_{g\in G}(\pi_i\mathbb S)_{(p)}
> \quad(i>0).
> $$
> To check completion even for infinite $G$, use the exact sequences
> $$
> 0\longrightarrow(\pi_i X)/p^a\longrightarrow\pi_i(X/p^a)
> \longrightarrow(\pi_{i-1}X)[p^a]\longrightarrow0 .
> $$
> The left tower is surjective. On the right the transition is multiplication by $p$, so sufficiently long composites vanish in each fixed degree by bounded $p$-exponent of the torsion. The middle tower thus has stabilizing images. The Milnor exact sequence gives the formulas with no derived limit correction.
>
> These $p$-complete $\mathbb S_p^\wedge$-algebras have finite Tor-amplitude [CNY, Definition 2.35, PDF p. 21]. Indeed smashing this tower with $H\mathbb Z$ commutes with its limit. In each fixed degree one may replace $H\mathbb Z$ by a sufficiently large finite skeleton of its finite-type cell model, since the tower is uniformly connective and inverse limits of towers lose at most one degree of connectivity. Finite spectra are dualizable and commute with limits under smash. The smashed tower has terms $H(\mathbb Z[G]/p^a)$ with surjective transitions, so its limit is concentrated in degree zero.
>
> For $i>0$, $\pi_i gl_1 R=\pi_i R$ naturally. Only finitely many primes occur in each positive stable stem. Consequently the completion maps give equivalences
> $$
> U(\mathbb S[G])\simeq\prod_p U(A_p(G)),\qquad
> K(\mathbb S[G])\simeq\prod_p K(A_p(G)).
> $$
> The first comparison is checked on homotopy groups and the second uses preservation of products by mapping spaces.
>
> **3. Adding a cyclic factor.** Fix $p$ and write $A_G=A_p(G)$, $P=C_p$. For $A=A_G$ the imported cyclic case of [CNY, Corollary 4.13(3), PDF p. 38] splits $\mathcal G(A[P])$ into $\mathcal G(A)$ and the discrete group of locally constant $P$-valued functions on $\operatorname{Spec}\pi_0 A$. The splitting uses augmentation, constants and tautological units [CNY, Remark 3.10 and Construction 3.11, PDF p. 27]. The latter functions give ordinary monomials on the corresponding clopen pieces. They inject into ordinary units since distinct labels give distinct basis elements over every nonzero piece.
>
> If a strict unit has ordinary value $1$, augmentation first forces the constant factor to have value $1$, and then the function must be zero. Thus augmentation gives $K(A[P])\simeq K(A)$. Since $P$ is finite, $A_G[P]\simeq A_{G\oplus P}$ by finite direct sums. Repetition proves the same assertion for $P^k$ using only the cyclic input.
>
> **4. Descent.** Suppose $H\subseteq G$ has index $p$, put $Q=G/H\cong C_p$, $A=A_H$ and $B=A_G$. A choice of coset representatives makes $B$ a free $A$-module of rank $p$, since completion preserves this finite direct sum. Its Amitsur diagram has terms
> $$
> C^k=B^{\otimes_A(k+1)}\simeq B[Q^k].
> $$
> On labels the map is $(g_0,\ldots,g_k)\mapsto(g_0+\cdots+g_k,\bar g_1,\ldots,\bar g_k)$. More precisely the first copy maps to the constants in $B[Q^k]$, and each subsequent copy uses its group label together with its class in the corresponding quotient slot. These ring maps agree on $A$. The entire compatible diagram on the uncompleted group rings extends by the universal property of completion, since the target is a finite sum of copies of $B$ and is $p$-complete. With the chosen representatives their induced map on free $B$-modules takes each basis vector to a different basis vector multiplied by a unit of $B$. This proves the displayed equivalence, including the derived tensor products.
>
> We have $A\simeq\operatorname{Tot}C^\bullet$. Indeed $B\otimes_A-$ is conservative and preserves limits on modules by finite freeness. After applying it, the augmented diagram splits by the extra codegeneracy multiplying the new leading factor with its neighbor. This proves descent on modules and hence on the rings since limits are detected on underlying modules. The functor $\mathcal G$ is representable, so it preserves this limit. Moreover $\pi_0 C^k$ is the ordinary tensor power by freeness. Faithfully flat descent for the finite free map on $\pi_0$ therefore gives descent of ordinary units. Taking the fiber yields
> $$
> K(A)\simeq\operatorname{Tot}K(C^\bullet).
> $$
> Multiplying **all** factors gives a map of cosimplicial rings $C^\bullet\to\operatorname{const}B$, since inserting $1$ or multiplying neighbors leaves the total product unchanged. In the displayed coordinates it is augmentation on $Q^k$. Step 3 makes it an equivalence on $K$ in every degree. Totalization now gives exactly $K(A)\xrightarrow{\sim}K(B)$. A subgroup chain extends this conclusion to every finite $p$-power index.
>
> **5. The same self-map is invertible and acts by $p$.** Split $G=L\oplus T$ with $T$ its finite $p$-primary part and $L$ free of $p$-torsion. Step 4 identifies $K(A_L)$ with $K(A_G)$. Multiplication by $p$ identifies $L$ with $pL$, of finite $p$-power index in $L$. Step 4 again proves that the label endomorphism $[p]$ acts invertibly on $K(A_L)$.
>
> This is where Frobenius enters the higher tensor powers in Step 4. For the inclusion $pL\subseteq L$, identify $A_{pL}$ with $A_L$ by $L\cong pL$. The two structure maps to the factors of $A_L\otimes_{A_{pL}}A_L$ are then both $[p]$. The repeated relative tensor powers remember the relations $[g+pu]\otimes[h]=[g]\otimes[h+pu]$. The quotient coordinates in Step 4 retain precisely the residue classes needed in addition to the total label. These are tensor products of ring spectra with a specified base map. The numerical adelic comparison applies to the integral tensors in the solution.
>
> On $A_L\simeq(\mathbb S_p^\wedge[L])^\wedge_p$ this label endomorphism is the spectral Frobenius by [CNY, Proposition 5.7 and its proof, PDF pp. 44–45], since the Frobenius of the completed sphere is the identity. By [CNY, Proposition 5.8, PDF p. 45] it acts by multiplication by $p$ on strict units. The finite Tor-amplitude hypothesis was checked in Step 2. The map $K(A_L)\to\mathcal G(A_L)$ is injective on $\pi_0$ and an isomorphism on positive homotopy groups, so multiplication by $p$ is bijective on all the homotopy groups of $K(A_L)$, including its group of components.
>
> **6. Vanishing.** Put $U=U(A_L)$ and $E=F(H\mathbb Z,U)$. The telescope $\mathbb S[1/p]$ of multiplication by $p$ satisfies
> $$
> F(\mathbb S[1/p],U)\simeq\lim(\cdots\xrightarrow{p}U\xrightarrow{p}U)=0.
> $$
> In every fixed degree sufficiently many transitions annihilate the group by Step 2, so both the limit and the first derived limit vanish. By adjunction $F(\mathbb S[1/p],E)=0$ as well. For each $i\ge0$ the Milnor exact sequence gives a surjection
> $$
> 0=\pi_i F(\mathbb S[1/p],E)\twoheadrightarrow
> \lim(\cdots\xrightarrow{p}\pi_i E\xrightarrow{p}\pi_i E).
> $$
> The right side is $\pi_i E$ by Step 5. Hence $K(A_L)=\Omega^\infty E$ is contractible. Steps 4 and 2 give $K(\mathbb S[M])\simeq *$. This proves Proposition 6.3 for strict units. The reduced case follows by taking the augmentation fiber over the sphere, since the same result holds for $M=0$ and inclusions of components are preserved by limits.

> [!warning]- Source issue in the proof of Proposition 4.8 and the cyclic case used above
> On PDF pp. 35–36 the proof in [CNY] identifies the reduced integral chains of $K(M^*,n)$ truncated through degree $n+1$ with $\Sigma^n H M^*$ for a general finite $\mathbb Z/p^r$-module $M$ and its dual $M^*$. For $n=1$ and $M=C_p^2$ this truncation would force $H_2(B(C_p^2),\mathbb Z)=0$. In fact the integral Künneth formula gives $C_p\otimes C_p\cong C_p$ in degree two, since $H_1(BC_p,\mathbb Z)=C_p$ and $H_2(BC_p,\mathbb Z)=0$. This concerns an intermediate justification in the proof.
>
> **The cyclic case suffices here.** For $M=C_p$ its dual is cyclic of order $p$. At $n=1$ the cyclic periodic resolution with trivial coefficients alternates $0$ and $p$, giving $H_2=0$. For $n\ge2$ the Moore space $S^n\cup_p e^{n+1}$ has $\pi_n=C_p$ by Hurewicz and $H_{n+1}=0$ by its cellular differential. Attaching cells in dimensions at least $n+2$ kills the higher homotopy groups without creating $H_{n+1}$. Steps 3–4 use Corollary 4.13(3) only with cyclic labels, even when the quotient coordinates together form $C_p^k$.
>
> **Repair of the mapping-space step for general labels.** For $n\ge2$ the same Moore space argument works with a wedge, one summand for each cyclic factor of $M^*$ and its order in place of $p$. At $n=1$ put $Y=M^*$ and $D=H_2(BY,\mathbb Z)$. Decomposing $Y$ into cyclic factors and applying Künneth shows that $D$ is a finite $p$-group. Keep the term $\Sigma^2 HD$ in the fiber sequence
> $$
> \Sigma^2 HD\longrightarrow \tau_{\le2}\widetilde C_*(BY,\mathbb Z)
> \longrightarrow \Sigma HY .
> $$
> Let $R$ be a $T(1)$-local algebra over the height-one cyclotomic extension $R^f_{1,r}$ in Proposition 4.8, with $r\ge1$. Write $E=\mathbb G_m(R)$, which is $2$-truncated by [CNY, Lemma 4.6, PDF p. 34]. For $W=\Sigma^2 H\mathbb F_p$, the dual shifted up by one in [CNY, Corollary 4.5, PDF p. 34] is $\Sigma^{-1}H\mathbb F_p$, whose infinite loop space is a point. Thus $L_{T(1)}R[W]\simeq R$ by the unit map. The group ring adjunction gives $\operatorname{Map}_{H\mathbb Z}(W,E)\simeq *$, since it classifies $R$-algebra maps $R[W]\to R$. Filtering $D$ by factors of order $p$ gives $\operatorname{Map}_{H\mathbb Z}(\Sigma^2 HD,E)\simeq *$. Mapping the fiber sequence into $E$ therefore gives the needed natural equivalence of mapping spaces. The extra homology group can be discarded after mapping into this target. This repair uses the chromatic Fourier theorem in CNY.

> [!success]- Completing the proof of Theorem 1.1
> **Identifying the image.** Take a strict unit of $\mathbb S[M]$ with ordinary value $x\in\mathbb Z[M]^\times$. Its image in $A_2(M)$ is a strict unit. By [CNY, Propositions 5.7–5.8, PDF pp. 44–45] the label map $[2]$ acts by squaring strict units. Evaluation in ordinary units yields $\Phi_2(x)=x^2$ in $\mathbb Z[M]^\wedge_2$, hence in $\mathbb Z[M]$ by injectivity. Apply either bound in the solution to obtain $x=[m]$. Conversely $1\mapsto m$ gives a strict unit via $\mathbb S[\mathbb Z]\to\mathbb S[M]$. The contractibility proved above identifies the tautological map
> $$
> HM\longrightarrow\mathbb G_m(\mathbb S[M])
> $$
> as an equivalence of connective $H\mathbb Z$-modules. This recovers the conclusion of [CNY, Theorem 6.5, PDF p. 50] without a separate calculation of the strict units of the sphere.
>
> **All mapping spaces.** A map out of the spherical group ring corresponds by the suspension spectrum adjunction to a multiplicative $E_\infty$-map out of $N$. Since $N$ is a group, this lands in the units. The equivalence of grouplike $E_\infty$-spaces with connective spectra gives the first equivalence below. Coinduction from spectra to $H\mathbb Z$-modules gives the second, since a connective source only sees the connective cover of $F(H\mathbb Z,gl_1 R)$ for $R=\mathbb S[M]$.
> $$
> \begin{aligned}
> \operatorname{Map}_{\mathrm{CAlg}}(\mathbb S[N],\mathbb S[M])
> &\simeq \operatorname{Map}_{\mathrm{Sp}}(HN,gl_1(\mathbb S[M]))\\
> &\simeq \operatorname{Map}_{H\mathbb Z}(HN,\mathbb G_m(\mathbb S[M]))\\
> &\simeq \operatorname{Map}_{H\mathbb Z}(HN,HM)\\
> &\simeq \operatorname{Hom}_{\mathrm{Ab}}(N,M)_{\mathrm{disc}}.
> \end{aligned}
> $$
> The final mapping space is discrete because both modules lie in the heart. Evaluation on labels identifies the inverse with $h\mapsto\mathbb S[h]$. This proves full faithfulness for finitely generated abelian groups [CNY, Theorem 1.1 and Corollary 6.6, PDF pp. 2, 50].
>
> **Scope.** This deduction uses the earlier cyclic rigidity and spectral Frobenius theorems. The comparison bound controls a diagonal tensor built from integral coefficients. It supplies no vanishing theorem for the higher homotopy of the lifting fiber. No priority claim is made for the deduction.
