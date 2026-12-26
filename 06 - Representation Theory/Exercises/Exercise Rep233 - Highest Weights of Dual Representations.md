---
title: "Exercise Rep233: Highest Weights of Dual Representations"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - weights
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 10, Section 10.9, Exercise 10, printed p. 306, PDF p. 312"
source_refs:
  - "S10/ch-10/sec-9/ex-10"
created: 2026-12-26
---

# Exercise Rep233: Highest Weights of Dual Representations

## Problem Statement

> [!question] Original Chapter 10, Exercise 10
> Let $\pi$ be an irreducible, finite-dimensional representation of $\mathfrak g$ with highest weight $\mu$, and let $\pi^*$ be the dual representation to $\pi$.
>
> (a) Show that the weights of $\pi^*$ are the negative of the weights of $\pi$.
>
> (b) Let $w_0$ be the unique element of $W$ that maps the fundamental Weyl chamber $C$ to $-C$. Show that the highest weight $\mu^*$ of $\pi^*$ may be computed as
> $$
> \mu^*=-w_0\cdot\mu.
> $$
> (Compare Exercises 2 and 3 in Chapter 6.)
>
> (c) Show that if $-I$ is an element of the Weyl group, then every representation of $\mathfrak g$ is isomorphic to its dual.

> [!warning] Source issue — scope of “every representation” in (c)
> Read (c) as applying to **every finite-dimensional representation**, including reducible ones. The opening sentence specifies finite dimension, as does Hall's definition of the dual in Definition 4.21 [S10, §4.3.3, printed p. 90, PDF p. 101]. The chapter's opening conventions fix a complex semisimple $\mathfrak g$, a Cartan subalgebra $\mathfrak h$, roots $R$, a base $\Delta$, positive and negative roots and the Weyl group $W$ [S10, Ch. 10, unnumbered introduction, printed p. 267, PDF p. 273]. They impose no blanket dimension restriction. Definition 10.30 even allows infinite-dimensional modules with finite-dimensional integral weight spaces [S10, §10.7, printed p. 296, PDF p. 302]. The unrestricted claim fails for the full algebraic dual, as shown below.

> [!info] Weights, duals and the order on weights
> The weight space $V_\lambda$ consists of $v$ satisfying $\pi(H)v=\langle\lambda,H\rangle v$ for every $H\in\mathfrak h$ [S10, §9.1, Definition 9.1, (9.1), printed p. 242, PDF p. 249]. The complex-linear dual $V^*$ carries the action
> $$
> (\pi^*(X)f)(v)=-f(\pi(X)v)
> $$
> [S10, §4.3.3, Definition 4.21, (4.10), printed p. 90, PDF p. 101]. The Cartan subalgebra and the root spaces span $\mathfrak g$, with $[H,X]=\langle\alpha,H\rangle X$ for $X\in\mathfrak g_\alpha$ [S10, §7.3, Definition 7.15 and Proposition 7.16, printed p. 177, PDF p. 184].
>
> Write $\lambda\preceq\nu$ when $\nu-\lambda$ is a nonnegative real combination of simple roots [S10, §8.8, Definition 8.39, printed p. 222, PDF p. 229]. The open chamber $C$ is defined by $\langle\alpha,H\rangle>0$ for $\alpha\in\Delta$. The Weyl group acts transitively and freely on open chambers [S10, §8.4, Definition 8.20, printed p. 210, PDF p. 217 and §8.5, Propositions 8.23 and 8.27, printed pp. 213, 215, PDF pp. 220, 222].
>
> Finite-dimensional representations have $W$-invariant weight multiplicities. Two finite-dimensional irreducibles with the same highest weight are isomorphic [S10, §9.1, Theorems 9.3 and 9.4(2), printed pp. 242–243, PDF pp. 249–250]. Every finite-dimensional representation of $\mathfrak g$ is completely reducible [S10, §10.3, Theorem 10.9, printed p. 275, PDF p. 281].

> [!info] Comparison with Chapter 6
> In type $A_2$, Hall asks for weight negation in the dual and for the lowest weight $s_{\alpha_3}\cdot\mu$, where $\alpha_3=\alpha_1+\alpha_2$. The proposed dual highest weight $-s_{\alpha_3}\cdot\mu$ interchanges the two fundamental-weight coordinates [S10, §6.9, Exercises 2 and 3, printed p. 165, PDF p. 173].

## Hints

> [!hint]- Hint 1
> Take a weight basis of $V$. Evaluate the action of $H$ on one of the dual coordinate functionals.

> [!hint]- Hint 2
> For any weight $\lambda$, compare $w_0^{-1}\cdot\lambda$ with $\mu$. What happens to a positive root when $w_0$ sends $C$ to $-C$?

> [!hint]- Hint 3
> If $-I\in W$, identify $w_0$ by uniqueness. First apply highest weight uniqueness to each irreducible summand, then dualize the finite direct sum.

## Solution

> [!success]- Solution
> ### Approach
> The dual action reverses the sign of every weight. To find the highest weight of the dual, use the chamber reversal to identify the lowest weight of the original module. Complete reducibility then extends the self-duality criterion to all finite-dimensional modules.
>
> ### Proof
> **(a) Negation with multiplicities.** Write $V$ for the space of $\pi$. Its weight spaces span a nonzero subspace since $V_\mu\ne0$. This span is stable under $\mathfrak h$. For $v\in V_\lambda$ and $X\in\mathfrak g_\alpha$,
> $$
> \pi(H)\pi(X)v
> =\pi(X)\pi(H)v+\pi([H,X])v
> =\langle\lambda+\alpha,H\rangle\pi(X)v.
> $$
> Thus the span is stable under every root space, hence under $\mathfrak g$. Irreducibility makes it all of $V$. The sum is direct. Indeed, in a relation among finitely many distinct weight spaces, fix one weight $\lambda$. For each other weight $\nu$, choose $H_\nu$ with $\langle\lambda-\nu,H_\nu\rangle\ne0$. Applying the product of the operators $\pi(H_\nu)-\langle\nu,H_\nu\rangle I$ kills all terms except the $\lambda$ term, which it scales by a nonzero number. Hence that term vanishes.
>
> Choose a basis $v_j$ of weight vectors with weights $\lambda_j$ and dual basis $f_j$. For every $H\in\mathfrak h$,
> $$
> (\pi^*(H)f_j)(v_k)
> =-\langle\lambda_k,H\rangle\delta_{jk}
> =\langle-\lambda_j,H\rangle f_j(v_k).
> $$
> The $f_j$ form a full weight basis of $V^*$, so its weights are precisely the $-\lambda_j$, with the original multiplicities.
>
> The dual is also irreducible. A nonzero proper submodule $U\subset V^*$ would have an annihilator $U^\circ\subset V$ of dimension $\dim V-\dim U$, strictly between zero and $\dim V$. For $v\in U^\circ$ and $f\in U$, we have $f(\pi(X)v)=-(\pi^*(X)f)(v)=0$. Hence $U^\circ$ would contradict irreducibility of $V$.
>
> **(b) Reversing the order.** Negating the base gives the opposite chamber $-C$, so transitivity and freeness give the unique $w_0$. If $H\in C$ and $\alpha$ is a positive root, then
> $$
> \langle w_0\cdot\alpha,w_0\cdot H\rangle
> =\langle\alpha,H\rangle>0.
> $$
> Every positive root pairs negatively with $w_0\cdot H\in-C$ because it is a nonnegative combination of simple roots. Thus the root $w_0\cdot\alpha$ is negative.
>
> For any weight $\lambda$ of $V$, Theorem 9.3 makes $w_0^{-1}\cdot\lambda$ a weight. Since $\mu$ is highest, there are $c_\alpha\ge0$ such that
> $$
> \mu-w_0^{-1}\cdot\lambda=\sum_{\alpha\in\Delta}c_\alpha\alpha,
> \qquad
> \lambda-w_0\cdot\mu=\sum_{\alpha\in\Delta}c_\alpha(-w_0\cdot\alpha).
> $$
> Each root on the right of the second equality is positive. Hence $w_0\cdot\mu\preceq\lambda$, and $w_0\cdot\mu$ itself is a weight by Theorem 9.3. It is the lowest weight. Negating all weights by (a) now gives $\mu^*=-w_0\cdot\mu$.
>
> In the $A_2$ coordinates $\alpha_1=e_1-e_2$ and $\alpha_2=e_2-e_3$, the reflection in the hyperplane perpendicular to $\alpha_3=e_1-e_3$ swaps the first and third coordinates. It sends $\alpha_1,\alpha_2$ to $-\alpha_2,-\alpha_1$, respectively, so it is $w_0$. Thus $-w_0$ exchanges the simple coroots and hence the dual basis of fundamental weights, recovering $(m_1,m_2)\mapsto(m_2,m_1)$.
>
> **(c) Finite-dimensional self-duality.** If $-I\in W$, it sends $C$ to $-C$, so $w_0=-I$. Part (b) gives $\mu^*=\mu$. Both representations are irreducible, so Theorem 9.4(2) gives $V\cong V^*$. For any finite-dimensional module $M$, Theorem 10.9 gives $M\cong\bigoplus_{j=1}^r V_j$ with $V_j$ irreducible. Restriction of functionals to the summands respects the dual action and identifies
> $$
> M^*\cong\bigoplus_{j=1}^r V_j^*\cong\bigoplus_{j=1}^r V_j\cong M.
> $$
>
> **Why the dimension bound matters.** For $\mathfrak{sl}(2,\mathbb C)$ the root reflection acts by $-I$ on the one-dimensional real span of the roots. Take Hall's explicit Verma module at highest $H$-eigenvalue $-1$ [S10, §9.2, unnumbered construction, printed pp. 244–245, PDF pp. 251–252]. On a basis $v_j$ for $j\ge0$, put
> $$
> Yv_j=v_{j+1},\qquad Hv_j=-(2j+1)v_j,\qquad
> Xv_0=0,\qquad Xv_j=-j^2v_{j-1}\quad(j\ge1).
> $$
> The shifts of $H$-eigenvalues give $[H,X]=2X$ and $[H,Y]=-2Y$. Also $[X,Y]v_j=(-(j+1)^2+j^2)v_j=Hv_j$, so this is a representation. Extend the dual action by the same formula to the full algebraic dual. The functional $f_0(v_j)=\delta_{0j}$ has $H$-eigenvalue $+1$, whereas the original module has only negative $H$-eigenvalues. An intertwining isomorphism would preserve eigenvalues, which rules out self-duality.

## Related Concepts

- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Dual Representation|Dual Representation]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Highest Weight|Highest Weight]]
- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Irreducibility and Complete Reducibility|Irreducibility and Complete Reducibility]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Verma Modules|Verma Modules]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep198 - Weights of a Dual sl3 Representation|Rep198]] — A simultaneous weight basis for the two diagonal generators gives the type $A_2$ instance of (a).
- [[06 - Representation Theory/Exercises/Exercise Rep199 - Lowest Weight and Dual Highest Weight for sl3|Rep199]] — The reflection for $\alpha_1+\alpha_2$ gives the lowest weight and the coordinate swap in (b).
- [[06 - Representation Theory/Exercises/Exercise Rep223 - Negation and Dynkin Diagram Automorphisms|Rep223]] — The chamber-preserving transformation $-w_0$ acts nontrivially on the simple roots when $-I\notin W$.

## Notes

- **Source and proof.** Hall supplies the question and the Chapter 6 comparison. The solution independently derives the dual weights, the order reversal and the counterexample, using the cited Weyl invariance, highest weight uniqueness and complete reducibility results.
- **Duality convention.** The transpose in (4.10) uses complex-linear functionals and involves no complex conjugation. The isomorphisms in (c) need no canonical choice of invariant bilinear form.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 10|Hall Chapter 10]]
