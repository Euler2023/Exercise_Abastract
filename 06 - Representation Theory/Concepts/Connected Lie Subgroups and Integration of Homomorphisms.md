---
title: "Connected Lie Subgroups and Integration of Homomorphisms"
aliases:
  - "Connected Lie Subgroup"
  - "Analytic Subgroups"
  - "Integration of Lie Algebra Homomorphisms"
topic: representation-theory
tags:
  - concept
  - definition
  - representation-theory
  - lie-theory
created: 2026-12-26
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., corrected publication, GTM 222, Springer, 2015, §§3.5, 3.8, 5.7 and 5.9, printed pp. 60, 71, 119–125, 128–134, PDF pp. 72, 83, 129–135, 138–144"
source_status: verified
status: not-started
---

# Connected Lie Subgroups and Integration of Homomorphisms

Can a one-dimensional Lie algebra generate a dense subgroup of a two-dimensional torus? The curve $t\mapsto(e^{it},e^{iat})$ does this for irrational $a$. The distinction matters when passing from local calculations to global maps.

## Definition

> [!info] Definitions 5.18 and 5.19 (Hall, §5.9)
> For a subgroup $H$ of a [[06 - Representation Theory/Concepts/Lie Groups#Matrix Lie Groups|matrix Lie group]] $G$, put
> $$
> \mathfrak h_H=\{X:e^{tX}\in H\text{ for every real }t\}.
> $$
> Hall calls $H$ a **connected Lie subgroup** or **analytic subgroup** if $\mathfrak h_H$ is a [[06 - Representation Theory/Concepts/Lie Algebras#Subalgebras and Ideals|Lie subalgebra]] of $\mathfrak g$ and every element of $H$ is a finite product of exponentials of elements of $\mathfrak h_H$ [S10, printed pp. 128–129, PDF pp. 138–139].

To **integrate** a real Lie algebra homomorphism $\phi:\mathfrak g\to\mathfrak k$ is to find a Lie group homomorphism $\Phi:G\to K$ with differential $\phi$ at the identity. Equivalently, $\Phi(e^X)=e^{\phi(X)}$ for every $X\in\mathfrak g$ [S10, §3.5, Theorem 3.28(2)–(3) and (3.11), printed p. 60, PDF p. 72].

## Intuition

Consider the line $\mathbb R X$ in the Lie algebra of the diagonal torus, where $X=\operatorname{diag}(i,ia)$. The homomorphism $t\mapsto e^{tX}$ always exists on $\mathbb R$. It descends to $\mathbb R/2\pi\mathbb Z$ exactly when $e^{2\pi X}=1$, that is, $a\in\mathbb Z$. For $a=1/2$ the image is a circle even though the map fails to descend through that particular quotient. For irrational $a$ the image fails to be closed. Thus descent tests specified periods, while closedness tests the image.

## Key Properties

- For $X_j\in\mathfrak h_H$, a product $e^{X_1}\cdots e^{X_m}$ is joined to the identity inside $H$ by scaling every $X_j$ by the same $s\in[0,1]$. This proves path connectedness.
- In a commutative subalgebra products reduce to one [[06 - Representation Theory/Concepts/Exponential Map|exponential]]. Without commutativity one must allow products. For example, a real traceless $2\times2$ matrix has either real opposite eigenvalues or purely imaginary opposite eigenvalues. Its exponential has trace at least $-2$. The connected group $\mathrm{SL}(2,\mathbb R)$ contains $\operatorname{diag}(-2,-1/2)$ with trace $-5/2$. A rotation through $\pi$ followed by a positive diagonal stretch gives it as a product of two exponentials.
- On a connected matrix group the differential determines a homomorphism uniquely. The kernel of a [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|universal covering homomorphism]] tests descent of a map from the cover. More precisely, a homomorphism $F:\widetilde G\to K$ descends through a covering homomorphism $p:\widetilde G\to G$ if and only if $\ker p\subseteq\ker F$. Necessity follows by evaluating at elements above $1$. Conversely, any two lifts differ by an element of $\ker p$, so $\Phi(p(x))=F(x)$ is well defined and multiplicative. On each evenly covered neighborhood it is $F$ composed with a local inverse of $p$, hence continuous.

## Examples

### An irrational line

For irrational $a$ the kernel of $t\mapsto(e^{it},e^{iat})$ is zero. Fixing the first coordinate at $e^{is}$ leaves all second coordinates $e^{ias}e^{2\pi iak}$, $k\in\mathbb Z$. These are countable and dense in the circle by the [[01 - Group Theory/Concepts/Discrete and Dense Subgroups|irrational rotation criterion]]. Each vertical circle therefore meets the image in a proper dense set. The closure is the whole torus [S10, §5.9, (5.21)–(5.22), printed p. 128, PDF p. 138, calculation in [[04 - Linear Algebra and Modules/Exercises/Exercise LA659 - Closure of an Irrational One Parameter Subgroup|LA659]]].

The parameter topology of $\mathbb R$ is strictly finer than the subspace topology of this image. There are positive integers $k_j\to\infty$ with $e^{2\pi iak_j}\to1$ by density of every tail of the positive orbit. At times $2\pi k_j$ the matrices approach the identity. Their parameters do not approach zero. Hall gives the intrinsic smooth structure in Theorem 5.23 [S10, §5.9, printed p. 133, PDF p. 143].

### Closed subgroups in the Heisenberg group

For strictly upper triangular real $3\times3$ matrices $X,Y$, all triple products vanish. Multiplication gives
$$
e^Xe^Y=e^{X+Y+[X,Y]/2},\qquad \log(1+X)=X-X^2/2.
$$
Consequently the exponential of any subalgebra is a subgroup. The polynomial logarithm makes it the inverse image of a closed linear subspace in the [[01 - Group Theory/Concepts/Heisenberg Group|Heisenberg Group]]. This proves closedness here without requiring the subalgebra to be commutative.

## Theorems

### Which subgroup realizes a subalgebra?

> [!abstract] Theorem 5.20 (Hall, §5.9)
> Each Lie subalgebra $\mathfrak h$ of the Lie algebra of a matrix Lie group $G$ corresponds to exactly one connected Lie subgroup $H\subseteq G$ with $\mathfrak h_H=\mathfrak h$ [S10, printed p. 129, PDF p. 139].

**Proof scope.** The candidate in (5.23) consists of all finite products of exponentials from $\mathfrak h$. Concatenation and reversal with negated exponents give a subgroup. The definition forces uniqueness and $\mathfrak h\subseteq\mathfrak h_H$. The reverse inclusion is the substantive existence step. We use Hall's proof, which controls the transverse directions in a local product chart and finishes on printed p. 133 / PDF p. 143. Passing to the closure could enlarge the algebra, as the irrational line shows.

> [!abstract] Proposition 5.24 (Hall, §5.9)
> If $\mathfrak h$ is maximal among commutative subalgebras of $\mathfrak g$, the corresponding connected Lie subgroup $H$ is closed [S10, printed p. 134, PDF p. 144].

**Proof.** The closure in $G$ is a connected commutative matrix group by continuity of the commutator and connectedness of the closure. Its Lie algebra is commutative and contains $\mathfrak h$, hence equals it. The closure is generated by its exponentials by Corollary 3.47 [S10, §3.8, printed p. 71, PDF p. 83]. Uniqueness now gives $\overline H=H$.

### When does the infinitesimal map integrate?

> [!abstract] Theorem 5.6 (Hall, §5.7)
> For matrix Lie groups $G,K$ with $G$ simply connected, every Lie algebra homomorphism $\phi:\mathfrak g\to\mathfrak k$ integrates to a unique homomorphism $\Phi:G\to K$ [S10, printed p. 119, PDF p. 129].

**Proof outline.** Proposition 5.9 uses the local [[06 - Representation Theory/Concepts/Exponential Map#Baker-Campbell-Hausdorff Formula|BCH formula]] to obtain a local homomorphism $f(A)=e^{\phi(\log A)}$. In Theorem 5.10 choose a path $A(t)$ from $1$ to $A$ and a fine partition. With $A_j=A(t_j)$ and $D_j=A_jA_{j-1}^{-1}$, formula (5.20) reads
$$
\Phi(A)=f(D_m)\cdots f(D_1).
$$
Refining a good partition splits an increment into two in exactly this order. Hall's homotopy argument supplies path independence under simple connectedness [S10, printed pp. 120–124, PDF pp. 130–134]. For multiplication, follow a path to $B$ and then $A(t)B$. The factors $B$ cancel in the second set of increments, giving $\Phi(AB)=\Phi(A)\Phi(B)$ as in [[06 - Representation Theory/Exercises/Exercise Rep189 - Multiplicativity of the Path Extension|Rep189]]. Finally, $e^X=(e^{X/m})^m$ extends the local formula to all $X$. Products of exponentials give uniqueness [S10, printed pp. 124–125, PDF pp. 134–135].

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups|Lie Groups]] distinguishes matrix groups from their possibly nonclosed analytic subgroups.
- [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]] describes the bracket and the subalgebra condition.
- [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]] supplies the local chart and the BCH product.
- [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]] explains the period obstruction and the effect of a discrete kernel.
- [[01 - Group Theory/Concepts/Heisenberg Group|Heisenberg Group]] gives global polynomial coordinates where the local product terminates.

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
   OR any(file.outlinks, (outlink) => meta(outlink).path = this.file.path)
```

## Source and Proof Status

The definitions and named results use the cited second edition of Hall. The proof of Theorem 5.20 and the homotopy step of Theorem 5.10 are imported. The examples, the proof of Proposition 5.24 and the multiplication step are independent derivations. The intrinsic manifold assertion is used from Theorem 5.23.
