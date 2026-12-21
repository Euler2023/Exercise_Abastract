<%*
const topicLabels = [
  "Group Theory",
  "Ring Theory",
  "Field Theory",
  "Linear Algebra",
  "Module Theory",
  "Galois Theory",
  "Representation Theory",
  "Modular Forms",
  "Arithmetic Geometry",
  "Set Theory and Foundations"
];
const topicValues = [
  "group-theory",
  "ring-theory",
  "field-theory",
  "linear-algebra",
  "module-theory",
  "galois-theory",
  "representation-theory",
  "modular-forms",
  "arithmetic-geometry",
  "set-theory"
];
const topic = await tp.system.suggester(topicLabels, topicValues, true, "Select a topic");
-%>
---
title: "<% tp.file.title %>"
topic: <% topic %>
tags:
  - concept
  - definition
  - <% topic %>
created: <% tp.date.now("YYYY-MM-DD") %>
source:
source_status: unverified
status: not-started
---

# <% tp.file.title %>

## Definition

> [!info] Definition
> Specify the objects, hypotheses and notation. State what the term means.

## Intuition

What question does this concept answer? Start with a concrete case.

## Key Properties

1. State the main test or invariant and when it applies.
2. Explain why it works and what it determines.

## Examples

> [!example] Worked example
> Carry the calculation through to a conclusion and check it.

## Theorems

> [!abstract] Theorem [original number] (Author, chapter and section)
> State the setting, all hypotheses and the conclusion in a self-contained form.

**Proof.** Give the argument and identify its source. For a result used without proof, replace this paragraph with a proof-status note.

<!-- Use a separate statement for each main result. Verify the original item type, number and subpart in the rendered edition, for example "Corollary 6.3 (Lang, XII §6)".
Include the chapter or appendix if numbers repeat. Keep the source ID, printed page and physical PDF page with the statement.
Mark an unnumbered result as such and cite its section and pages. Never borrow a nearby number.
For an independent consequence, use an unnumbered Proposition or Corollary and credit its inputs in the proof.
If an exercise or example suggests a result, cite the original item as such and identify the independent proof. -->

<!-- Optional for a longer note. Keep the short introduction and use the examples to pose the next mathematical question.
If readers may start with different data, link each starting point to the relevant section near the top of the note.
Under Theorems, give each question a descriptive subheading. Repeat the following sequence only where it helps.
1. Return to an example and change one hypothesis. Show which step now fails.
2. Introduce the object that resolves the difficulty. Link its definition at first use.
3. Use the statement and proof format above, even under a question heading. Keep the source locator with the statement.
4. Finish the calculation on the original example. Test the conclusion on a contrasting case.
5. Say what is still undetermined and use that to motivate the next question.
Keep each argument with its examples and counterexamples. Collect references and proof status at the end.
For models, see Riemann Surfaces and Branch Points and Monodromy in Arithmetic Geometry. -->

## Related Concepts

<!-- Show the names of companion pages here, even when the text uses aliases. Check return links and preserve existing heading targets. -->

- [[<% tp.file.cursor(1) %>]]
- [[<% tp.file.cursor(2) %>]]

## Exercises

```dataview
TABLE status,difficulty,source
FROM #exercise
WHERE contains(file.outlinks, this.file.link)
```

## Source and Proof Status

- Identify the source for each result by section or item, printed page and physical PDF page. Flag discrepancies where they affect the argument.
- Distinguish proofs in the source, independent derivations, imported results and computational checks. Mark conjectures and heuristics explicitly.
- If no named source was checked, say so and keep `source_status: unverified`.
