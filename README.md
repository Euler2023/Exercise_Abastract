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
2. Start at `00 - Home/Index.md`
3. Follow the study roadmap or explore by topic
4. Use the Exercise Tracker to monitor progress

## Exercise Format

Each exercise includes:
- Problem statement in callout format
- Progressive hints (collapsed by default)
- Full solution (collapsed by default)
- Related concepts and notes
- YAML frontmatter for tracking (status, difficulty, topic, source)

---

## Changelog

[Full change history](CHANGELOG.md)

### 2026-11-29 (Weekly Review Deck 2026-11-23 to 11-29)

- Added: `Attachments/daily-exercise-weekly-review-2026-11-23-to-29.tex/.pdf` — a ~36-page self-contained Beamer deck covering all 42 unique exercises from the seven daily lists of 2026-11-23 to 11-29 (Random Review 21; Systematic LA244–LA258 finishing Artin Ch. 8 §6, plus LA11–LA16 covering §7 quadrics and §8 skew forms). Every exercise gets its exact statement with printed/PDF locators, a one-line strategy, a step-by-step derivation, and a concrete verification or counterexample; plus overview, quick-reference tables, method cards, pitfall notes, a self-test, and per-exercise PDF bookmarks. LA249's stray printed "5." artifact is recorded, not silently removed.
- Verified: All seven lists re-read before authoring; no note, status, list content, or plugin state touched (pre-existing [x] marks on LA250/LA252 are user actions, reported only). Computational claims re-checked with NumPy (30 checks, all passing; three initial FAILs were script errors — noncommuting B, shift direction, sign of the center equation — not note errors). xelatex 3+ passes: zero errors/Overfull/Underfull/missing characters, no undefined references or `??`; content presence checked programmatically. Visual page inspection was not possible (model lacks image input); a quick visual skim is recommended.
- Cleanup: Scratch files lived only in the system temp directory and were removed; temp path confirmed absent.

### 2026-11-27 (Gram Determinants)

- Added a linear algebra concept note on Gram matrices and determinants, including the independence criterion, the Gram-Schmidt product, volume and distance formulas, the sum of squared minors, and the induced exterior-power norm.
- Linked the note from the topic hub, Determinants, Inner Product Spaces, and six existing exercises. The concept page uses Dataview to list linked exercises.
- Verified original page images for Artin's Hermitian form conventions and Gram-Schmidt construction, Neukirch's volume and exterior-power formulas, and Hall's definition and rank-two computation. Recorded their printed and physical page anchors and identified the independent derivations. Confirmed the task-owned textbook renders and preview scratch path were absent.

### 2026-11-25 (Hall Chapter 3 Exercise Archive)

- Archived all 22 numbered exercises in Hall §3.9 as LA679–LA691, Rep168–Rep175, and G380. Each English note preserves the original problem and printed hint, gives progressive hints and a complete independent proof, and includes matching readable and S10 source locators. All learning statuses are `not-started`.
- Rechecked printed pp. 73–75 / PDF pp. 85–87 and the Chapter 4 boundary at 200 dpi. The one-to-one audit found zero missing, duplicate, unexpected, or unparsed Chapter 3 mappings. Whole-book coverage is 51/170. The next target is Chapter 4, §4.9, Exercises 1–14.
- Clarified Hall's lower-central-series terminology and the wording of the printed hint to Exercise 15. Expanded the existing Lie Algebras and Matrix Logarithms concepts with the series, complexification, and the local subgroup logarithm. Linked the latter to the orthogonal complement used in Hall's proof.
- Completed non-author proof review, exact symbolic checks, and metadata, provenance, Wikilink, MathJax, and study-tracker validation. Removed task-owned page renders and confirmed their scratch paths are absent.
