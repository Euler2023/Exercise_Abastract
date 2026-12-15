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

### 2026-12-06 (Weekly Review Deck 2026-11-30 to 12-06)

- Added: `Attachments/daily-exercise-weekly-review-2026-11-30-to-12-06.tex/.pdf` — a 72-page self-contained 16:9 Beamer deck covering all 42 unique exercises from the seven daily lists of 2026-11-30 to 12-06 (Random Review 21: LA164, LA125, LA194, LA171, G164, LA84, LA86, LA301, G115, LA190, G179, LA113, LA166, LA108, LA73, LA156, LA123, G188, LA104, LA159, LA130; Systematic Progress 21: LA17, LA18, LA267, LA268–LA276, LA277–LA281, LA2–LA5, finishing Artin Ch. 8 §8 and M.1–M.15 and entering Ch. 9 §1). Every exercise gets its exact English statement with printed/PDF locators, a one-line strategy, a step-by-step derivation with displayed intermediate equations, and a concrete verification or counterexample; plus a cover, a seven-day overview, two 21-row quick-reference tables, five method cards, a pitfall/boundary page, a ten-question self-test, and per-exercise PDF bookmarks (8 top-level entries, 65 level-2 bookmarks, no dangling targets). The LA267 frame embeds the verified `Attachments/artin-algebra-2e-ch08-m1-symmetric-matrix-orbits.png` cone diagram with a relative `\graphicspath`, so the `.tex` compiles from the vault root or from `Attachments/`.
- Clarified: The deck is a derived snapshot. The seven generated lists were re-read at 2026-12-06 23:17 and are cited by date; no exercise note, frontmatter, `status`, daily-list managed block, Exercise Manager state, Base, or Canvas was modified. Random Review and Systematic Progress are presented as separate sections (二 and 三), each ordered by day; the per-day queue order is preserved in the overview table.
- Corrected visibly (notes unchanged): LA278(a) is printed as "complex eigenvalue", which is false for the real eigenvalues ±1; the deck states the corrected hypothesis "nonreal" in red (the note already flags this source issue). LA156's note records 5.302773 as the step-12 power ratio; integer iteration gives r12 = 5.302768 and r13 = 5.302773, so only the step label is off (final 5.303 unchanged). LA18's note defines the Pfaffian sign by the number of pairs with i > j, which yields the wrong 4×4 pattern (+a12a34 + a13a24 + a14a23); the deck uses crossing parity and obtains Pf = 6 − 10 + 12 = 8, det = 64 = 8². LA18(a)'s normalization step is tightened: for a unit eigenvector z = u + iw one gets ‖u‖ = ‖w‖ but only 1/√2, so z must be rescaled before (u, w) is orthonormal. LA17's Cayley parameterization is signed: for S = ((0, −t), (t, 0)) the transform is a rotation by −2 arctan t, so the "+tan(θ/2)" reading needs S = ((0, t), (−t, 0)). LA164's draft remark "det A = 1 excludes −1" is false at θ = π; the deck uses the Euler-axis argument instead. G115(a)'s note omits the δ = α subcase, and G115(c) notes that "cyclic" and "dense" are not mutually exclusive (⟨π(1)⟩ is infinite cyclic and dense). LA113(b) records that "trace zero" is sufficient but not necessary; the characterization is "not a nonzero scalar matrix". Cosmetic note defects bypassed in the deck: literal `qquad` in G179, `quad` in LA301, and malformed matrix backslashes in LA273. Several errors in the lead's own drafting brief were caught and corrected by the fragment authors during verification: LA272's second displayed chain is valid (the error is cancelling XᵀX); the Lorentz boost must have cosh t on both diagonal entries; the first three columns of a Lorentz matrix are not Euclidean orthonormal; the pairwise-obtuse bound needs the augmented-vector argument; and O₁,₁ ≅ ℝ ⋊ (ℤ/2)² rather than the reverse semidirect product.
- Verified: Independent NumPy/SymPy re-checks by the lead (50 assertions, all passing): LA125, LA73 (p = 5, 7, 11, 17), LA164, LA156 (r12/r13 and the 3-decimal value), LA18 (n = 2, 4, 6 random integer skew matrices), LA17, LA271, LA276 (n = 3–8, including the Gauss-sum multiplicity table), LA301 (all 48 matrices, kernel order 2, image S4), LA190, LA277, LA278, LA280, LA281, LA274, LA5 (four components), LA4, LA108, LA113. The seven fragment authors additionally ran their own checks on the remaining exercises. Built with xelatex (three passes): zero errors, zero Overfull/Underfull boxes, zero missing characters, no undefined references, and no "??" in the 63,009 extracted characters; 72 pages at 453.54 × 255.12 pt with UTF-8 PDF title/subject/author. All 72 pages were rendered and inspected (twelve 6-up contact sheets plus targeted 150/220 dpi pages covering the cover, overview, both quick tables, the LA267 figure frame, the LA156 and LA5 bottom margins, the method cards, pitfalls and self-test); the delivered `.tex` was recompiled separately from a clean scratch directory to 72 pages with the same zero-warning log.
- Cleanup: All task-owned scratch work (fragments, build directories, verification scripts, page renders) lived in the system temp path `%TEMP%\dsh-weekly-2026-11-30-to-12-06`, which was removed after the delivered files were verified; the path is confirmed absent and no temporary artifact remains in the vault. No superseded artifact was removed.
