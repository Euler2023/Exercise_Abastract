---
title: Hall Lie Groups Exercise Archive
aliases:
  - Hall Exercise Archive
  - Hall Lie Groups and Lie Algebras Archive Status
tags:
  - index
  - exercise-archive
  - hall-lie-groups
source: "Brian C. Hall, Lie Groups, Lie Algebras, and Representations: An Elementary Introduction, 2nd ed., corrected publication, GTM 222, Springer, 2015"
source_id: S10
created: 2026-11-12
---

# Hall Lie Groups Exercise Archive

**Archive complete on 2026-12-26.** All **170 numbered exercises in 13 chapters** of Brian C. Hall's second edition have one source-matched note each. The [[#Live Coverage and Reconciliation|live reconciliation]] checks for later changes. The [[#Source Exercise to Archived Note Mapping|chapter tables]] link the original numbers to the notes.

The [[#Full-book review|full-book review]] records the proof corrections, classification decisions and checks for all 170 exercises.

> [!info] Three independent statuses
> A **source audit** establishes the ordered exercise numbers and their original pages. An exercise is **archived** only when a source-identified note represents that complete numbered exercise. Its learning `status` remains independent; adding a solution does not mark it started or completed.

## Source Identity

- **Source ID:** S10; existing source identifiers are preserved.
- **Edition:** Second edition, corrected publication, Springer, 2015; GTM 222.
- **Original PDF:** [Lie Groups, Lie Algebras, and Representations](<E:/project/math/ant/input/Lie groups lie algebra and representations.pdf>).
- **Physical pages:** 452, verified with `pdfinfo`.
- **SHA-256:** `34397d9e69a8ccb87153a944278f54df2c7a9bebbf04411e01b37c2e2cd1410e`.
- **Pagination:** use the chapter-specific anchors below; do not assume one offset throughout the volume.
- **Numbering:** exercises restart at 1 in each chapter. A key such as `1.6` below means Chapter 1, Exercise 6; it is not the section number §1.6. Original section and exercise numbers remain separate in provenance.
- **Structured provenance:** for example `S10/ch-1/sec-6/ex-1`, alongside the complete readable `source` string and printed/PDF pages.

## Source Audit

The chapter totals are **18, 11, 22, 14, 14, 12, 14, 14, 7, 10, 10, 9, 15**. Every chapter exercise page, exercise-section heading, and following boundary was inspected on the original PDF at 200 dpi on 2026-11-12. Chapter titles and exercise-section numbers were checked against the original contents. The audit established the ordered source set before the first exercise note was written.

| Chapter | Original title | Exercise section | Original numbers | Verified total | Printed pages | PDF pages |
| ---: | --- | --- | --- | ---: | --- | --- |
| 1 | Matrix Lie Groups | §1.6 | 1–18 | 18 | 26–30 | 38–42 |
| 2 | The Matrix Exponential | §2.6 | 1–11 | 11 | 46–48 | 58–60 |
| 3 | Lie Algebras | §3.9 | 1–22 | 22 | 73–75 | 85–87 |
| 4 | Basic Representation Theory | §4.9 | 1–14 | 14 | 105–107 | 116–118 |
| 5 | The Baker–Campbell–Hausdorff Formula and Its Consequences | §5.11 | 1–14 | 14 | 135–137 | 145–147 |
| 6 | The Representations of $\mathrm{sl}(3;\mathbb C)$ | §6.9 | 1–12 | 12 | 165–167 | 173–175 |
| 7 | Semisimple Lie Algebras | §7.8 | 1–14 | 14 | 193–196 | 200–203 |
| 8 | Root Systems | §8.12 | 1–14 | 14 | 238–240 | 245–247 |
| 9 | Representations of Semisimple Lie Algebras | §9.8 | 1–7 | 7 | 264–265 | 271–272 |
| 10 | Further Properties of the Representations | §10.9 | 1–10 | 10 | 305–306 | 311–312 |
| 11 | Compact Lie Groups and Maximal Tori | §11.8 | 1–10 | 10 | 341–343 | 346–348 |
| 12 | The Compact Group Approach to Representation Theory | §12.7 | 1–9 | 9 | 371–372 | 375–376 |
| 13 | Fundamental Groups of Compact Lie Groups | §13.9 | 1–15 | 15 | 405–407 | 409–411 |

The detailed chapter sections below retain every expected key and the page distribution, including exercises or hints continued across pages. Appendices A–D and the Erratum add no separate numbered exercise set; their inventory boundary is recorded under [Appendices and Erratum](#appendices-and-erratum).

## Live Coverage and Reconciliation

The following table is calculated from exercise tags and provenance, across all topic folders. **Complete** requires both a successful source reconciliation recorded for that chapter and zero current exceptions. A source-audited chapter with no notes remains **Source-audited; not archived**.

```dataviewjs
const audits = [
  {
    "chapter": 1,
    "title": "Matrix Lie Groups",
    "section": 6,
    "labels": [
      "1.1",
      "1.2",
      "1.3",
      "1.4",
      "1.5",
      "1.6",
      "1.7",
      "1.8",
      "1.9",
      "1.10",
      "1.11",
      "1.12",
      "1.13",
      "1.14",
      "1.15",
      "1.16",
      "1.17",
      "1.18"
    ],
    "printed": "26–30",
    "pdf": "38–42"
  },
  {
    "chapter": 2,
    "title": "The Matrix Exponential",
    "section": 6,
    "labels": [
      "2.1",
      "2.2",
      "2.3",
      "2.4",
      "2.5",
      "2.6",
      "2.7",
      "2.8",
      "2.9",
      "2.10",
      "2.11"
    ],
    "printed": "46–48",
    "pdf": "58–60"
  },
  {
    "chapter": 3,
    "title": "Lie Algebras",
    "section": 9,
    "labels": [
      "3.1",
      "3.2",
      "3.3",
      "3.4",
      "3.5",
      "3.6",
      "3.7",
      "3.8",
      "3.9",
      "3.10",
      "3.11",
      "3.12",
      "3.13",
      "3.14",
      "3.15",
      "3.16",
      "3.17",
      "3.18",
      "3.19",
      "3.20",
      "3.21",
      "3.22"
    ],
    "printed": "73–75",
    "pdf": "85–87"
  },
  {
    "chapter": 4,
    "title": "Basic Representation Theory",
    "section": 9,
    "labels": [
      "4.1",
      "4.2",
      "4.3",
      "4.4",
      "4.5",
      "4.6",
      "4.7",
      "4.8",
      "4.9",
      "4.10",
      "4.11",
      "4.12",
      "4.13",
      "4.14"
    ],
    "printed": "105–107",
    "pdf": "116–118"
  },
  {
    "chapter": 5,
    "title": "The Baker–Campbell–Hausdorff Formula and Its Consequences",
    "section": 11,
    "labels": [
      "5.1",
      "5.2",
      "5.3",
      "5.4",
      "5.5",
      "5.6",
      "5.7",
      "5.8",
      "5.9",
      "5.10",
      "5.11",
      "5.12",
      "5.13",
      "5.14"
    ],
    "printed": "135–137",
    "pdf": "145–147"
  },
  {
    "chapter": 6,
    "title": "The Representations of sl(3; C)",
    "section": 9,
    "labels": [
      "6.1",
      "6.2",
      "6.3",
      "6.4",
      "6.5",
      "6.6",
      "6.7",
      "6.8",
      "6.9",
      "6.10",
      "6.11",
      "6.12"
    ],
    "printed": "165–167",
    "pdf": "173–175"
  },
  {
    "chapter": 7,
    "title": "Semisimple Lie Algebras",
    "section": 8,
    "labels": [
      "7.1",
      "7.2",
      "7.3",
      "7.4",
      "7.5",
      "7.6",
      "7.7",
      "7.8",
      "7.9",
      "7.10",
      "7.11",
      "7.12",
      "7.13",
      "7.14"
    ],
    "printed": "193–196",
    "pdf": "200–203"
  },
  {
    "chapter": 8,
    "title": "Root Systems",
    "section": 12,
    "labels": [
      "8.1",
      "8.2",
      "8.3",
      "8.4",
      "8.5",
      "8.6",
      "8.7",
      "8.8",
      "8.9",
      "8.10",
      "8.11",
      "8.12",
      "8.13",
      "8.14"
    ],
    "printed": "238–240",
    "pdf": "245–247"
  },
  {
    "chapter": 9,
    "title": "Representations of Semisimple Lie Algebras",
    "section": 8,
    "labels": [
      "9.1",
      "9.2",
      "9.3",
      "9.4",
      "9.5",
      "9.6",
      "9.7"
    ],
    "printed": "264–265",
    "pdf": "271–272"
  },
  {
    "chapter": 10,
    "title": "Further Properties of the Representations",
    "section": 9,
    "labels": [
      "10.1",
      "10.2",
      "10.3",
      "10.4",
      "10.5",
      "10.6",
      "10.7",
      "10.8",
      "10.9",
      "10.10"
    ],
    "printed": "305–306",
    "pdf": "311–312"
  },
  {
    "chapter": 11,
    "title": "Compact Lie Groups and Maximal Tori",
    "section": 8,
    "labels": [
      "11.1",
      "11.2",
      "11.3",
      "11.4",
      "11.5",
      "11.6",
      "11.7",
      "11.8",
      "11.9",
      "11.10"
    ],
    "printed": "341–343",
    "pdf": "346–348"
  },
  {
    "chapter": 12,
    "title": "The Compact Group Approach to Representation Theory",
    "section": 7,
    "labels": [
      "12.1",
      "12.2",
      "12.3",
      "12.4",
      "12.5",
      "12.6",
      "12.7",
      "12.8",
      "12.9"
    ],
    "printed": "371–372",
    "pdf": "375–376"
  },
  {
    "chapter": 13,
    "title": "Fundamental Groups of Compact Lie Groups",
    "section": 9,
    "labels": [
      "13.1",
      "13.2",
      "13.3",
      "13.4",
      "13.5",
      "13.6",
      "13.7",
      "13.8",
      "13.9",
      "13.10",
      "13.11",
      "13.12",
      "13.13",
      "13.14",
      "13.15"
    ],
    "printed": "405–407",
    "pdf": "409–411"
  }
];
const reconciledChapters = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
const bookName = /(?:Brian\s+C\.\s+Hall|Lie Groups,\s*Lie Algebras,\s*and Representations)/i;
function list(value) {
  if (value == null) return [];
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value;
  return typeof value.array === "function" ? Array.from(value.array()) : [String(value)];
}
const expectedSection = new Map(audits.map(a => [a.chapter, a.section]));
const records = [];
for (const page of Array.from(dv.pages("#exercise"))) {
  const source = typeof page.source === "string" ? page.source : "";
  const refs = list(page.source_refs).filter(r => typeof r === "string" && /^S10(?:\/|$)/i.test(r));
  if (!bookName.test(source) && !refs.length) continue;
  const structured = new Set(), readable = new Set(), issues = [], chapters = new Set();
  function register(chapter, section, exercise, target) {
    chapters.add(chapter);
    target.add(chapter + "." + exercise);
    if (expectedSection.has(chapter) && section !== expectedSection.get(chapter))
      issues.push("Exercise-section mismatch: " + chapter + "." + section);
  }
  for (const ref of refs) {
    const match = ref.match(/^S10\/ch-([1-9]\d*)\/sec-([1-9]\d*)\/ex-([1-9]\d*)$/i);
    if (match) register(...match.slice(1).map(Number), structured);
    else {
      issues.push("Unparsed structured locator: " + ref);
      const chapter = ref.match(/^S10\/ch-([1-9]\d*)/i);
      if (chapter) chapters.add(Number(chapter[1]));
    }
  }
  for (const segment of source.split(";")) {
    if (!bookName.test(segment)) {
      if (bookName.test(source) && /^\s*(?:Ch\.|Chapter|Section|§|Exercise|Ex\.)\s/i.test(segment)) {
        issues.push("Source segment omits its book identity: " + segment.trim());
        const chapter = segment.match(/(?:Ch\.|Chapter)\s*([1-9]\d*)\b/i);
        if (chapter) chapters.add(Number(chapter[1]));
      }
      continue;
    }
    if (!/\b(?:2nd|second)\s+ed(?:ition)?\.?/i.test(segment))
      issues.push("Readable Hall locator does not identify the second edition");
    const chapter = segment.match(/(?:Ch\.|Chapter)\s*([1-9]\d*)\b/i);
    const section = segment.match(/(?:Section|§)\s*([1-9]\d*)\.([1-9]\d*)\b/i);
    const exercises = [...segment.matchAll(/(?:Exercise|Ex\.)\s*([1-9]\d*)\b(?!\.\d)/gi)];
    if (chapter) chapters.add(Number(chapter[1]));
    if (chapter && section && exercises.length && Number(section[1]) === Number(chapter[1])) {
      for (const match of exercises) register(Number(chapter[1]), Number(section[2]), Number(match[1]), readable);
    } else issues.push("No complete readable chapter/section/exercise locator");
  }
  if (!readable.size) issues.push("No complete readable Hall source locator");
  if (structured.size && readable.size &&
      [...new Set([...structured, ...readable])].some(k => !structured.has(k) || !readable.has(k)))
    issues.push("Readable and structured locators disagree");
  const labels = [...new Set([...structured, ...readable])];
  if (!labels.length) issues.push("No numbered Hall source locator");
  if (labels.length > 1) issues.push("Multiple Hall exercise numbers in one note");
  records.push({page, labels, issues: [...new Set(issues)], chapters});
}
const byLabel = new Map();
for (const record of records) for (const label of record.labels) {
  if (!byLabel.has(label)) byLabel.set(label, new Map());
  byLabel.get(label).set(record.page.file.path, record.page);
}
const expected = new Set(audits.flatMap(a => a.labels));
const missing = [...expected].filter(k => !byLabel.has(k));
const duplicates = [...byLabel].filter(([key, notes]) => notes.size > 1);
const unexpected = [...byLabel.keys()].filter(k => !expected.has(k));
const unparsed = records.filter(r => r.issues.length);
dv.paragraph("Numbered coverage: **" + (expected.size - missing.length) + "/" + expected.size +
  "**; Hall exercise notes: **" + records.length + "**. Missing source keys: **" + missing.length +
  "**; duplicate keys: **" + duplicates.length + "**; unexpected keys: **" + unexpected.length +
  "**; notes needing source reconciliation: **" + unparsed.length + "**.");
const rows = audits.map(a => {
  const chapter = Number(a.chapter), keys = new Set(a.labels);
  const covered = a.labels.filter(k => byLabel.has(k)).length;
  const duplicateCount = duplicates.filter(([k]) => Number(k.split(".")[0]) === chapter).length;
  const unexpectedCount = unexpected.filter(k => Number(k.split(".")[0]) === chapter).length;
  const pending = unparsed.filter(r => r.chapters.has(chapter)).length;
  const unknownChapter = unparsed.some(r => r.chapters.size === 0);
  let status = covered ? "Partial" : "Source-audited; not archived";
  if (duplicateCount || unexpectedCount || pending) status = "Needs source reconciliation";
  else if (covered === keys.size)
    status = reconciledChapters.has(chapter) && !unknownChapter ? "Complete" : "Mapped; final audit pending";
  return [dv.sectionLink(dv.current().file.path, "Chapter " + chapter, false, String(chapter)),
    a.title, covered + "/" + keys.size, keys.size - covered, duplicateCount, unexpectedCount, pending, status];
});
dv.table(["Chapter", "Original title", "Mapped / source total", "Missing", "Duplicate keys",
  "Unexpected keys", "Unparsed notes", "Archive status"], rows);
if (duplicates.length) dv.table(["Duplicate source key", "Notes"],
  duplicates.map(([key, notes]) => [key, [...notes.values()].map(p => p.file.link)]));
if (unexpected.length) dv.paragraph("Unexpected source keys: " + unexpected.join(", "));
if (unparsed.length) dv.table(["Source reconciliation needed", "Issue"],
  unparsed.map(r => [r.page.file.link, r.issues.join("; ")]));
if (!duplicates.length && !unexpected.length && !unparsed.length)
  dv.paragraph("No duplicate, unexpected, or unparsed Hall source mappings were found.");
```

## Chapter Navigation

- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 1|Chapter 1 — Matrix Lie Groups]]
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 2|Chapter 2 — The Matrix Exponential]]
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 3|Chapter 3 — Lie Algebras]]
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 4|Chapter 4 — Basic Representation Theory]]
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 5|Chapter 5 — The Baker–Campbell–Hausdorff Formula and Its Consequences]]
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 6|Chapter 6 — The Representations of sl(3; C)]]
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 7|Chapter 7 — Semisimple Lie Algebras]]
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 8|Chapter 8 — Root Systems]]
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 9|Chapter 9 — Representations of Semisimple Lie Algebras]]
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 10|Chapter 10 — Further Properties of the Representations]]
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 11|Chapter 11 — Compact Lie Groups and Maximal Tori]]
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 12|Chapter 12 — The Compact Group Approach to Representation Theory]]
- [[00 - Home/Hall Lie Groups Exercise Archive#Chapter 13|Chapter 13 — Fundamental Groups of Compact Lie Groups]]

## Concept Navigation

- **Chapters 1–3.** For paths and limits in [[04 - Linear Algebra and Modules/Concepts/Topology of Matrix Groups|matrix groups]], first check where the limit lies. Compare the local inverse in [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms|Matrix Logarithms]] with global questions about the [[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]].
- **Chapters 3–5.** The kernel of the [[06 - Representation Theory/Concepts/Adjoint Representation and Invariant Trace Forms|adjoint action]] centralizes the identity component. [[06 - Representation Theory/Concepts/Connected Lie Subgroups and Integration of Homomorphisms|Connected Lie Subgroups and Integration of Homomorphisms]] explains how to integrate the infinitesimal action and when the image is closed.
- **Chapters 6–8.** Start with [[06 - Representation Theory/Concepts/Weights and Weight Spaces|Weights and Weight Spaces]] and [[06 - Representation Theory/Concepts/Root Systems|Root Systems]]. Use [[06 - Representation Theory/Concepts/Weyl Groups and Weyl Chambers|Weyl Groups and Weyl Chambers]] to move a weight to the dominant chamber and to distinguish an orbit point from its stabilizer.
- **Chapters 9–10.** An [[06 - Representation Theory/Concepts/Lie Algebras#Universal Enveloping Algebra|ordered PBW basis]] gives the weight space calculation in [[06 - Representation Theory/Concepts/Representations of Lie Algebras#Verma Modules|Verma modules]]. Compare it with the finite-dimensional multiplicities in the [[06 - Representation Theory/Concepts/Weyl Character Formula|Weyl Character Formula]].
- **Chapters 11–12.** [[06 - Representation Theory/Concepts/Lie Groups#Maximal Tori|Maximal tori]] reduce conjugacy to a Weyl group action. [[06 - Representation Theory/Concepts/Representation Theory#Haar Averaging|Haar averaging]] projects onto invariant vectors and gives [[06 - Representation Theory/Concepts/Characters#Matrix coefficient orthogonality|matrix coefficient orthogonality]].
- **Chapter 13.** [[06 - Representation Theory/Concepts/Covering Maps and Fundamental Groups|Covering Maps and Fundamental Groups]] relates loops to lifted endpoints. For compact connected groups, compare the [[06 - Representation Theory/Concepts/Lie Groups#Periods and Fundamental Groups|period and coroot lattices]] with the translations of [[06 - Representation Theory/Concepts/Root Systems#Alcoves and Affine Reflections|alcoves]].

## Source Exercise to Archived Note Mapping

### Chapter 1

**Matrix Lie Groups** — [S10, Ch. 1, §1.6, Exercises 1–18, printed pp. 26–30, PDF pp. 38–42].

**Expected ordered keys:** 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 1.10, 1.11, 1.12, 1.13, 1.14, 1.15, 1.16, 1.17, 1.18.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 26 | 38 | 1 |
| 27 | 39 | 2–7 |
| 28 | 40 | 8–13 |
| 29 | 41 | 14–16 |
| 30 | 42 | 17–18 |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 1,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

### Chapter 2

**The Matrix Exponential** — [S10, Ch. 2, §2.6, Exercises 1–11, printed pp. 46–48, PDF pp. 58–60].

**Source recheck — 2026-11-17:** all three original exercise pages and the following Chapter 3 boundary were re-inspected at 200 dpi before the archival pass. The ordered keys 2.1–2.11 and the total 11 agree with the source ledger. All eleven keys now reconcile one-to-one with LA668–LA678; the completion record below states the proof and validation boundaries.

**Expected ordered keys:** 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10, 2.11.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 46 | 58 | 1–5 |
| 47 | 59 | 5 (hint continued), 6–9 |
| 48 | 60 | 10–11 |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 2,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

### Chapter 3

**Lie Algebras** — [S10, Ch. 3, §3.9, Exercises 1–22, printed pp. 73–75, PDF pp. 85–87].

**Expected ordered keys:** 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10, 3.11, 3.12, 3.13, 3.14, 3.15, 3.16, 3.17, 3.18, 3.19, 3.20, 3.21, 3.22.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 73 | 85 | 1–4 |
| 74 | 86 | 5–15 |
| 75 | 87 | 15 (hint continued), 16–22 |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 3,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

### Chapter 4

**Basic Representation Theory** — [S10, Ch. 4, §4.9, Exercises 1–14, printed pp. 105–107, PDF pp. 116–118].

**Expected ordered keys:** 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 4.10, 4.11, 4.12, 4.13, 4.14.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 105 | 116 | 1–7 |
| 106 | 117 | 7 (hint continued), 8–13 |
| 107 | 118 | 14 |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 4,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

### Chapter 5

**The Baker–Campbell–Hausdorff Formula and Its Consequences** — [S10, Ch. 5, §5.11, Exercises 1–14, printed pp. 135–137, PDF pp. 145–147].

**Expected ordered keys:** 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 5.10, 5.11, 5.12, 5.13, 5.14.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 135 | 145 | 1 |
| 136 | 146 | 2–10 |
| 137 | 147 | 11–14 |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 5,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

### Chapter 6

**The Representations of $\mathrm{sl}(3;\mathbb C)$** — [S10, Ch. 6, §6.9, Exercises 1–12, printed pp. 165–167, PDF pp. 173–175].

**Expected ordered keys:** 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9, 6.10, 6.11, 6.12.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 165 | 173 | 1–7 |
| 166 | 174 | 8–12 |
| 167 | 175 | 12 (continued) |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 6,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

### Chapter 7

**Semisimple Lie Algebras** — [S10, Ch. 7, §7.8, Exercises 1–14, printed pp. 193–196, PDF pp. 200–203].

**Expected ordered keys:** 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 7.10, 7.11, 7.12, 7.13, 7.14.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 193 | 200 | 1 |
| 194 | 201 | 2–8 |
| 195 | 202 | 8 (continued), 9–12 |
| 196 | 203 | 12 (continued), 13–14 |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 7,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

### Chapter 8

**Root Systems** — [S10, Ch. 8, §8.12, Exercises 1–14, printed pp. 238–240, PDF pp. 245–247].

**Expected ordered keys:** 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 8.10, 8.11, 8.12, 8.13, 8.14.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 238 | 245 | 1–3 |
| 239 | 246 | 3 (continued), 4–12 |
| 240 | 247 | 13–14 |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 8,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

### Chapter 9

**Representations of Semisimple Lie Algebras** — [S10, Ch. 9, §9.8, Exercises 1–7, printed pp. 264–265, PDF pp. 271–272].

**Expected ordered keys:** 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 264 | 271 | 1–3 |
| 265 | 272 | 4–7 |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 9,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

### Chapter 10

**Further Properties of the Representations** — [S10, Ch. 10, §10.9, Exercises 1–10, printed pp. 305–306, PDF pp. 311–312].

**Expected ordered keys:** 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9, 10.10.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 305 | 311 | 1–7 |
| 306 | 312 | 8–10 |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 10,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

### Chapter 11

**Compact Lie Groups and Maximal Tori** — [S10, Ch. 11, §11.8, Exercises 1–10, printed pp. 341–343, PDF pp. 346–348].

**Expected ordered keys:** 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7, 11.8, 11.9, 11.10.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 341 | 346 | 1–3 |
| 342 | 347 | 3 (continued), 4–9 |
| 343 | 348 | 9 (continued), 10 |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 11,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

### Chapter 12

**The Compact Group Approach to Representation Theory** — [S10, Ch. 12, §12.7, Exercises 1–9, printed pp. 371–372, PDF pp. 375–376].

**Expected ordered keys:** 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 371 | 375 | 1–3 |
| 372 | 376 | 4–9 |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 12,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

### Chapter 13

**Fundamental Groups of Compact Lie Groups** — [S10, Ch. 13, §13.9, Exercises 1–15, printed pp. 405–407, PDF pp. 409–411].

**Expected ordered keys:** 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.7, 13.8, 13.9, 13.10, 13.11, 13.12, 13.13, 13.14, 13.15.

| Printed page | PDF page | Original exercise numbers |
| ---: | ---: | --- |
| 405 | 409 | 1–7 |
| 406 | 410 | 7 (continued), 8–12 |
| 407 | 411 | 12 (continued), 13–15 |

```dataview
TABLE WITHOUT ID
  number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) AS "Hall exercise",
  file.link AS "Archived note",
  topic AS "Topic",
  status AS "Learning status"
FROM #exercise
FLATTEN split(source, ";") AS locator
WHERE contains(locator, "Brian C. Hall,") AND contains(locator, "Ch. 13,")
SORT number(regexreplace(locator, ".*Exercise ([0-9]+),.*", "$1")) ASC
```

## Appendices and Erratum

| Unit | Original title | Printed pages | PDF pages | Numbered-exercise boundary |
| --- | --- | --- | --- | --- |
| Erratum | Correction to author name | E1 | 412 | No exercises |
| A | Linear Algebra Review | 409–419 | 413–423 | No separate numbered exercise set |
| B | Differential Forms | 421–425 | 424–428 | No separate numbered exercise set |
| C | Clebsch–Gordan Theory and the Wigner–Eckart Theorem | 427–436 | 429–438 | No separate numbered exercise set |
| D | Peter–Weyl Theorem and Completeness of Characters | 437–443 | 439–445 | No separate numbered exercise set |

**Audit scope:** the contents (printed p. x / PDF p. 10), the complete appendix text layer (PDF pp. 413–445), and targeted original images were checked. The targeted images include Appendix A's opening, its Definition A.9 property list, and Appendix D's opening; the complete Erratum page was inspected. This is a contents/text-layer inventory with targeted visual verification, not an assertion that every appendix page was visually audited. Numbered properties in definitions are not exercises; Appendix D's reference to Exercise 5 points back to Chapter 12 and adds no source key.

## Source Issues and Figure Boundaries

These entries identify source issues and the figures needed to read the archived questions. The exercise notes retain the printed text alongside the corrections.

- **Chapter 1, Exercise 2**, printed p. 27 / PDF p. 39. The form in (1.7) is real. [[04 - Linear Algebra and Modules/Exercises/Exercise LA652 - The Inverse Criterion for Symplectic Matrices|LA652]] explains the implicit real-entry hypothesis and gives a complex matrix satisfying the inverse identity outside $Sp(1;\mathbb R)$.
- **Chapter 2, Exercise 5 hint**, printed p. 47 / PDF p. 59: the displayed power of an upper triangular matrix has bottom-right entry $b^m$, although the original matrix has bottom-right entry $d$. [[04 - Linear Algebra and Modules/Exercises/Exercise LA672 - The Exponential of a Two by Two Triangular Matrix|LA672]] preserves the original hint, gives an $m=1$ counterexample, and proves the corrected formula with $d^m$. The exponential formula itself remains valid, including the repeated-diagonal limit.
- **Chapter 3, Definition 3.15**, printed p. 54 / PDF p. 66. Hall calls the descending commutator sequence the “upper central series.” [[04 - Linear Algebra and Modules/Exercises/Exercise LA679 - Nilpotence of Strictly Upper Triangular Matrices|LA679]] specifies the recurrence and gives the usual lower-central-series terminology.
- **Chapter 3, Exercise 15 hint**, printed p. 75 / PDF p. 87. The printed phrase omits the verb defining $B_k=A_{j_k}$. [[04 - Linear Algebra and Modules/Exercises/Exercise LA685 - Compact Matrix Groups Have Finitely Many Components|LA685]] preserves the printed hint and introduces the subsequence explicitly in the proof.
- **Chapter 3, Corollary 3.47**, printed pp. 71–72 / PDF pp. 83–84. Lemma 3.48 estimates $A(s)A(t)^{-1}$ near the identity. Applying it to the path $u\mapsto A(u)^{-1}$ gives the estimate for $A(s)^{-1}A(t)$ needed by the ordered product in the proof. See [[06 - Representation Theory/Exercises/Exercise Rep170 - Normal Matrix Lie Subgroups and Lie Ideals|Rep170]], [[04 - Linear Algebra and Modules/Exercises/Exercise LA686 - Exponential Surjectivity for Connected Abelian Matrix Groups|LA686]] and [[06 - Representation Theory/Exercises/Exercise Rep175 - Kernel of the Adjoint Representation|Rep175]].
- **Chapter 5, Exercise 14(b)**, printed p. 137 / PDF p. 147: the target of a Lie group homomorphism is printed as the Lie algebra $\mathrm{gl}(N;\mathbb C)$; the apparent intended target is $GL(N;\mathbb C)$.
- **Chapter 6, §6.5**, printed pp. 153–154 / PDF pp. 161–162. [[06 - Representation Theory/Exercises/Exercise Rep201 - The Symmetric Square of the Standard sl3 Representation|Rep201]] distinguishes the highest weight vectors $e_1,f_1$ from their weights. [[06 - Representation Theory/Exercises/Exercise Rep202 - Two Tensor Products of Fundamental sl3 Representations|Rep202]] checks the reversed entries for $e_2\otimes f_3$ and $e_3\otimes f_2$. The two weights are $(-2,1)$ and $(1,-2)$ in that order.
- **Chapter 6, Exercise 12(a)**, printed p. 166 / PDF p. 174. [[06 - Representation Theory/Exercises/Exercise Rep206 - Gram Matrix of Two sl3 Lowering Paths|Rep206]] preserves the incomplete phrase “Using and the commutation relations” and identifies the locally undefined $\mu$ with the highest weight $(m_1,m_2)$ from the setup.
- **Chapter 7, Proposition 7.4**, printed p. 171 / PDF p. 178. After (7.1) the second pair of quantified variables must be $Y,Z$ instead of the printed $X,Y$. See [[04 - Linear Algebra and Modules/Exercises/Exercise LA701 - A Real Form and Trace Inner Product for Adjoint-Stable Matrix Lie Algebras|LA701]] and [[06 - Representation Theory/Exercises/Exercise Rep210 - Invariance and Nondegeneracy of the Killing Form|Rep210]].
- **Chapter 7, coroot normalization**, printed p. 178 / PDF p. 185. The second argument in (7.8) must be $H_\alpha$ to give $\langle\alpha,H_\alpha\rangle=2$. See [[06 - Representation Theory/Exercises/Exercise Rep209 - The Real and Complex Decompositions of so4|Rep209]].
- **Chapter 7, classical roots.** [[06 - Representation Theory/Exercises/Exercise Rep213 - Simplicity of Complex so5|Rep213]] checks the two rows $2k-1,2k$ of the short-root block in §7.7.3 (printed p. 191 / PDF p. 198). [[01 - Group Theory/Exercises/Exercise G383 - Signed Permutations as the Weyl Groups of Types B and C|G383]] computes $a_j-a_k$ for (7.25) in §7.7.4 (printed p. 193 / PDF p. 200). Both final root lists remain valid.
- **Chapter 8, Exercise 4**, printed p. 239 / PDF p. 246. The variables $u$ and $\beta$ appear in the proof of Lemma 8.26, outside the lemma's statement (printed p. 214 / PDF p. 221). [[06 - Representation Theory/Exercises/Exercise Rep218 - Failure of the Length Test for a Nonsimple Root|Rep218]] distinguishes failure of the unique separating hyperplane argument at $u=e$ from failure of the first-factor conclusion for a longer word in arbitrary root reflections.
- **Chapter 8, Exercise 5**, printed p. 239 / PDF p. 246. The hint prints the orthogonal complement of $E$. The reflection argument requires the complement of $V$ in $E$. See [[06 - Representation Theory/Exercises/Exercise Rep219 - Irreducibility of the Weyl Group Action|Rep219]]. Exercises 2, 3 and 10 preserve and explain missing words.
- **Chapter 8, figures.** [[06 - Representation Theory/Exercises/Exercise Rep224 - The Nonreduced Root System BCn|Rep224]] matches the twelve roots of $BC_2$ to Figure 7.1 (printed p. 181 / PDF p. 188). [[01 - Group Theory/Exercises/Exercise G386 - Automorphisms of the Classical and Exceptional Dynkin Diagrams|G386]] uses the arrows and branch lengths in Figures 8.22–8.23 (printed pp. 235–236 / PDF pp. 242–243). All three images are direct crops.
- **Chapter 9, PBW indices.** Theorem 9.10 prints “each $n_k$” for the exponents in (9.8) (printed p. 250 / PDF p. 257). All $k$ exponents vary independently. The hint to Exercise 4 drops a comma in the coefficient subscript from (9.22) (printed pp. 257, 265 / PDF pp. 264, 272). See [[04 - Linear Algebra and Modules/Exercises/Exercise LA705 - Injectivity for Enveloping Algebras of Lie Subalgebras|LA705]] and [[04 - Linear Algebra and Modules/Exercises/Exercise LA706 - Unique PBW Expansion over a Borel Subalgebra|LA706]].
- **Chapter 9, Exercise 5**, printed p. 265 / PDF p. 272. Hall uses $W_\mu$ for both modules, then writes $V_\mu$ for the source. Definition 9.12 and Proposition 9.18 reserve $W_\mu$ for the Verma module and $V_\mu$ for its irreducible quotient (printed pp. 256, 259 / PDF pp. 263, 266). [[06 - Representation Theory/Exercises/Exercise Rep225 - The Universal Property of a Verma Module|Rep225]] proves the surjection from the Verma module to the specified cyclic representation and gives a counterexample to the irreducible-source interpretation.
- **Chapter 10, Exercise 6.** The hint on printed p. 305 / PDF p. 311 needs a nonempty set. [[09 - Set Theory and Foundations/Exercises/Exercise ST18 - Linear Extensions of Finite Partially Ordered Sets|ST18]] treats the empty case and explains why the matrix printed in Proposition 10.38 is the transpose of the intended upper triangular matrix (printed p. 304 / PDF p. 310).
- **Chapter 10, figures.** [[06 - Representation Theory/Exercises/Exercise Rep231 - The Weyl Dimension Formula for B2|Rep231]] uses the left panel of Figure 8.7 (printed p. 210 / PDF p. 217). [[06 - Representation Theory/Exercises/Exercise Rep232 - The Weyl Dimension Formula for G2|Rep232]] uses Figures 8.6 and 8.11 (printed pp. 209, 221 / PDF pp. 216, 228). The three direct crops preserve Hall's short-root-first convention. Formula (8.8) fixes the repeated index in the explanation of fundamental weights (printed pp. 219–220 / PDF pp. 226–227).
- **Chapter 10, Exercises 9–10**, printed p. 306 / PDF p. 312. [[04 - Linear Algebra and Modules/Exercises/Exercise LA707 - The Type A Weyl Denominator as a Vandermonde Determinant|LA707]] tests the extra $i$ on the left of (10.39) in rank one and derives the determinant using Definition 10.15 and Lemma 10.28. [[06 - Representation Theory/Exercises/Exercise Rep233 - Highest Weights of Dual Representations|Rep233]] proves (c) for all finite-dimensional representations and exhibits an infinite-dimensional counterexample.
- **Chapter 11, Exercises 2 and 5.** The circle coordinates in Proposition 11.4 omit $i$ on printed p. 312 / PDF p. 317. Its proof uses $e^{2\pi i\theta_j}$ and the character calculation in [[06 - Representation Theory/Exercises/Exercise Rep234 - Continuous Characters of a Torus|Rep234]] (printed p. 314 / PDF p. 319). After Theorem 11.36, the ambient group for maximal commutativity is $K$ (printed p. 337 / PDF p. 342). [[04 - Linear Algebra and Modules/Exercises/Exercise LA710 - A Maximal Commutative Subgroup of SO(n) Outside Every Torus|LA710]] explains the connectedness assumption in Lemma 11.37.
- **Chapter 11, Exercise 10**, printed p. 343 / PDF p. 348. [[04 - Linear Algebra and Modules/Exercises/Exercise LA713 - A Matrix Exponential Realizing the sl2 Reflection|LA713]] distinguishes the real coroot of Definition 11.34 from the complex coroot in the standard triple. They differ by a factor of $i$. The sign reversal in (11.19) holds for both [S10, §11.7, printed pp. 335–337, PDF pp. 340–342].
- **Chapter 12, integrality.** The introduction to Proposition 12.5 reverses the general implication (printed p. 347 / PDF p. 351). Proposition 12.7(2) proves that analytic integrality implies algebraic integrality (printed p. 348 / PDF p. 352). [[06 - Representation Theory/Exercises/Exercise Rep238 - Algebraic and Analytic Integrality for SU(2)|Rep238]] proves the converse directly for $\mathrm{SU}(2)$.
- **Chapter 12, Exercises 3–4**, printed pp. 371–372 / PDF pp. 375–376. The line following (12.25) interchanges $V$ and $W$. [[06 - Representation Theory/Exercises/Exercise Rep240 - Intertwiners as Fixed Points in Hom|Rep240]] and [[04 - Linear Algebra and Modules/Exercises/Exercise LA714 - The Equivariant Isomorphism from the Dual Tensor Product to Hom|LA714]] use $A:V\to W$, consistent with the proof of Theorem 12.15.
- **Chapter 12, Exercises 6–7**, printed p. 372 / PDF p. 376. The shift in (12.20) uses integer levels. The origin in the hint to 7(a) belongs to $V=L^{-1}(0)$. [[02 - Ring Theory/Exercises/Exercise R474 - Division of a Global Power Series by an Affine Function|R474]] explains why opposite labels of the same hyperplane must be counted only once in the application to (12.22).
- **Chapter 12, Exercises 8–9.** The space in Conclusion 12.28 is $\mathcal C(K)$ (printed p. 368 / PDF p. 372). The determinant in the proof of Proposition 12.24 is restricted to $\mathfrak t^\perp$ (printed p. 361 / PDF p. 365). [[06 - Representation Theory/Exercises/Exercise Rep243 - The Weyl Integration Density for U(n)|Rep243]] corrects $j\le k$ to $j<k$ (printed p. 372 / PDF p. 376). The printed product vanishes identically.
- **Chapter 13, Exercises 1–4.** The common coordinates on printed p. 405 / PDF p. 409 require the trace-zero hyperplane for $\mathrm{SU}(n)$, as explained in [[04 - Linear Algebra and Modules/Exercises/Exercise LA716 - Coroots and Periods for SU(n)|LA716]]. The odd orthogonal and symplectic calculations also check the two Chapter 7 index corrections above. All four use $e^{2\pi H}$.
- **Chapter 13, Exercises 5–6.** [[04 - Linear Algebra and Modules/Exercises/Exercise LA720 - Three Quotients of Period Lattices|LA720]] identifies the reference to “Example 5” after Example 13.19 as the calculation assigned to Exercise 5 (printed p. 382 / PDF p. 386). [[06 - Representation Theory/Exercises/Exercise Rep244 - The Nontrivial Loop in SO(n)|Rep244]] distinguishes a straight lift from its exponential image and the cover of $\mathrm{SO}(3)$ from the higher-dimensional inclusion argument (printed pp. 378, 381 / PDF pp. 382, 385).
- **Chapter 13, Exercise 10**, printed p. 406 / PDF p. 410. [[04 - Linear Algebra and Modules/Exercises/Exercise LA721 - Reflection in a Translated Hyperplane|LA721]] keeps the printed $s:V\to V$ and proves the reflection identity on the ambient space $E$. Even when the translation is zero, a nonzero normal displacement takes the input out of $V$.
- **Chapter 13, Exercise 13.** [[06 - Representation Theory/Exercises/Exercise Rep249 - Extended Dynkin Diagrams in Rank Two|Rep249]] compares the root arrows and coroot dots in Figures 13.3–13.5 (printed pp. 392–393 / PDF pp. 396–397) with the extra black vertices in Figure 13.8 (printed p. 407 / PDF p. 411). The four figures are direct crops. In both $B_2$ and $G_2$ one simple root makes a right angle with $-\beta$.
- **Chapter 13, Exercise 14.** [[06 - Representation Theory/Exercises/Exercise Rep250 - Compact Groups with an Asymmetric Alcove|Rep250]] uses the factor $i$ missing in the proof of Proposition 13.40, as in Proposition 13.31, and reads the ambient space in Definition 13.41 as $\mathfrak t$ (printed pp. 393, 401 / PDF pp. 397, 405).

## Counting and Proof Boundaries

- One original exercise number corresponds to one complete note; subparts and printed hints stay with it.
- When a problem or printed hint refers to another passage, the note restates the relevant hypotheses, definitions, formulas, or conclusions below the original question, with printed and PDF page numbers.
- Coverage is reconciled against the ordered source keys, reporting missing labels, duplicate mappings, unexpected labels, and unparsed Hall locators. File counts alone do not establish completeness.
- Chapter mapping tables use the canonical readable source beginning with `Brian C. Hall,` and the explicit second-edition chapter, section, exercise, and printed/PDF locator. The overview also detects structured S10 candidates and reports absent, ambiguous, conflicting, or non-second-edition readable provenance for reconciliation.
- A chapter remains source-audited but unarchived until its numbered notes exist. Even complete live mappings require the final source/proof checks before the permanent completion record is set.
- Source statements, independent derivations, named imported results, computational checks, and source defects are distinguished in each note.
- Matrix calculations, forms, and finite-dimensional matrix topology are routed to Linear Algebra and Modules. Primarily group-theoretic center and quotient arguments are routed to Group Theory. Algebra homomorphisms and polynomial divisibility or grading go to Ring Theory. Linear extensions of finite posets go to Set Theory and Foundations. Representation-theoretic exercises are routed to Representation Theory.
- Hall's noncompact groups $Sp(n;\mathbb R)$ and $Sp(n;\mathbb C)$ act on dimension $2n$; the compact group $Sp(n)$ is $Sp(n;\mathbb C)\cap U(2n)$. Artin's $SP_{2n}(\mathbb R)$ denotes Hall's $Sp(n;\mathbb R)$, not compact $Sp(n)$.
- A completed archive does not certify every imported theorem or alter learning status or the Exercise Manager queue.

## Chapter Completion Records

**Chapter 1 complete — 18/18 — 2026-11-12.** The ordered source keys 1.1–1.18 reconcile one-to-one with **LA651–LA667 (17 notes)** in Linear Algebra and Modules and **G379 (1 note)** in Group Theory. Final Chapter 1 exceptions: **missing labels 0; duplicate mappings 0; unexpected labels 0; unparsed locators 0**. The complete readable citations agree with the structured S10 references and the original printed/PDF page anchors.

Every note preserves the complete English problem and any printed hint, supplies progressive hints and a complete independent derivation, and received a non-author mathematical review. Hall's forward Theorem 1.6 remains a named source input; Exercise 6 supplies its converse independently. The proofs explicitly handle the compact/noncompact symplectic notation, the orientation requirement in Exercise 15, the noncircular kernel calculation in Exercise 16, the nonclosed homomorphism image in Exercise 17, and the local-to-global argument in Exercise 18. Exercise 12 preserves the printed endpoint values and explains the resulting path direction; this does not affect connectedness.

All 18 learning statuses remain `not-started`. Whole-book coverage at this checkpoint is **18/170**, leaving **152** source keys unarchived, with no duplicate, unexpected, or unparsed Hall mappings. Chapters 2–13 are source-audited but not archived. Exact symbolic checks confirmed the two-dimensional symplectic determinant identity, the Heisenberg product and commutator, SU(2) norm/determinant identities, the orientation-adjustment rotation formula, and the centralizer spanning identity; these checks supplement the written proofs.

Validation covered note metadata, filenames and numbering, source/page reconciliation, path-qualified links and chapter anchors, balanced Obsidian mathematics, the English-only scan of all 2,581 exercise/concept notes, and discovery by the Study Progress exercise-tag filter. The live coverage JavaScript was executed against actual vault metadata and exercised with duplicate, unexpected, mismatched, missing-readable, ambiguous-segment, wrong-edition, and malformed-reference cases. These are source, proof, and static/runtime-script checks, not an Obsidian reading-view render test. No exercise-manager state, generated list, Base, or Canvas was edited.

**Chapter 2 complete — 11/11 — 2026-11-17.** The ordered source keys 2.1–2.11 reconcile one-to-one with **LA668–LA678**, all in Linear Algebra and Modules. Final Chapter 2 exceptions: **missing labels 0; duplicate mappings 0; unexpected labels 0; unparsed locators 0**. The complete source statements, original hints, and printed/PDF anchors were checked on the original exercise pages, with Definition 2.2, Example 2.5, equation (2.6), the local logarithm results, and Appendix A.4–A.5 checked where used. The structured S10 references agree with the readable citations.

The notes give complete independent derivations, including all parts of Exercise 9, and each received non-author mathematical review. Theorem A.4 triangularization and Theorem A.5 generalized-eigenspace decomposition are named imported inputs: the inspected appendix states them without full proofs. Theorem 2.8 is used only with its precise local hypotheses; the global nilpotent and invertible-complex-matrix results are proved in the exercise notes, rather than falsely attributed to a source-written proof of Theorem 2.10. Exercise 5 visibly preserves and corrects its hint defect; Exercise 8 specifies forward time and the exceptional stable line.

Added shared prerequisites: [[04 - Linear Algebra and Modules/Concepts/Hilbert-Schmidt Norm|Hilbert–Schmidt Norm]] and [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms|Matrix Logarithms]], each with dynamic exercise backlinks and an entry in the existing topic hub. They distinguish Hall's inner-product convention, the identity norm $\|I_n\|=\sqrt n$, local inverse conditions, terminating nilpotent series, complex existence, and nonuniqueness. Figure 2.1 was checked with Exercise 8; it is illustrative and supplies no required figure-specific data, so no raster asset is retained.

All 11 new learning statuses remain `not-started`. Whole-book coverage at that checkpoint was **29/170**, leaving **141** source keys unarchived, with no duplicate, unexpected, or unparsed Hall mappings. Chapters 3–13 still awaited archival at that checkpoint. Validation covered numbering, YAML, page anchors, links, balanced Obsidian mathematics, dynamic backlinks, the Study Progress exercise-tag filter, and an English-only scan of all **2,594** exercise/concept files. Exact symbolic checks covered the noncommuting product rule, complex unitary norm invariance, triangular powers and exponentials, the trace-zero and explicit $2\times2$ formulas, both flow equations and eigenpairs, and the nilpotent inverse identities for Jordan sizes 1–5. Finite checks supplement the written proofs. The live coverage script was executed against actual vault metadata; these checks do not constitute an Obsidian reading-view render test.

**Chapter 3 complete — 22/22 — 2026-11-25.** The ordered source keys 3.1–3.22 reconcile one-to-one with **LA679–LA691** (13 notes), **Rep168–Rep175** (8 notes), and **G380** (1 note). Final Chapter 3 exceptions are **missing labels 0, duplicate mappings 0, unexpected labels 0, and unparsed locators 0**. The original §3.9 pages (printed pp. 73–75, PDF pp. 85–87) and the Chapter 4 boundary were re-inspected at 200 dpi before writing. Exercise 15 includes its continued hint and both page numbers. No exercise requires a source figure.

All notes preserve the printed problems and hints, supply progressive hints and complete independent derivations, and received a non-author mathematical review. The notes name Hall's local subgroup logarithm, exponential generation, and Lie-group differential results where used. The unitary spectral theorem is a named input, and Exercise 22 uses the real Jordan form under the permission in its printed hint. The two existing concept notes [[06 - Representation Theory/Concepts/Lie Algebras|Lie Algebras]] and [[04 - Linear Algebra and Modules/Concepts/Matrix Logarithms|Matrix Logarithms]] now cover the lower central series, real forms, and the group-dependent logarithm neighborhood.

All 22 learning statuses are `not-started`. Whole-book coverage at that checkpoint was **51/170**, with **119** source keys remaining and no duplicate, unexpected, or unparsed Hall mappings. Validation covered English prose, exercise metadata, path-qualified links, section anchors, Obsidian formula delimiters, and Study Progress tag discovery. The live ledger was executed against the actual exercise metadata. Exact symbolic checks verified strict upper triangular support, the finite-subgroup logarithm example, Lorentz blocks, Lie brackets, iterated commutators, and representative exponential formulas.

**Chapter 4 complete — 14/14 — 2026-12-21.** The ordered keys 4.1–4.14 map to **Rep176–Rep181**, **LA692**, and **Rep182–Rep188** in that order. Exercise 7 uses only the universal property and bases of vector-space tensor products. The other thirteen exercises use representation theory. The chapter has **0 missing labels, 0 duplicate mappings, 0 unexpected labels, and 0 unparsed locators**. All readable citations agree with the structured S10 keys. The chapter brings coverage to **65/170**, leaving **105** numbered exercises.

The original §4.9 pages (printed pp. 105–107, PDF pp. 116–118) and the Chapter 5 boundary were checked at 200 dpi. The notes include the printed hints, including the continuation of Exercise 7, and state the relevant results where a question only cites a number. Each solution was independently derived and reviewed. Exercise 12 distinguishes Hall's degree index from the dimension index in [[06 - Representation Theory/Concepts/sl2 Representations|sl₂ Representations]]. Exercise 14 transfers conjugation through the Lie algebra action because the individual exponential factors lie outside $\mathrm{SU}(2)$.

All 14 learning statuses remain `not-started`. The live archive and the shared overview were checked against exercise metadata. Exact calculations verified the cross-product intertwiner, Heisenberg and rotation actions, and the two tensor actions. For highest weights $0$ through $11$ they also checked the brackets, the Casimir scalar, periodicity, and weight reversal. These finite checks supplement the proofs.

**Chapter 5 complete — 14/14 — 2026-12-26.** The ordered keys 5.1–5.6 map to **LA693–LA698** for matrix exponentials, logarithms and commutator calculations. Keys 5.7–5.14 map to **Rep189–Rep196** for integration, universal covers and connected Lie subgroups. The readable citations and structured S10 keys agree. Reconciliation found **0 missing labels, 0 duplicate mappings, 0 unexpected labels and 0 unparsed locators**. Coverage reached **79/170**, leaving **91** numbered exercises. All 14 learning statuses remain `not-started`.

The original §5.11 pages (printed pp. 135–137, PDF pp. 145–147) and the Part II boundary on PDF p. 148 were checked at 200 dpi. The notes preserve the remark in Exercise 1 and the printed hints in Exercises 5, 11 and 14(a). The solutions were independently derived and reviewed. Exercise 5 uses the removable value $1$ at $\alpha=0$. In Exercise 7 the two copies of the midpoint represent one partition point. The assigned Step 4 belongs to Theorem 5.10, which is used in the proof of Theorem 5.6. Exercise 14(b) retains the printed $\mathfrak{gl}(N;\mathbb C)$ and explains why the group map must take values in $\mathrm{GL}(N;\mathbb C)$. Ado's theorem is an external assumption in that exercise.

[[06 - Representation Theory/Concepts/Exponential Map|Exponential Map]] now distinguishes the local BCH formula from its terminating triangular case and the differential from its left translation. Exact checks covered the cubic coefficients, the order of path increments, Heisenberg products and the bracket table of $\mathfrak{su}(2)$.

**Chapter 6 complete — 12/12 — 2026-12-26.** Keys 6.1–6.4, 6.6–6.8 and 6.10–6.12 map in order to **Rep197–Rep206**. The tensor product inner product in 6.5 maps to **LA699**. The action kernel in 6.9 maps to **G381**. The readable citations and structured S10 keys agree. Reconciliation found **0 missing labels, 0 duplicate mappings, 0 unexpected labels and 0 unparsed locators**. Coverage reached **91/170** with **79** exercises remaining. All 12 learning statuses remain `not-started`.

The source audit covered §6.9 (printed pp. 165–167, PDF pp. 173–175) and the Chapter 7 boundary on PDF p. 176. The original questions include both parts after the opening request in Exercise 10 and the continuation of Exercise 12. Exercises 2, 5, 10 and 12 retain their printed hints. All solutions are independent derivations. Direct crops of Figures 6.2–6.4 (printed pp. 157–159, PDF pp. 165–167) accompany Exercises 3(c), 10 and 12, with one shared copy of Figure 6.2. Exact lowering calculations recover all four target multiplicities in Figure 6.4 in reading order, $2,2,1,2$.

**Chapter 7 complete — 14/14 — 2026-12-26.** The matrix inner products and real form in 7.3 and 7.5 map to **LA700–LA701**. The signed permutation groups in 7.10–7.11 map to **G382–G383**. The remaining keys 7.1–7.2, 7.4, 7.6–7.9 and 7.12–7.14 map in order to **Rep207–Rep216**. Readable citations and structured S10 keys agree. Reconciliation found **0 missing labels, 0 duplicate mappings, 0 unexpected labels and 0 unparsed locators**. Coverage reached **105/170**, leaving **65** exercises. All 14 learning statuses remain `not-started`.

The source audit covered §7.8 (printed pp. 193–196, PDF pp. 200–203) through the Chapter 8 boundary on PDF p. 204. Exercises 8 and 12 retain their continuations. Exercises 6, 8, 12, 13 and 14 retain their printed hints, and Exercises 8 and 11 retain all three printed notes. No figure is required. The solutions are independent derivations. In [[06 - Representation Theory/Exercises/Exercise Rep214 - Complexifying a Complex Simple Lie Algebra Viewed as Real|Rep214]] the canonical factors are $\mathfrak g$ and $\overline{\mathfrak g}$. Identifying the second factor with $\mathfrak g$ over $\mathbb C$ uses the existence of a compact real form, an external theorem in Hall's treatment. The real simplicity argument and Exercises 13–14 do not require it.

Exact matrix calculations checked the root triples, adjoint trace identities, the unique proper nonzero ideal in Exercise 8 and the Lorentz brackets. Enumeration through rank six confirmed the two signed permutation descriptions. [[06 - Representation Theory/Concepts/Semisimple Lie Algebras|Semisimple Lie Algebras]] now distinguishes Hall's zero-center requirement from reductivity and explains the failure of the semisimple bracket conclusions in Exercise 8.

**Chapter 8 complete — 14/14 — 2026-12-26.** The subspace, dual basis and chamber tests in 8.2, 8.3 and 8.8 map to **LA702–LA704**. The group actions in 8.11, 8.12 and 8.14 map to **G384–G386**. Keys 8.1, 8.4–8.7, 8.9–8.10 and 8.13 map in order to **Rep217–Rep224**. Readable citations and structured S10 keys agree. Reconciliation found **0 missing labels, 0 duplicate mappings, 0 unexpected labels and 0 unparsed locators**. Coverage reached **119/170** with **51** exercises remaining. All 14 learning statuses remain `not-started`.

The audit covered §8.12 (printed pp. 238–240, PDF pp. 245–247) and the Chapter 9 boundary on PDF p. 248. Exercises 1(a), 2, 3, 5, 6 and 10 retain the printed hints, including the continuation of Exercise 3. The independent solutions distinguish the two readings of Exercise 4 and the real eigenspace argument in Exercise 6. Exact checks covered the rank-two root strings, dual Gram matrices, alternating product and all ordered root pairs of $BC_n$ through rank six. Vertex permutation counts confirmed the diagram automorphism groups for the classical families through rank eight and all five exceptional diagrams.

**Chapter 9 complete — 7/7 — 2026-12-26.** Keys 9.1–9.2 map to **R470–R471** for the universal property of a unital associative algebra. Keys 9.3–9.4 map to **LA705–LA706** for extending and regrouping ordered bases. Keys 9.5–9.7 map to **Rep225–Rep227** for the universal property, weight spaces and multiplicities of Verma modules. Readable citations and structured S10 keys agree. Reconciliation found **0 missing labels, 0 duplicate mappings, 0 unexpected labels and 0 unparsed locators**. Coverage reached **126/170** with **44** exercises remaining. All seven learning statuses remain `not-started`.

The audit covered §9.8 (printed pp. 264–265, PDF pp. 271–272) and the Chapter 10 boundary on PDF p. 273. Exercises 1, 3, 4 and 5 retain the printed hints. Exercise 5 retains its note. No exercise depends on a figure. The independent solutions include a proof without PBW for Exercise 2 and a reconstruction of the finite-basis proof of Corollary 9.11 for Exercise 3. The arbitrary-dimensional extension uses general PBW as an external input. Exercise 6 proves the direct sum assertion used in §9.6. An enumeration of 100 weight differences in type $A_2$ checked the multiplicities in Exercise 7.

**Chapter 10 complete — 10/10 — 2026-12-26.** Keys 10.1–10.3, 10.7–10.8 and 10.10 map to **Rep228–Rep233** for complete reducibility, Weyl alternation, dimensions and duality. Keys 10.4–10.5 map to **R472–R473** for divisibility and homogeneous components. Key 10.6 maps to **ST18** for linear extensions and 10.9 to **LA707** for the Vandermonde determinant. The readable citations agree with the structured S10 keys. Reconciliation found **0 missing labels, 0 duplicate mappings, 0 unexpected labels and 0 unparsed locators**. Coverage reached **136/170** with **34** exercises remaining. All ten learning statuses remain `not-started`.

The audit covered §10.9 (printed pp. 305–306, PDF pp. 311–312) and the Part III boundary on PDF p. 313. Exercises 2, 4, 5, 6 and 7 retain their printed hints. Exercise 10 keeps all three parts together. Independent checks covered 243 labeled partial orders through size four, both rank-two dimension products and the signed type $A$ determinant expansion.

**Chapter 11 complete — 10/10 — 2026-12-26.** Keys 11.1, 11.3, 11.5–11.6 and 11.9–11.10 map to **LA708–LA713** for lattice bases, eigenspaces, simultaneous diagonalization, trace and matrix exponentials. Keys 11.2, 11.4 and 11.7–11.8 map to **Rep234–Rep237** for torus characters and the differential topology of the torus theorem. The readable citations agree with the structured S10 keys. Reconciliation found **0 missing labels, 0 duplicate mappings, 0 unexpected labels and 0 unparsed locators**. Coverage reached **146/170** with **24** exercises remaining. All ten learning statuses remain `not-started`.

The audit covered §11.8 (printed pp. 341–343, PDF pp. 346–348) and the Chapter 12 boundary on PDF p. 349. Exercises 3 and 9 retain both pages. Exercises 2(a), 3, 5, 7(a) and 9(a) retain the printed hints, and Exercise 5 retains its note. No exercise requires a figure. The proofs include a signed count of every regular fiber in Exercise 4, compactly supported coordinate motions in Exercise 7 and direct chart calculations for the two claims assigned in Theorem 11.22.

**Chapter 12 complete — 9/9 — 2026-12-26.** Keys 12.1–12.3, 12.5 and 12.8–12.9 map to **Rep238–Rep243** for integrality, characters, intertwiners, matrix entries and the Weyl density. Keys 12.4 and 12.6 map to **LA714–LA715** for the tensor description of linear maps and hyperplane translation. Key 12.7 maps to **R474** for division of globally convergent power series. The readable citations agree with the structured S10 keys. Reconciliation found **0 missing labels, 0 duplicate mappings, 0 unexpected labels and 0 unparsed locators**. Coverage reached **155/170** with **15** exercises remaining. All nine learning statuses remain `not-started`.

The audit covered §12.7 (printed pp. 371–372, PDF pp. 375–376) and the Chapter 13 boundary on PDF p. 377. Exercise 1 retains its note. Exercises 5, 7(a) and 9 retain the printed hints. No exercise needs a figure. The independent proofs include a Fourier argument using symmetric powers and Fejér kernels, an invariant-kernel argument for (12.24), and two checks of the density using positive roots and real two-dimensional blocks.

**Chapter 13 complete — 15/15 — 2026-12-26.** Keys 13.1–13.5 and 13.10–13.11 map to **LA716–LA722** for period lattices, affine reflection and open strips. Keys 13.6–13.9 and 13.12–13.15 map to **Rep244–Rep251** for loops, covering maps, regular fibers, highest roots and Weyl orbits. Readable citations and structured S10 keys agree. Both the chapter and the full book have **0 missing labels, 0 duplicate mappings, 0 unexpected labels and 0 unparsed locators**. All 15 new learning statuses remain `not-started`.

The §13.9 audit covered printed pp. 405–407 / PDF pp. 409–411 through the Erratum boundary on PDF p. 412. The notes preserve the shared setup of Exercises 1–4, both pages of Exercises 7 and 12, the hints in Exercises 5 and 15, the parenthesis in Exercise 6 and the note in Exercise 14. All solutions are independent derivations. [[06 - Representation Theory/Exercises/Exercise Rep251 - The Closed Alcove as a Fundamental Domain|Rep251]] proves uniqueness on the boundary and checks the result on six grids for each of the three rank-two systems.

## Full-book review

**2026-12-26.** Reviewed the statements, solutions and primary methods of **170 exercises** against the chapter inventories above. The printed numbers, subparts, 58 hint blocks and 11 page continuations match the notes. All 13 distinct figure files match their source regions pixel for pixel at 400 dpi. The review changed **62 notes**. The question text, source keys, learning status and filenames are unchanged. Twenty-one hints now appear separately from the questions.

### Mathematical checks

- **Matrix calculations.** [[04 - Linear Algebra and Modules/Exercises/Exercise LA662 - Path Connectedness of the Special Orthogonal Group|LA662]] specifies the ordered basis for the rotation angle. [[04 - Linear Algebra and Modules/Exercises/Exercise LA676 - Exponential and Logarithm on Nilpotent and Unipotent Matrices|LA676]] separates the local inverse theorem from extension by a polynomial identity. [[04 - Linear Algebra and Modules/Exercises/Exercise LA682 - A Convergent Matrix Logarithm Outside the Lie Algebra|LA682]] varies the group of roots of unity to rule out a uniform logarithm neighborhood.
- **Irreducibility and duality.** [[06 - Representation Theory/Exercises/Exercise Rep185 - Subrepresentations of Two Copies of an Irreducible|Rep185]] makes the nonzero hypothesis explicit for the projective parametrization. [[06 - Representation Theory/Exercises/Exercise Rep220 - Uniqueness of a Weyl-Invariant Inner Product up to Scale|Rep220]] distinguishes the complex eigenvalue argument from the real reflection argument. [[06 - Representation Theory/Exercises/Exercise Rep238 - Algebraic and Analytic Integrality for SU(2)|Rep238]] distinguishes integral weights from the imaginary spectrum of a circle generator.
- **Hyperplanes and coverings.** [[02 - Ring Theory/Exercises/Exercise R474 - Division of a Global Power Series by an Affine Function|R474]] specifies convergence of the monomial series and explains why the positive-root convention prevents double counting. [[06 - Representation Theory/Exercises/Exercise Rep246 - Covering Homomorphisms from Lie Algebra Isomorphisms|Rep246]] distinguishes lifting exponential factors from proving surjectivity by open cosets. [[06 - Representation Theory/Exercises/Exercise Rep250 - Compact Groups with an Asymmetric Alcove|Rep250]] gives both local chart formulas before using discreteness of the kernel.
- **Proof scope.** The solutions are independent mathematical arguments. Named inputs include existence of compact real forms in [[06 - Representation Theory/Exercises/Exercise Rep214 - Complexifying a Complex Simple Lie Algebra Viewed as Real|Rep214]] and the arbitrary-dimensional PBW theorem for the extension discussed in [[04 - Linear Algebra and Modules/Exercises/Exercise LA705 - Injectivity for Enveloping Algebras of Lie Subalgebras|LA705]]. Exact checks included matrix identities, weight multiplicities, rank-two dimension products, signed Vandermonde determinants and orbits on closed alcoves. The finite checks supplement the proofs.

### Classification decisions

The review retained **84** Representation Theory, **72** Linear Algebra and Modules, **8** Group Theory, **5** Ring Theory and **1** Set Theory and Foundations notes. No exercise needed a new number.

- [[01 - Group Theory/Exercises/Exercise G381 - Normalizer and Centralizer of the Diagonal Cartan Subalgebra|G381]] proves normality via the kernel of a group action. [[04 - Linear Algebra and Modules/Exercises/Exercise LA709 - The Normalizer of the Diagonal Torus in SU(n)|LA709]] determines a normalizer by recovering the coordinate lines from a diagonal matrix with simple spectrum.
- [[04 - Linear Algebra and Modules/Exercises/Exercise LA667 - Continuous Characters of the Real Line|LA667]] uses a continuous local argument on scalar matrices. [[06 - Representation Theory/Exercises/Exercise Rep234 - Continuous Characters of a Torus|Rep234]] uses the induced Lie algebra map and integral periods to classify torus characters.
- [[06 - Representation Theory/Exercises/Exercise Rep235 - A Surjective Circle Map of Degree Zero|Rep235]] and [[06 - Representation Theory/Exercises/Exercise Rep236 - Moving a Point by Diffeomorphisms of a Rectangle|Rep236]] concern the mapping degree used in Hall’s torus theorem. The former tests the converse of the surjectivity criterion. The latter constructs the local motion used to prove invariance of degree. Both remain with compact Lie groups in Representation Theory.

## Next Archive Target

No numbered exercise remains in this edition. The final reconciliation covers **170/170** keys across **13/13** chapters. The [[#Appendices and Erratum|appendix and Erratum inventory]] adds no further exercise set.

## Related Navigation

- [[00 - Home/Index|Home]]
- [[04 - Linear Algebra and Modules/Linear Algebra and Modules Hub|Linear Algebra and Modules]]
- [[01 - Group Theory/Group Theory Hub|Group Theory]]
- [[02 - Ring Theory/Ring Theory Hub|Ring Theory]]
- [[06 - Representation Theory/Representation Theory Hub|Representation Theory]]
- [[09 - Set Theory and Foundations/Set Theory and Foundations Hub|Set Theory and Foundations]]
- [[00 - Home/Artin Exercise Archive|Artin Exercise Archive]]
- [[00 - Home/Lang Algebra Exercise Archive|Lang Algebra Exercise Archive]]
- [[00 - Home/Neukirch Algebraic Number Theory Exercise Archive|Neukirch Algebraic Number Theory Exercise Archive]]
- [[00 - Home/Diamond-Shurman Modular Forms Exercise Archive|Diamond–Shurman Modular Forms Exercise Archive]]
