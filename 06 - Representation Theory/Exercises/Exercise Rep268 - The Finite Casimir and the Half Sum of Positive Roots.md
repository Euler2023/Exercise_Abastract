---
title: "Exercise Rep268: The Finite Casimir and the Half Sum of Positive Roots"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - kac-moody-algebras
  - casimir
  - invariant-forms
  - root-spaces
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 2, Section 2.10, Exercise 2.8, printed p. 27, PDF p. 50"
source_refs:
  - "S9/ch-2/sec-10/ex-8"
created: 2026-12-26
---

# Exercise Rep268: The Finite Casimir and the Half Sum of Positive Roots

## Problem Statement

> [!question] Original Exercise 2.8
> Let $\mathfrak g=\mathfrak g(A)$ be a simple finite-dimensional Lie algebra. Choose a basis $v_1,\ldots,v_d$ of $\mathfrak g$ and the dual basis $v^1,\ldots,v^d$ with respect to the form $(\cdot\mid\cdot)$. Set $\Omega=\sum_i v_iv^i$. Show that $\Omega$ coincides with the Casimir operator defined in §2.5. Show that $\rho$ is the half-sum of positive roots of $\mathfrak g$.

> [!info] The root coordinates
> Work over $\mathbb C$. Write $h_i=\alpha_i^\vee=[e_i,f_i]$ and $\alpha_j(h_i)=a_{ij}$. The simple roots and simple coroots are each independent [S9, §§1.1–1.2, (1.1.1)–(1.1.3), (1.2.1), printed pp. 1, 3, PDF pp. 24, 26]. The derived algebra meets $\mathfrak h$ in the span of the $h_i$. Every root is an integral combination of the simple roots with coefficients all nonnegative or all nonpositive. The spaces at $\alpha_i,-\alpha_i$ are the lines through $e_i,f_i$, and no further nonzero multiples occur [S9, §1.3, (1.3.1)–(1.3.3), printed pp. 6–7, PDF pp. 29–30].

> [!info] The form and the generalized Casimir
> Use the same nondegenerate symmetric invariant form $B=(\cdot\mid\cdot)$ in both expressions. For a symmetrizable $A=DS$ with $D$ invertible diagonal and $S$ symmetric, Theorem 2.2 gives such a form. It pairs opposite root spaces nondegenerately and makes spaces of weights with nonzero sum orthogonal. Put $\nu(h)=B(h,\cdot)|_{\mathfrak h}$. For $x\in\mathfrak g_\alpha$ and $y\in\mathfrak g_{-\alpha}$ one has $[x,y]=B(x,y)\nu^{-1}(\alpha)$ [S9, §§2.1–2.2, (2.1.1)–(2.1.3), Theorem 2.2(a)–(e), printed pp. 16–17, PDF pp. 39–40].
>
> Take dual bases $u_j,u^j$ of $\mathfrak h$ and dual bases $x_{\alpha,k},y_{\alpha,k}$ of $\mathfrak g_\alpha,\mathfrak g_{-\alpha}$ for each positive root. The definition on restricted modules is
> $$
> \rho(h_i)=\tfrac12a_{ii},\qquad
> \Omega_{\mathrm{gen}}=2\nu^{-1}(\rho)+\sum_j u^ju_j+\Omega_0,\qquad
> \Omega_0=2\sum_{\alpha>0}\sum_k y_{\alpha,k}x_{\alpha,k}.
> $$
> A restricted module requires only finitely many positive root spaces to act nontrivially on each vector [S9, §2.5, printed p. 22, PDF p. 45]. Here there are finitely many roots, so all modules qualify and both expressions make sense in $U(\mathfrak g)$.

## Hints

> [!hint]- Hint 1
> Choose a basis compatible with the root decomposition. Reorder the product $x_{\alpha,k}y_{\alpha,k}$ so that the positive root vector acts first. What correction term appears for each pair?

> [!hint]- Hint 2
> For each $i$, remove the simple root line $\mathfrak g_{\alpha_i}$ from the sum of positive root spaces. On the remaining subspace compute the trace of $\operatorname{ad}h_i$ as the trace of a commutator.

## Solution

> [!success]- Solution
> ### Approach
> Reordering the finite Casimir contributes one Cartan term per dual pair. A trace calculation identifies the sum of these terms with $2\nu^{-1}(\rho)$. To pass from a sum with multiplicities to the ordinary root sum, prove that finite-dimensional simplicity forces each root space to be a line.
>
> ### Proof
> **The Cartan space and the form.** The derived algebra is a nonzero ideal, hence equals $\mathfrak g$. Thus the $h_i$ form a basis of $\mathfrak h$ and the $\alpha_i$ form a basis of $\mathfrak h^*$. In particular $\rho$ is uniquely determined. We first justify the applicability of §2.5 even for the general matrix convention of Chapter 1.
>
> Let $K(x,y)=\operatorname{tr}(\operatorname{ad}x\,\operatorname{ad}y)$ be the Killing form. Cyclicity of trace gives symmetry and $K([x,y],z)=K(x,[y,z])$. Put $m_\beta=\dim\mathfrak g_\beta$. On the real subspace $\mathfrak h_{\mathbb R}$ where all $\alpha_i$ take real values,
> $$
> K(h,h)=\sum_{\beta\in\Delta}m_\beta\,\beta(h)^2>0\qquad(h\ne0).
> $$
> Every summand is nonnegative and at least one simple root contributes. Thus $K$ is nonzero. Its radical is an ideal by invariance, so simplicity makes $K$ nondegenerate.
>
> For any nondegenerate symmetric invariant form $C$ and vectors $x,y$ of weights $\beta,\gamma$, invariance gives $(\beta+\gamma)(h)C(x,y)=0$ for all $h\in\mathfrak h$. It follows that $C$ is nondegenerate on $\mathfrak h$ and pairs opposite root spaces perfectly. In particular $\epsilon_i=C(e_i,f_i)\ne0$. Since
> $$
> C(h_i,h)=C(e_i,[f_i,h])=\epsilon_i\alpha_i(h),
> $$
> symmetry on $h_i,h_j$ gives $\epsilon_i a_{ji}=\epsilon_j a_{ij}$. Applying this to $K$ proves $D^{-1}A$ is symmetric for $D=\operatorname{diag}(\epsilon_i)$. Thus $A$ is symmetrizable and the given form $B$ can be used throughout. The same identity for $B$ gives its corresponding normalization on the whole Cartan space, since the $h_i$ span it.
>
> **Reorder the Casimir.** The isomorphism $\mathfrak g\otimes\mathfrak g\to\operatorname{End}(\mathfrak g)$ taking $x\otimes y$ to $z\mapsto B(y,z)x$ takes $\sum_i v_i\otimes v^i$ to the identity by duality. It is an isomorphism because $v_i\otimes v^j$ go to matrix units. Multiplication into $U(\mathfrak g)$ therefore gives the same element for any basis. Choose the $u_j$ and every $x_{\alpha,k},y_{\alpha,k}$ as a basis. Their duals are respectively $u^j,y_{\alpha,k},x_{\alpha,k}$. Each root pair contributes
> $$
> x_{\alpha,k}y_{\alpha,k}+y_{\alpha,k}x_{\alpha,k}
> =2y_{\alpha,k}x_{\alpha,k}+\nu^{-1}(\alpha).
> $$
> Indeed, the correction is the bracket in Theorem 2.2(e). The Cartan elements commute, so
> $$
> \Omega=\sum_j u^ju_j+\Omega_0+\nu^{-1}(\sigma),\qquad
> \sigma=\sum_{\alpha>0}m_\alpha\alpha.
> $$
>
> **Compute the correction.** Fix $i$ and put $W_i=\bigoplus_{\alpha>0,\,\alpha\ne\alpha_i}\mathfrak g_\alpha$. Every root in this sum has some strictly positive coefficient outside index $i$. Adding or subtracting $\alpha_i$ leaves that coefficient positive. Thus any resulting root is still in the sum and the zero weight cannot occur. It follows that $\operatorname{ad}e_i$ and $\operatorname{ad}f_i$ preserve $W_i$. On $W_i$ their commutator is $\operatorname{ad}h_i$, of trace zero. On the omitted line its trace is $\alpha_i(h_i)=a_{ii}$. Hence
> $$
> \sigma(h_i)=\operatorname{tr}(\operatorname{ad}h_i|_{\mathfrak n_+})
> =a_{ii}=2\rho(h_i).
> $$
> This holds on a basis, so $\sigma=2\rho$ and the formula for $\Omega$ is precisely $\Omega_{\mathrm{gen}}$.
>
> **Remove the multiplicities.** Fix a root $\beta$. Since $\mathfrak h_{\mathbb R}$ has a basis dual to the simple roots, it spans $\mathfrak h$ over $\mathbb C$. The positive definite real form $K|_{\mathfrak h_{\mathbb R}}$ gives a unique $t_\beta\in\mathfrak h_{\mathbb R}$ such that $K(t_\beta,h)=\beta(h)$ there, hence also on $\mathfrak h$ by complex linearity. In particular $q=\beta(t_\beta)=K(t_\beta,t_\beta)>0$. Choose $x\in\mathfrak g_\beta$ and $y\in\mathfrak g_{-\beta}$ with $K(x,y)=1$. For every $z\in\mathfrak g_\beta$, the bracket $[z,y]$ lies in $\mathfrak h$ and
> $$
> K([z,y],h)=K(z,[y,h])=\beta(h)K(z,y).
> $$
> Thus $[z,y]=K(z,y)t_\beta$. Set $E=\operatorname{ad}x$, $F=(2/q)\operatorname{ad}y$, $H=(2/q)\operatorname{ad}t_\beta$. Then $[E,F]=H$, $[H,E]=2E$ and $Hz=2z$.
>
> If $\dim\mathfrak g_\beta>1$, choose $z\ne0$ there with $K(z,y)=0$. Then $Fz=0$. Moving $F$ past $r$ copies of $E$ gives
> $$
> FE^rz=-\sum_{j=0}^{r-1}E^{r-1-j}HE^jz
> =-\sum_{j=0}^{r-1}(2+2j)E^{r-1}z
> =-r(r+1)E^{r-1}z.
> $$
> Since $E^rz$ has weight $(r+1)\beta$ when nonzero and there are only finitely many roots, take the least $r\ge1$ with $E^rz=0$. The displayed equality contradicts $E^{r-1}z\ne0$ over $\mathbb C$. Therefore $m_\beta=1$ for every root, and $\rho=\tfrac12\sum_{\alpha>0}\alpha$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Restricted modules and the generalized Casimir|Restricted Modules and the Generalized Casimir]]
- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Invariant forms and symmetrization|Invariant Forms and Symmetrization]]
- [[04 - Linear Algebra and Modules/Concepts/Casimir Tensors and Invariant Elements|Casimir Tensors and Invariant Elements]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Casimir Element|Casimir Element]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#The Killing Form|The Killing Form]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Universal Enveloping Algebra|Universal Enveloping Algebra]]
- [[06 - Representation Theory/Concepts/Weights and Weight Spaces#Weight Space Decomposition|Weight Space Decomposition]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA483 - Basis Independence of Casimir Tensors|LA483]] — The dual-basis tensor represents the identity and remains canonical after multiplication in an associative algebra.
- [[06 - Representation Theory/Exercises/Exercise Rep122 - Invariant Trace Forms and Casimir Elements|Rep122]] — An invariant form determines the Casimir tensor, with the trace form on trace-zero matrices giving a concrete example.
- [[06 - Representation Theory/Exercises/Exercise Rep260 - Derivations of the Derived Kac-Moody Algebra|Rep260]] — The same repeated commutator identity compares raising and lowering, here with nilpotence supplied by the finite set of roots.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA728 - Dual Bases and Infinite Casimir Sums|LA728]] — The ordered sum here is finite, while a restricted module can require a separate argument for changes of dual bases.

## Notes

- **Proof status.** Kac illustrates the reordering in §2.11 [S9, printed pp. 28–29, PDF pp. 51–52]. The proof above supplies the finite-dimensional trace calculation and the multiplicity argument independently. The Killing form is an auxiliary tool. The dual bases and $\nu$ in the two Casimir expressions both use the chosen $B$.
- The calculation keeps $\rho(h_i)=a_{ii}/2$ throughout. The value $1$ follows when $a_{ii}=2$. In infinite dimension the unrestricted sum of positive roots need not exist.
- **Finite check.** For $\mathfrak{sl}_n$ with $B(X,Y)=\operatorname{tr}(XY)$, the positive root vectors $E_{ij}$ for $i<j$ pair with $E_{ji}$. The Cartan tensor comes from the diagonal matrix units by removing the scalar line, so it contributes $(1-1/n)I$ in the defining representation. On the $k$th coordinate vector the remaining contributions are $n-1$ before reordering and $2(k-1)+(n+1-2k)$ afterward. Exact arithmetic confirmed the common eigenvalue $(n^2-1)/n$ for $2\le n\le8$.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 2|Kac Chapter 2]]
