# Abstract Algebra Exercises

An Obsidian vault for studying abstract algebra, featuring exercises, concepts, and visual maps covering the major topics.

<img src="Attachments/cover.jpeg" alt="Abstract Algebra Cover" width="100%">

## Topics Covered

- **Group Theory** - Groups, subgroups, homomorphisms, quotient groups, Sylow theorems
- **Ring Theory** - Rings, ideals, quotient rings, PIDs, UFDs
- **Field Theory** - Field extensions, algebraic elements, splitting fields
- **Linear Algebra & Modules** - Vector spaces, linear transformations, modules over rings
- **Galois Theory** - Galois groups, fundamental theorem, solvability by radicals
- **Representation Theory** - Group representations, characters, Maschke's theorem, Lie groups, Lie algebras
- **Modular Forms** - Modular group, cusp forms, Hecke operators, L-functions, modularity theorem
- **Arithmetic Geometry** - Elliptic curves, rational points, schemes, BSD conjecture, Galois representations
- **Set Theory and Foundations** - Induction, partial orders, Zorn's lemma, cardinality and infinite sets

## Textbook Archive Coverage

Open this vault in Obsidian with Dataview JavaScript queries enabled to see live coverage.

```dataviewjs
await dv.view("00 - Home/Textbook Archive Coverage")
```

Each source exercise counts once per book. The chapter count includes appendices with numbered exercises. [Study Progress](00%20-%20Home/Index.md#study-progress) tracks learning separately.

**Archive details** · [Artin](00%20-%20Home/Artin%20Exercise%20Archive.md#chapter-scope-notes) · [Lang](00%20-%20Home/Lang%20Algebra%20Exercise%20Archive.md#chapter-scope-notes) · [Neukirch](00%20-%20Home/Neukirch%20Algebraic%20Number%20Theory%20Exercise%20Archive.md#chapter-scope-notes) · [Diamond & Shurman](00%20-%20Home/Diamond-Shurman%20Modular%20Forms%20Exercise%20Archive.md) · [Hall](00%20-%20Home/Hall%20Lie%20Groups%20Exercise%20Archive.md#chapter-completion-records)

## Structure

```
exercise_abstract/
├── 00 - Home/           # Index, trackers, and base files
├── 01 - Group Theory/   # Concepts and exercises
├── 02 - Ring Theory/    # Concepts and exercises
├── 03 - Field Theory/   # Concepts and exercises
├── 04 - Linear Algebra and Modules/  # Concepts and exercises
├── 05 - Galois Theory/  # Concepts and exercises
├── 06 - Representation Theory/  # Concepts and exercises
├── 07 - Modular Forms/  # Concepts and exercises
├── 08 - Arithmetic Geometry/  # Concepts and exercises
├── 09 - Set Theory and Foundations/  # Concepts and exercises
├── 10 - Daily Exercise Lists/  # Configurable output folder for daily Markdown todo lists
├── Canvas/              # Visual topic maps
├── Templates/           # Exercise and concept templates
└── Attachments/         # Images and files
```

## Features

### Obsidian Bases
- **Exercise Tracker** - Track progress across all exercises
- **Concept Index** - Browse and search concepts
- **Study Progress** - Filter by difficulty and topic

### JSON Canvas
- **Abstract Algebra Overview** - High-level topic connections
- **Topic Relationships** - Detailed concept hierarchy
- **Study Roadmap** - Suggested learning path

### Templates
- **Exercise Template** - Structured format with hints and solutions
- **[Concept Template](Templates/Concept%20Template.md)** groups each result with its textbook number, proof status and examples. For longer notes organized by mathematical question, see [Riemann Surfaces](08%20-%20Arithmetic%20Geometry/Concepts/Riemann%20Surfaces.md) and [Branch Points and Monodromy](08%20-%20Arithmetic%20Geometry/Concepts/Branch%20Points%20and%20Monodromy.md).

## Plugins Used

- **Dataview** - Dynamic queries and progress tracking
- **Templater** - Template insertion
- **LaTeX Suite** - Math typing shortcuts
- **TikZJax** - Commutative diagrams
- **Excalidraw** - Freeform diagrams

## Getting Started

1. Open the vault in Obsidian
2. Start at the [vault index](00%20-%20Home/Index.md)
3. Follow the study roadmap or explore by topic
4. Use the Exercise Tracker to monitor progress

## Exercise Format

Each exercise includes:
- Problem statement in callout format
- Progressive hints (collapsed by default)
- A collapsed solution with a short Approach and a detailed Proof
- Related concepts, links to related exercises when available, and notes
- YAML frontmatter for tracking (status, difficulty, topic, source)

---

## Changelog

[Full change history](CHANGELOG.md)

### 2026-12-21 (Repeated roots and ramification)

- Added an expanded note to Valuations and Places comparing the behaviour of 2 in two quadratic fields with the cusp and node. Linked it from the opening guide and connected all four cases through the order of the base uniformizer.
- Preserved the detailed proofs, source references and exercise query. Checked the new heading links and formula delimiters in memory. No temporary files were created.

### 2026-12-21 (Valuations and places on number fields and curves)

- Rebuilt Valuations and Places around the primes above 2 in two quadratic fields and the branches at a cusp and a node. Compared valuations, residue maps, completions, local degrees and product formulas using Lang, Neukirch and Hartshorne with original labels and printed/PDF locators.
- Recorded the missing restriction on constants in Neukirch II §3, Exercise 3, the contraction in Lang XII §4 and the cross-reference in Exercise 19. Added reciprocal links with Function Fields, Riemann Surfaces and Branch Points and Monodromy. Preserved the Arithmetic Tensor Geometry link and all prior heading targets.
- Checked the splitting table, branch orders, prime-power lifts, product identities and approximation examples. Verified links, formulas, metadata and the Dataview filter against 59 linked exercises. Rendering and checks ran in memory and left no temporary files.

### 2026-12-21 (Arithmetic Tensor Geometry)

- Added the ATG concept page under Local and Global Arithmetic Tools in Linear Algebra and Modules. Covered placed tensors, simultaneous adelic comparison and first-order loss with references to the preprint.
- Compared two matrices with the same determinant, recovered Smith factors from exact local values and worked out two tensors on a triangle. Connected the page to R426, R469, Tensor Product, Finitely Generated Modules and Valuations and Places.
- Checked the cited PDF pages, 3,002 exponent lists and all eight entries of the transformed group tensor. Verified links, formulas, study metadata and the exercise query. Removed the temporary source PDF and rendered pages in memory.
