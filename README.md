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

### 2026-12-26 (Hall, concept review)

- Reviewed 64 existing concept notes linked from all 170 Hall exercises. Added Connected Lie Subgroups and Integration of Homomorphisms, Covering Maps and Fundamental Groups, and Weyl Groups and Weyl Chambers. Linked them from the Hall archive and Representation Theory hub. Added 132 prerequisite links in 90 exercise notes. All other exercise text and metadata are unchanged. Corrected the topic of Characters and Representation Theory and supplied three missing concept statuses as `not-started`.
- Corrected the kernel of the adjoint representation for disconnected groups, the extension of eigenspace automorphisms to commuting matrices, low-rank exceptions and the Jacobi and Euler product conventions. Expanded the PBW, Verma module, Haar averaging and matrix coefficient arguments. Recorded source issues including the swapped weights in Hall §6.5, the pairing in (7.8) and the indices following (8.8). The notes distinguish checked passages, independent proofs and imported results.
- Preserved all 821 existing concept headings. Checked 277 reciprocal pairs within the 67 pages. Extended their Dataview queries to include heading links. The installed query engine ran offline on Markdown-derived rows and recovered all 713 distinct Hall exercise–concept pairs, including 238 requiring the heading fallback, and 3,305 pairs across 2,461 exercises. Rechecked the source ledger, study filter, metadata, links and formulas. Exact tests included finite matrix groups, Weyl orbits and product coefficients through degree 24. No affected historical deck was identified. Page renders and tests ran in memory and left no temporary files.

### 2026-12-26 (Hall, full-book review)

- Reviewed all 170 statements, solutions and classifications against Hall’s second edition. Updated 62 exercise notes and recorded the findings in the Hall archive. Kept all original questions, source keys, filenames, topics and learning statuses. Matched the 11 page continuations, all 58 printed hint blocks and 13 figure crops. Moved 21 printed hints into separate collapsed callouts. Every exercise now has a verified related exercise, with 421 annotated links in all.
- Clarified the real symplectic criterion, the orientation of a rotation block, extension of local logarithm identities and the order of factors in the proof of Corollary 3.47. Separated vector and scalar notation in the Lorentz algebra and repaired the trace-form subscripts. Made nonzero and finite-dimensional hypotheses explicit in the direct-sum and Schur arguments. Checked the circle generator, positive-root indexing, lifting of exponentials and local inverse charts.
- Verified all 13 chapter rosters and both coverage scripts, with no missing, duplicate, unexpected or unparsed Hall keys. Rechecked the study filter, metadata, proof structure, links and formulas. Exact tests covered matrix identities, weight multiplicities, finite orders, dimension products, Weyl densities and closed alcoves. No historical review deck cited the affected exercises. Renders and tests ran in memory and left no temporary files.

### 2026-12-26 (Hall, Chapter 13)

- Archived all 15 exercises in §13.9 as LA716–LA722 and Rep244–Rep251. Kept the shared directions, both page continuations, printed hints and notes, and added independent proofs and 52 annotated exercise links. All 15 remain `not-started`. Matched all 170 Hall keys, sections and page ranges to the chapter tables, including 11 multi-page questions. Missing, duplicate, unexpected and unparsed mappings were all zero. The shared view reports 2,409/2,409 numbered exercises across all five books.
- Documented the trace-zero restriction, block indices, references after Example 13.19, lifted path and spin cover, ambient reflection space, right angles in the extended diagrams and the center criterion. Embedded four direct crops of Figures 13.3–13.5 and 13.8. Connected periods, coroots, alcoves and boundary stabilizers in Lie Groups and Root Systems.
- Checked the original pages, figure bounds, proofs, metadata, study filter, links, formulas and both coverage scripts. Exact checks included 31 classical coroot matrices and 18 rank-two grids for closed-alcove representatives. Preserved existing concept headings and study metadata. Removed the temporary audit notice. Renders and test scripts ran in memory with no temporary files left behind.
