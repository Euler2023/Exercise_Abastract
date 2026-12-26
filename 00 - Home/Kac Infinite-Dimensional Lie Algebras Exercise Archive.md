---
title: Kac Infinite-Dimensional Lie Algebras Exercise Archive
aliases:
  - Kac Exercise Archive
tags:
  - index
  - exercise-archive
  - kac-moody-algebras
source: "Victor G. Kac, Infinite-Dimensional Lie Algebras, 3rd ed., reprinted with corrections, Cambridge University Press, 1995"
source_id: S9
created: 2026-12-26
---

# Kac Infinite-Dimensional Lie Algebras Exercise Archive

**Chapters 1–2 are complete.** The two full chapters contain **27/27** numbered exercises. One additional exercise, [[#Individually verified exercises|10.9]], has been checked separately. Learning progress is tracked independently by [Study Progress](Study%20Progress.base).

## Source Identity

The [local third edition](<E:/project/math/ant/input/Victor G. Kac - Infinite-Dimensional Lie Algebras (1995, Cambridge University Press) - libgen.li.pdf>) was first published in 1990. This copy is the 1995 reprint with corrections. Source ID `S9` identifies this edition. Printed page 1 is PDF page 24.

## Chapter Coverage

| Chapter | Exercise section | Printed pages | PDF pages | Verified labels | Total | Status |
|---|---|---|---|---|---:|---|
| [[#Chapter 1|1. Basic Definitions]] | §1.8 | 12–14 | 35–37 | 1.1–1.16 | 16 | Complete |
| [[#Chapter 2|2. The Invariant Bilinear Form and the Generalized Casimir Operator]] | §2.10 | 27–28 | 50–51 | 2.1–2.11 | 11 | Complete |

## Live Coverage and Reconciliation

The table checks each exercise's source number, section, both page ranges and structured source key across all topics. A multipart or continued exercise counts once. The table includes individually verified exercises. The home coverage view counts only the full chapter ranges above.

```dataviewjs
const expected = new Map();
for (let i = 1; i <= 16; i++) {
    const span = i <= 7 ? "p. 12, PDF p. 35" : i <= 12 ? "p. 13, PDF p. 36"
        : i === 13 ? "pp. 13–14, PDF pp. 36–37" : "p. 14, PDF p. 37";
    expected.set("1." + i, span);
}
for (let i = 1; i <= 11; i++) {
    expected.set("2." + i, i <= 9 ? "p. 27, PDF p. 50" : "p. 28, PDF p. 51");
}
expected.set("10.9", "p. 185, PDF p. 208");
const exerciseSections = { 1: "8", 2: "10", 10: "11" };
const byNumber = new Map(), unexpected = [], unparsed = [];
for (const p of dv.pages("#exercise")) {
    const source = String(p.verified_source ?? p.source ?? "");
    const raw = p.source_refs?.array?.() ?? p.source_refs ?? [];
    const refs = (Array.isArray(raw) ? raw : [raw]).filter(r => /^S9\//i.test(r));
    if (!refs.length && !/Victor G\. Kac|Infinite-Dimensional Lie Algebras/i.test(source)) continue;
    const m = source.match(/^Victor G\. Kac, Infinite-Dimensional Lie Algebras, 3rd ed\., reprinted with corrections, Cambridge University Press, 1995, Ch\. (\d+), Section (\d+)\.(\d+), Exercise (\d+)\.([1-9]\d*), printed (pp?\. [\d–]+, PDF pp?\. [\d–]+)$/);
    if (!m || m[1] !== m[2] || m[1] !== m[4] || refs.length !== 1 ||
        refs[0] !== "S9/ch-" + m[1] + "/sec-" + m[3] + "/ex-" + m[5]) {
        unparsed.push(p.file.link);
        continue;
    }
    const key = m[1] + "." + m[5];
    if (!expected.has(key)) {
        unexpected.push(p.file.link);
        continue;
    }
    if (m[3] !== exerciseSections[m[1]] || m[6] !== expected.get(key)) {
        unparsed.push(p.file.link);
        continue;
    }
    if (!byNumber.has(key)) byNumber.set(key, []);
    byNumber.get(key).push(p.file.link);
}
const labels = Array.from(expected.keys());
const missing = labels.filter(k => !byNumber.has(k));
const repeated = labels.filter(k => byNumber.get(k)?.length > 1);
const clean = !(missing.length + repeated.length + unexpected.length + unparsed.length);
dv.paragraph("**" + (clean ? "Complete" : "Review required") + "** · " + byNumber.size + "/" + labels.length
    + " distinct numbers · missing " + missing.length + " · duplicated " + repeated.length
    + " · unexpected " + unexpected.length + " · unparsed or inconsistent " + unparsed.length);
if (unexpected.length) dv.list(unexpected);
if (unparsed.length) dv.list(unparsed);
dv.table(["Number", "Source pages", "Archived note"], labels.map(k => [
    k, "Printed " + expected.get(k), byNumber.get(k) ?? "Missing"
]));
```

## Chapter 1

Section 1.8 begins on printed p. 12. The last exercise ends before §1.9 on printed p. 14.

| Printed page | PDF page | Exercise numbers in order |
|---:|---:|---|
| 12 | 35 | 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7 |
| 13 | 36 | 1.8, 1.9, 1.10, 1.11, 1.12, 1.13 |
| 14 | 37 | 1.13 (continued), 1.14, 1.15, 1.16 |

**Reconciliation on 2026-12-26.** The chapter has 16 distinct source numbers and 16 matching notes. There are no missing, duplicated, unexpected or unparsed numbers. Three exercises use linear algebra, one uses finite group actions and twelve use Lie algebra methods. Both printed hints, in 1.9 and 1.11, are separate from the independent guidance and solutions.

### Reading the exercises

- The construction in [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Definition|Kac-Moody Algebras]] starts with arbitrary complex matrices. The generalized Cartan axioms enter where explicitly required. The row of the matrix indexes the coroot.
- Exercise 1.5 bounds multiplicities by counting bracket words. Exercise 1.6 uses [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Detecting a root vector|simultaneous lowering]] to test which combinations survive in the quotient. Exercise 1.7 uses the formal root-lattice grading in characteristic three.
- The local construction in 1.8 and the [[06 - Representation Theory/Concepts/Affine Lie Algebras|loop algebra]] in 1.14 distinguish generation by the local part, graded simplicity and ordinary simplicity.

### Source and proof boundaries

The printed questions and hints are retained. In 1.2 the realization of the submatrix uses the smaller Cartan space. In 1.5 the zero weight needs a separate qualification. The hint in 1.9 can be bypassed by finite support, and 1.11 must exclude the simple root itself from the comparison. Exercise 1.15 needs the evaluation pairing in the extra direction. The corresponding notes explain each reading.

The full conclusion of [[06 - Representation Theory/Exercises/Exercise Rep263 - Graded Simplicity and the Central Quotient of the Derived Algebra|Rep263]] fails for the centerless loop algebra. The independent proof recovers the derived algebra modulo its center under the original hypotheses and gives a sufficient extra hypothesis for the full algebra. General PBW, reductivity of faithful irreducible linear Lie algebras and finite-dimensional semisimple structure theory are identified where used.

## Chapter 2

Section 2.10 starts on printed p. 27 and ends on p. 28 before the bibliographical notes in §2.11.

| Printed page | PDF page | Exercise numbers in order |
|---:|---:|---|
| 27 | 50 | 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9 |
| 28 | 51 | 2.10, 2.11 |

**Reconciliation on 2026-12-26.** All 11 numbers match individual notes. Across both chapters there are 27 distinct numbers with no missing, duplicated, unexpected or unparsed entries. Three Chapter 2 exercises use linear algebra and eight use Lie algebra methods. The printed hints in 2.3 and 2.11 are recorded separately.

### Forms and Casimir operators

- Exercises 2.1–2.5 develop the [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Invariant forms and symmetrization|invariant form]]. In [[06 - Representation Theory/Exercises/Exercise Rep266 - Proportionality of Invariant Forms and Its Limits|2.5]] proportionality holds for restrictions from the full algebra. The Heisenberg and affine examples disprove the unrestricted claim about the derived algebra.
- Exercises 2.6–2.9 use [[06 - Representation Theory/Concepts/Kac-Moody Algebras#Restricted modules and the generalized Casimir|restricted modules]]. In [[04 - Linear Algebra and Modules/Exercises/Exercise LA728 - Dual Bases and Infinite Casimir Sums|2.7]] the ordered sum is independent of the dual bases. The tensor operator can depend on them even when both choices satisfy the finiteness condition of Proposition 2.8.
- Exercises 2.10–2.11 construct and reverse a [[06 - Representation Theory/Concepts/Lie Algebras#Double extension by a skew derivation|double extension]]. The reverse argument starts in positive dimension and uses the orthogonal complement of the derived algebra to find a central line.

## Individually verified exercises

Exercise 10.9 in §10.11 (printed p. 185, PDF p. 208) asks for both the Jacobi triple product and the quintuple product. The table above counts the two identities as one exercise. This individual verification does not establish coverage of the rest of Chapter 10.

## Next Archive Target

Chapter 3 is the next unaudited chapter. No full-book total is inferred from the first two chapters.

## Related Navigation

- [[00 - Home/Index|Home]]
- [[06 - Representation Theory/Representation Theory Hub|Representation Theory]]
- [[04 - Linear Algebra and Modules/Linear Algebra and Modules Hub|Linear Algebra and Modules]]
- [[01 - Group Theory/Group Theory Hub|Group Theory]]
- [[00 - Home/Hall Lie Groups Exercise Archive|Hall Exercise Archive]]
