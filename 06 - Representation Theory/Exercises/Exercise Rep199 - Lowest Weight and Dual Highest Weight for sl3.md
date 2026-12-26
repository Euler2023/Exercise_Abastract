---
title: "Exercise Rep199: Lowest Weight and Dual Highest Weight for sl3"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - weights
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 6, Section 6.9, Exercise 3, printed p. 165, PDF p. 173"
source_refs:
  - "S10/ch-6/sec-9/ex-3"
created: 2026-12-26
---

# Exercise Rep199: Lowest Weight and Dual Highest Weight for sl3

## Problem Statement

> [!question] Original Chapter 6, Exercise 3
> Let $\pi$ be an irreducible representation of $\mathfrak{sl}(3;\mathbb C)$ with highest weight $\mu$.
>
> (a) Let $\alpha_3=\alpha_1+\alpha_2$ and let $s_{\alpha_3}$ denote the reflection about the line orthogonal to $\alpha_3$. Show the lowest weight for $\pi$ is $s_{\alpha_3}\cdot\mu$.
>
> (b) Show that the highest weight for the dual representation $\pi^*$ to $\pi$ is the weight
> $$
> \mu':=-s_{\alpha_3}\cdot\mu.
> $$
>
> (c) Let $\mu_1$ and $\mu_2$ be the fundamental weights, as in Figure 6.2. If $\mu=m_1\mu_1+m_2\mu_2$, show that $\mu'=m_2\mu_1+m_1\mu_2$. That is to say, the dual to the representation with highest weight $(m_1,m_2)$ has highest weight $(m_2,m_1)$.

> [!info] Weight coordinates, order and duality
> Hall assumes finite-dimensional complex-linear representations throughout this discussion. The weight pair gives the eigenvalues on $H_1=\operatorname{diag}(1,-1,0)$ and $H_2=\operatorname{diag}(0,1,-1)$, and both entries are integers [S10, §6.2, standing convention, Definition 6.1 and Proposition 6.3, printed pp. 142–144, PDF pp. 150–152].
>
> The simple roots are $(2,-1)$ and $(-1,2)$. Definition 6.6 orders weights by
> $$
> \lambda\succeq\nu\quad\Longleftrightarrow\quad
> \lambda-\nu=a\alpha_1+b\alpha_2,\qquad a,b\in\mathbb R_{\ge0}.
> $$
> The coefficients may be nonintegral. A highest weight dominates every weight. Dually, a lowest weight lies below every weight [S10, §6.2, (6.4), and §6.3, (6.5) and following discussion, printed pp. 145–146, PDF pp. 153–154].
>
> For the reflection, identify a weight with a real traceless diagonal matrix $D=\operatorname{diag}(x_1,x_2,x_3)$. Under $\langle D,H\rangle=\operatorname{tr}(D^*H)$ its pair is $(x_1-x_2,x_2-x_3)$. In this model $\alpha_1=H_1$, $\alpha_2=H_2$, and the fundamental weights are
> $$
> \mu_1=\tfrac13\operatorname{diag}(2,-1,-1),\qquad
> \mu_2=\tfrac13\operatorname{diag}(1,1,-2).
> $$
> Their pairs are $(1,0)$ and $(0,1)$ [S10, §6.6, (6.13), Definition 6.21, unnumbered display before (6.14), and (6.14), printed pp. 156–157, PDF pp. 164–165].
>
> For part (b), the preceding exercise gives the weight set of the dual by negating every weight of the original irreducible representation. See the independent proof in [[06 - Representation Theory/Exercises/Exercise Rep198 - Weights of a Dual sl3 Representation|Rep198]] [S10, §6.9, Exercise 2, printed p. 165, PDF p. 173].

### Source Figures

Fig. 6.2, direct crop [S10, §6.6, printed p. 157, PDF p. 165]. The labeled arrows give the simple roots. The dots labeled $\mu_1$ and $\mu_2$ give the fundamental weights for the trace inner product.

![[Attachments/hall-lie-groups-2e-ch06-fig-6.2.png|460]]

## Hints

> [!hint]- Hint 1
> Compute the reflection on the three diagonal entries. What does it do to each simple root and to their nonnegative span?

> [!hint]- Hint 2
> For the reflected point to be a weight, implement the coordinate swap on the representation space. Try the three factors in $e^{E_{13}}e^{-E_{31}}e^{E_{13}}$ and their counterparts under $\pi$.

> [!hint]- Hint 3
> Compare $\mu$ with the reflection of an arbitrary weight $\lambda$. Reflect the comparison, then negate the resulting lowest weight and evaluate the answer on $\mu_1,\mu_2$.

## Solution

> [!success]- Solution
> ### Approach
> The reflection interchanges the first and third diagonal entries. Construct an invertible operator carrying each weight space to the reflected one, then use the reversal of the weight order.
>
> ### Proof
> **(a) Geometry of the reflection.** Write $s=s_{\alpha_3}$ and identify diagonals with triples. Since $\alpha_3=(1,0,-1)$ in this model, the trace inner product gives
> $$
> sD=D-\frac{2\langle D,\alpha_3\rangle}{\langle\alpha_3,\alpha_3\rangle}\alpha_3
> =(x_3,x_2,x_1).
> $$
> In particular $s\alpha_1=-\alpha_2$, $s\alpha_2=-\alpha_1$, and in weight-pair coordinates $s(u,v)=(-v,-u)$.
>
> **Why the reflection preserves weights.** Let $V$ be the space of $\pi$. For $A,B\in\mathfrak{sl}(3;\mathbb C)$ set $B(t)=e^{tA}Be^{-tA}$. It is traceless and satisfies $B'(t)=[A,B(t)]$. Thus $P=\pi(A)$ and $Q(t)=\pi(B(t))$ satisfy $Q'(t)=[P,Q(t)]$ because $\pi$ preserves brackets. Differentiating gives
> $$
> \frac{d}{dt}\left(e^{-tP}Q(t)e^{tP}\right)
> =e^{-tP}\bigl(Q'(t)-[P,Q(t)]\bigr)e^{tP}=0.
> $$
> Evaluating at $0$ and $1$ shows that $\pi(e^ABe^{-A})=e^{\pi(A)}\pi(B)e^{-\pi(A)}$. With $X=E_{13}$ and $Y=E_{31}$ define
> $$
> W=e^Xe^{-Y}e^X,\qquad T=e^{\pi(X)}e^{-\pi(Y)}e^{\pi(X)}.
> $$
> Both operators are invertible. Since $X^2=Y^2=0$, multiplying $(I+X)(I-Y)(I+X)$ gives
> $$
> W=\begin{pmatrix}0&0&1\\0&1&0\\-1&0&0\end{pmatrix}.
> $$
> Applying the conjugation identity to the three factors gives $T^{-1}\pi(H)T=\pi(W^{-1}HW)$. Conjugation by $W^{-1}$ sends $H_1$ to $-H_2$ and $H_2$ to $-H_1$. Thus a nonzero vector $v$ of weight $(u_1,u_2)$ gives a nonzero $Tv$ of weight $(-u_2,-u_1)$. As $s^2=1$, the reflected weight set equals the original one.
>
> **The lowest weight.** For any weight $\lambda$, the weight $s\lambda$ lies below $\mu$. Write $\mu-s\lambda=a\alpha_1+b\alpha_2$ with $a,b\ge0$. Applying $s$ and changing signs gives
> $$
> \lambda-s\mu=a\alpha_2+b\alpha_1.
> $$
> Thus $s\mu$ is itself a weight below every weight, as required.
>
> **(b) Duality.** By [[06 - Representation Theory/Exercises/Exercise Rep198 - Weights of a Dual sl3 Representation|Rep198]] the dual weights are precisely $-\lambda$ as $\lambda$ ranges over the original weights. Since $(-s\mu)-(-\lambda)=\lambda-s\mu$ is a nonnegative combination of the simple roots, $\mu'=-s\mu$ is the highest dual weight.
>
> The dual is also irreducible. If $U\subset V^*$ were a nonzero proper invariant subspace, its annihilator in $V$ would have dimension $\dim V-\dim U$, strictly between $0$ and $\dim V$. For $v$ in that annihilator and $\ell\in U$, the dual action gives $\ell(\pi(Z)v)=-(\pi^*(Z)\ell)(v)=0$ [S10, §4.3.3, Definition 4.21, (4.10), printed p. 90, PDF p. 101]. This would give a nonzero proper invariant subspace of $V$.
>
> **(c) Fundamental weights.** Interchanging the first and third diagonal entries in the displayed formulas for the fundamental weights gives $s\mu_1=-\mu_2$ and $s\mu_2=-\mu_1$. Hence
> $$
> \mu'=-s(m_1\mu_1+m_2\mu_2)=m_2\mu_1+m_1\mu_2.
> $$
> Its pair is $(m_2,m_1)$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Root Systems#Reflections and Weyl Group|Reflections and Weyl Group]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Fundamental Weights|Fundamental Weights]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Highest Weight|Highest Weight]]
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Dual Representation|Dual Representation]]
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]]
- [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep198 - Weights of a Dual sl3 Representation|Rep198]] — Its description of every dual weight turns the order reversal in (a) into the highest-weight formula in (b).
- [[06 - Representation Theory/Exercises/Exercise Rep188 - Reversing the Weights of sl2|Rep188]] — Its product of three exponentials swaps the diagonal entries by conjugation in the block formed here by the first and third coordinate vectors.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA468 - Coordinate Differences and Dual Bases on Trace Zero Diagonals|LA468]] — For three diagonal entries its partial sums are the functionals represented here by $\mu_1$ and $\mu_2$ under the trace pairing.

## Notes

- **Source and proof.** The three parts are from [S10, §6.9, printed p. 165, PDF p. 173]. The independent proof uses the preceding exercise and constructs the reflection directly from the Lie algebra action.
- **Scope of Weyl symmetry.** Hall's Theorem 6.22 starts with a finite-dimensional $\mathrm{SU}(3)$ representation and its associated Lie algebra representation, and proves Weyl invariance with multiplicities [S10, §6.6, printed pp. 156–157, PDF pp. 164–165]. The construction of $T$ proves the required symmetry here without an integration theorem.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 6|Hall Chapter 6]]
