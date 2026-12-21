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

### 2026-12-21 (Weekly Review Deck 2026-12-14 to 12-20)

- Added: `Attachments/daily-exercise-weekly-review-2026-12-14-to-12-20.tex/.pdf` — an 86-page self-contained 16:9 Beamer deck covering all 42 unique exercises from the seven daily lists of 2026-12-14 to 12-20 (Random Review 21: LA157, LA78, R34, LA137, LA100, LA110, LA146, R33, LA122, LA135, LA186, LA150, LA152, G106, LA127, G156, LA185, G184, LA96, LA189, LA76; Systematic Progress 21: Rep17, Rep18, Rep19, Rep20, Rep21, Rep22, Rep26, Rep27, Rep28, Rep29, Rep30, Rep31, Rep32, Rep33, Rep34, Rep35, LA292, Rep36, Rep37, Rep38, Rep39). Every exercise gets its exact printed English statement with printed/PDF locators, a one-line strategy, a step-by-step derivation with displayed intermediate equations, and a concrete verification or counterexample; plus cover, seven-day overview, two 21-row quick-reference tables, five method cards, a three-page pitfall/source-audit section, a ten-question self-test, and per-exercise PDF bookmarks (86 pages; 8 top-level and 77 level-2 bookmarks, 85 total). Rep17 and Rep19 carry inline TikZ sketches; no external image asset is needed, so the `.tex` rebuilds on its own.
- Clarified: The deck is a derived snapshot. The seven generated lists were re-read at 2026-12-21 13:13 and are cited by date; the 12-16 through 12-20 lists had been backfilled through Exercise Manager before this final read. No exercise note, frontmatter, `status`, daily-list managed block, Exercise Manager state, Base, or Canvas was modified. Random Review and Systematic Progress are presented as separate sections (二 and 三), each ordered by day; the per-day queue order is preserved in the overview table. The scheduled range remains 2026-12-14 to 12-20 even though the lists were completed and snapshotted on 12-21.
- Corrected visibly (notes unchanged): The printed Artin wording was checked for all 42 statements; the daily-list/note statements are condensed paraphrases in many places (for example LA157, LA78, R34, LA96, LA100, LA122, LA127, LA135, LA137, LA146, LA150, LA189, G106, G156, G184, Rep19, Rep31, Rep39) and were re-transcribed from the book in every 题面. Printed source issues: LA157 M.4 prints “one may or may not able” (missing “be”) and is here preserved with a visible correction; LA100 M.2 prints the final term as `c_0` without `I`, preserved with the matrix-polynomial reading `c_0I`; LA122 Ex. 4.7 equates eigenvectors with equal slopes without the needed `x_1\ne0`, `y_1\ne0` qualifications, so the deck preserves the printed wording and adds counterexamples plus the vertical-line and zero-eigenvalue cases; Rep30 Ex. 6.6(c) prints `O_2\to O_2` (both positions) although the adjoint action naturally gives `O_2\to O_L\cong\{\pm1\}`, `P\mapsto\det P`; the deck keeps the printed statement, flags the source issue, and gives both the corrected target and the literal `O_2`-valued map `P\mapsto(\det P)I_2`. Note defects recorded in the deck/CHANGELOG: Rep30's note falsely claimed it had checked `O_L` in the book; Rep34's note omitted the parameter range for `diag(1,\lambda)` (losing `diag(1,0)`, and `I_2` if `\lambda=1` is excluded); LA122's note omitted the vertical eigendirection and zero-image boundary. No note was edited.
- Verified: The seven fragment authors' deterministic NumPy scripts passed 2,619 assertions in total (239 / 179 / 403 / 172 / 476 / 483 / 667 for 12-14 through 12-20), and the lead's independent cross-check passed 245 of 245 assertions across all 42 exercises (matrix exponentials and conjugacy, finite-field powers/orders, characteristic polynomials, Jordan/Newton/Cayley–Hamilton, Jacobi and Lie-algebra dimensions, S3 actions and cube rotations, finite-rank integral operators, Hermitian exponentials/polar decomposition). The lead re-ran all seven writer scripts and the cross-check. Built with xelatex (three clean passes): zero errors, zero Overfull/Underfull boxes, zero missing characters, no undefined references/citations, no LaTeX/package warnings, and no `??` in the 138,311 extracted characters; 86 pages at 453.54 × 255.12 pt with UTF-8 PDF title/subject/author. All 86 pages were rendered and inspected in fifteen 6-up contact sheets, with targeted 160 dpi inspection of the cover, overview, dense derivations, both quick tables, method cards, pitfall/source-audit pages and self-test; the changed pages were re-rendered and rechecked. The delivered `.tex` was recompiled separately in a brand-new clean scratch directory to 86 pages with the same zero-warning log.
- Cleanup: All task-owned scratch work (fragments, verification scripts, page renders, build directories, extracted text and console logs) lived in `%TEMP%\dsh-weekly-2026-12-14-to-12-20`, which was removed after the delivered files were verified; the path is confirmed absent and no temporary artifact remains in the vault. No superseded artifact was removed.

### 2026-12-15 (Borel Subgroups and Complete Flags)

- Proved the equivalence of maximal connected solvable subgroups, complete flag stabilizers, and conjugates of the invertible upper triangular group over algebraically closed fields of arbitrary characteristic. The note includes a proof of Lie–Kolchin and a disconnected counterexample.
- Flagged the missing unit diagonal condition in the unipotence criterion on Getz–Hahn p. 14. Checked the invariant subspaces under elementary shears in dimensions 2 through 4 over the fields of two and three elements. Removed the temporary source render and confirmed its absence.

### 2026-12-15 (Borel Subgroups and Rep20)

- Added `Borel Subgroups` to the Lie Theory section of the Representation Theory hub. The note compares the definitions in Lang, Serre, and Getz–Hahn, then uses the action on lines to explain the positive real component, conjugacy classes, and one-parameter groups in Artin's Exercise 5.6.
- Linked Rep20, Rep21, and LA411 to the concept and explained the title of Rep20. Exercise statements and study status are unchanged.
- Checked the original pages in all four books and verified the matrix identities with SymPy. Removed the seven temporary page renders and confirmed that none remain.
