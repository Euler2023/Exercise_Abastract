---
title: "Exercise Rep260: Derivations of the Derived Kac-Moody Algebra"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - derivations
  - kac-moody-algebras
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 1, Section 1.8, Exercise 1.11, printed p. 13, PDF p. 36"
source_refs:
  - "S9/ch-1/sec-8/ex-11"
created: 2026-12-26
---

# Exercise Rep260: Derivations of the Derived Kac-Moody Algebra

## Problem Statement

> [!question] Original Exercise 1.11
> Show that $\operatorname{ad}$ induces an isomorphism
> $$
> \mathfrak g(A)/\mathfrak c\to\operatorname{der}\mathfrak g'(A),
> $$
> if $A$ is a generalized Cartan matrix and $\alpha|_{\mathfrak h'}\ne0$ for every $\alpha\in\Delta$.

> [!info] The two Cartan spaces
> Write $\mathfrak g=\mathfrak g(A)$ and $h_i=\alpha_i^\vee$. The distinct simple roots are linearly independent on $\mathfrak h$. The entries $a_{ij}=\alpha_j(h_i)$ satisfy $a_{ii}=2$, $a_{ij}\in\mathbb Z_{\le0}$ off the diagonal and $a_{ij}=0\Rightarrow a_{ji}=0$ [S9, §1.1, (C1)–(C3), (1.1.1)–(1.1.2), printed p. 1, PDF p. 24]. The relations (1.2.1) are
> $$
> [e_i,f_j]=\delta_{ij}h_i,\qquad [t,e_i]=\alpha_i(t)e_i,\qquad [t,f_i]=-\alpha_i(t)f_i,\qquad [\mathfrak h,\mathfrak h]=0
> $$
> for $t\in\mathfrak h$ [S9, §1.2, printed p. 3, PDF p. 26].
>
> The elements $e_i,f_i$ generate $\mathfrak g'=[\mathfrak g,\mathfrak g]$, with
> $$
> \mathfrak g'=\mathfrak h'\oplus\bigoplus_{\alpha\in\Delta}\mathfrak g_\alpha,\qquad
> \mathfrak h'=\sum_i\mathbb C h_i,\qquad
> \mathfrak g_{\alpha_i}=\mathbb C e_i,\quad\mathfrak g_{-\alpha_i}=\mathbb C f_i.
> $$
> The root spaces here use **all** of $\mathfrak h$, and $\Delta$ consists of the nonzero occurring weights. The Chevalley involution exchanges opposite root spaces [S9, §1.3, (1.3.1), (1.3.3)–(1.3.5), printed pp. 6–7, PDF pp. 29–30]. The common center of $\mathfrak g$ and $\mathfrak g'$ is $\mathfrak c=\bigcap_i\ker\alpha_i\subseteq\mathfrak h'$ [S9, §1.6, Proposition 1.6, printed p. 11, PDF p. 34].

> [!info] Two tools from Chapter 1
> An element of $\mathfrak n_+$ annihilated by every $\operatorname{ad} f_j$ is zero [S9, §1.5, Lemma 1.5, printed p. 10, PDF p. 33]. When the zero space for a finite-dimensional diagonalizable subalgebra equals that subalgebra, [[06 - Representation Theory/Exercises/Exercise Rep258 - Derivations Preserving Root Spaces up to Inner Derivations|Rep258]] allows an inner correction making a derivation preserve all its weight spaces [S9, §1.8, Exercise 1.9, printed p. 13, PDF p. 36].

## Hints

> [!hint]- Printed hint
> Show that no root is equal to a simple root when restricted to $\mathfrak h'$.

> [!hint]- Hint 1
> Compare a root $\beta\ne\alpha_i$ with $\alpha_i$. If their restrictions coincide, a vector of weight $\beta$ has $h_i$-weight $2$. What would happen on lowering it by $f_i$?

> [!hint]- Hint 2
> Use the $\mathfrak{sl}_2$ relations to show that a vector of positive $h_i$-weight killed by $f_i$ cannot be killed by any positive power of $\operatorname{ad}e_i$. Prove local nilpotence on the generators using Lemma 1.5.

## Solution

> [!success]- Solution
> ### Approach
> The restriction to $\mathfrak h'$ can merge root spaces. Prove that each simple root still has an isolated weight by a raising and lowering argument. The adjusted derivation then acts diagonally on the generators and comes from an element of the full Cartan space $\mathfrak h$.
>
> ### Proof
> **The map and its kernel.** Since $\mathfrak g'$ is an ideal, restriction gives $x\mapsto\operatorname{ad}x|_{\mathfrak g'}$. Jacobi makes each restriction a derivation and gives $[\operatorname{ad}x,\operatorname{ad}y]=\operatorname{ad}[x,y]$. If $x$ centralizes $\mathfrak g'$, it commutes with $\mathfrak h'$. By the nonvanishing hypothesis no nonzero root component of $x$ can occur, so $x\in\mathfrak h$. Commutation with all $e_i$ now gives $\alpha_i(x)=0$ for every $i$, hence $x\in\mathfrak c$. Conversely $\mathfrak c$ acts trivially. This gives the claimed injective homomorphism on the quotient.
>
> **Local nilpotence.** Fix $i$ and write $E=\operatorname{ad}e_i$, $F=\operatorname{ad}f_i$, $H=\operatorname{ad}h_i$. For $Hx=mx$, the relations $[F,E]=-H$ and $[H,E]=2E$ give
> $$
> FE^r x=E^r Fx-r(m+r-1)E^{r-1}x\qquad(r\ge1).
> $$
> Indeed, in the commutator with $E^r$ the successive terms subtract $m,m+2,\ldots,m+2(r-1)$ times $E^{r-1}x$.
>
> For $j\ne i$ put $r=1-a_{ij}\ge1$. Then $v=E^r e_j$ belongs to $\mathfrak n_+$, and $Fv=0$ by the formula since $Fe_j=0$ and $m=a_{ij}$. For $k\ne i$, the operator $\operatorname{ad}f_k$ commutes with $E$, giving
> $$
> [f_k,v]=-\delta_{kj}E^r h_j.
> $$
> Here $Eh_j=-a_{ji}e_i$ and $E^2h_j=0$. In the only remaining case $r=1$, we have $a_{ij}=0$ and therefore $a_{ji}=0$. Thus every $f_k$ kills $v$, so $v=0$ by Lemma 1.5.
>
> Also $Ee_i=0$, $E^2\mathfrak h=0$ and $E^3 f_j=0$ for all $j$. Since $E$ is a derivation, the iterated product rule
> $$
> E^N[x,y]=\sum_{k=0}^N\binom Nk[E^kx,E^{N-k}y]
> $$
> shows that the elements killed by some power of $E$ form a subalgebra. It contains all generators, proving local nilpotence on $\mathfrak g$.
>
> **The restricted simple spaces.** Suppose $\beta\in\Delta$ and $\beta|_{\mathfrak h'}=\alpha_i|_{\mathfrak h'}$ but $\beta\ne\alpha_i$. Take $0\ne x\in\mathfrak g_\beta$. Then $Hx=2x$ and $Fx\in\mathfrak g_{\beta-\alpha_i}$ by Jacobi. This last space vanishes because its index is nonzero and restricts to zero, so $Fx=0$. Choose $s\ge0$ maximal with $E^s x\ne0$. The formula above gives
> $$
> 0=FE^{s+1}x=-(s+1)(s+2)E^s x,
> $$
> impossible over $\mathbb C$. Thus the restricted space at $\alpha_i|_{\mathfrak h'}$ is exactly $\mathbb C e_i$. Replacing roots by their negatives gives the space $\mathbb C f_i$ at the opposite weight. The zero space in $\mathfrak g'$ is precisely $\mathfrak h'$ by hypothesis.
>
> **Surjectivity.** Given $d\in\operatorname{der}\mathfrak g'$, apply [[06 - Representation Theory/Exercises/Exercise Rep258 - Derivations Preserving Root Spaces up to Inner Derivations|Rep258]] to the restricted weight decomposition for $\mathfrak h'$ in $\mathfrak g'$. Thus $D=d+\operatorname{ad}z|_{\mathfrak g'}$ with $z\in\mathfrak g'$ satisfies
> $$
> De_i=u_i e_i,\quad Df_i=v_i f_i,\quad Dh_i=(u_i+v_i)h_i.
> $$
> The last equality follows from $h_i=[e_i,f_i]$. Applying $D$ to $[h_i,e_i]=2e_i$ gives $2u_i e_i=2(u_i+v_i)e_i+2u_i e_i$, hence $v_i=-u_i$. Choose $t\in\mathfrak h$ with $\alpha_i(t)=u_i$ for all $i$. Such a $t$ exists because the full simple roots are independent. Now $D$ and $\operatorname{ad}t$ agree on $e_i,f_i$ and hence on the algebra they generate. Consequently $d=\operatorname{ad}(t-z)|_{\mathfrak g'}$, as required.

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Generalized Cartan Matrix|Generalized Cartan Matrices]]
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Triangular Decomposition|Triangular Decomposition]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Important Ideals|Centers and Derived Algebras]]
- [[06 - Representation Theory/Concepts/sl2 Representations#The Lie Algebra $\mathfrak{sl}_2$|The sl₂ Relations]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Basic Definitions|Weights and Weight Spaces]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep258 - Derivations Preserving Root Spaces up to Inner Derivations|Rep258]] — The correction is inner in the derived algebra and respects the possibly coarser restricted weight decomposition.
- [[06 - Representation Theory/Exercises/Exercise Rep259 - Inner Derivations of the Central Quotient|Rep259]] — The central quotient uses all of the Cartan directions, while here the derivation is initially given only on the derived ideal.

## Notes

- **Source issue.** The printed hint [S9, §1.8, Exercise 1.11, printed p. 13, PDF p. 36] must mean that no **other** root has the same restriction as a given simple root. A simple root itself is a root. The proof establishes exactly the needed separation.
- **Proof status.** Independent proof using Lemma 1.5, Proposition 1.6 and Exercise 1.9. Local nilpotence was derived on the generators, without assuming a presentation theorem or finite dimension of $\mathfrak g$. The representing element $t-z$ may lie outside $\mathfrak g'$, so the isomorphism does not assert that every derivation is inner in $\mathfrak g'$.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 1|Kac Chapter 1]]
