// Shared DataviewJS view for README and Index. Only the source ranges are fixed.
// Each chapter gives either its exercise count or the counts by section.
// Artin's miscellaneous problems form a separate series M. Zero means no exercises.
function numbered(items) {
    return Object.fromEntries(items.map((item, i) => [i + 1, item]));
}
function sections(counts, misc = 0) {
    return { ...numbered(counts), M: misc };
}
function book(title, archive, heading, chapters) {
    return { title, path: "00 - Home/" + archive + " Exercise Archive.md", heading, chapters, seen: new Set() };
}

const artin = book("Artin · Algebra (2nd ed.)", "Artin", "Chapter and Appendix Coverage", {
    1: sections([15, 10, 4, 6, 5, 2], 11),
    2: sections([3, 6, 3, 11, 6, 11, 6, 13, 7, 5, 9, 5], 16),
    3: sections([11, 2, 8, 5, 3, 4], 6),
    4: sections([5, 5, 4, 8, 10, 11, 9], 10),
    5: sections([5, 4, 4, 8], 8),
    6: sections([1, 0, 6, 3, 12, 6, 11, 4, 6, 3, 9, 8], 8),
    7: sections([2, 18, 4, 9, 12, 6, 10, 6, 2, 10, 8], 9),
    8: sections([1, 2, 6, 21, 6, 22, 4, 4], 15),
    9: sections([7, 3, 4, 9, 10, 11, 7, 10], 13),
    10: sections([2, 3, 5, 12, 7, 11, 6, 7], 15),
    11: sections([9, 2, 13, 4, 7, 8, 5, 4, 13], 7),
    12: sections([0, 10, 6, 19, 10], 2),
    13: sections([4, 2, 4, 3, 3, 7, 4, 6, 5, 2], 4),
    14: sections([4, 4, 4, 9, 2, 2, 9, 6, 5], 10),
    15: sections([3, 3, 10, 3, 6, 3, 14, 2, 5, 4], 7),
    16: sections([3, 7, 3, 1, 3, 3, 11, 5, 18, 10, 5, 8], 13),
    A: 15
});
const lang = book("Lang · Algebra (rev. 3rd ed.)", "Lang Algebra", "Chapter and Appendix Coverage", {
    I: 57, II: 19, III: 29, IV: 27, V: 34, VI: 51, VII: 12, VIII: 10, IX: 19, X: 19,
    XI: 13, XII: 20, XIII: 36, XIV: 26, XV: 30, XVI: 15, XVII: 15, XVIII: 27,
    XIX: 21, XX: 30, XXI: 5, A2: 14
});
const neukirch = book("Neukirch · Algebraic Number Theory", "Neukirch Algebraic Number Theory", "Chapter Coverage", {
    I: sections([7, 7, 10, 3, 3, 7, 6, 11, 4, 5, 7, 5]),
    II: sections([6, 9, 4, 6, 6, 5, 3, 6, 4, 2]),
    III: sections([6, 5, 0, 4]), IV: sections([5, 6, 8, 4, 3, 20, 5]),
    V: sections([11, 4, 7, 6, 5]), VI: sections([14, 5, 4, 5, 4, 7, 7]),
    VII: sections([5, 4, 0, 0, 0, 6, 7])
});
const diamond = book("Diamond & Shurman · A First Course in Modular Forms",
    "Diamond-Shurman Modular Forms", "Chapter Coverage", {
    1: sections([9, 11, 3, 5, 8]), 2: sections([3, 5, 8, 7, 0]),
    3: sections([6, 6, 6, 3, 5, 5, 7, 8, 5]), 4: sections([2, 6, 4, 6, 3, 4, 5, 7, 6, 8, 6]),
    5: sections([6, 10, 4, 4, 1, 3, 8, 7, 7, 2, 3]), 6: sections([4, 8, 1, 5, 5, 5]),
    7: sections([5, 12, 5, 3, 7, 2, 3, 5, 4]), 8: sections([6, 3, 7, 5, 9, 1, 2, 2]),
    9: sections([3, 3, 7, 4, 2, 4])
});
const hall = book("Hall · Lie Groups, Lie Algebras, and Representations (2nd ed.)",
    "Hall Lie Groups", "Live Coverage and Reconciliation",
    numbered([18, 11, 22, 14, 14, 12, 14, 14, 7, 10, 10, 9, 15]));
// Kac numbers exercises by chapter. Only include ranges checked against the book.
const kac = book("Kac · Infinite-Dimensional Lie Algebras (3rd ed., Chs. 1–2)",
    "Kac Infinite-Dimensional Lie Algebras", "Chapter Coverage", { 1: 16, 2: 11 });
const kacSections = { 1: "8", 2: "10" };
const books = [artin, lang, neukirch, diamond, hall, kac];

// A source can cover multiple books or chapters. LA47 and LA65 omit Artin's
// name in the second chapter locator. Ignore unnumbered adaptations and figures.
function readSource(source) {
    const artinName = "Michael Artin, Algebra, 2nd ed.";
    for (const part of source.split(";")) {
        const s = part.trim();
        if (s.includes(artinName) || (source.includes(artinName) && /^Ch\./.test(s))) {
            const ch = s.match(/Ch\.\s*(\d+)/)?.[1];
            const label = s.match(/(?:Ex\.|Exercise)\s*(\d+\.\d+)\b/)?.[1]
                ?? s.match(/Miscellaneous.*?(M\.\d+)\b/)?.[1];
            if (ch && label) artin.seen.add(ch + "." + label);
            const appendix = s.match(/(?:Ex\.|Exercise)\s*A\.\s*(\d+)/i);
            if (appendix) artin.seen.add("A." + Number(appendix[1]));
        } else if (s.includes("Serge Lang, Algebra, rev. 3rd ed.")) {
            const appendix = s.match(/Appendix\s*(\d+)/i);
            const unit = appendix ? "A" + appendix[1] : s.match(/Ch\.\s*([IVX]+)\b/i)?.[1];
            const ex = s.match(/Exercise\s*(\d+)\b/i)?.[1];
            if (unit && ex) lang.seen.add(unit.toUpperCase() + "." + Number(ex));
        } else if (s.startsWith("Jürgen Neukirch, Algebraic Number Theory, English ed., 1999,")) {
            const ch = s.match(/\bCh\.\s*([IVX]+)\b/i)?.[1];
            const sec = s.match(/§\s*(\d+)\s*,/)?.[1];
            const ex = s.match(/\bExercise\s+(\d+)\s*(?:,|$)/i)?.[1];
            if (ch && sec && ex) neukirch.seen.add([ch.toUpperCase(), sec, ex].join("."));
        } else if (/(?:Diamond.*Shurman|Shurman.*Diamond|A First Course in Modular Forms)/i.test(s)) {
            const labels = [...s.matchAll(/(?:Exercise|Ex\.)\s*(\d+\.\d+\.\d+)\b(?!\.\d)/gi)];
            for (const match of labels) diamond.seen.add(match[1]);
            if (labels.length) continue;
            const ch = s.match(/(?:Ch\.|Chapter)\s*(\d+)\b/i)?.[1];
            const sec = s.match(/(?:§|Section)\s*(?:(\d+)\.)?(\d+)\b/i);
            const ex = s.match(/(?:Exercise|Ex\.)\s*(\d+)\b(?!\.\d)/i)?.[1];
            if (ch && sec && (!sec[1] || sec[1] === ch) && ex) diamond.seen.add([ch, sec[2], ex].join("."));
        } else if (/(?:Brian\s+C\.\s+Hall|Lie Groups,\s*Lie Algebras,\s*and Representations)/i.test(s)) {
            const ch = s.match(/(?:Ch\.|Chapter)\s*(\d+)\b/i)?.[1];
            const sec = s.match(/(?:Section|§)\s*(\d+)\.\d+\b/i);
            if (!ch || sec?.[1] !== ch) continue;
            for (const match of s.matchAll(/(?:Exercise|Ex\.)\s*(\d+)\b(?!\.\d)/gi)) {
                hall.seen.add(ch + "." + match[1]);
            }
        } else if (s.startsWith("Victor G. Kac, Infinite-Dimensional Lie Algebras,")) {
            const key = s.match(/\bCh\.\s*(\d+),\s*Section\s+\1\.(\d+),\s*Exercise\s+\1\.([1-9]\d*)\b(?!\.\d)/);
            if (key && kacSections[key[1]] === key[2]) kac.seen.add(key[1] + "." + key[3]);
        }
    }
}

for (const page of dv.pages("#exercise")) {
    if (typeof page.source === "string") readSource(page.source);
    const refs = page.source_refs?.array?.() ?? page.source_refs;
    for (const ref of Array.isArray(refs) ? refs : [refs]) {
        if (typeof ref !== "string") continue;
        const kacRef = ref.match(/^S9\/ch-(\d+)\/sec-(\d+)\/ex-([1-9]\d*)$/i);
        if (kacRef && kacSections[kacRef[1]] === kacRef[2]) kac.seen.add(kacRef[1] + "." + kacRef[3]);
        const match = ref.match(/^S(4|7|10)\/ch-([IVX]+|\d+)\/sec-([1-9]\d*)\/ex-([1-9]\d*)$/i);
        if (!match) continue;
        const [, id, ch, sec, ex] = match;
        if (id === "10") hall.seen.add(ch + "." + ex);
        else (id === "4" ? neukirch : diamond).seen.add([ch.toUpperCase(), sec, ex].join("."));
    }
}

function gapLink(b, ch, label) {
    const unit = ch === "A" ? "Appendix" : ch === "A2" ? "Appendix 2" : "Chapter " + ch;
    // Some archives append a title to the chapter number in the actual heading.
    const headings = dv.app?.metadataCache?.getCache?.(b.path)?.headings ?? [];
    const target = headings.find(h => h.heading === unit || h.heading.startsWith(unit + " — "));
    const fallback = b === hall || b === diamond || b === kac ? unit : b.heading;
    const text = unit.replace("Chapter ", "Ch. ") + ", Ex. " + (b === kac ? ch + "." : "") + label;
    return dv.sectionLink(b.path, target?.heading ?? fallback, false, text);
}

// Enumerate only expected source numbers. Duplicates and out-of-range labels
// cannot fill gaps. Archive reconciliation and learning status stay separate.
function summarize(b) {
    let total = 0, archived = 0, complete = 0, firstGap;
    const units = Object.entries(b.chapters);
    for (const [ch, counts] of units) {
        const groups = typeof counts === "number" ? [["", counts]] : Object.entries(counts);
        let missing = false;
        for (const [sec, size] of groups) {
            const prefix = sec ? sec + "." : "";
            for (let i = 1; i <= size; i++) {
                total++;
                if (b.seen.has(ch + "." + prefix + i)) {
                    archived++;
                    continue;
                }
                missing = true;
                if (!firstGap) firstGap = gapLink(b, ch, prefix + i);
            }
        }
        if (!missing) complete++;
    }
    return { total, archived, complete, units: units.length, firstGap };
}

const number = n => n.toLocaleString("en-US");
const fraction = (n, d) => number(n) + " / " + number(d);
const percent = (n, d) => (100 * n / d).toFixed(1).replace(/\.0$/, "") + "%";
let archived = 0, total = 0, fullBooks = 0;
const rows = books.map(b => {
    const result = summarize(b);
    archived += result.archived;
    total += result.total;
    if (b !== kac && result.archived === result.total) fullBooks++;
    return [
        dv.sectionLink(b.path, b.heading, false, b.title),
        fraction(result.archived, result.total), percent(result.archived, result.total),
        fraction(result.complete, result.units), result.firstGap ?? "—"
    ];
});
dv.paragraph("**" + fraction(archived, total) + " numbered exercises archived in audited ranges (" + percent(archived, total)
    + ")** · " + number(total - archived) + " remaining in those ranges · " + fullBooks + " books fully covered. Kac covers Chapters 1–2 only.");
dv.table(["Textbook and archive", "Archived / total", "Coverage", "Chapters & appendices", "First gap"], rows);
