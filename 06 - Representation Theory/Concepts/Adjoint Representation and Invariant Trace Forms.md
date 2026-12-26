---
title: Adjoint Representation and Invariant Trace Forms
aliases:
  - Adjoint Representation
  - Invariant Trace Form
  - Adjoint Action and Killing Form
topic: representation-theory
tags:
  - concept
  - representation-theory
  - lie-theory
  - adjoint-representation
  - invariant-forms
created: 2026-08-24
source: "Michael Artin, Algebra, 2nd ed., Ch. 9, Miscellaneous Exs. M.11–M.13, printed p. 289, PDF p. 301; Serge Lang, Algebra, rev. 3rd ed., Ch. XVI, Exercises 14-15, printed pp. 639-640, PDF pp. 654-655; Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., §3.5 and §7.8, Exercise 6, printed pp. 63–64, 194, PDF pp. 75–76, 201"
source_status: verified-with-terminology-warning
status: not-started
---

# Adjoint Representation and Invariant Trace Forms

## Definition

For a [[06 - Representation Theory/Concepts/Lie Groups|matrix Lie group]] $G$ with [[06 - Representation Theory/Concepts/Lie Algebras|Lie algebra]] $\mathfrak g$, the **adjoint representation** is

$$
\operatorname{Ad}:G\longrightarrow GL(\mathfrak g),
\qquad
\operatorname{Ad}_P(A)=PAP^{-1}.
$$

Its differential at the identity is the adjoint representation of the Lie algebra,

$$
\operatorname{ad}_A(B)=[A,B].
$$

Hall gives these actions in [S10, §3.5, Definition 3.32 and Propositions 3.33–3.34, printed pp. 63–64, PDF pp. 75–76]. In the [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Lie algebra representation]] the invariant subspaces are precisely the ideals, since stability means $[\mathfrak g,W]\subseteq W$. For a complex [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|semisimple Lie algebra]], the nonzero weights of this action relative to a Cartan subalgebra form its [[06 - Representation Theory/Concepts/Root Systems|root system]].

## Intuition

### Why Conjugation Preserves the Lie Algebra

If $A\in\mathfrak g$, then the [[06 - Representation Theory/Concepts/Exponential Map|one-parameter subgroup]] $e^{tA}$ lies in $G$ for all real $t$. Hence for $P\in G$,

$$
Pe^{tA}P^{-1}=e^{tPAP^{-1}}\in G,
$$

so $PAP^{-1}\in\mathfrak g$. This argument applies uniformly to unitary, orthogonal, Lorentz, symplectic, and special linear matrix groups.

Conjugating successively by $Q$ and $P$ gives conjugation by $PQ$. Differentiating $e^{tA}Be^{-tA}$ at zero gives $AB-BA$. The Jacobi identity yields $[\operatorname{ad}_A,\operatorname{ad}_B]=\operatorname{ad}_{[A,B]}$.

## Key Properties

### Two Different Invariant Forms

> [!warning] Terminology distinction
> Artin's Chapter 9, Exercise M.11 calls
>
> $$
> B_{\mathrm{tr}}(A,A')=\operatorname{tr}(AA')
> $$
>
> the “Killing form.” In standard Lie-theory terminology this is the **trace form in the defining representation**. The standard Killing form is
>
> $$
> \kappa(A,A')
> =\operatorname{tr}(\operatorname{ad}_A\operatorname{ad}_{A'}).
> $$
>
> The two forms may be proportional on a simple classical Lie algebra, but they are not identical by definition and low-rank degeneracies must not be suppressed.

> [!warning] Source issue
> M.11 prints $\langle A,A\rangle$ on the left of the invariance identity and uses $A'$ on the right [S1, Ch. 9, printed p. 289, PDF p. 301]. Read the left side as $\langle A,A'\rangle$. Artin's $SP_{2n}$ here is the real symplectic group, distinct from the compact $Sp(n)$. Hall uses the adjoint trace for the Killing form in [S10, §7.8, Exercise 6, printed p. 194, PDF p. 201].

On a real Lie algebra of complex matrices the defining trace pairing can take complex values. The signatures below concern real-valued restrictions. For the Killing form take the trace over the Lie algebra's own base field.

The defining trace form is symmetric and bilinear because trace is linear and $\operatorname{tr}(AA')=\operatorname{tr}(A'A)$. It is invariant under the adjoint action:

$$
B_{\mathrm{tr}}(PAP^{-1},PA'P^{-1})
=\operatorname{tr}(PAA'P^{-1})
=B_{\mathrm{tr}}(A,A').
$$

The standard Killing form is also adjoint invariant, now because

$$
\operatorname{ad}_{\operatorname{Ad}_P A}
=\operatorname{Ad}_P\operatorname{ad}_A\operatorname{Ad}_{P^{-1}}.
$$

### The Characteristic Boundary for Trace-Zero Matrices

Over any field $k$, the defining trace form on $E=\mathfrak{sl}_n(k)$ remains conjugation invariant, but its nondegeneracy depends on the characteristic. For $n\ge1$,

$$
\operatorname{rad}(B_{\mathrm{tr}}|_E)=E\cap kI_n
=\{aI_n:na=0\}.
$$

To verify this, test an element $X$ of the radical against $E_{ji}$ for $i\ne j$: all off-diagonal entries of $X$ vanish. Testing against $E_{ii}-E_{jj}$ makes its diagonal entries equal, so $X=aI_n$. Conversely, $\operatorname{tr}(aI_nY)=a\operatorname{tr}(Y)=0$ for every $Y\in E$, and membership in $E$ is exactly $na=0$. For $n=1$, $E=0$ and the same formula gives the zero radical.

Thus this form is nondegenerate exactly when $n\cdot1_k\ne0$. If $\operatorname{char}(k)\mid n$, its radical is the nonzero line $kI_n$.

> [!warning] Source boundary for the Casimir construction
> Lang XVI, Exercise 15(d) [S2, printed p. 640, PDF p. 655] invokes the nondegenerate-form construction of Exercise 14 without stating $n\cdot1_k\ne0$. That additional hypothesis is necessary for the trace form on $\mathfrak{sl}_n(k)$. Under it, the [[04 - Linear Algebra and Modules/Concepts/Casimir Tensors and Invariant Elements|Casimir tensor]] is fixed by the conjugation action, and its image under any equivariant map to an algebra with a $G$-action by algebra automorphisms is also fixed. Invariance of the form alone does not imply its nondegeneracy.

Indeed, if $(u_i)$ and $(u^i)$ are trace-dual bases, $\sum_i u_i\otimes u^i$ corresponds to the identity under $x\otimes y\mapsto (v\mapsto B_{\mathrm{tr}}(y,v)x)$. This identification intertwines the diagonal action and conjugation. Applying an equivariant linear map to both factors and multiplying therefore gives an invariant element.

### Signatures of the Defining Trace Form

Using the convention (positive squares, negative squares):

| Real Lie algebra | Signature of $\operatorname{tr}(AA')$ |
|---|---|
| $\mathfrak{su}_n$ | $(0,n^2-1)$ |
| $\mathfrak{so}_n$ | $(0,n(n-1)/2)$ |
| $\mathfrak{sl}_n(\mathbb R)$ | $(n(n+1)/2-1,n(n-1)/2)$ |

For $\mathfrak{sl}_n(\mathbb R)$, the positive subspace is the symmetric trace-zero part and the negative subspace is the skew-symmetric part.

The two parts are orthogonal since transposition negates the trace of a symmetric times a skew-symmetric matrix. On them $\operatorname{tr}(A^2)=\pm\operatorname{tr}(A^t A)$, respectively. For skew-Hermitian $A$, $\operatorname{tr}(A^2)=-\operatorname{tr}(A^*A)$, so polarization gives a real negative definite form. There are $n$ imaginary diagonal parameters and $n(n-1)$ real off-diagonal parameters, with one real trace constraint for $\mathfrak{su}_n$.

## Examples

> [!example] The Adjoint Map of $O_2$
> Put $J=\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)$. Multiplication gives $PJP^t=(\det P)J$ for every real two-by-two matrix. Thus on $\mathfrak{so}_2=\mathbb RJ$, for $P\in O_2$ one has
>
> $$
> PJP^{-1}=(\det P)J.
> $$
>
> Thus the adjoint homomorphism $O_2\to O(\mathfrak{so}_2)$ is the determinant character.

> [!example] The Real Split Form
> Conjugation of $SL_2(\mathbb R)$ on its trace-zero matrices preserves a form of signature $(2,1)$ and maps onto the identity component of $O_{2,1}$ with kernel $\{\pm I\}$.

## Theorems

### Kernel of the Adjoint Representation

> [!abstract] Proposition (independent) — The identity component controls the kernel
> For a matrix Lie group $G$ with identity component $G^\circ$,
> $$
> \ker\operatorname{Ad}=C_G(G^\circ).
> $$
> In particular, this is $Z(G)$ when $G$ is connected.

An element fixes the Lie algebra pointwise exactly when it commutes with every $e^{tX}$, by exponentiation in one direction and differentiation at zero in the other. The local exponential chart theorem gives a neighborhood of the identity in $G^\circ$ consisting of exponentials. They generate an open subgroup, whose cosets are open, so connectedness gives all of $G^\circ$.

A scalar commutant of the defining representation does **not** suffice. For $O_2$, commuting with the diagonal reflection forces a matrix to be diagonal, and commuting with $J$ then forces equal diagonal entries. Yet the example gives $\ker\operatorname{Ad}=SO_2$ and $Z(O_2)=\{\pm I\}$.

> [!abstract] Exercise M.13 (Artin, Ch. 9) — The complex adjoint quotient
> Conjugation induces $SL_2(\mathbb C)/\{\pm I\}\cong SO_3(\mathbb C)$ [S1, printed p. 289, PDF p. 301].

**Independent proof.** On $V=\mathfrak{sl}_2(\mathbb C)$ use the [[06 - Representation Theory/Concepts/sl2 Representations|standard basis]] $h,e,f$ and the nondegenerate symmetric form $B=B_{\mathrm{tr}}$. The trilinear form $\omega(X,Y,Z)=B([X,Y],Z)$ is alternating by cyclicity of trace and $\omega(h,e,f)=2$. Conjugation preserves $B$ and $\omega$, so its determinant is one. Conversely every $T\in SO(V,B)$ preserves the volume form $\omega$. Nondegeneracy of $B$ then gives $T[X,Y]=[TX,TY]$.

Since $\operatorname{tr}(T(h)^2)=2$ and $T(h)$ has trace zero, its eigenvalues are $1,-1$. Choose a determinant-one eigenbasis by rescaling one eigenvector. After composing $T$ with conjugation by the inverse basis matrix, $T$ fixes $h$. It preserves the two nonzero eigenspaces of $\operatorname{ad}_h$ and sends $e,f$ to $ae,a^{-1}f$ because $[e,f]=h$. This is conjugation by $\operatorname{diag}(s,s^{-1})$ with $s^2=a$. Commuting with $h,e$ forces a scalar, giving kernel $\{\pm I\}$. A basis orthonormal for the complex symmetric form identifies the target with $SO_3(\mathbb C)$.

**Real case.** The same kernel computation works over $\mathbb R$. Real QR decomposition with positive diagonal shows that $SL_2(\mathbb R)$ is connected, since $SO_2$ and the upper triangular determinant-one matrices with positive diagonal are path connected. Its differential $X\mapsto\operatorname{ad}_X$ is injective because a traceless scalar vanishes, and both Lie algebras have dimension three. The inverse function theorem gives an open image in $O(2,1)^\circ$, hence the entire identity component by the coset argument above.

## Related Concepts

- [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]] identifies the Cartan subalgebra as the zero weight space.
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]] connects conjugation to its derivative.
- [[06 - Representation Theory/Concepts/Representations of Lie Algebras|Representations of Lie Algebras]] describes the module structure of the adjoint action.
- [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]] relates the Killing form to the solvable radical.
- [[06 - Representation Theory/Concepts/Root Systems|Root Systems]] describes the nonzero adjoint weights.
- [[06 - Representation Theory/Concepts/sl2 Representations|sl2 Representations]] identifies the three-dimensional adjoint module.

- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]]
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]]
- [[06 - Representation Theory/Concepts/Representation Theory|Representation Theory]]
- [[06 - Representation Theory/Concepts/SU2 Quaternions and the Spin Cover|SU2, Quaternions, and the Spin Cover]]
- [[04 - Linear Algebra and Modules/Concepts/Bilinear and Hermitian Forms|Bilinear and Hermitian Forms]]
- [[04 - Linear Algebra and Modules/Concepts/Casimir Tensors and Invariant Elements|Casimir Tensors and Invariant Elements]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

Artin states the adjoint action, the defining trace form, and Exercises M.11–M.13 at [S1, Ch. 9, Misc. Exs. M.11–M.13, printed p. 289, PDF p. 301]. The source terminology and missing prime in M.11 are recorded explicitly above. Hall gives the adjoint actions and assigns the Killing-form exercise at the locators above. The signatures, kernel, counterexample and real and complex image arguments here are independent. They use the local exponential chart, QR decomposition, the inverse function theorem and diagonalization of complex symmetric bilinear forms as external inputs.

Lang's trace-form and Casimir assertions were visually checked at [S2, Ch. XVI, Exercises 14-15, printed pp. 639-640, PDF pp. 654-655]. The characteristic-dependent radical computation above is an independent proof that exposes the missing hypothesis in Exercise 15(d). The invariant-tensor argument above is independent.
