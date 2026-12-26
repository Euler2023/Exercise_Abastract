---
title: "Exercise Rep256: A Ten Dimensional Simple Lie Algebra in Characteristic Three"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - lie-algebras
  - positive-characteristic
  - tensor-products
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995, Ch. 1, Section 1.8, Exercise 1.7, printed p. 12, PDF p. 35"
source_refs:
  - "S9/ch-1/sec-8/ex-7"
created: 2026-12-26
---

# Exercise Rep256: A Ten Dimensional Simple Lie Algebra in Characteristic Three

## Problem Statement

> [!question] Original Exercise 1.7
> Define the Lie algebra $\mathfrak g'(A)$ in characteristic $p>0$ as in Remark 1.5. Prove that the Lie algebra $\mathfrak g'\left(\begin{pmatrix}2&\lambda\\-1&2\end{pmatrix}\right)$ of characteristic $3$ is a simple Lie algebra of dimension $10$ for any $\lambda\ne 0,-1$, and that two such algebras corresponding to $\lambda=\lambda_1$ and $\lambda=\lambda_2$ are nonisomorphic unless $\lambda_1=\lambda_2$ or $\lambda_1=-\lambda_2-1$.

> [!info] Remark 1.5 (Kac, §1.5) — The graded quotient
> Use a field $k$ of characteristic $p>0$ in the following construction [S9, printed p. 10, PDF p. 33]. Write $h_i=\alpha_i^\vee$. For $A=(a_{ij})$ take the Lie algebra $\widetilde{\mathfrak g}'(A)$ on generators $e_i,f_i,h_i$ with relations
> $$
> [e_i,f_j]=\delta_{ij}h_i,\qquad [h_i,h_j]=0,\qquad
> [h_i,e_j]=a_{ij}e_j,\qquad [h_i,f_j]=-a_{ij}f_j.
> $$
> Grade it by the free abelian group $Q$ on the $\alpha_i$, with $\deg e_i=\alpha_i$, $\deg f_i=-\alpha_i$, $\deg h_i=0$. The degree-zero space is spanned by the $h_i$. Indeed, words involving only the $e_i$, words involving only the $f_i$, and the span of the $h_i$ together span the whole algebra. Their sum is stable under bracketing with every generator. For example, commuting one $f_i$ through a word in the $e_j$ by Jacobi replaces one letter by a Cartan element, which acts by scalars on each remaining letter. The two kinds of pure words have nonzero formal degrees. Define $\mathfrak g'(A)$ by dividing by the largest $Q$-graded ideal meeting this space trivially. The sum of all such ideals still has zero part in degree zero, so this ideal is unique. The degrees are formal integers even in positive characteristic.

## Hints

> [!hint]- Hint 1
> A candidate of dimension $3+3+4$ consists of two copies of $\mathfrak{sl}_2$ and the tensor product of their natural modules. Use an alternating form on each plane to construct two components of the bracket of tensors.

> [!hint]- Hint 2
> Try coefficients $a=-1-\lambda$ and $b=\lambda$. On a triple of distinct tensor basis vectors the Jacobi sum has a factor of $3$. Use the diagonal elements in the two copies of $\mathfrak{sl}_2$ to isolate the joint eigenspaces in an ideal.

> [!hint]- Hint 3
> An arbitrary isomorphism preserves the condition $[x,[x,L]]\subseteq kx$. For $x=(X,Y,w)$, project the double bracket on the first simple summand to the second. What rank can this map have when the tensor $w$ has rank two? What relation on $a,b$ follows when $w$ has rank one?

## Solution

> [!success]- Solution
> ### Approach
> Realize the quotient explicitly on two symplectic planes. Recover the two simple summands intrinsically from double brackets when their coefficients differ. At the exceptional parameter, the double brackets distinguish the whole symplectic algebra from the rest of the family.
>
> ### Proof
> Work over any field $k$ of characteristic $3$ with $k$-linear Lie algebra isomorphisms. Put
> $$
> a=-1-\lambda,\qquad b=\lambda,\qquad a+b=2,\qquad ab\ne0.
> $$
>
> **1. The bracket.** Let $U,V$ be planes with nondegenerate alternating forms, both written $\omega$. Choose bases $u,u'$ and $v,v'$ with $\omega(u,u')=\omega(v,v')=1$. On either plane put
> $$
> T_{r,s}(z)=\omega(r,z)s+\omega(s,z)r.
> $$
> Denote by $E,F,H$ the matrices $E_{12},E_{21},\operatorname{diag}(1,-1)$ in each basis. Thus $T_{u,u}=2E_U$, $T_{u',u'}=-2F_U$, $T_{u,u'}=-H_U$, with the same formulas on $V$. A matrix $D$ satisfies $\omega(Dr,s)+\omega(r,Ds)=\operatorname{tr}(D)\omega(r,s)$ by expansion. Hence the symplectic Lie algebra of each plane is precisely its trace-zero algebra, and for traceless $D$,
> $$
> [D,T_{r,s}]=T_{Dr,s}+T_{r,Ds}.
> $$
> Set $S=\mathfrak{sl}(U)\oplus\mathfrak{sl}(V)$ and $M=U\otimes V$. On $L(a,b)=S\oplus M$ take the usual bracket on $S$, the tensor action $[X+Y,r\otimes s]=Xr\otimes s+r\otimes Ys$ for $X\in\mathfrak{sl}(U)$, $Y\in\mathfrak{sl}(V)$, and
> $$
> [r\otimes s,t\otimes z]
> =a\,\omega(s,z)T_{r,t}+b\,\omega(r,t)T_{s,z}.
> $$
> The last bracket is alternating. Jacobi for triples involving $S$ follows from the representation property of the action and the displayed equivariance of $T$, since both alternating forms are invariant. For the ordered triple
> $$
> u\otimes v,\quad u\otimes v',\quad u'\otimes v,
> $$
> the cyclic terms $\bigl[ [x,y],z \bigr]$ are $2a$, $a-b$ and $-2b$ times $u\otimes v$, respectively. Their sum vanishes in characteristic $3$. The Jacobi sum is alternating and trilinear. Swapping the basis vectors of either plane with one sign change preserves its form and acts transitively on the four choices of the omitted tensor basis vector. This verifies all triples.
>
> **2. Identify the quotient.** Choose
> $$
> \begin{aligned}
> e_1&=u\otimes v', & f_1&=u'\otimes v, & h_1&=aH_U-bH_V,\\
> e_2&=E_V, & f_2&=F_V, & h_2&=H_V.
> \end{aligned}
> $$
> The tensor bracket gives $[e_1,f_1]=h_1$. The two mixed brackets $[e_i,f_j]$ for $i\ne j$ vanish because $F_Vv'=E_Vv=0$. The eigenvalues of $h_1$ on $e_1,e_2$ are $a+b=2$ and $-2b=\lambda$, and those of $h_2$ are $-1,2$. The negatives occur on the $f_j$, as required. The $h_i$ are independent since $a\ne0$. Applying $E_V,F_V$ to $e_1,f_1$ supplies the two remaining tensor vectors. Brackets of tensors with the same $U$ entry then supply $E_U,F_U$, since $2a\ne0$. Thus the assignment is surjective.
>
> For the formal grading, give $u,u'$ the labels $(1,0),(-1,0)$ and $v,v'$ the labels $(0,1),(0,-1)$. Add labels on tensors, give $E_U,E_V$ the labels $(2,0),(0,2)$, give $F_U,F_V$ their negatives, and label the two $H$'s by zero. Each nonzero bracket adds labels by the defining formulas. The labels lie in the lattice with basis $(1,-1),(0,2)$, identified with $\alpha_1,\alpha_2$. This makes the surjection graded.
>
> **3. Simplicity.** The two commuting adjoint operators for $H_U,H_V$ have the above joint eigenvalues reduced modulo $3$. The eight nonzero pairs are still distinct, one for each root line, and the zero space is $kH_U+kH_V$. Every ideal splits into its intersections with the joint eigenspaces by applying projections, for instance $1-(\operatorname{ad}H_U-cI)^2$ for the eigenvalue $c\in\{0,1,-1\}$, and similarly on $V$.
>
> A nonzero diagonal element brackets nontrivially with $E_U$ or $E_V$. Each of $E_U,F_U,E_V,F_V$ acts nontrivially on a tensor basis vector. Thus every nonzero ideal contains a tensor basis vector. Applying the raising and lowering matrices in each plane gives all of $M$. The brackets $[M,M]$ span $S$ because both coefficients are nonzero. Indeed, using the same first entry and a symplectic pair in the second entries produces every $aT_{r,r}$, and polarization gives $T_{r,t}$. Interchanging the roles gives the second summand. The ideal is the entire algebra.
>
> The kernel of the graded surjection meets the degree-zero space trivially by independence of $h_1,h_2$. The quotient is simple, so this kernel is already maximal among proper ideals. It is the ideal in Remark 1.5, and $\dim\mathfrak g'(A)=3+3+4=10$.
>
> **4. Recover the two summands without a grading assumption.** Call a nonzero $x$ extremal if $[x,[x,L]]\subseteq kx$. The span of these elements is preserved by every isomorphism. It contains $S$. In fact $R=T_{r,r}$ for $r\ne0$ has rank one and $R^2=0$. The double bracket with a matrix $D$ in its own summand is $-2RDR\in kR$. It vanishes on the other summand and on $M$. Such $R$ span each summand by polarization.
>
> Suppose an extremal $x=X+Y+w$ has $0\ne w\in M$. Write $w=u_1\otimes s_1+u_2\otimes s_2$ for a basis $u_1,u_2$ of $U$. For $D\in\mathfrak{sl}(U)$, the projection of $[x,[x,D]]$ onto $\mathfrak{sl}(V)$ is
> $$
> -b\sum_{i,j=1}^2\omega(u_i,Du_j)T_{s_i,s_j}.
> $$
> Only $[w,[w,D]]$ contributes, since $[\mathfrak{sl}(U),\mathfrak{sl}(V)]=0$ and $[S,M]\subset M$. If $s_1,s_2$ are independent, this map has rank three. Indeed $D\mapsto(\omega(u_i,Du_j))$ identifies the trace-zero matrices with the symmetric matrices by injectivity and dimension, and $T_{s_1,s_1},T_{s_1,s_2},T_{s_2,s_2}$ are a basis, with the mixed coefficient doubled. Extremality bounds the rank by one.
>
> Hence $w$ is decomposable. Choose symplectic bases anew so that $w=u\otimes v$. Substituting $D=F_U$ gives the nonzero projection $-bT_{v,v}$. Interchanging the planes and using $F_V$ gives $-aT_{u,u}$. Consequently $X=cT_{u,u}$ and $Y=dT_{v,v}$ for nonzero $c,d$. Since
> $$
> [T_{u,u},[T_{u,u},F_U]]=-4T_{u,u},
> $$
> the $\mathfrak{sl}(U)$ part of $[x,[x,F_U]]$ is $-4c^2T_{u,u}$, the other possible contribution vanishing by $\omega(v,v)=0$. Thus the required multiple of $x$ is $-4c$. Comparing the $\mathfrak{sl}(V)$ parts gives $-b=-4cd$. Using $F_V$ gives $-a=-4cd$. This forces $a=b$.
>
> **5. The exceptional case.** When $a\ne b$ the extremal span is exactly the six-dimensional $S$. When $a=b$, the normalization gives $a=b=1$. Put the orthogonal direct sum of the alternating forms on $W=U\oplus V$. Embed $S$ as block diagonal matrices and send $r\otimes s$ to $T_{r,s}$ on $W$, with $r\in U$, $s\in V$. This identifies $L(1,1)$ with $\mathfrak{sp}(W)$. In detail, an off-diagonal symplectic Lie algebra element is determined by its block $U\to V$, the other block being the negative adjoint relative to the forms. The blocks $z\mapsto\omega(r,z)s$ span all these maps and identify $M$ with them. The identity for $[D,T_{r,s}]$ holds on $W$ for every infinitesimal symplectic $D$ by the same expansion. Taking $D=T_{t,z}$ with $t\in U,z\in V$ gives exactly the two tensor-bracket terms with coefficients one.
>
> Here all $T_{q,q}$, $0\ne q\in W$, are extremal by the same rank-one calculation. Their span contains $S$ and the mixed terms by
> $$
> 2T_{r,s}=T_{r+s,r+s}-T_{r,r}-T_{s,s}.
> $$
> Thus the extremal span has dimension ten. No isomorphism can mix the exceptional case with any other parameter.
>
> **6. Determine the coefficients.** For the remaining cases, every isomorphism $L(a,b)\to L(a',b')$ must carry $S$ to $S$. Its two simple ideals are permuted. Indeed, each copy of $\mathfrak{sl}_2$ is simple by splitting into the distinct $H$-weights $0,2,-2$ and bracketing with $E,F$. An ideal of $S$ with a nonzero component in one copy contains that copy, since bracketing with it gives a nonzero intersection by its zero center. Flipping the tensor factors and exchanging the two copies identifies $L(a',b')$ with $L(b',a')$. We can therefore suppose the two ideals are individually respected.
>
> Every automorphism of the split $\mathfrak{sl}_2(k)$ here is conjugation by an invertible matrix. The image of $E$ has nilpotent adjoint. A traceless matrix of nonzero determinant has distinct opposite eigenvalues over an algebraic closure, so its adjoint has a nonzero eigenvalue. Thus the image of $E$ is nonzero nilpotent and can be conjugated to $E$ over $k$. The relation with $E$ forces the image of $H$ to be $H+tE$. Conjugation by $I+(t/2)E$ fixes $E$ and restores $H$. Now the $-2$ weight line and $[E,F]=H$ force $F$ to be fixed as well.
>
> Write the two conjugating matrices as $P,Q_0$. Undoing their changes of basis on the underlying vector spaces makes the isomorphism an $S$-module map fixing $S$ pointwise. The joint weights of $M$ have both coordinates nonzero, so no component can go to $S$. Each of its four lines is scaled, and applying $E,F$ in each factor shows the four scalars coincide. Thus the original map on $M$ is $t(P\otimes Q_0)$ for some $t\ne0$.
>
> The plane identities
> $$
> \omega(Pr,Ps)=\det(P)\omega(r,s),\qquad
> T_{Pr,Ps}=\det(P)\,P T_{r,s}P^{-1}
> $$
> follow from the determinant formula for an alternating form. The same identities hold for $Q_0$. Comparing brackets of tensors therefore gives
> $$
> (a,b)=t^2\det(P)\det(Q_0)(a',b').
> $$
> Both sums of coefficients equal $2\ne0$, so this common factor is one. Allowing the exchange of the two summands yields precisely $\lambda_1=\lambda_2$ or $\lambda_1=-1-\lambda_2$. Conversely, equality gives the identity and the second relation gives the flip. This proves both directions.

## Related Concepts

- [[06 - Representation Theory/Concepts/Kac-Moody Algebras|Kac-Moody Algebras]]
- [[06 - Representation Theory/Concepts/Lie Algebras#Subalgebras and Ideals|Lie Algebras — Subalgebras and Ideals]]
- [[04 - Linear Algebra and Modules/Concepts/Skew-Symmetric Bilinear Forms|Skew-Symmetric Bilinear Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Tensor Product|Tensor Product]]
- [[04 - Linear Algebra and Modules/Concepts/Eigenvalues and Eigenvectors|Eigenvalues and Eigenvectors]]

## Related Exercises

- [[04 - Linear Algebra and Modules/Exercises/Exercise LA653 - Symplectic and Special Linear Groups in Dimension Two|LA653]] — The transformation law of a plane alternating form supplies the determinant factors in the isomorphism test.
- [[06 - Representation Theory/Exercises/Exercise Rep213 - Simplicity of Complex so5|Rep213]] — Both arguments separate eight root lines in dimension ten, but the complex semisimple criterion used there does not apply in characteristic three.

## Notes

- **Source and proof.** Kac poses the problem in §1.8 [S9, printed p. 12, PDF p. 35] and attributes it to Weisfeiler–Kac [1971] in §1.9 [printed p. 15, PDF p. 38]. The argument here is an independent derivation from Remark 1.5. It uses no positive-characteristic classification theorem. The final converse strengthens the printed necessity.
- **Parameter boundary.** At $\lambda=0$ or $-1$ one tensor-bracket component disappears. The summand with nonzero coefficient together with $M$ then forms a proper ideal in the model, so the identification with the simple quotient no longer follows.
- **Computational check.** Exact arithmetic in $\mathbb F_3[i]/(i^2+1)$ verified Jacobi, the generator relations and generation of a ten-dimensional space for all seven allowed parameters. For $\lambda=1$ enumeration over $\mathbb F_3$ found $80$ extremal elements among $3^{10}-1$ nonzero vectors. These checks supplement the proof over arbitrary $k$.
- [[00 - Home/Kac Infinite-Dimensional Lie Algebras Exercise Archive#Chapter 1|Kac Chapter 1]]
