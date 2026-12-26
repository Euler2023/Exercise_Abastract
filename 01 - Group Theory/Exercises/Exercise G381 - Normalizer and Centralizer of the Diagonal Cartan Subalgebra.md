---
title: "Exercise G381: Normalizer and Centralizer of the Diagonal Cartan Subalgebra"
topic: group-theory
difficulty: intermediate
status: not-started
tags:
  - exercise
  - group-theory
  - group-actions
  - lie-groups
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 6, Section 6.9, Exercise 9, printed p. 166, PDF p. 174"
source_refs:
  - "S10/ch-6/sec-9/ex-9"
created: 2026-12-26
---

# Exercise G381: Normalizer and Centralizer of the Diagonal Cartan Subalgebra

## Problem Statement

> [!question] Original Chapter 6, Exercise 9
> Show that $Z$ and $N$ (defined in Definition 6.18) are subgroups of $\mathrm{SU}(3)$. Show that $Z$ is a normal subgroup of $N$.

### Source context

Hall's $H_1=\operatorname{diag}(1,-1,0)$ and $H_2=\operatorname{diag}(0,1,-1)$ span the complex space $\mathfrak h$ of traceless diagonal matrices [S10, §6.2, unnumbered basis, printed p. 142, PDF p. 150]. With $\operatorname{Ad}_A(H)=AHA^{-1}$, Definition 6.18 gives

$$
\begin{aligned}
N&=\{A\in\mathrm{SU}(3):\operatorname{Ad}_A(H)\in\mathfrak h\text{ for every }H\in\mathfrak h\},\\
Z&=\{A\in\mathrm{SU}(3):\operatorname{Ad}_A(H)=H\text{ for every }H\in\mathfrak h\}.
\end{aligned}
$$

The paragraph after the definition assigns the subgroup and normality checks to this exercise. They justify the quotient $W=N/Z$ in Definition 6.19 [S10, §6.6, printed p. 154, PDF p. 162].

## Hints

> [!hint]- Hint 1
> For $A\in N$, compare the dimensions of $\operatorname{Ad}_A(\mathfrak h)$ and $\mathfrak h$. What does this tell you about $A^{-1}$?

> [!hint]- Hint 2
> Restrict conjugation to $\mathfrak h$. Which elements of $N$ act as the identity on this space?

## Solution

> [!success]- Solution
> ### Approach
> Identify $N$ as the setwise stabilizer of $\mathfrak h$. The pointwise stabilizer $Z$ is then the kernel of the action of $N$ on $\mathfrak h$.
>
> ### Proof
> For $A\in N$, the linear map $H\mapsto AHA^{-1}$ is injective since multiplication by $A^{-1}$ on the left and $A$ on the right recovers $H$. Its image on $\mathfrak h$ is a two-dimensional subspace of the two-dimensional space $\mathfrak h$. Thus
> $$
> \operatorname{Ad}_A(\mathfrak h)=\mathfrak h.
> $$
> Applying $\operatorname{Ad}_{A^{-1}}$ gives $\operatorname{Ad}_{A^{-1}}(\mathfrak h)=\mathfrak h$, so $A^{-1}\in N$. The identity fixes $\mathfrak h$ pointwise. For $A,B\in N$ we have
> $$
> (AB)H(AB)^{-1}=A(BHB^{-1})A^{-1},
> $$
> which lies in $\mathfrak h$ for every $H\in\mathfrak h$. Hence $N$ is a subgroup of $\mathrm{SU}(3)$.
>
> The same calculation makes $\rho(A)=\operatorname{Ad}_A|_{\mathfrak h}$ a homomorphism from $N$ to $\mathrm{GL}(\mathfrak h)$. Every element of $Z$ belongs to $N$, and the defining equality for $Z$ says exactly that $\rho(A)=I_{\mathfrak h}$. Thus $Z=\ker\rho$. In particular $I\in Z$ and $\rho(BC^{-1})=I_{\mathfrak h}$ for $B,C\in Z$, proving that $Z$ is a subgroup of $N$ and hence of $\mathrm{SU}(3)$.
>
> Finally, if $A\in N$ and $B\in Z$, then
> $$
> \rho(ABA^{-1})=\rho(A)I_{\mathfrak h}\rho(A)^{-1}=I_{\mathfrak h}.
> $$
> This gives $AZA^{-1}\subseteq Z$. Applying the inclusion to $A^{-1}$ gives the reverse inclusion after conjugation by $A$. Consequently $Z\trianglelefteq N$.

## Related Concepts

- [[01 - Group Theory/Concepts/Group Actions#Stabilizers|Stabilizers]]
- [[01 - Group Theory/Concepts/Group Homomorphisms|Group Homomorphisms]]
- [[01 - Group Theory/Concepts/Normal Subgroups|Normal Subgroups]]
- [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|Adjoint Representation and Invariant Trace Forms]]
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Centralizers and Similarity|Matrix Centralizers and Similarity]]

## Related Exercises

- [[01 - Group Theory/Exercises/Exercise G175 - Kernel of a Group Action Is Normal|G175]] — The same kernel argument proves normality for a general group action.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA403 - Normalizer of the Diagonal Matrix Group|LA403]] — Over a field with more than two elements, the common eigenlines of the invertible diagonal matrices determine their normalizer.
- [[06 - Representation Theory/Exercises/Exercise Rep204 - Dominant Representatives and Negation of sl3 Weights|Rep204]] — The quotient $N/Z$ acts on the Cartan subalgebra and its dual.

## Notes

- The proof and hints are independent derivations. They use finite dimensionality to pass from inclusion to equality before restricting the action.
- Normality still allows nontrivial conjugation. Take $B=\operatorname{diag}(i,-i,1)\in Z$ and let $A$ send $e_1,e_2,e_3$ to $e_2,-e_1,e_3$, respectively. This unitary matrix has determinant one and interchanges the first two diagonal entries under conjugation. Thus $A\in N$ and $ABA^{-1}=B^{-1}\ne B$.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 6|Hall Chapter 6]]
