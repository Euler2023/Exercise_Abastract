# CLAUDE.md - Project Guidelines

This is an Obsidian vault for Abstract Algebra exercises and related topics.

## Project Rules

### 1. Changelog Updates (REQUIRED)
**Every time you make changes to this project, prepend an entry to `CHANGELOG.md` and synchronize the Changelog section in `README.md`.**

`CHANGELOG.md` preserves the complete history, newest first. README must contain only the latest three entries, identical to the first three entries in `CHANGELOG.md`, plus a link to the full history. Never delete historical entries from `CHANGELOG.md` when trimming README.

README section format (followed by the latest three entries):
```markdown
## Changelog

[Full change history](CHANGELOG.md)

### [YYYY-MM-DD]
- Added: description of new content
- Updated: description of modifications
- Fixed: description of fixes
```

### 2. Significant Updates Detection

**When making significant changes, you MUST also update these files:**

#### What counts as a "significant update":
- Adding a new chapter/topic folder
- Adding 5+ concept files or exercises
- Restructuring existing folders
- Changing topic names or paths
- Adding major new features (e.g., new theorem, major concept)

#### Required updates for significant changes:

| Change Type | Update README.md | Update Canvas/ | Update Index.md |
|-------------|------------------|----------------|-----------------|
| New chapter | Topics + Structure sections | All 3 canvas files | Navigation table + dataview |
| New topic area | Topics section | Overview + Relationships | Navigation table |
| Major restructure | Structure section | All affected canvases | Navigation table |
| 5+ new concepts | - | Topic Relationships | - |

#### Canvas files to update (`Canvas/`):
1. **Abstract Algebra Overview.canvas** - Add new topic nodes, connect to existing topics
2. **Topic Relationships.canvas** - Add concept groups with internal hierarchy
3. **Study Roadmap.canvas** - Add to appropriate learning phase

#### README.md sections to update:
1. **Topics Covered** - Add new topic with brief description
2. **Structure** - Update folder tree if structure changes
3. **Changelog** - Add each dated entry to `CHANGELOG.md` and synchronize README's latest-three excerpt (required for ALL changes)

### 3. File Organization

```
exercise_abstract/
├── 00 - Home/           # Index, base files, trackers
├── 01 - Group Theory/   # Concepts/ and Exercises/
├── 02 - Ring Theory/    # Concepts/ and Exercises/
├── 03 - Field Theory/   # Concepts/ and Exercises/
├── 04 - Linear Algebra and Modules/  # Concepts/ and Exercises/
├── 05 - Galois Theory/  # Concepts/ and Exercises/
├── 06 - Representation Theory/  # Concepts/ and Exercises/
├── 07 - Modular Forms/  # Concepts/ and Exercises/
├── 08 - Arithmetic Geometry/  # Concepts/ and Exercises/
├── 09 - Set Theory and Foundations/  # Concepts/ and Exercises/
├── 10 - Daily Exercise Lists/  # Daily exercise list output folder (configurable in Exercise Manager)
├── Canvas/              # .canvas files for visual maps
├── Templates/           # Templater templates
└── Attachments/         # Images and files
```

### 4. Content Standards

#### Exercise Files
- Location: `[Topic]/Exercises/`
- Naming: `Exercise [CODE][NUM] - [Short Title].md`
- Required frontmatter:
  ```yaml
  title: "Exercise [CODE][NUM]: [Title]"
  topic: [topic-name]
  difficulty: beginner | intermediate | advanced
  status: not-started | in-progress | completed
  tags:
    - exercise
    - [topic-tag]
  source: "[Textbook/Source]"
  created: YYYY-MM-DD
  ```
- Follow `Templates/Exercise Template.md` and `AGENTS.md` §4. Use Problem Statement, Hints, Solution, Related Concepts, optional Related Exercises and Notes in that order.
- Restate referenced material near the question with printed and PDF pages. Separate printed hints from additional hints and distinguish copying errors from source defects. See `AGENTS.md` §6.
- Inside `> [!success]- Solution`, include `> ### Approach` and `> ### Proof` and quote every line. Keep proof scope, provenance, source corrections, and method names in the body or Notes. Keep the exact callout header.

#### Concept Files
- Location: `[Topic]/Concepts/`
- Follow `Templates/Concept Template.md` and `AGENTS.md` §§5–6. The frontmatter below shows the defaults for a new page. Preserve existing aliases, creation dates and study statuses when revising a page. Update source fields to reflect actual verification.
- Required frontmatter:
  ```yaml
  title: "Concept Name"
  topic: topic-name
  tags:
    - concept
    - definition
    - topic-name
  created: YYYY-MM-DD
  source:
  source_status: unverified
  status: not-started
  ```
- Keep the template's eight core sections in order for new pages and substantive rewrites. Use the optional long form in `Riemann Surfaces` and `Branch Points and Monodromy` when helpful. Start with a calculation, show where it fails and introduce more general methods by mathematical question.
- Under `Theorems`, give each main result a `> [!abstract]` statement with its hypotheses and conclusion. Preserve the textbook item type, original number, author, chapter and section. Cite printed and PDF pages nearby. Identify unnumbered results, independent deductions and exercises explicitly. Keep proofs or proof limits, examples and counterexamples with the result.
- Link existing definitions in context. Show companion page names in `Related Concepts` and check the return links. Keep `Exercises` as the template's Dataview query. Summarize sources and proof status at the end.

#### Hub Files
- One per topic folder: `[Topic] Hub.md`
- Include: Overview, concept links, dataview exercise queries, key theorems

### 5. Obsidian Syntax

#### Use These Features
- **Callouts**: `> [!info]`, `> [!abstract]`, `> [!example]`, `> [!tip]`, `> [!warning]`
- **Collapsible**: `> [!hint]-` (collapsed), `> [!success]-` (collapsed solutions)
- **LaTeX**: `$inline$` and `$$display$$`
- **Wikilinks**: `[[Note Name]]`, `[[Note Name|Display Text]]`
- **Dataview**: For dynamic queries in hub pages
- **Mermaid**: For diagrams in concept notes

#### Topic Tags
| Topic | Tag |
|-------|-----|
| Group Theory | `group-theory` |
| Ring Theory | `ring-theory` |
| Field Theory | `field-theory` |
| Linear Algebra & Modules | `linear-algebra`, `module-theory` |
| Galois Theory | `galois-theory` |
| Representation Theory | `representation-theory` |
| Modular Forms | `modular-forms` |
| Arithmetic Geometry | `arithmetic-geometry` |
| Set Theory and Foundations | `set-theory` |

### 6. Base Files (.base)

Base files use YAML format for Obsidian Bases. When creating/editing:
- Filters use expressions like `file.hasTag("exercise")`
- Formulas define computed properties
- Views can be `table`, `cards`, `list`, or `map`

### 7. Canvas Files (.canvas)

Canvas files use JSON format. When creating:
- Generate unique 16-character hex IDs for nodes/edges
- Use color presets "1"-"6" or hex colors
- Position nodes with reasonable spacing (50-100px apart)

### 8. Exercise Codes

| Topic | Code |
|-------|------|
| Group Theory | G |
| Ring Theory | R |
| Field Theory | F |
| Linear Algebra & Modules | M, LA |
| Galois Theory | Gal |
| Representation Theory | Rep |
| Modular Forms | MF |
| Arithmetic Geometry | AG |
| Set Theory and Foundations | ST |

### 9. When Adding New Topics

1. Create folder with `Concepts/` and `Exercises/` subfolders
2. Create `[Topic] Hub.md` with standard structure
3. Update `00 - Home/Index.md` navigation table
4. Update relevant Canvas files
5. Add topic to this guidelines file
6. **Update `CHANGELOG.md` and synchronize the latest three entries in `README.md`**

### 10. Exercise Manager and Derived Decks

- For archives and solution reviews, use Exercise Manager keyword search, local BGE-M3 semantic search and existing-note related search from the **vault root**. Follow `AGENTS.md` §8B for tested commands, scope and fallback. Verify candidates against the current notes and original source pages before linking or relying on a proof.
- Keep textbook progress in the shared DataviewJS view used by README and Index. Compare distinct source numbers with the book dashboard as described in `AGENTS.md` §§9–10.
- Daily lists in `10 - Daily Exercise Lists/` are generated by the Exercise Manager plugin. Do not hand-edit the managed blocks or `.obsidian/exercise-manager-daily-state.json`; use the plugin while Obsidian is running. Full rules: `AGENTS.md` §8A.
- Weekly/review decks are derived artifacts in `Attachments/`; follow `AGENTS.md` §12 (self-contained source, auto page references, zero Overfull/Underfull, rendered-page inspection).
- The plugin source is the junction `.obsidian/plugins/exercise_manager` → `E:\project\tools\exercise_manager`; do not modify it as part of ordinary vault work.

### 11. Temporary File Cleanup (REQUIRED)

- Delete temporary build files, logs, PDF page renders, image crops, extraction dumps, one-off scripts, and caches as soon as their last use ends, and no later than the final handoff.
- Work in the system temp directory or the vault's existing `tmp/`; never leave scratch output in topic folders, `Attachments/`, `00 - Home/`, the generated daily-list folder, or the repository root.
- Delete only paths the current task created (resolve and verify the absolute path first); keep durable deliverables only in their proper folders; confirm the scratch path is absent before handoff, record the cleanup in `CHANGELOG.md`, and report (do not hide) any leftover blocked by locks or permissions. Full rule: `AGENTS.md` §10 *Temporary files and prompt cleanup*.

## Quick Reference

### New Exercise Checklist
- [ ] Correct folder location
- [ ] Proper frontmatter with all required fields
- [ ] Problem in `> [!question]` callout
- [ ] Hints in collapsible `> [!hint]-` callouts
- [ ] Approach and complete Proof inside `> [!success]- Solution`, with no template prompts left
- [ ] Related concepts linked, verified exercises listed separately with reasons, and Notes filled in
- [ ] **`CHANGELOG.md` updated; README's latest three entries synchronized**

### New Concept Checklist
- [ ] Correct folder location
- [ ] Frontmatter and core sections match the Concept Template, with no empty scaffolding
- [ ] Definition in a `> [!info]` callout and a worked example in a callout, subsection or table
- [ ] Original item labels, page locators, hypotheses and proof status verified against the rendered edition
- [ ] Local and incoming heading links resolve, named companion pages link back, and the Dataview query matches exercise outlinks
- [ ] Hub includes the concept
- [ ] **`CHANGELOG.md` updated; README's latest three entries synchronized**

### Daily List / Review Deck Checklist
- [ ] Did not edit Exercise Manager managed blocks, checkboxes, or daily-state files
- [ ] Re-read today's list at delivery time; recorded which dates and sections are covered
- [ ] Deck source is self-contained and all page references are `\pageref` (no `??`)
- [ ] Zero Overfull/Underfull; rendered pages inspected; scratch files removed and scratch path confirmed absent (see `AGENTS.md` §10 *Temporary files and prompt cleanup*)
- [ ] **`CHANGELOG.md` updated; README's latest three entries synchronized**

@AGENTS.md
