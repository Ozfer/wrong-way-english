// Run with: node tests/check.cjs
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
globalThis.window = globalThis;
for (const f of fs.readdirSync(path.join(root, "bank")).sort()) require(path.join(root, "bank", f));
require(path.join(root, "parse.js"));
require(path.join(root, "course.js"));
require(path.join(root, "review.js"));
const { parseBank, solved, fill, drill, decoys, broken, matches, words, storyParts } = globalThis.Grammar;
const topics = parseBank(globalThis.BANK), errors = [], ids = new Set();
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const f of fs.readdirSync(path.join(root, "bank"))) if (!html.includes("bank/" + f)) errors.push("index.html doesn't load " + f);

// Every local file the page, manifest, styles, and offline cache ask for must exist.
for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  if (!/^(https?:|data:|mailto:)/.test(m[1]) && !fs.existsSync(path.join(root, m[1]))) errors.push("index.html links to missing " + m[1]);
}
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"));
for (const icon of manifest.icons) if (!fs.existsSync(path.join(root, icon.src))) errors.push("manifest icon missing: " + icon.src);
const css = fs.readFileSync(path.join(root, "style.css"), "utf8");
for (const m of css.matchAll(/url\("([^"]+)"\)/g)) if (!fs.existsSync(path.join(root, m[1]))) errors.push("style.css points to missing " + m[1]);
const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8"), coreBlock = sw.match(/const CORE = \[([\s\S]*?)\];/);
if (!coreBlock) errors.push("sw.js has no CORE list");
else for (const m of coreBlock[1].matchAll(/"([^"]+)"/g)) if (m[1] !== "./" && !fs.existsSync(path.join(root, m[1]))) errors.push("sw.js caches a missing file: " + m[1]);

const counts = { choose: 0, tap: 0, type: 0, story: 0 };
let reasons = 0, sentences = 0, retype = 0;
for (const t of topics) for (const q of t.questions) {
  const bad = (m) => errors.push(`${t.id}: ${m}: ${q.prompt || q.before + q.wrong + q.after}`);
  counts[q.type]++;
  if (ids.has(q.id)) bad("duplicate question"); ids.add(q.id);
  if (q.type === "choose") {
    if (q.options.filter((o) => o.right).length !== 1) bad("needs exactly one right answer");
    if (q.options.length < 2 || q.options.length > 4) bad("needs 2 to 4 options");
    if (new Set(q.options.map((o) => fill(q, o.text))).size !== q.options.length) bad("two options make the same sentence");
    for (const o of q.options) { if (o.why.length < 10) bad("reason too short"); if (!o.right) { reasons++; if (!".cmprtb".includes(o.vibe) || o.vibe.length !== 1) bad("unknown vibe"); } }
  }
  if (q.type === "story") {
    if (q.texts.length !== q.blanks.length + 1) bad("blanks and answers don't match");
    for (const b of q.blanks) for (const a of b.answers) if (!["a", "an", "the", ""].includes(a)) bad("unknown story answer: " + a);
    const text = solved(q);
    for (const [, art, next] of text.matchAll(/\b(an?) (\w+)/gi)) if ((art.toLowerCase() === "an") !== /^[aeiou]/i.test(next)) bad(`check "${art} ${next}"`);
    const open = storyParts(q, []).map((p) => p.text || "[]").join("");
    if (/\[\] [A-Z]/.test(open.replace(/\[\] (Main|Canada|Grand)/g, ""))) bad("a capital gives the answer away");
  }
  if (["choose", "type"].includes(q.type) && (q.prompt.match(/___/g) || []).length > 1) bad("too many blanks");
  const d = drill(q);
  if (d) {
    sentences++;
    if (!matches(d, d.target)) bad("the right sentence isn't accepted");
    for (const a of d.accept || []) if (!matches(d, a)) bad("an accepted answer is refused: " + a);
    if (d.change && (!d.change.task || !d.change.source)) bad("needs a task and a sentence, separated by a colon");
    for (const w of d.wrongs) if (broken(d) === w && matches(d, w.text)) bad("the broken sentence is accepted: " + w.text);
    for (const w of d.wrongs) if (w.text.replace(/[.!?]+$/, "") !== d.target.replace(/[.!?]+$/, "") && matches(d, w.text)) bad("a wrong sentence is accepted: " + w.text);
    if (decoys(d).length < 2) bad("needs at least 2 extra words");
    if (!/[.!?]$/.test(d.target)) bad("sentence has no ending");
    if (broken(d)) retype++;
    if (process.argv.includes("--drills")) console.log([d.context, d.target, "+ " + decoys(d).join(", "), "x " + (broken(d)?.text || "-")].join("\t"));
  }
  if (/___|\[|\]|\(no word\)|\(delete\)| {2}/.test(solved(q))) bad("unfinished sentence");
}
for (const t of topics) if (!["spelling", "article-choice"].includes(t.id) && t.questions.filter(drill).length < 4) errors.push(`${t.id}: fewer than 4 whole-sentence drills`);
if (new Set(topics.map((t) => t.id)).size !== topics.length) errors.push("duplicate topic id");

// The 145-subject checklist, by number. Each subject must point to a topic that teaches it.
const map = `1-4 continuous;5 past-regular;6 past-continuous;7-8 present-perfect;9-10 perfect-continuous;11-12 for-since-ago;13-14 present-perfect;15 past-perfect;16 perfect-continuous;17 have-got;18 used-to;19-23 future;24 future-forms;25 future-forms;26 able-may-might;27 modal-past;28-30 able-may-might;31-32 modals;33-34 better-time;35 better-time;36 conditionals;37 requests;38-40 conditionals;41 wish;42 passive;43-45 passive-more;46 causative;47-48 reported;49 questions;50 reported;51 auxiliaries;52 tags;53-55 gerund-infinitive;56-59 ing-or-to;60 prep-ing;61 used-to;62-63 prep-ing;64-66 purpose;67-68 see-doing;69-70 uncountable;71 a-an;72-73 the;74-75 zero-article;76-78 the-names;79 plurals;80 noun-noun;81 possessives;82 reflexive;83 of-mine;84 it-there;85-86 some-any-more;87 quantifiers;88-91 all-both;92 relative;93-96 relative-more;97 see-doing;98-99 adjectives;100-101 adverbs;102-103 too-enough;104 degree-even;105 comparatives;106-107 compare-more;108 comparatives;109-110 word-order;111 past-of-have-perfect;112 degree-even;113 connectors;114-115 conditions-more;116-118 like-as;119-120 conditions-more;121 prep-time;122 time-place-more;123-125 prep-place;126-128 time-place-more;129-131 noun-adj-prep;132-136 verb-prep-more;137 phrasal;138-139 phrasal-in-out;140-141 phrasal-on-off;142-144 phrasal-up-down;145 phrasal-away-back`;
const covered = new Set();
for (const entry of map.split(";")) {
  const [range, id] = entry.trim().split(" "), [a, b = a] = range.split("-").map(Number);
  if (!topics.some((t) => t.id === id)) errors.push("checklist points to a missing topic: " + id);
  for (let i = a; i <= b; i++) covered.add(i);
}
for (let i = 1; i <= 145; i++) if (!covered.has(i)) errors.push("checklist subject not covered: " + i);

// The course must teach every topic once and every question once.
const { units, steps } = globalThis.Course.buildCourse(topics);
const lessons = steps.filter((s) => !s.test);
for (const t of topics) if (units.filter((u) => u.topics.includes(t)).length !== 1) errors.push("topic isn't in the course exactly once: " + t.id);
if (new Set(lessons.flatMap((s) => s.questions)).size !== ids.size || lessons.flatMap((s) => s.questions).length !== ids.size) errors.push("the course doesn't use every question exactly once");
if (lessons.some((s) => s.questions.length < 3)) errors.push("a lesson is too short");
if (new Set(steps.map((s) => s.key)).size !== steps.length) errors.push("duplicate lesson key");
console.log(`Course: ${units.length} units, ${lessons.length} lessons, ${units.length} tests`);

// Review scheduling: legacy saves migrate, correct answers climb the boxes, misses come due at once.
{
  const { DAY, DAYS, MASTER, cleanEntry, schedule, isDue, mastery } = globalThis.Review;
  const now = 1_000_000;
  const oldRight = cleanEntry([1, now]), oldWrong = cleanEntry([0, now]);
  if (!oldRight || oldRight[2] !== 1 || oldRight[3] !== now + DAY || mastery(oldRight) !== "learning") errors.push("review: legacy right entry didn't migrate");
  if (!oldWrong || oldWrong[2] !== 0 || !isDue(oldWrong, now) || mastery(oldWrong) !== "learning") errors.push("review: legacy wrong entry didn't migrate");
  let entry = schedule(null, true, now);
  if (entry[2] !== 1 || entry[3] !== now + DAYS[0] * DAY || mastery(entry) !== "learning") errors.push("review: first correct answer should be box 1");
  for (let i = 1; i < DAYS.length; i++) {
    entry = schedule(entry, true, now);
    if (entry[2] !== i + 1 || entry[3] !== now + DAYS[i] * DAY) errors.push(`review: correct answer should reach box ${i + 1}`);
  }
  if (entry[2] !== MASTER || mastery(entry) !== "mastered") errors.push("review: final box should be mastered");
  if (schedule(entry, true, now)[2] !== MASTER) errors.push("review: mastered question should stay in the final box");
  const failed = schedule(entry, false, now);
  if (failed[2] !== 0 || !isDue(failed, now) || mastery(failed) !== "learning") errors.push("review: a miss should reset progress and be due now");
  if (cleanEntry([2, now]) !== null || cleanEntry(["x"]) !== null) errors.push("review: invalid entry should be rejected");
}

if (process.argv.includes("--list")) for (const t of topics) for (const q of t.questions) console.log(`${t.id}\t${solved(q)}`);
console.log(`${sentences} questions use whole sentences, ${retype} can be retyped from a broken version`);
console.log(`${topics.length} topics, ${ids.size} questions`, counts, `${reasons} explained wrong answers`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("All checks passed");
