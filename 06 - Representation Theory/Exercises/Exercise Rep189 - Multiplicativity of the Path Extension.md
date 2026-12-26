---
title: "Exercise Rep189: Multiplicativity of the Path Extension"
topic: representation-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-groups
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 5, Section 5.11, Exercise 7, printed p. 136, PDF p. 146"
source_refs:
  - "S10/ch-5/sec-11/ex-7"
created: 2026-12-26
---

# Exercise Rep189: Multiplicativity of the Path Extension

## Problem Statement

> [!question] Original Chapter 5, Exercise 7
> Complete Step 4 in the proof of Theorem 5.6 by showing that $\Phi$ is a homomorphism. For all $A,B\in G$, choose a path $A(t)$ connecting $I$ to $A$ and a path $B(t)$ connecting $I$ to $B$. Then define a path $C$ connecting $I$ to $AB$ by setting $C(t)=B(2t)$ for $0\le t\le 1/2$ and setting $C(t)=A(2t-1)B$ for $1/2\le t\le 1$. If $t_0,\ldots,t_m$ is a good partition for $A(t)$ and $s_0,\ldots,s_M$ is a good partition for $B(t)$, show that
> $$
> \frac{s_0}{2},\ldots,\frac{s_M}{2},\frac12+\frac{t_0}{2},\ldots,\frac12+\frac{t_m}{2}
> $$
> is a good partition for $C(t)$. Now, compute $\Phi(A)$, $\Phi(B)$, and $\Phi(AB)$ using these paths and partitions and show that $\Phi(AB)=\Phi(A)\Phi(B)$.

> [!warning] Source issue — Step 4 and the repeated midpoint
> Theorem 5.6 integrates a Lie algebra homomorphism $\phi:\mathfrak g\to\mathfrak h$ to a unique Lie group homomorphism $\Phi:G\to H$ with $\Phi(e^X)=e^{\phi(X)}$ when $G,H$ are matrix Lie groups and $G$ is simply connected. Its proof uses **Theorem 5.10**, whose Step 4 explicitly assigns multiplicativity to Exercise 7 [S10, §5.7, printed pp. 119, 121, 124–125, PDF pp. 129, 131, 134–135].
>
> The exercise prints the common endpoint twice. Since $s_M/2=1/2+t_0/2=1/2$, count it once to obtain the strictly increasing partition required on printed p. 121 / PDF p. 131.

> [!info] Local homomorphisms and good partitions
> In Definition 5.8, $U$ is a path-connected identity neighborhood in $G$ and $f:U\to H$ is continuous, with $f(PQ)=f(P)f(Q)$ whenever $P,Q,PQ\in U$. Theorem 5.10 asserts that such an $f$ extends uniquely to a Lie group homomorphism when $G$ is simply connected [S10, §5.7, printed pp. 120–121, PDF pp. 130–131].
>
> For a path $D$ from $I$ to $D(1)$, a partition $0=u_0<\cdots<u_r=1$ is **good** if $D(v)D(w)^{-1}\in U$ for every pair $v,w$ in the same subinterval. Write $\Delta_jD=D(u_j)D(u_{j-1})^{-1}$. The candidate extension is
> $$
> \Phi(D(1))=f(\Delta_rD)\cdots f(\Delta_1D).
> $$
> These are (5.19) and (5.20). Steps 2–3 establish independence of the partition and path before Step 4 [S10, §5.7, printed pp. 121–124, PDF pp. 131–134].

## Hints

> [!hint]- Hint 1
> Check both formulas for $C(1/2)$. On each side of $1/2$, where do the endpoints of a rescaled subinterval go under the change of parameter?

> [!hint]- Hint 2
> Compute $(PB)(QB)^{-1}$ without interchanging any factors. In (5.20), which half of the path contributes the leftmost factor?

## Solution

> [!success]- Solution
> ### Approach
> Traverse the path to $B$ first. Right translation by $B$ preserves all the increments of the path to $A$, and (5.20) puts those later increments on the left.
>
> ### Proof
> The two continuous pieces agree at the join because $B(1)=B=A(0)B$. Thus $C$ is continuous, with $C(0)=I$ and $C(1)=AB$. With the repeated midpoint merged, the proposed partition is
> $$
> 0=\frac{s_0}{2}<\cdots<\frac{s_M}{2}=\frac12
> <\frac{1+t_1}{2}<\cdots<\frac{1+t_m}{2}=1.
> $$
> For $v,w\in[s_{k-1}/2,s_k/2]$, the parameters $2v,2w$ lie in $[s_{k-1},s_k]$. Hence
> $$
> C(v)C(w)^{-1}=B(2v)B(2w)^{-1}\in U.
> $$
> For $v,w\in[(1+t_{j-1})/2,(1+t_j)/2]$, both $2v-1$ and $2w-1$ lie in $[t_{j-1},t_j]$. Therefore
> $$
> C(v)C(w)^{-1}
> =A(2v-1)BB^{-1}A(2w-1)^{-1}
> =A(2v-1)A(2w-1)^{-1}\in U.
> $$
> Every subinterval is covered by one of these tests, including both intervals adjacent to the midpoint. This verifies (5.19) for all pairs of parameters.
>
> Set $a_j=A(t_j)A(t_{j-1})^{-1}$ and $b_k=B(s_k)B(s_{k-1})^{-1}$. The same calculations at the endpoints give the increments of $C$ in chronological order as $b_1,\ldots,b_M,a_1,\ldots,a_m$. Reading each list from the last increment to the first in (5.20) gives
> $$
> \begin{aligned}
> \Phi(A)&=f(a_m)\cdots f(a_1),\\
> \Phi(B)&=f(b_M)\cdots f(b_1),\\
> \Phi(AB)&=f(a_m)\cdots f(a_1)f(b_M)\cdots f(b_1)\\
> &=\Phi(A)\Phi(B).
> \end{aligned}
> $$
> The calculation uses only the previously established independence of choices and the definition of $\Phi$. In particular it never requires $A$, $B$, or $AB$ to belong to $U$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Homomorphisms|Lie group homomorphisms]]
- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components|Path Connectedness and Path Components]]
- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]]
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA67 - Path Components in Euclidean Space|LA67]] — The same half-interval reparametrization concatenates two paths once their endpoints agree.
- [[08 - Arithmetic Geometry/Exercises/Exercise AG90 - Integrating Holomorphic Differentials along Continuous Paths|AG90]] — A common refinement preserves a sum of local increments there and the ordered product in Step 2 here.

## Notes

- **Proof scope.** Hall asks for the multiplication law on printed p. 136 / PDF p. 146. The derivation above supplies that step independently. Simple connectedness enters the earlier proof of path independence.
- **Source issue in the rest of Step 4.** In the separate induction proving agreement on $U$, the last line on printed p. 124 / PDF p. 134 reads $f(A(t_j))$. It should read $f(A(t_{j+1}))$ because $A(t_{j+1})A(t_j)^{-1}A(t_j)=A(t_{j+1})$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 5|Hall Chapter 5]]
