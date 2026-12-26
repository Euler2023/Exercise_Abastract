---
title: "Exercise Rep262: The Kac-Moody Realization of Type A"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - cartan-matrices
  - root-systems
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 1, Section 1.8, Exercise 1.13, printed pp. 13–14, PDF pp. 36–37"
source_refs:
  - "S9/ch-1/sec-8/ex-13"
created: 2026-12-26
---

# Exercise Rep262: The Kac-Moody Realization of Type A

## Problem Statement

> [!question] Original Exercise 1.13
> (This is for a less advanced reader.) Prove that the Lie algebra $\mathfrak g=sl_{\ell+1}$ of traceless $(\ell+1)\times(\ell+1)$ matrices with the usual bracket $[A,B]=AB-BA$ is a Kac-Moody algebra. In more detail, let $E_{ij}$ $(i,j=1,\ldots,\ell+1)$ denote the standard basis of the space of all $(\ell+1)\times(\ell+1)$ matrices. Let $\mathfrak h$ be the space of all traceless diagonal matrices. Then
> $$
> \alpha_i^\vee=E_{ii}-E_{i+1,i+1}\quad(i=1,\ldots,\ell)
> $$
> form a basis of $\mathfrak h$. Define $\epsilon_i\in\mathfrak h^*$ $(i=1,\ldots,\ell+1)$ by
> $$
> \epsilon_i(\operatorname{diag}(a_1,\ldots,a_{\ell+1}))=a_i.
> $$
> Then
> $$
> \alpha_i=\epsilon_i-\epsilon_{i+1}\quad(i=1,\ldots,\ell)
> $$
> form a basis of $\mathfrak h^*$. Set
> $$
> \Pi=\{\alpha_1,\ldots,\alpha_\ell\},\qquad
> \Pi^\vee=\{\alpha_1^\vee,\ldots,\alpha_\ell^\vee\}.
> $$
> Then $(\mathfrak h,\Pi,\Pi^\vee)$ is a realization of the matrix
> $$
> A=\begin{pmatrix}
> 2&-1&0&\cdots&0&0\\
> -1&2&-1&\cdots&0&0\\
> \cdots&\cdots&\cdots&\cdots&\cdots&\cdots\\
> 0&0&0&\cdots&-1&2
> \end{pmatrix}.
> $$
> The root space decomposition with respect to $\mathfrak h$ is
> $$
> \mathfrak g=\mathfrak h\oplus\left(\bigoplus_{i\ne j}\mathbb C E_{ij}\right).
> $$
> Set $e_i=E_{i,i+1}$, $f_i=E_{i+1,i}$ $(i=1,\ldots,\ell)$. Show that $\mathfrak g=\mathfrak g(A)$, with the Chevalley generators $e_i,f_i$. Show that $\{\epsilon_i-\epsilon_j\ (i\ne j)\}$ is the set of all roots, $\{\epsilon_i-\epsilon_j\ (i<j)\}$ being the set of positive roots, and that $\mathfrak n_\pm$ are the subalgebras of strictly upper and strictly lower triangular matrices. Show that the Chevalley involution is $a\mapsto-{}^ta$.

> [!info] The criterion and the involution
> Work over $\mathbb C$ with $\ell\ge1$. The ellipses specify the tridiagonal matrix with $2$ on the diagonal and $-1$ between neighbors. For size $\ell$ the realization requires independent simple roots and coroots, $\alpha_j(\alpha_i^\vee)=a_{ij}$ and $\dim\mathfrak h=2\ell-\operatorname{rank}A$ [S9, §1.1, (1.1.1)–(1.1.3), printed p. 1, PDF p. 24].
>
> Proposition 1.4(a) identifies a Lie algebra with the algebra of this realization if the abelian $\mathfrak h$ and the given $e_i,f_i$ generate it, every nonzero ideal meets $\mathfrak h$ nontrivially, and
> $$
> [e_i,f_j]=\delta_{ij}\alpha_i^\vee,\qquad
> [t,e_i]=\alpha_i(t)e_i,\qquad [t,f_i]=-\alpha_i(t)f_i\quad(t\in\mathfrak h).
> $$
> See [S9, §1.4, printed p. 8, PDF p. 31]. In §1.3 the positive roots are the nonzero root weights in $\sum_i\mathbb Z_{\ge0}\alpha_i$. The subalgebras $\mathfrak n_+,\mathfrak n_-$ are generated respectively by the $e_i$ and $f_i$. The Chevalley involution sends $e_i\mapsto-f_i$, $f_i\mapsto-e_i$ and $t\mapsto-t$ [S9, (1.3.1), (1.3.4), printed pp. 6–7, PDF pp. 29–30].

## Hints

> [!hint]- Hint 1
> Commute a diagonal matrix with $E_{ij}$. Which linear combinations of the coordinate functionals vanish on all traceless diagonal matrices?

> [!hint]- Hint 2
> Generate distant matrix units by bracketing adjacent ones. To test an ideal for intersection with $\mathfrak h$, isolate a matrix unit using the diagonal action and bracket it with its transpose.

## Solution

> [!success]- Solution
> ### Approach
> Calculate the simple pairings and weights in matrix coordinates. Then verify the criterion for the associated quadruple directly, so the argument need not assume the classification of complex semisimple Lie algebras.
>
> ### Proof
> **Two bases and the matrix.** Set $N=\ell+1$ and $h_i=\alpha_i^\vee$. For $t=\operatorname{diag}(a_1,\ldots,a_N)\in\mathfrak h$ we have
> $$
> t=\sum_{i=1}^{N-1}(a_1+\cdots+a_i)h_i.
> $$
> The first $N-1$ entries recover the partial sums uniquely and the last entry is forced by trace zero. Hence the $h_i$ form a basis. If $\alpha_i(t)=0$ for all $i$, all entries are equal, and $Na_1=0$ implies $t=0$. Thus the map $t\mapsto(\alpha_i(t))_i$ between spaces of dimension $\ell$ is bijective. The $\alpha_i$ form a basis of the dual.
>
> Evaluating on the two nonzero diagonal entries of $h_i$ gives
> $$
> \alpha_j(h_i)=2\delta_{ij}-\delta_{i,j+1}-\delta_{i+1,j}.
> $$
> This is precisely $A$, including the one-node case $A=(2)$. As the pairing matrix of two bases it has rank $\ell$, giving the required dimension $2\ell-\ell=\ell$. The entries also satisfy the generalized Cartan conditions.
>
> **Root spaces.** The matrix units obey
> $$
> E_{ij}E_{kl}=\delta_{jk}E_{il},\qquad [t,E_{ij}]=(a_i-a_j)E_{ij}.
> $$
> The only coefficient vectors of functionals $\sum c_i\epsilon_i$ vanishing on $\mathfrak h$ are constant, by testing on the $h_i$. The coefficient vectors for $i\ne j$ of $\epsilon_i-\epsilon_j$ are distinct, nonzero and of coordinate sum zero. Their differences cannot be nonzero constant vectors over $\mathbb C$. Thus their restrictions to $\mathfrak h$ are still distinct and nonzero. The diagonal and off-diagonal decomposition in the question accounts for every matrix, so these are exactly the roots and each root space is a line. For $i<j$,
> $$
> \epsilon_i-\epsilon_j=\alpha_i+\cdots+\alpha_{j-1}.
> $$
> The remaining roots are their negatives. This determines precisely the positive roots.
>
> **Generation and triangular subalgebras.** The product rule gives $[e_i,f_j]=\delta_{ij}h_i$, and the weight calculation gives both Cartan relations. For $j-i\ge2$ the identities
> $$
> [E_{i,j-1},E_{j-1,j}]=E_{ij},\qquad
> [E_{j,j-1},E_{j-1,i}]=E_{ji}
> $$
> generate all off-diagonal units by induction on the distance from the diagonal. Strictly upper and strictly lower triangular matrices are each closed under brackets. Thus the generated positive and negative subalgebras are exactly the respective triangular spaces. Together with the $h_i$ they span $\mathfrak g$.
>
> **The ideal condition.** Let $J$ be a nonzero ideal. If it contains a nonzero diagonal matrix we are done. Otherwise pick $x\in J$ having an off-diagonal entry $x_{ij}\ne0$. Choose $t\in\mathfrak h$ such that $0$ and all differences $a_k-a_l$ for $k\ne l$ have distinct values. This excludes only finitely many proper hyperplanes by the distinctness just proved. For $\lambda=a_i-a_j$, the polynomial
> $$
> p(u)=\prod_{\mu\ne\lambda}\frac{u-\mu}{\lambda-\mu}
> $$
> over the other eigenvalues of $\operatorname{ad}t$ projects onto the $\lambda$-eigenspace when evaluated at $\operatorname{ad}t$. Since $J$ is invariant under that operator, it contains $p(\operatorname{ad}t)x=x_{ij}E_{ij}$. Hence $[E_{ij},E_{ji}]=E_{ii}-E_{jj}$ belongs to $J\cap\mathfrak h$ and is nonzero. Proposition 1.4(a) gives the claimed identification with $\mathfrak g(A)$, with the displayed $e_i,f_i$ as generators.
>
> **Involution.** The map $\omega(a)=-a^{\mathsf T}$ preserves the trace-zero condition and squares to the identity. Reversal of products under transpose gives
> $$
> \omega([a,b])=a^{\mathsf T}b^{\mathsf T}-b^{\mathsf T}a^{\mathsf T}
> =[\omega(a),\omega(b)].
> $$
> It negates each diagonal matrix and interchanges $e_i,f_i$ with a minus sign. Since these elements generate the algebra, this determines the Chevalley involution.

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Definition of Kac-Moody Algebras|Kac-Moody Algebras — Generators and Relations]]
- [[06 - Representation Theory/Concepts/Root Systems#Classical Root Systems|Classical Root Systems]]
- [[04 - Linear Algebra and Modules/Concepts/Matrix Representation#Matrix Units|Matrix Units]]
- [[04 - Linear Algebra and Modules/Concepts/Basis and Dimension#Dual Basis|Bases of a Dual Space]]
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras#Root Space Decomposition|Root Space Decomposition]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA702 - Finite Unions of Proper Real Subspaces|LA702]] — A traceless diagonal with pairwise distinct ordered differences exists by avoiding finitely many proper real subspaces.
- [[06 - Representation Theory/Exercises/Exercise Rep197 - The Six Roots of sl3|Rep197]] — Hall's six roots in dimension three are the six differences here evaluated on the two simple coroots.
- [[06 - Representation Theory/Exercises/Exercise Rep261 - The Quadruple of a Complex Semisimple Lie Algebra|Rep261]] — The general argument uses root triples, while here the matrix-unit products produce those brackets directly.

## Notes

- **Proof status.** Independent matrix verification of [S9, §1.8, Exercise 1.13, printed pp. 13–14, PDF pp. 36–37] using Proposition 1.4(a). The assertion about a finite union of proper complex hyperplanes follows by multiplying their defining nonzero linear forms. The product is a nonzero polynomial over an infinite field and cannot vanish everywhere.
- The simple roots and coroots have pairing matrix $A$. Already for $\ell=1$ the pairing is $2$, whereas dual bases would pair to $1$.
- **Finite check.** For $1\le\ell\le15$, exact integer calculations gave $\det A=\ell+1$ and $\ell(\ell+1)$ distinct ordered coordinate differences evaluated on the simple coroots. The general basis and root assertions follow from the proof above.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 1|Kac Chapter 1]]
