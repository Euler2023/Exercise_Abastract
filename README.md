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

**Archive details** · [Artin](00%20-%20Home/Artin%20Exercise%20Archive.md#chapter-scope-notes) · [Lang](00%20-%20Home/Lang%20Algebra%20Exercise%20Archive.md#chapter-scope-notes) · [Neukirch](00%20-%20Home/Neukirch%20Algebraic%20Number%20Theory%20Exercise%20Archive.md#chapter-scope-notes) · [Diamond & Shurman](00%20-%20Home/Diamond-Shurman%20Modular%20Forms%20Exercise%20Archive.md) · [Hall](00%20-%20Home/Hall%20Lie%20Groups%20Exercise%20Archive.md#chapter-completion-records) · [Kac](00%20-%20Home/Kac%20Infinite-Dimensional%20Lie%20Algebras%20Exercise%20Archive.md#chapter-coverage)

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

### 2026-12-26 (Hardy IX, sums of squares and Goldbach partitions)

- Added Additive Representation Functions and Convolution and Goldbach Partitions, with a study order in the Modular Forms Hub. Added four original problems MF112–MF115 with source pages, adaptation credits, progressive hints, proofs and reciprocal links to MF21 and companion exercises. They use `adaptation_refs` and remain `not-started`. Restored the Diamond–Shurman statements and printed hints in MF87 and MF94 and added a four-square lower bound in MF94(d).
- Expanded the theta, partition and discriminant notes. Proved Ramanujan's twenty-four-square formula by a weight-twelve coefficient comparison at level four and separated the exact prime counts from the Hardy–Littlewood conjecture. Flagged Hardy's misprints on pp. 135, 142, 144 and 155. Corrected the square-lattice normalization, the integer-matrix restriction of the Fifteen Theorem and the weight-24 cusp basis. Added links to the convolution and Chinese remainder arguments.
- Checked the two-, four-, eight- and twenty-four-square formulas through 500, both prime partition recurrences through 120, and 1,000 finite local counts. The sieve found 905 unordered pairs for 30030. Checked metadata, links, headings, study filters and MathML conversion. Page renders and checks ran in memory. No temporary files remain.

### 2026-12-26 (Rogers–Ramanujan study order)

- Linked the proof of the Rogers–Ramanujan identities directly to the MF111 solution and linked back to the cosine proof from MF111. Added a six-exercise reading order to the concept page and Modular Forms Hub, with a shorter route from MF110 to MF111. Kept the live exercise queries and study statuses. Checked links and headings in memory. No temporary files remain.

### 2026-12-26 (Hardy, Jacobi products and partitions)

- Added Jacobi Triple Product and Rogers-Ramanujan Identities. Expanded Theta Functions and Partition Function using Hardy's *Ramanujan* (1940), Lectures VI, VII and XII §12.2. The notes separate Hardy's proofs from independent arguments and flag the harmonic in (6.13.4), the doubled initial term in §7.8 and the shifted recurrence on printed p. 130.
- Added four original, multi-part problems MF108–MF111 with adaptation credits, local PDF links, hints and independent solutions. Linked all four to Rep9 and Rep10 in both directions, clarified the character in MF10 and added a filtered view to the Modular Forms Hub. The new problems remain `not-started`. They use `adaptation_refs` because they have no printed exercise numbers or registered sampler source.
- Checked the finite product for sizes 1–14 and compared the triple product, Gauss and Jacobi specializations and both Rogers–Ramanujan identities through degree 120. Two partition recurrences agree through 1000. Checked metadata, headings, backlinks, tracker filters and MathML conversion. Page images and checks ran in memory with no scratch files left behind.
