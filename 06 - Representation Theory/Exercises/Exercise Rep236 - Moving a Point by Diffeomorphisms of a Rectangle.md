---
title: "Exercise Rep236: Moving a Point by Diffeomorphisms of a Rectangle"
topic: representation-theory
difficulty: advanced
status: not-started
tags:
  - exercise
  - representation-theory
  - smooth-manifolds
  - diffeomorphisms
  - mapping-degree
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015, Ch. 11, Section 11.8, Exercise 7, printed p. 342, PDF p. 347"
source_refs:
  - "S10/ch-11/sec-8/ex-7"
created: 2026-12-26
---

# Exercise Rep236: Moving a Point by Diffeomorphisms of a Rectangle

## Problem Statement

> [!question] Original Chapter 11, Exercise 7
> (a) For any interval $(a,b)\subset\mathbb R$ and any $x,y\in(a,b)$, show that there exists a smooth family of diffeomorphisms $f_t:(a,b)\to(a,b)$, $0\le t\le1$, with the following properties. First, $f_0(z)=z$ for all $z$. Second, there is some $\varepsilon>0$ such that $f_t(z)=z$ for all $z\in(a,a+\varepsilon)$ and for all $z\in(b-\varepsilon,b)$. Third, $f_1(x)=y$.
>
> (b) If $R\subset\mathbb R^n$ is an open rectangle and $x$ and $y$ belong to $R$, show that there is a smooth family of diffeomorphisms $\Psi_t:R\to R$ such that (1) $\Psi_0$ is the identity map, (2) each $\Psi_t$ is the identity in a neighborhood of $\partial R$, and (3) $\Psi_1(x)=y$.

> [!info] Use in the proof of Theorem 11.16
> For smooth maps between closed oriented manifolds of the same positive dimension, Hall proves that the signed number of preimages is the same at every regular value [S10, §11.3, Theorem 11.16, printed p. 318, PDF p. 323]. The last step moves one point of the target to another by a continuous, piecewise smooth family of orientation-preserving diffeomorphisms starting at the identity. The proof invokes this exercise for one coordinate rectangle [S10, printed p. 322, PDF p. 327]. Fixing a neighborhood of every face lets us extend the motion by the identity outside the chart.

## Hints

> [!hint]- Hint 1
> In (a) use a function of integral zero. The integral up to $x$ must be $y-x$, and the derivative of the resulting map must stay positive.

> [!hint]- Printed hint for (a)
> Take
> $$
> f_t(z)=z+t\int_a^z g(u)\,du
> $$
> for some carefully chosen function $g$.

> [!hint]- Hint 2
> Put one smooth cutoff on each side of $x$ and normalize each to have integral one. On the side being compressed, start with a cutoff whose integral exceeds $|y-x|$ before normalization.

> [!hint]- Hint 3
> In (b) move one coordinate at a time. Scale its time parameter by cutoffs in all the other coordinates. Along each line parallel to the moving coordinate the scaled time is constant.

## Solution

> [!success]- Solution
> ### Approach
> Prescribe the derivative of an increasing interval map. Add length to one side of $x$ and remove exactly the same length from the other. Localize each coordinate motion in the transverse directions before composing the maps.
>
> ### Proof
> **Smooth cutoffs.** On any open interval $I$, choose $p<c<d<q$ in $I$. There is a smooth function with values in $[0,1]$ supported in $[p,q]$ and equal to $1$ on $[c,d]$. Indeed, define
> $$
> h(s)=
> \begin{cases}
> e^{-1/s}, & s>0,\\
> 0, & s\le0,
> \end{cases}
> \qquad B(s)=\frac{h(s)}{h(s)+h(1-s)}.
> $$
> On $s>0$ every derivative of $h$ is a polynomial in $1/s$ times $e^{-1/s}$, by induction. Each such expression tends to zero faster than any positive power of $s$, so all derivatives extend by zero at the origin. The denominator in $B$ is positive everywhere. Thus
> $$
> B\left(\frac{z-p}{c-p}\right)B\left(\frac{q-z}{q-d}\right)
> $$
> has the stated properties. Its integral is at least $d-c$, which can exceed any prescribed number strictly below the length of $I$.
>
> **(a) The interval.** Let $D=y-x$. If $D=0$, use the identity family. Otherwise choose cutoffs $u,v$ as above, supported strictly inside $(a,x)$ and $(x,b)$ respectively, with positive integrals $U,V$. If $D>0$, require $V>D$, possible since $D<b-x$. If $D<0$, require $U>-D$, possible since $-D<x-a$. Set
> $$
> g=D\left(\frac{u}{U}-\frac{v}{V}\right),\qquad
> f_t(z)=z+t\int_a^z g(s)\,ds.
> $$
> The integral of $g$ on $(a,b)$ is zero, and its integral up to $x$ is $D$. Therefore $f_0$ is the identity and $f_1(x)=x+D=y$. The integral vanishes both to the left and to the right of the two supports, giving a common endpoint neighborhood for every $t$.
>
> If $D>0$, then $g\ge-D/V>-1$. If $D<0$, then $g\ge D/U>-1$. Hence $f_t'(z)=1+tg(z)>0$ for $0\le t\le1$. Strict increase and the endpoint behavior make $f_t$ bijective onto $(a,b)$. The inverse function theorem gives a smooth inverse. Applied to $(t,z)\mapsto(t,f_t(z))$, whose determinant is $f_t'(z)$, it also gives smooth dependence of the inverse on $t$.
>
> **(b) The rectangle.** Write $R=\prod_{j=1}^n I_j$ and apply (a) to each pair $x_j,y_j$, giving $f_{j,t}$ on $I_j$. For each $j$ choose a smooth cutoff $\chi_j$ supported in a compact subinterval of $I_j$ and equal to one on the closed segment with endpoints $x_j,y_j$. Put
> $$
> c_j(z)=\prod_{k\ne j}\chi_k(z_k),\qquad
> (F_{j,t}(z))_k=
> \begin{cases}
> f_{j,t c_j(z)}(z_j),& k=j,\\
> z_k,& k\ne j.
> \end{cases}
> $$
> An empty product equals one. The other coordinates stay fixed, so $c_j$ is unchanged by $F_{j,t}$. Replacing $f_{j,t c_j(z)}$ by its inverse gives a smooth inverse of $F_{j,t}$. The determinant is the positive derivative in the $j$th coordinate, since every other row of the Jacobian is a row of the identity.
>
> For each $j$ take a compact subinterval $K_j\subset I_j$ containing both the support of $\chi_j$ and all points moved by any $f_{j,s}$ with $0\le s\le1$. If $z_k\notin K_k$ for some $k$, then $F_{k,t}$ fixes $z$ by (a) and every $F_{j,t}$ with $j\ne k$ fixes it because $c_j(z)=0$. Consequently
> $$
> \Psi_t=F_{n,t}\circ\cdots\circ F_{1,t}
> $$
> is the identity outside the compact box $\prod_j K_j\subset R$, uniformly in $t$. This gives a neighborhood of the entire boundary. The family is smooth and $\Psi_0$ is the identity. At $t=1$, just before step $j$ the point has coordinates $(y_1,\ldots,y_{j-1},x_j,\ldots,x_n)$. All transverse cutoffs equal one there, so step $j$ replaces $x_j$ by $y_j$. Induction proves $\Psi_1(x)=y$.

## Related Concepts

- [[06 - Representation Theory/Concepts/Lie Groups#Mapping Degree|Mapping Degree]]
- [[04 - Linear Algebra and Modules/Concepts/Path Connectedness and Path Components#When connected and path connected agree|Local Paths and Connectedness]]
- [[04 - Linear Algebra and Modules/Concepts/Determinants|Determinants]]

## Related Exercises

- [[06 - Representation Theory/Exercises/Exercise Rep235 - A Surjective Circle Map of Degree Zero|Rep235]] — Its opposite local signs illustrate the signed count for which Hall uses the point-moving construction.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA693 - Invertibility Criterion for the Exponential Differential|LA693]] — In both problems an invertible differential supplies a local inverse, while global bijectivity here follows separately from monotonicity and the explicit transverse inverse.

## Notes

- **Source and proof.** Hall supplies the integral ansatz for (a). The cutoffs, derivative estimates and construction in (b) are independent. The smooth inverse function theorem is an external standard input. Compact support also gives the same construction on unbounded intervals by fixing both tails outside a compact subinterval.
- **Why a direct product fails.** If $f_{1,1}(x_1)\ne x_1$ in a two-dimensional rectangle, the product map moves $(x_1,z_2)$ even as $z_2$ approaches an endpoint. The transverse factors make the motion vanish on an entire strip there.
- **Exact check.** On $(0,1)$ take $e=\min(x,1-x,y,1-y)/6$. In each interval $(a',b')$ on either side of $x$, place the four cutoff parameters at $a'+e,a'+2e,b'-2e,b'-e$. Since $B(s)+B(1-s)=1$, each transition contributes $e/2$ to the integral, giving $U=x-3e$ and $V=1-x-3e$. For the 20 ordered pairs of distinct points from $\{1/1000,1/10,1/2,9/10,999/1000\}$, exact arithmetic confirmed the displacement, endpoint cancellation and strict derivative bounds.
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 11|Hall Chapter 11]]
