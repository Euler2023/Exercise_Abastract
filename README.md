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

### 2026-12-15 (Borel Subgroups and Complete Flags)

- Proved the equivalence of maximal connected solvable subgroups, complete flag stabilizers, and conjugates of the invertible upper triangular group over algebraically closed fields of arbitrary characteristic. The note includes a proof of Lie–Kolchin and a disconnected counterexample.
- Flagged the missing unit diagonal condition in the unipotence criterion on Getz–Hahn p. 14. Checked the invariant subspaces under elementary shears in dimensions 2 through 4 over the fields of two and three elements. Removed the temporary source render and confirmed its absence.

### 2026-12-15 (Borel Subgroups and Rep20)

- Added `Borel Subgroups` to the Lie Theory section of the Representation Theory hub. The note compares the definitions in Lang, Serre, and Getz–Hahn, then uses the action on lines to explain the positive real component, conjugacy classes, and one-parameter groups in Artin's Exercise 5.6.
- Linked Rep20, Rep21, and LA411 to the concept and explained the title of Rep20. Exercise statements and study status are unchanged.
- Checked the original pages in all four books and verified the matrix identities with SymPy. Removed the seven temporary page renders and confirmed that none remain.

### 2026-12-13 (Weekly Review Deck 2026-12-07 to 12-13)

- Added: `Attachments/daily-exercise-weekly-review-2026-12-07-to-12-13.tex/.pdf` — a 72-page self-contained 16:9 Beamer deck covering all 42 unique exercises from the seven daily lists of 2026-12-07 to 12-13 (Random Review 21: LA82, LA75, LA120, LA98, LA153, LA155, G194, R35, LA92, LA87, R36, LA114, LA187, LA144, LA139, LA115, LA83, LA302, LA297, LA117, LA180; Systematic Progress 21: LA6–LA8 finishing Artin Ch. 9 §1, LA282–LA284 (§2), G130, LA285–LA287 and LA290–LA291 (§3–§4), LA288–LA289, G131–G133 and Rep13–Rep14 (§4), Rep15–Rep16 (§5)). Every exercise gets its exact English statement with printed/PDF locators, a one-line strategy, a step-by-step derivation with displayed intermediate equations, and a concrete verification or counterexample; plus cover, seven-day overview, two 21-row quick-reference tables, five method cards, a pitfall/boundary page, a ten-question self-test, and per-exercise PDF bookmarks (8 top-level entries, 64 level-2 bookmarks). The R36 frame carries an inline TikZ sketch of the nodal cubic `y²=x³+x²`; no external image asset is needed, so the `.tex` rebuilds on its own.
- Clarified: The deck is a derived snapshot. The seven generated lists were re-read at 2026-12-13 10:37 and are cited by date; no exercise note, frontmatter, `status`, daily-list managed block, Exercise Manager state, Base, or Canvas was modified. Random Review and Systematic Progress are presented as separate sections (二 and 三), each ordered by day; the per-day queue order is preserved in the overview table.
- Corrected visibly (notes unchanged): LA8(a) is printed as "operates transitively on ℝ^{2n}", which is false for a linear action (0 is fixed); the deck keeps the printed wording and adds the corrected target ℝ^{2n} ∖ {0}. LA284(b) prints "a map form the unit sphere" (for "from"); the word is preserved and flagged. Rep14's bilinear form has signature (1,3) under Artin's positive/negative convention, not the printed (3,1); the deck keeps the printed claim and uses the negative form, which has type (3,1) and the same preserving group. G133's uniqueness claim fails not only at B=I but also at the half-turn B=π (then Be₁=−e₁ is fixed by all of H₁, giving a whole circle of decompositions); the deck preserves the printed sentence and adds the correction and an explicit counterexample. LA117's statement silently assumes char F≠2; the deck records that hypothesis and gives the char-2 counterexample. Rep16's note calls the image periodic iff the two frequencies are "rationally commensurable"; the deck states the exact integer-multiple criterion and the dense-torus case. LA297's note contains two literal `qquad` typos in its displayed orbit lists (bypassed in the deck) and asserts the row-space criterion without the rank-one argument (supplied). LA283's note compares the two parametrizations only through a reflection of the target circle; the deck proves the sharper identity d=σ∘m with the Möbius reparametrization m(λ)=1/λ. Smaller completions: LA115 adds the exact kernel (the centralizer of B), LA144 the b=0 boundary, LA114 the missing a=−det T, b=tr T step, G131 the rotation angle 2θ, G132 the special classes α=0,π, and LA302 the golden-ratio derivation from equal edge lengths. My own drafting hint that det A=4 for LA75 was wrong; the deck uses the correct det A=3 (only F₃ degenerate).
- Verified: Independent NumPy checks by the lead (101 assertions, all passing): LA75 (four fields), LA82/LA83, LA87, LA92, LA98, LA114, LA120, LA153, LA155, LA187, LA139, LA144, LA117, LA180, LA282–LA284, LA285–LA287, LA302 (φ, 30 edges, degree 5), LA6–LA8, LA288–LA291, LA297, G130–G133, R35, Rep14, Rep16, G194 (8 Burnside orbits). The seven fragment authors additionally verified their own exercises (e.g. 2000 random quaternion products, 300 random symplectic matrices, explicit exponential matrices). Built with xelatex (three passes): zero errors, zero Overfull/Underfull boxes, zero missing characters, no undefined references, and no "??" in the 59,028 extracted characters; 72 pages at 453.54 × 255.12 pt with UTF-8 PDF title/subject/author. All 72 pages were rendered and inspected (twelve 6-up contact sheets plus targeted 150/200 dpi pages covering the cover, overview, both quick tables, the R36 sketch, the method cards, pitfalls and self-test); the delivered `.tex` was recompiled separately from a clean scratch directory to 72 pages with the same zero-warning log.
- Cleanup: All task-owned scratch work (fragments, build directories, verification scripts, page renders) lived in the system temp path `%TEMP%\dsh-weekly-2026-12-07-to-12-13`, which was removed after the delivered files were verified; the path is confirmed absent and no temporary artifact remains in the vault. No superseded artifact was removed.
