---
title: Modular Forms Hub
aliases:
  - Modular Forms
  - Automorphic Forms
tags:
  - hub
  - modular-forms
  - number-theory
topic: modular-forms
created: 2026-01-19
---

# Modular Forms

Modular forms are complex analytic functions on the upper half-plane that satisfy certain transformation properties under the action of the modular group. They are fundamental objects in number theory, connecting analysis, algebra, and arithmetic in profound ways.

## Foundations

### The Modular Group
- [[07 - Modular Forms/Concepts/Modular Group|Modular Group]] ($\text{SL}_2(\mathbb{Z})$ and $\text{PSL}_2(\mathbb{Z})$)
- [[07 - Modular Forms/Concepts/Fundamental Domain|Fundamental Domain]]
- [[07 - Modular Forms/Concepts/Congruence Subgroups|Congruence Subgroups]]
- [[07 - Modular Forms/Concepts/Modular Curves and Moduli|Modular Curves and Moduli]]
- [[07 - Modular Forms/Concepts/Modular Curve Charts and Cusp Widths|Modular Curve Charts and Cusp Widths]]

### Basic Definitions
- [[07 - Modular Forms/Concepts/Modular Forms Definition|Modular Forms Definition]]
- [[07 - Modular Forms/Concepts/Cusp Forms|Cusp Forms]]
- [[07 - Modular Forms/Concepts/Modular Functions|Modular Functions]]

## Classical Examples

- [[07 - Modular Forms/Concepts/Eisenstein Series|Eisenstein Series]]
- [[07 - Modular Forms/Concepts/Discriminant Function|Discriminant Function]] ($\Delta$)
- [[07 - Modular Forms/Concepts/j-Invariant|j-Invariant]]
- [[07 - Modular Forms/Concepts/Theta Functions|Theta Functions]]
- [[07 - Modular Forms/Concepts/Eta Function|Eta Function]] (Dedekind $\eta$)

## Structure and Operators

- [[07 - Modular Forms/Concepts/Hecke Operators|Hecke Operators]]
- [[07 - Modular Forms/Concepts/L-functions|L-functions]]
- [[07 - Modular Forms/Concepts/Riemann Zeta Function|Riemann Zeta Function]]
- [[07 - Modular Forms/Concepts/Petersson Inner Product|Petersson Inner Product]]

## Applications

- [[07 - Modular Forms/Concepts/Elliptic Curves and Modularity|Elliptic Curves and Modularity]]
- [[07 - Modular Forms/Concepts/Partition Function|Partition Function]]
- [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series|Quadratic Forms and Theta Series]]

### From the affine denominator to partitions

- [[07 - Modular Forms/Concepts/Jacobi Triple Product|Jacobi Triple Product]] identifies the root variables in [[06 - Representation Theory/Exercises/Exercise Rep9 - Jacobi Triple Product|Rep9]] with Hardy's $f(a,b)$. A specialization gives the recurrence in [[06 - Representation Theory/Exercises/Exercise Rep10 - Euler Pentagonal Theorem|Rep10]].
- [[07 - Modular Forms/Concepts/Rogers-Ramanujan Identities|Rogers-Ramanujan Identities]] follows the two residue products through Hardy's cosine expansions and Jackson's finite sums.

**[[07 - Modular Forms/Concepts/Rogers-Ramanujan Identities#Suggested study order|Suggested study order]]**

[[06 - Representation Theory/Exercises/Exercise Rep9 - Jacobi Triple Product|Rep9]] → [[07 - Modular Forms/Exercises/Exercise MF108 - A Finite Proof of the Jacobi Triple Product|MF108]] → [[06 - Representation Theory/Exercises/Exercise Rep10 - Euler Pentagonal Theorem|Rep10]] → [[07 - Modular Forms/Exercises/Exercise MF109 - The Jacobi Cube and Partition Congruences|MF109]] → [[07 - Modular Forms/Exercises/Exercise MF110 - Gap Conditions and Residues Modulo Five|MF110]] → [[07 - Modular Forms/Exercises/Exercise MF111 - From Finite Rogers Sums to Both Infinite Products|MF111]]

### From squares to prime pairs

[[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution|Additive Representation Functions and Convolution]] starts with three ways to count a sum of ten. [[07 - Modular Forms/Concepts/Quadratic Forms and Theta Series#Twenty-four squares|Ramanujan's twenty-four-square formula]] separates the divisor sum from the cusp contribution. [[07 - Modular Forms/Concepts/Goldbach Partitions|Goldbach Partitions]] compares an exact count with the Hardy–Littlewood prediction.

**[[07 - Modular Forms/Concepts/Additive Representation Functions and Convolution#Suggested study order|Lecture IX study order]]**

- **Common start.** [[07 - Modular Forms/Exercises/Exercise MF6 - Theta Series and Squares|MF6]] → [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares|MF21]] → [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums|MF112]] I–II.
- **Squares.** [[07 - Modular Forms/Exercises/Exercise MF113 - From Two Squares to Four by Ramanujan's Method|MF113]] → [[07 - Modular Forms/Exercises/Exercise MF87 - A Basis at Level Four and the Four Squares Series|MF87]] → [[07 - Modular Forms/Exercises/Exercise MF94 - Theta Series and Sums of Two Six and Eight Squares|MF94]] → [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums|MF112]] III. Revisit [[07 - Modular Forms/Exercises/Exercise MF109 - The Jacobi Cube and Partition Congruences|MF109]] to estimate the correction in dimension twenty-four.
- **Primes.** From [[07 - Modular Forms/Exercises/Exercise MF21 - Convolution of Sums of Squares|MF21]] and [[07 - Modular Forms/Exercises/Exercise MF112 - Recovering Representation Numbers by Finite Fourier Sums|MF112]] I–II, use the length variable in [[07 - Modular Forms/Exercises/Exercise MF110 - Gap Conditions and Residues Modulo Five|MF110]], then work through [[07 - Modular Forms/Exercises/Exercise MF114 - Counting Prime Partitions by Length|MF114]] → [[07 - Modular Forms/Exercises/Exercise MF115 - The Goldbach Singular Series from Finite Fourier Sums|MF115]].

### Adapted problems from Hardy

Each problem identifies its sources, printed and PDF pages, and the extensions introduced for practice.

```dataview
TABLE WITHOUT ID file.link AS Problem, difficulty AS Difficulty, status AS Status
FROM #exercise AND #hardy-ramanujan
WHERE contains(file.tags, "#adapted-problem")
SORT file.name ASC
```

## Key Relationships

```mermaid
graph TB
    subgraph "Modular Forms Landscape"
        MG["Modular Group<br>SL₂(ℤ)"] --> FD["Fundamental Domain"]
        MG --> MF["Modular Forms M_k"]
        MF --> CF["Cusp Forms S_k"]
        MF --> ES["Eisenstein Series E_k"]
        CF --> Delta["Δ (weight 12)"]
        ES --> G4["G₄, G₆, ..."]
        G4 --> J["j-invariant"]
        Delta --> J
        CF --> HO["Hecke Operators"]
        HO --> LF["L-functions"]
        LF --> EC["Elliptic Curves"]
    end

    style MF fill:#e1f5fe
    style CF fill:#fff3e0
    style EC fill:#f3e5f5
```

## Dimension Formulas

| Weight $k$ | $\dim M_k(\text{SL}_2(\mathbb{Z}))$ | $\dim S_k(\text{SL}_2(\mathbb{Z}))$ |
|------------|-------------------------------------|-------------------------------------|
| 0 | 1 | 0 |
| 2 | 0 | 0 |
| 4 | 1 | 0 |
| 6 | 1 | 0 |
| 8 | 1 | 0 |
| 10 | 1 | 0 |
| 12 | 2 | 1 |
| $k \geq 4$ even | $\lfloor k/12 \rfloor + \epsilon$ | $\dim M_k - 1$ |

## Key Theorems

> [!abstract] Structure of $M_k$
> The graded ring of modular forms is:
> $$
> M_* = \bigoplus_{k \geq 0} M_k = \mathbb{C}[E_4, E_6]
> $$
> A polynomial algebra generated by Eisenstein series of weights 4 and 6.

> [!abstract] Modularity Theorem (Taniyama-Shimura-Weil)
> Every elliptic curve $E/\mathbb{Q}$ is modular: there exists a weight 2 newform $f$ such that $L(E, s) = L(f, s)$.

> [!abstract] Ramanujan Congruences
> For the partition function $p(n)$:
> - $p(5n + 4) \equiv 0 \pmod{5}$
> - $p(7n + 5) \equiv 0 \pmod{7}$
> - $p(11n + 6) \equiv 0 \pmod{11}$

## Exercises by Difficulty

### Beginner
```dataview
TABLE status, source
FROM "07 - Modular Forms/Exercises"
WHERE difficulty = "beginner"
SORT file.name ASC
```

### Intermediate
```dataview
TABLE status, source
FROM "07 - Modular Forms/Exercises"
WHERE difficulty = "intermediate"
SORT file.name ASC
```

### Advanced
```dataview
TABLE status, source
FROM "07 - Modular Forms/Exercises"
WHERE difficulty = "advanced"
SORT file.name ASC
```

## Connections to Other Topics

- [[01 - Group Theory/Group Theory Hub|Group Theory]] - The modular group $\text{SL}_2(\mathbb{Z})$
- [[03 - Field Theory/Field Theory Hub|Field Theory]] - Algebraic properties of modular forms
- [[05 - Galois Theory/Galois Theory Hub|Galois Theory]] - Galois representations attached to modular forms
- [[06 - Representation Theory/Representation Theory Hub|Representation Theory]] - Automorphic representations
- [[04 - Linear Algebra and Modules/Linear Algebra and Modules Hub|Linear Algebra]] - Spaces of modular forms as vector spaces

## References

- G. H. Hardy, *Ramanujan* (Cambridge, 1940), [Lecture VI](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=88), [Lecture VII](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=106) and [XII §12.2](file:///E:/project/math/ant/input/Ramanujan%20Twelve%20lectures%20on%20subjects%20suggested%20by%20his%20life%20and%20work%20by%20G.%20H.%20Hardy%20%28z-lib.org%29.pdf#page=217). See [[#From the affine denominator to partitions]] for the adapted problems.
- Serre, *A Course in Arithmetic* (Chapter VII)
- Diamond & Shurman, *A First Course in Modular Forms* — [[00 - Home/Diamond-Shurman Modular Forms Exercise Archive|exercise archive navigation]]
- Koblitz, *Introduction to Elliptic Curves and Modular Forms*
- Apostol, *Modular Functions and Dirichlet Series in Number Theory*
