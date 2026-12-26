---
title: "Exercise Rep214: Complexifying a Complex Simple Lie Algebra Viewed as Real"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - complexification
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 7, Section 7.8, Exercise 12, printed pp. 195–196, PDF pp. 202–203"
source_refs:
  - "S10/ch-7/sec-8/ex-12"
created: 2026-12-26
---

# Exercise Rep214: Complexifying a Complex Simple Lie Algebra Viewed as Real

## Problem Statement

> [!question] Original Chapter 7, Exercise 12
> Let $\mathfrak g$ be a complex simple Lie algebra, with complex structure denoted by $J$. Let $\mathfrak g_{\mathbb R}$ denote the Lie algebra $\mathfrak g$ viewed as a real Lie algebra of twice the dimension. Now let $\mathfrak g'$ be the complexification of $\mathfrak g_{\mathbb R}$, with the complex structure on $\mathfrak g'$ denoted by $i$.
>
> (a) Show that $\mathfrak g'$ decomposes as a Lie algebra direct sum $\mathfrak g'=\mathfrak g_1\oplus\mathfrak g_2$, where both $\mathfrak g_1$ and $\mathfrak g_2$ are isomorphic to $\mathfrak g$.
>
> (b) Show that $\mathfrak g_{\mathbb R}$ is simple as a real Lie algebra. (That is to say, there is no nontrivial *real* subspace $\mathfrak h$ of $\mathfrak g$ such that $[X,Y]\in\mathfrak h$ for all $X\in\mathfrak g$ and $Y\in\mathfrak h$.)

> [!info] Two complex structures and the meaning of simplicity
> Hall works with finite-dimensional Lie algebras. Simplicity requires dimension at least two and no nonzero proper ideals over the given field. In particular, a simple algebra is noncommutative [S10, §3.1, Definition 3.1, printed p. 49, PDF p. 61 and §3.2, Definition 3.11, printed p. 53, PDF p. 65].
>
> The original multiplication by $i$ gives $J^2=-I$ and $[JX,Y]=[X,JY]=J[X,Y]$ [S10, §7.6, Definition 7.33, printed p. 185, PDF p. 192]. The new scalar $i$ acts on formal sums in $\mathfrak g'$ by $i(X+iY)=-Y+iX$, with the bracket extended complex bilinearly [S10, §3.6, Definition 3.36 and Proposition 3.37, (3.15), printed p. 65, PDF p. 77].

> [!info] External input for the last identification in (a)
> Every finite-dimensional complex simple Lie algebra has a compact real form $\mathfrak k$. In particular $\mathfrak g=\mathfrak k\oplus J\mathfrak k$ as a real vector space. Hall defines compact real forms in §7.1 and explicitly leaves their existence for arbitrary complex semisimple Lie algebras in the conventional sense unproved. The case needed here is a direct sum with one simple summand [S10, Preface, printed p. xii, PDF p. 12, Definitions 7.1–7.2, printed pp. 169–170, PDF pp. 176–177 and the unnumbered converse following Theorem 7.8, printed p. 173, PDF p. 180].

## Hints

> [!hint]- Hint 1
> Keep $JX$ and $iX$ separate. Which linear combinations turn $J$ on the input into multiplication by $i$ or $-i$ on the output?

> [!hint]- Printed hint for (a)
> Consider element of $\mathfrak g'$ of the form $X+iJX$ and of the form $X-iJX$, with $X\in\mathfrak g$.

> [!hint]- Hint 2
> Compute brackets of the suggested elements before choosing the normalization. For the conjugate-linear map, try composing with conjugation relative to a real form.

> [!hint]- Hint 3
> Given a nonzero real ideal $A$, examine $A+JA$ and $A\cap JA$. If the intersection vanishes, where can $[A,JA]$ lie?

## Solution

> [!success]- Solution
> ### Approach
> Split the complexification into two commuting ideals. Track the scalar action on each one to see where a real form is needed. For real simplicity, compare an ideal with its image under $J$ directly.
>
> ### Proof
> **(a) The two ideals.** For $s\in\{1,-1\}$ define the real-linear maps
> $$
> p_s(X)=\frac{X-siJX}{2},\qquad X\in\mathfrak g_{\mathbb R}.
> $$
> Each is injective because its formal real part is $X/2$. Since $J^2=-I$,
> $$
> p_s(JX)=\frac{JX+siX}{2}=si\,p_s(X).
> $$
> Thus both images are complex subspaces. Write $p_+=p_1$, $p_-=p_{-1}$, $\mathfrak g_1=\operatorname{im}p_+$ and $\mathfrak g_2=\operatorname{im}p_-$. If $p_+(X)=p_-(Y)$, comparison of formal parts gives $X=Y$ and $-JX=JY$, hence $X=Y=0$. Their sum contains every $X=p_+(X)+p_-(X)$ and therefore contains the complex span $\mathfrak g'$.
>
> With $Z=[X,Y]$, the identities $[JX,Y]=[X,JY]=JZ$ and $[JX,JY]=-Z$ give
> $$
> [p_s(X),p_t(Y)]
> =\frac{(1+st)Z-i(s+t)JZ}{4}
> =\begin{cases}
> p_s(Z)&s=t,\\
> 0&s=-t.
> \end{cases}
> $$
> The factor $1/2$ in $p_s$ makes the bracket coefficient one. Each image is a subalgebra commuting with the other and hence an ideal in their sum.
>
> **Identifying the summands over $\mathbb C$.** The map $p_+$ is complex-linear, whereas $p_-$ is conjugate-linear. Write $\overline{\mathfrak g}$ for the same real Lie algebra with multiplication by $i$ given by $-J$. The maps give the canonical complex Lie algebra isomorphism
> $$
> \mathfrak g\oplus\overline{\mathfrak g}\longrightarrow\mathfrak g',
> \qquad (X,Y)\longmapsto p_+(X)+p_-(Y).
> $$
> Now choose a compact real form using the external theorem above. For $U,V\in\mathfrak k$ put $\tau(U+JV)=U-JV$. This is an involution with $\tau J=-J\tau$. It preserves brackets because expanding $[U+JV,U'+JV']$ gives
> $$
> ([U,U']-[V,V'])+J([U,V']+[V,U']),
> $$
> with both parenthesized terms in $\mathfrak k$. Applying $\tau$ reverses the sign of the second term, just as replacing $V,V'$ by $-V,-V'$ does. Consequently $p_-\circ\tau$ is a complex-linear Lie algebra isomorphism from $\mathfrak g$ onto $\mathfrak g_2$. Together with $p_+$ this proves (a).
>
> **(b) Real ideals.** Let $A$ be a nonzero real ideal of $\mathfrak g_{\mathbb R}$. Since $[X,Ja]=J[X,a]$, the space $JA$ is a real ideal too. Both $A+JA$ and $A\cap JA$ are stable under $J$ because $J^2=-I$. They are thus complex ideals of $\mathfrak g$. Complex simplicity gives $A+JA=\mathfrak g$.
>
> If $A\cap JA=0$, then $[A,JA]\subseteq A\cap JA=0$. But $[A,JA]=J[A,A]$, so $[A,A]=0$ and $[JA,JA]=-[A,A]=0$. This makes $A+JA$ commutative, a contradiction. Hence $A\cap JA$ is nonzero and must be all of $\mathfrak g$. In particular $A=\mathfrak g_{\mathbb R}$. Its real dimension is twice the complex dimension of $\mathfrak g$, so the dimension condition also holds.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Algebras#Complexification and Real Forms|Complexification and Real Forms]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Subalgebras and Ideals|Subalgebras and Ideals]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Definitions|Simple and Semisimple Lie Algebras]]
- [[04 - Linear Algebra and Modules/Concepts/Direct Sum|Direct Sum]]

## Related Exercises

- [[02 - Ring Theory/Exercises/Exercise R319 - Tensor Products of the Complex and Quaternion Algebras|R319]] — The splitting of $\mathbb C\otimes_{\mathbb R}\mathbb C$ uses the same two scalar actions, one conjugated.
- [[06 - Representation Theory/Exercises/Exercise Rep173 - Distinct Real Forms of sl2|Rep173]] — Two real forms of $\mathfrak{sl}(2;\mathbb C)$ illustrate the choice of conjugation in (a).
- [[06 - Representation Theory/Exercises/Exercise Rep215 - Real Simple Lie Algebras with Nonsimple Complexification|Rep215]] — The converse recovers a complex algebra from a pair of ideals exchanged by conjugation.
- [[06 - Representation Theory/Exercises/Exercise Rep216 - The Lorentz Lie Algebra as Real sl2 of C|Rep216]] — The real Lorentz algebra realizes both conclusions for $\mathfrak g=\mathfrak{sl}(2;\mathbb C)$.

## Notes

- **Source and proof.** Hall gives the setup, (a) and its hint on printed p. 195 / PDF p. 202 and (b) on printed p. 196 / PDF p. 203. The bracket and ideal arguments are independent derivations.
- **Scope of the external theorem.** The canonical splitting holds for every complex Lie algebra. Identifying the conjugate factor with the original complex algebra here uses a chosen real form. Part (b) uses only simplicity and the original complex structure.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Hall Chapter 7]]
