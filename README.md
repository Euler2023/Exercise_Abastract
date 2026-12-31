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

### 2026-12-31 (Weekly Review Deck restyled in Saiku ivory visual language)

- Updated: Replaced `Attachments/daily-exercise-weekly-review-2026-12-21-to-12-27.tex/.pdf` in place with a Saiku-ivory restyle. This supersedes the initial house-style 123-page build; that initial build was untracked and is not retained in Git. The frozen snapshot, all 40 exercises, every printed statement, derivation, verification, table, bookmark and missing-date notice are unchanged; 123 pages and the 8 level-1 + 110 level-2 (118) bookmarks remain.
- Clarified: The public CTAN Saiku 0.1.0 theme requires LuaLaTeX and newer LaTeX3 support than this installation's TeX Live 2023 provides (and depends on packages not present there). No TeX distribution, package or font environment was changed and the Saiku package itself is not loaded. The look is independently reimplemented with the existing `ctexbeamer`/XeLaTeX stack: the ivory palette (`#FAF9F5` paper, `#141413` ink, `#F5F4ED` cards, `#D97757`/`#B3583A` clay accents, `#DEDCD1` rules), Source Han Serif/Sans text roles, compact ruled heading with a tiny eyebrow, right-only monospace page numbers, three soft rounded tcolorbox card styles, and a pastel cactus cover with an original stacked-card motif. The 122 exercise/content frame titles were split into a compact eyebrow and serif headline; body math was copied byte-for-byte.
- Verified: Three `xelatex` passes: zero errors, zero Overfull/Underfull boxes, zero Missing character, zero undefined references, zero LaTeX/package warnings. PDF: 123 pages at 453.54 × 255.12 pt, title/subject/author set, `pdftotext -layout` yields 172,768 characters with zero `??`. All 123 pages were rendered at 130 dpi in 21 six-up contact sheets and inspected; targeted pages were re-inspected at 200 dpi, including the cover, overview, representative derivation, G135, G140, LA294, Rep41, LA295, quick tables, method cards, pitfalls and self-test. A brand-new clean-directory rebuild of the delivered `.tex` produced the same 123 pages, zero warnings and identical extracted-text hash.
- Cleanup: Task-owned temporary material lived only under `%TEMP%\dsh-saiku-restyle-2026-12-31` and `%TEMP%\dsh-saiku-clean-rebuild-final-20261231`; both paths were removed and confirmed absent. No temporary artifact remains in the vault.

### 2026-12-27 (Weekly Review Deck 2026-12-21 to 12-27, 40/42 snapshot)

- Added: `Attachments/daily-exercise-weekly-review-2026-12-21-to-12-27.tex/.pdf` — a 123-page self-contained 16:9 `ctexbeamer` snapshot of the seven generated lists for 2026-12-21 to 12-27. The week has 40 distinct exercises: Random Review 19 (LA128, G112, LA142, LA119, LA89, LA99, LA116, LA169, LA103, LA121, LA102, LA101, F30, LA184, F31, LA138, LA111, LA160, LA182) and Systematic Progress 21 (Rep23, Rep24, Rep25, Rep40, G134, G135, G138, G139, G140, G136, G137, LA293, LA294, Rep42, G143, G141, G142, Rep41, G144, G145, LA295). **The 2026-12-27 Random Review list has only LA182 and is missing 2 entries**: the specification is 42 (21+21), the snapshot has 40 unique entries. The six other lists are complete 3+3. The user confirmed 「照出」 after the list remained 1+3; the missing date is highlighted on the cover, both overview frames, quick table and pitfalls. Every exercise has its original printed English statement, printed/PDF locator, a one-line strategy, a stepwise derivation with displayed intermediate equations, and a concrete verification/counterexample. The deck also has four quick-reference tables, two method-card frames (five methods plus verification scope), three pitfall/source-audit frames and a ten-question self-test. Its PDF outline has 8 level-1 and 110 level-2 bookmarks (118 total); all 40 exercises and every split frame have bookmarks.
- Clarified: The deck is a derived snapshot, re-read before writing at **2026-12-27 14:46 Asia/Shanghai (UTC+8)**. The seven list files retained the same SHA-256 prefixes through delivery; their counts are 3+3 for 12-21 through 12-26 and 1+3 for 12-27. No exercise note, frontmatter, `status`, daily-list managed block, Exercise Manager state, Base or Canvas was modified. Missing entries are recorded as a list fact, not as proof that the pool is exhausted.
- Corrected visibly (notes unchanged): All 40 statements were re-transcribed from the rendered Artin *Algebra* 2e pages rather than from condensed vault paraphrases. Book issues preserved with visible warnings: LA121 Ex. 4.6 prints `p(x)=a_0+a_1+\cdots+a_nx^n`, missing `x` after `a_1`; Rep41 Ex. 8.10(a) prints the duplicated “Let $V$ be the space $V$”. Vault transcription defect: the daily list and note for **LA160 Ex. M.7** record conditions (3),(4) as `W_r\cap K_r=\{0\}` and `W_r+K_r=V`; the book (printed p. 131, PDF p. 143) prints `W_r\cap K_1=\{0\}` and `W_1+K_r=V`. The deck follows the book and proves `(1)\Leftrightarrow(3)`, `(2)\Leftrightarrow(4)` in general, all four equivalent in finite dimension, and independence of the two pairs in infinite dimension via right/left shifts. Notes and managed lists were not edited.
- Verified: Four deterministic fragment scripts re-run by the lead passed **2,688 + 442 + 335 + 290 = 3,755** assertions across all 40 exercises (Random A 2,688; Random B 442; Systematic A 335; Systematic B 290). An independent lead cross-check passed **2,330/2,330** further assertions (discriminants, determinant fibres, finite-field matrix groups/class sizes, $O_n(\mathbb Z)$ counts, derivative powers, superoperators, quaternion arithmetic and Cayley-transform identities; combined **6,085**). Final `xelatex` three passes: zero errors, zero Overfull/Underfull boxes, zero Missing character, zero undefined references and zero LaTeX/package warnings; `pdftotext` extracted 180,616 characters with zero `??`; 123 pages at 453.54 × 255.12 pt with PDF title/subject/author set. All 123 pages were rendered and inspected in 21 six-up contact sheets, plus targeted 200 dpi inspection of the cover, overview, LA160, G135, G140, LA294, Rep41, LA295, quick tables, method cards, pitfalls and self-test; changed pages were re-rendered. A brand-new clean-directory rebuild of the delivered `.tex` produced 123 pages with zero warnings and the same extracted-text hash.
- Cleanup: All task-owned scratch work (fragments, verification scripts/logs, page renders, build intermediates and clean rebuild) lived under `%TEMP%\dsh-weekly-2026-12-21-to-12-27` and `%TEMP%\dsh-weekly-clean-rebuild-final-20261227`; both paths were removed and confirmed absent. No temporary artifact remains in the vault, and no superseded artifact was removed.

### 2026-12-26 (Hardy IX, sums of squares and Goldbach partitions)

- Added Additive Representation Functions and Convolution and Goldbach Partitions, with a study order in the Modular Forms Hub. Added four original problems MF112–MF115 with source pages, adaptation credits, progressive hints, proofs and reciprocal links to MF21 and companion exercises. They use `adaptation_refs` and remain `not-started`. Restored the Diamond–Shurman statements and printed hints in MF87 and MF94 and added a four-square lower bound in MF94(d).
- Expanded the theta, partition and discriminant notes. Proved Ramanujan's twenty-four-square formula by a weight-twelve coefficient comparison at level four and separated the exact prime counts from the Hardy–Littlewood conjecture. Flagged Hardy's misprints on pp. 135, 142, 144 and 155. Corrected the square-lattice normalization, the integer-matrix restriction of the Fifteen Theorem and the weight-24 cusp basis. Added links to the convolution and Chinese remainder arguments.
- Checked the two-, four-, eight- and twenty-four-square formulas through 500, both prime partition recurrences through 120, and 1,000 finite local counts. The sieve found 905 unordered pairs for 30030. Checked metadata, links, headings, study filters and MathML conversion. Page renders and checks ran in memory. No temporary files remain.
