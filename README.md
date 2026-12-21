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
- **Concept Template** - Definitions, examples, and related concepts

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

### 2026-12-21 (Modular forms in Artin and Lang)

- Used Exercise Manager keyword and related-file searches, local BGE-M3 retrieval and a source-filtered Markdown review. Added modular applications to 86 exercises (57 Artin, 29 Lang), including F61. Linked definitions in the text and added or completed 166 reciprocal exercise pairs. Concept pages retain dynamic exercise lists.
- Explained the elliptic invariant, discriminant normalizations, cusp and generator changes in F61. Corrected the normalization and elliptic orders in Modular Functions. Added the Legendre parameter and complex multiplication to j-Invariant.
- Restated cited material, flagged the printed exponent in Lang IV.27(d) and clarified the source references in R156 and LA255. Completed the normal-subgroup argument in G135, corrected the denominator degree in Gal13 and repaired math formatting in four solutions and Fixed Fields.
- Checked selected original pages, exact rational identities, group and theta counts, links, formulas and archive queries. Sources and learning statuses are unchanged, including the existing nonstandard status in LA250 and LA252. Page rendering and validation ran in memory and left no temporary files.

### 2026-12-21 (F61 and the modular function field)

- Added a level-one application to F61 and linked MF7 and MF42. The example distinguishes the modular action on the upper half-plane from changes of the generator on the quotient and explains how the Laurent expansion fixes the coordinate.
- Checked Artin M.6 and Diamond–Shurman §3.2 on rendered pages. The problem, proof, classification and study status are unchanged. All page checks ran in memory and left no temporary files.

### 2026-12-21 (Exercise retrieval, solution templates and corrections)

- Documented vault-root Exercise Manager keyword, local BGE-M3 and related-file searches in AGENTS.md and CLAUDE.md. Updated the exercise template and the Artin/Lang skill with source checks, restatements of cited passages, independent proof review and annotated cross-links. The project rules also cover concept backlinks and shared DataviewJS progress.
- Checked all 2,355 exercise notes and updated 2,337. Every collapsed solution now has an Approach and a Proof. Filled 28 missing Notes sections and organized 556 verified exercise links in 364 notes. Preserved all source fields and study statuses, including the two legacy `done` values in LA250 and LA252.
- Completed MF11 from Sorensen and corrected specific errors found during the template pass. These include the identity convention in G102, the Sylow count in G225, the missing square in G238, the two proofs in G253, the prime over two in R175, the quartic arguments in Gal17, Gal37 and Gal42, and the roots-of-unity proof in Gal126. Repaired notation and calculations in early representation, modular-form and arithmetic-geometry exercises. Only selected solutions received a fresh mathematical and source review.
- Tested all three search modes, validated the skill and its 15 source hashes, and checked exercise structure, links, math delimiters and selected computations. README and Index both returned 2,304/2,409. Removed the temporary strategy files and verified cleanup. Source page inspections ran in memory.
