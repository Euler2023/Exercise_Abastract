# AGENTS.md — Working Rules for the Obsidian Mathematics Vault

This repository is an Obsidian vault for organizing abstract algebra and related mathematics. The following rules apply to Codex when reading, classifying, writing, editing, or validating content in this project.

## 1. Core Principles

- Communicate with the user in Chinese by default. Write mathematical vault notes in English, including exercise statements, hints, solutions, concept explanations, source issues, link labels, and aliases. Existing mixed-language notes do not establish a language precedent. Preserve explicitly requested Chinese deliverables and exact quoted application commands.
- The user's explicit instructions in the current turn override this file. If the user changes the classification policy, update the entire active batch instead of mechanically following an earlier plan.
- Before editing, inspect nearby notes, templates, topic hubs, trackers, and Git status. Reuse the existing structure.
- Preserve all existing user changes. Do not overwrite, revert, or opportunistically clean up unrelated work.
- Do not create a new top-level folder, topic folder, or subfolder unless the user explicitly approves it.
- Ordinary note work does not authorize creating Codex tasks, branches, commits, pull requests, or other external writes.
- Also consult `CLAUDE.md` for compatible repository background. If instructions conflict, follow the user's latest request first, then this file.
- Treat prior artifacts, task briefs, and this file as fallible: verify inherited mathematical claims and source locators before reuse, and correct errors visibly in the new artifact instead of propagating them.

## 2. Classification Policy: Route by the Primary Computational Toolkit

Choose a note's topic according to the structures, computations, and proof techniques that do most of the work. Do not classify solely by the names of the mathematical objects or by the textbook chapter title.

- Matrix calculations, determinants, linear maps, bases and dimension, eigenvalues, bilinear forms, orthogonal forms, Lorentz forms, symplectic forms, and finite-dimensional matrix topology belong in `04 - Linear Algebra and Modules/`.
- Group axioms, subgroups, quotient groups, conjugation, Sylow theory, finite-group classification, and group-action arguments that are primarily group-theoretic belong in `01 - Group Theory/`.
- Rings, ideals, divisibility, and factorization belong in `02 - Ring Theory/`.
- Field extensions, minimal polynomials, and splitting fields belong in `03 - Field Theory/`.
- Galois correspondence, Galois groups, and solvability by radicals belong in `05 - Galois Theory/`.
- Representations, characters, and Lie groups or Lie algebras studied as representation-theoretic objects belong in `06 - Representation Theory/`.
- If an exercise crosses several topics, use the folder determined by its primary computational toolkit and add cross-topic links under `Related Concepts`.
- When classification is genuinely ambiguous, state a short routing rationale before writing. Do not infer the destination from a chapter title alone.

## 3. One Numbered Exercise per Note

- One numbered source exercise corresponds to one note.
- Keep parts `(a)`, `(b)`, and `(c)` of the same numbered exercise in that note.
- Continue the existing numbering sequence in the target topic. Inspect the largest existing number before creating files.
- Use the filename pattern `Exercise [CODE][NUM] - [Short Title].md`.
- Use the title pattern `Exercise [CODE][NUM]: [Title]`.
- Linear Algebra and Modules uses `LA` or the existing `M` sequence. Prefer the sequence already used by notes of the same type.

## 4. Exercise Note Structure

Every exercise note must contain this frontmatter:

```yaml
---
title: "Exercise [CODE][NUM]: [Title]"
topic: [topic-name]
difficulty: beginner | intermediate | advanced
status: not-started | in-progress | completed
tags:
  - exercise
  - [topic-tag]
source: "Precise source"
created: YYYY-MM-DD
---
```

Follow `Templates/Exercise Template.md` in this order. Retain useful source, figure and supplementary sections.

1. `Problem Statement` uses a `> [!question]` callout and preserves the exact problem and its multipart structure.
2. `Hints` uses collapsed `> [!hint]-` callouts, from weaker to stronger. Preserve printed hints, label them separately and add progressive guidance.
3. `Solution` uses the exact header `> [!success]- Solution`. Inside it write `> ### Approach` with the key move for this problem, then `> ### Proof` with the complete derivation, including all subparts. Keep blank lines quoted with `>`. Nest individual cases or alternative methods under the proof. Put proof provenance, corrected hypotheses and limitations in the body or Notes. Preserve genuine alternative proofs and counterexamples.
4. `Related Concepts` links the main prerequisites and any cross-topic concepts. Keep exercise lists separate.
5. When a connection is verified, insert `## Related Exercises` before `## Notes`. Use one bullet per distinct target with a vault-relative Wikilink, the exercise ID as alias and one English sentence explaining the shared argument, prerequisite or difference in hypotheses. Retain citations where they are used in the proof. Omit the optional section if there is no useful match. Exclude self-links, duplicates and unverified suggestions.
6. `Notes` records concrete method boundaries, alternative approaches, source status or ambiguities. Remove template prompts and unresolved Templater cursors.

Even when a note contains a full solution, keep its learning status as `not-started` by default. Change the status only when the user says the exercise has been started or completed.

## 5. Concept Notes

- Add only concepts that are genuinely required by the active exercises and are not already present. Search aliases and existing content before creating a note.
- Store concept notes in the existing `Concepts/` directory of the selected topic. Do not create textbook-specific subfolders.
- For a new concept or a substantive rewrite, follow `Templates/Concept Template.md`. Keep the eight core sections in order — `Definition`, `Intuition`, `Key Properties`, `Examples`, `Theorems`, `Related Concepts`, `Exercises`, `Source and Proof Status`. Retain useful additional material such as source warnings. Remove template prompts and empty scaffolding. Keep focused edits local.
- Preserve aliases, creation date and study status. New pages start at `status: not-started`. Set `source` and `source_status` according to the material actually checked. Keep `source_status: unverified` if no source was verified.
- When reviewing a concept page, check every substantive section, including theorem statements, lists of invariants and canonical forms. Link a term at its first substantive use to the existing definition or relevant heading. Give closely related pages contextual links in both directions. In `Related Concepts`, show the recognizable page name even when inline links use descriptive aliases.
- Exercises link explicitly to their prerequisite concepts. Keep the reverse list in `Exercises` dynamic with Dataview's `FROM #exercise` and `WHERE contains(file.outlinks, this.file.link)`. Discuss a particular exercise in context when helpful. Do not build a manual exercise catalogue.
- Add new concepts to the appropriate location in the target topic hub.
- Explicitly distinguish notation for cross-disciplinary objects, such as Artin's noncompact real symplectic group `SP_{2n}(\mathbb R)` and the compact Lie group `Sp(n)`.

### Developing a longer concept note

Use [Riemann Surfaces](08%20-%20Arithmetic%20Geometry/Concepts/Riemann%20Surfaces.md) and [Branch Points and Monodromy](08%20-%20Arithmetic%20Geometry/Concepts/Branch%20Points%20and%20Monodromy.md) as worked models. The extended structure is optional. Keep its template guidance in English HTML comments without extra prompts or empty headings.

1. Start with a concrete question and a computable example. Retain useful elementary treatments such as Artin's. If readers may start from different data, add a short guide linking to the relevant headings.
2. Organize the exposition by mathematical question. Change one hypothesis or compare two examples with the same apparent data. Identify exactly which step fails and introduce the more general method where it is needed. Draw on other books when they supply that step.
3. Under `Theorems`, a question heading still needs a self-contained statement for each main result. Use a `> [!abstract]` callout with the original label (§6), hypotheses, notation and conclusion. Follow it with the proof or an explicit proof-status note. Keep the calculation, contrasting case and remaining limitation together. A worked example may use a subsection or table.
4. Return to the starting example and check the answer independently where feasible. In the two models, a repeated root leads to two separate questions — how many points lie above it and how a loop permutes the sheets. Link to the companion argument where it answers the second question. Summarize sources and proof boundaries at the end.

## 6. Textbooks and Mathematical Sources

- When the user names Artin, Lang, or another local mathematics source, use the applicable mathematics skill and resolve the original PDF through that skill's source ledger.
- Exact exercises, definitions, formulas, theorems, figures, and page citations must be checked against a bounded slice of the original PDF. OCR is a search aid, not an authoritative source. Use TeX Live's `pdftoppm` utility (e.g. `pdftoppm -png -r 200 -f <first> -l <last> <pdf> <scratch_prefix>`) to render high-resolution single-page PNG images in memory or in the scratch directory, and inspect them directly in the image viewer to calibrate all mathematical symbols, formulas, subscripts, and line breaks before drafting notes. Never substitute web searches or unverified guesses for rendered page images.
- Record both the printed page and the physical PDF page, for example:
  `[S1, Ch. 9, §9.1, printed p. 283, PDF p. 295]`.
- For a cited result, verify the item's own heading in the rendered edition. Preserve its type, number and subpart, including chapter or appendix and section where numbering restarts. A concept callout can read `> [!abstract] Corollary 6.3 (Lang, XII §6) — Degree formula for places`. Put the source ID and printed/PDF pages with the statement. Hartshorne I §6, Theorem 6.9 and II §6, Proposition 6.9 are different results.
- Mark an unnumbered result as such and cite the section and pages. A nearby theorem, equation or figure number belongs only to its own item. Keep examples and exercises under their printed labels. State an independent consequence as an unnumbered proposition or corollary, name the inputs and label the derivation.
- Check whether the claim comes from the statement, proof, following discussion or an assigned exercise. When combining books, separate each source's hypotheses and conclusion from any specialization, strengthening or independently supplied step. Distinguish a full proof, proof sketch, omitted proof and external reference both locally and in the closing summary.
- Distinguish clearly among:
  - statements or proofs contained in the source;
  - independently derived solutions in this vault;
  - external standard inputs;
  - computational verification;
  - source errors or unresolved ambiguities.
- Do not describe an exercise as proved in the textbook merely because the textbook states it. Label Codex-written solutions as independent derivations.
- Never silently repair a source error. Preserve the printed statement, add a visible `Source issue` or equivalent warning, and then state the intended corrected version.
- When the exercise refers to an earlier result, example, formula, figure or exercise, check that passage too. Before Hints, briefly restate the notation, hypotheses and exact conclusion needed, with printed and PDF locators. Separate this background from the original question and from the independent solution.
- Enlarge ambiguous bars, stars, signs, indices and map targets on the rendered page. Label a vault copying error as a transcription correction. Reserve a source warning for a defect or ambiguity confirmed in the book. If the source cannot be checked, say what is unresolved.
- For a solution review, independently reconstruct the critical implications. Check the field, characteristic, dimension, degeneracy, action conventions, exceptional cases and both directions of a classification where relevant. Prove image and surjectivity claims. Trace dependencies to avoid circular proofs, compare hypotheses across books and test delicate identities on exact examples. Distinguish computations from proofs. Flag affected historical deck snapshots without silently rewriting them.
- State the exact hypotheses of mathematical claims. Do not hide essential steps behind words such as "obvious" or "standard." Name any imported result that is not proved at the note's level.

## 7. Images and Source Figures

- Preserve an image only when the exercise materially depends on a source figure, geometric configuration, numbered diagram, or labels in the image.
- Do not retain a screenshot that contains only text and formulas. Transcribe it into searchable Markdown and LaTeX.
- For a figure-dependent task, verify both the source-figure page and the separate exercise page that refers to it.
- Reuse the existing `Attachments/` directory. Do not create a book-specific image subfolder unless the user explicitly approves it.
- Use stable source-based filenames such as `artin-algebra-2e-ch06-fig-6.1.4.png`.
- Record the figure number, printed page, PDF page, and asset type—direct crop, redraw, reconstruction, or annotated derivative—in frontmatter or a `Source Figures` section.
- After embedding, verify figure identity, crop boundaries, legibility, and the Obsidian link.

## 7A. Obsidian Markdown and Formula Syntax

- Write mathematics with Obsidian/MathJax delimiters only: `$...$` for inline mathematics and `$$...$$` for display mathematics.
- Do not use LaTeX document delimiters `\(...\)` or `\[...\]` in Markdown notes. Do not place mathematical expressions in backticks unless the literal source text is being discussed.
- Put each display-math delimiter on its own line. In a callout or blockquote, prefix the opening delimiter, every formula line, and the closing delimiter with `>` so the entire display remains inside the callout, for example:
  ```markdown
  > $$
  > f(x)=x^2+1.
  > $$
  ```
- Keep delimiters balanced within each Markdown file. Do not open inline mathematics on one line and close it on another; use display mathematics for multiline expressions.
- Prefer inline mathematics inside Markdown tables because multiline `$$...$$` blocks can break table rendering.
- Before delivery, scan every newly created or modified Markdown note for forbidden delimiters `\(`, `\)`, `\[`, and `\]`, and verify that all `$` and `$$` delimiters are balanced outside fenced code blocks.

## 8. Study Tracking and Base Files

- Exercise tracking is driven by frontmatter and the `exercise` tag. Do not maintain a static exercise list manually.
- Every new exercise must have valid `topic`, `difficulty`, `status`, and `source` fields plus the `exercise` tag so that `Study Progress.base` can discover it automatically.
- Use only these status values: `not-started`, `in-progress`, and `completed`.
- Before editing a `.base` file, inspect its YAML, filters, formulas, and views. Preserve UTF-8 encoding.
- After adding exercises, verify that `file.hasTag("exercise")` matches them.
- Account for view-level limits: an item not visible in one view may still be present in the Base result set.
- Do not mark an exercise `completed` merely because a solution was added.

## 8A. Exercise Manager and Daily Exercise Lists

- Daily exercise selection is owned by the **Exercise Manager** plugin. Use its generated lists; do not hand-pick a "random" set, create a daily list manually, or bypass the queue for daily exercise work.
- The vault's list folder is `10 - Daily Exercise Lists/`. The authoritative value is `settings.listsDir` in `.obsidian/exercise-manager-daily-state.json`; the plugin's built-in default is `09 - Daily Exercise Lists`, so never assume the default. Do not rename or move the folder without updating the setting and moving the existing lists.
- Treat `Daily Exercise List - YYYY-MM-DD.md` as generated output. Never edit inside `<!-- exercise-manager:exercises:start/end -->` or `<!-- exercise-manager:systematic:start/end -->`, and never hand-edit the exported checkboxes. The plugin preserves text outside the markers and the `Notes` section on re-export; hand-written commentary belongs only there.
- `.obsidian/exercise-manager-daily-state.json` and its `.bak` are runtime state, not notes. Do not edit, delete, move, or commit them. If the state is corrupt, preserve the files and restore from `.bak`; if that fails, ask the user.
- Use the plugin while Obsidian is running for generation and progress: "生成今日题单", "补足到 N", "换一题", "撤销最后换题", "导出/更新今日题单", "开始新周期", "完成并推进", "跳过", "退回上一步", "暂停/恢复每日自动出题". Do not simulate these by editing Markdown or state. An agent cannot reliably advance the Systematic Progress queue; ask the user to use the daily-list sidebar.
- A daily list can change after it is first readable: the plugin generates when Obsidian opens and may add Random Review later. Re-read today's list immediately before acting; if Random Review is unexpectedly empty, ask the user to open Obsidian / generate rather than inventing entries. A review deck built earlier is a snapshot; record its cut-off date and included sections.
- Random Review and Systematic Progress are independent. Random draws do not advance or reset systematic progress; `开始新周期` resets only random history; random checkboxes do not change note `status` or the no-repeat history.
- Systematic progress lives in the state file (`completed`/`skipped`), not in note frontmatter; random checkboxes likewise do not change note `status`. Keep the §4 rule: a note's status changes only when the user says so, never because a list box was ticked.
- Only archived exercise notes with a parseable source are sampled. Preserve the exact `source` string; for new books add structured `source_refs` (for example `- "S2/ch-VI/sec-3/ex-7"`) while keeping `source`. Do not rename or renumber the plugin's S1–S11 source IDs.
- The plugin root is the junction `.obsidian/plugins/exercise_manager` → `E:\project\tools\exercise_manager`. Do not edit the plugin source or its bundled Python/Node scripts during ordinary vault work unless the user asks; such changes affect multiple vaults and require the plugin's own tests (`node --test` in the plugin root) and its separate repository workflow.
- Do not pause, resume, or "fix" automatic generation on the user's behalf by editing state. If the plugin is paused or unavailable, report it and ask before deviating.

## 8B. Exercise Manager and BGE-M3 retrieval

For exercise archival, related-exercise discovery and mathematical review, search across topics and books. For a purely mechanical template pass, read the affected notes directly. Keep retrieval separate from daily selection and learning progress.

Run PowerShell from the **vault root**. The wrapper derives `LIT_VAULT_ROOT` from the current directory. Inspect `info` first and confirm the vault, configured note folders, existing LanceDB table and local model. The file count does not measure index freshness. The wrapper can print a banner before the JSON.

```powershell
$lm = '.\.obsidian\plugins\exercise_manager\tools\lm.cmd'
& $lm info --json
& $lm search "Lie algebra" --keyword --tag exercise -k 30 --json
& $lm search "classify brackets by the dimension of the derived ideal" --tag exercise -k 20 --json
& $lm search --related-file "06 - Representation Theory/Exercises/Exercise Rep34 - Complex Lie Algebras of Dimension at Most Three.md" -k 20 --json
```

1. Search exact terms, synonyms and notation separately. Keyword mode requires all query terms. Avoid limiting discovery to the folder suggested by a book chapter.
2. Describe the operation or proof idea in a separate semantic query without `--keyword`. Local BGE-M3 ranks by cosine distance in LanceDB. For an existing seed note, also use `--related-file` to combine live concept links, tags and topics with vector similarity. This ranking can reuse stored vectors. Do not count it as a fresh text embedding query.
3. Deduplicate candidates by resolved path, check the actual `source` and `source_refs`, and open the current notes. Cross-check the full relevant source ranges, headings, aliases and links in Markdown, including files outside the configured folders. A top-k list establishes neither coverage nor correctness. Apply §§4 and 6 before adding a link or accepting a proof.
4. If the model or index is missing, stale or unavailable, continue with usable searches and direct Markdown inspection. Report which modes worked, what was reviewed and any remaining gap. Do not create, sync or rebuild an index, add reading-list entries, change settings or touch daily state as part of a search.

For a requested coverage check, `& $lm gap --json` reports plugin gaps. Keep the separate `& $lm reading-list --add hits.json` command for an explicit request to modify a reading list.

## 9. Hubs, README, and Canvas

- README and `00 - Home/Index.md` share the DataviewJS view `00 - Home/Textbook Archive Coverage.js`. Keep counts derived from distinct verified source numbers. Preserve direct archive links for plain Markdown. After archiving, reconcile the relevant book dashboard and both entry points. Change the source ranges only when a source audit warrants it.
- Add new concepts to the relevant topic hub. Ordinary exercises should appear through Dataview or Bases rather than a manually maintained complete list.
- After every actual repository modification, prepend a concise consolidated entry to `CHANGELOG.md`, which preserves the complete history. Keep only the latest three entries in the Changelog section of `README.md`, identical to the first three entries in `CHANGELOG.md`, and retain a link to the full history. Remove older entries only from README, never from `CHANGELOG.md`.
- Do not update global counts in `Academic_Report.md` for an ordinary exercise batch unless the user explicitly requests report maintenance.
- Update Canvas files only when a new topic, major directory restructuring, or a genuine knowledge-graph change requires it. Do not edit unrelated canvases merely for formality.
- Do not create a directory solely for a single batch, textbook chapter, or temporary render.

## 10. Editing and Validation Workflow

### Full-chapter source archive protocol

For every full textbook-chapter exercise batch, use the archive dashboard as a two-sided source ledger rather than updating it only after note creation:

1. **Pre-archive source audit:** inspect the bounded exercise pages in the original PDF, record the exact ordered source-label set, the verified total, and the printed/PDF page range in the relevant book's `00 - Home/* Exercise Archive.md`. Mark the chapter as source-audited but not complete.
2. **One-to-one archival pass:** create one note for each numbered source exercise, preserving multipart structure, exact source locators, and visible source issues. Do not infer completeness from the number of files alone.
3. **Post-archive reconciliation:** compare the expected source-label set with parsed note provenance. Report missing labels, duplicate mappings, unexpected labels, and notes from that book whose locators cannot be parsed. Mark a chapter `Complete` only when all four exception sets are empty and the verified total matches the source audit.
4. **Archive cleanup:** after recording the successful reconciliation in the permanent chapter coverage/status and `CHANGELOG.md` (with the latest-three README excerpt synchronized), remove temporary planning prose, active-batch notices, one-off source manifests, and temporary reconciliation code from the book's dashboard. Keep only durable totals, source anchors, final status notes, and the next-batch pointer.
5. **Final consistency pass:** rerun the ordinary metadata, link, formula-delimiter, tracker, and Git-status checks after that cleanup.

Before writing:

1. Check Git status and identify existing user changes.
2. Read the target templates, several recent notes of the same type, the relevant topic hub, and the tracker configuration.
3. Verify the source, topic routing, numbering range, and whether figures are necessary.
4. For a batch of new mathematical notes, present a short archival plan and obtain the user's approval before writing.

Before delivery, verify at least:

- file count, filenames, numbering, and destination folders;
- complete frontmatter and valid enum values;
- section order, nonempty Approach and Proof inside the solution callout, no placeholders or unquoted proof lines, and separate annotated exercise links where applicable.
- for template repairs, compare problem statements, proof content, source metadata and study statuses before and after. Report substantive corrections separately from formatting work.
- all path-qualified Wikilinks resolve;
- for concept rewrites, compare incoming heading links before and after. Preserve referenced headings or update all callers. Check local navigation, outgoing paths and headings, visible companion names, reciprocal links and the Dataview query against actual exercise outlinks. Distinguish static checks from an Obsidian preview.
- for concept results, check the callout label and nearby locator against the cited item. Verify that hypotheses, proof scope and any source issues agree with the closing summary.
- no obsolete paths, old numbers, or pre-move files remain;
- display-math delimiters such as `$$` are balanced;
- all formulas use Obsidian `$...$` or `$$...$$` delimiters, with no LaTeX document delimiters `\(...\)` or `\[...\]` remaining;
- exercise and concept notes contain no residual Chinese prose, headings, callout labels, aliases, or formula annotations; check the entire files, not only the active textbook batch;
- the problem statement, notation, and page anchors match the PDF;
- external proof inputs and source ambiguities are explicitly labeled;
- new exercises are discoverable by the Study Progress tag filter;
- temporary files (PDF renders, crops, build intermediates, scratch scripts and directories) have been cleaned up and the scratch path is confirmed absent (see *Temporary files and prompt cleanup* below);
- when the task depends on a generated daily list: its managed blocks and state file were not hand-edited, and the current file was re-read at delivery time;
- for PDF/deck deliverables: no unresolved `\pageref` and no `??`, no overfull/underfull boxes, and the rendered pages were inspected;
- `CHANGELOG.md` has been updated and the README Changelog shows exactly its latest three entries;
- Git status contains no unintended modifications.

### Temporary files and prompt cleanup

Every task that creates temporary artifacts must remove them promptly; leaving cleanup to an optional final step is not acceptable.

1. **Clean as soon as the file stops being needed.** Delete scratch build directories, auxiliary/log files, PDF page renders, image crops, extraction dumps, downloaded sources, one-off scripts, and caches immediately after the check that required them, and no later than the final handoff.
2. **Work outside durable folders.** Put temporary files in the system temp directory or the vault's existing `tmp/` directory, never in topic folders, `Attachments/`, `00 - Home/`, the generated daily-list folder, or the repository root.
3. **Delete only task-owned paths.** Resolve and verify the absolute target path before deleting; never remove pre-existing user files, runtime state, generated lists, or anything the current task did not create. If a scratch path already holds user content, use a new subdirectory instead of clearing it.
4. **Keep only durable deliverables.** Temporary output becomes durable only when it is an intended vault artifact (an exercise or concept note, a deck, a verified figure asset) stored in its proper folder with a stable name. Do not retain intermediate versions, logs, or renders "just in case".
5. **Verify before delivery.** Confirm the scratch path no longer exists (for example `Test-Path` returns `False`) and that no temporary file remains in the vault; record the cleanup in `CHANGELOG.md` when the repository changed.
6. **Report leftovers instead of hiding them.** If a lock, permission problem, or interruption prevents deletion, remove everything else and state the exact remaining path in `CHANGELOG.md` and the final handoff; never claim cleanup was done when it was not.

## 11. User-Facing Handoff

- Lead with the outcome, then summarize the important decisions.
- List the main added or modified files using clickable absolute paths.
- Report the validation actually performed and any remaining caveats.
- State source errors, notation conflicts, and unproved dependencies directly.
- Never claim that an unperformed check, an uncreated file, or an unverified conclusion is complete.

## 12. Derived Review Decks and Large Builds

- A review deck, weekly recap, or similar summary is a derived artifact: its data source is the generated daily lists plus the existing exercise notes. Do not modify exercise notes, frontmatter, status, hubs, Bases, or Canvas while producing it. Record which dates and which list sections (Random Review vs Systematic Progress) are covered; generated lists can change later, so the deck is a snapshot.
- Store deliverables in `Attachments/` with a range-bearing name such as `daily-exercise-weekly-review-2026-10-12-to-18.tex/.pdf`. The `.tex` must be self-contained (no `\input` of scratch fragments); keep build intermediates and scratch renders outside the vault or delete them before delivery (see *Temporary files and prompt cleanup* in §10).
- For a detailed deck, every exercise gets: exact statement with a precise printed/PDF locator; a one-line strategy; a step-by-step derivation showing the intermediate equations; and at least one concrete verification or counterexample. Do not hide steps behind "obvious", "standard", or "easy to check"; name imported standard results and show every `Source issue`.
- Verify inherited claims. Task briefs, older decks, and even this file can contain false mathematical statements; test them against examples or computation, correct them in the new artifact, and mention the correction in `CHANGELOG.md`. Never copy a false claim forward.
- Verify quantitative claims independently where feasible (for example Python permutation enumeration or linear algebra) and state what was checked. Cite computational verification only for checks that were actually run.
- Build with `xelatex` at least three passes. Use `\label`/`\pageref` for all page references; never hard-code page numbers. Before delivery require zero errors, zero `Overfull \vbox`/`\hbox`, zero `Underfull`, zero missing characters, no undefined references, and no `??` in the extracted PDF text. Set PDF title/subject/author with `\hypersetup` (and `\title` for beamer).
- House Beamer style: 16:9 `ctexbeamer`, `Microsoft YaHei`, the ink/accent palette, collapsible blocks, `\scriptsize` for dense derivations. Do not begin a frame body with a bare `{...}` group: beamer parses it as a subtitle and the vault's custom title template drops it; start with `\leavevmode` or text. Split an overflowing frame instead of shrinking below legibility.
- Render the finished PDF to PNGs and inspect the pages (at least every changed page; for a from-scratch deck, every page) for clipping, overlap, table overflow, and footer collisions. Fix and re-render; log checks alone are not enough.
- For long decks, split authoring into disjoint section fragments with one writer per fragment and a shared preamble; each fragment must compile standalone with zero overfull before integration. The lead assembles, recompiles, and revalidates the final file; never let two writers edit the same file. Remove scratch directories immediately after integration (§10).
- When superseding a previous deck, name the new file for the full covered range, record "supersedes ... (Git history retains the old version)" in `CHANGELOG.md`, remove only the superseded artifact, and never delete user-authored files.
