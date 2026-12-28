// Wrong Way English. Copyright (C) 2026 Ozfer. GPL version 3 with an app store exception: see LICENSE and LICENSE-EXCEPTION.md.
const { parseBank, solved, clean, words, drill, decoys, broken, matches, reason, diff, storyParts } = globalThis.Grammar;
const { cleanEntry, schedule, isDue, mastery } = globalThis.Review;
const topics = parseBank(window.BANK);
const { units, steps } = Course.buildCourse(topics);
const all = topics.flatMap((t) => t.questions);
const app = document.getElementById("app");
const ROUND = 10;

// What a wrong answer sounds like. This is about the sentence, never the person.
const VIBES = {
  c: "Sounds like a caveman", m: "Sounds medieval", p: "Sounds like a pirate",
  r: "Sounds like a robot", t: "Sounds translated word for word", b: "Sounds like a toddler",
};

/* ---------- saved progress ---------- */
const KEY = "wrong-way-english";
const plain = (x) => x && typeof x === "object" && !Array.isArray(x);
const safeKey = (k) => k !== "__proto__" && k !== "constructor" && k !== "prototype";
const defaultSave = () => ({ seen: {}, roast: true, easy: false, done: {}, streak: { last: "", days: 0 }, active: null });
// localStorage and backup files can be old, corrupt, or edited by hand. Keep only values we understand.
function cleanSave(raw) {
  const base = defaultSave();
  if (!plain(raw)) return base;
  const seen = {}, done = {};
  if (plain(raw.seen)) for (const [id, value] of Object.entries(raw.seen)) {
    const entry = safeKey(id) ? cleanEntry(value) : null;
    if (entry) seen[id] = entry;
  }
  if (plain(raw.done)) for (const [key, value] of Object.entries(raw.done)) if (safeKey(key) && value) done[key] = 1;
  let streak = base.streak;
  if (plain(raw.streak) && Number.isInteger(raw.streak.days) && raw.streak.days >= 0 && typeof raw.streak.last === "string") {
    streak = { last: raw.streak.last, days: raw.streak.days };
  }
  const a = raw.active;
  const active = plain(a) && typeof a.key === "string" && Array.isArray(a.queue) && a.queue.every((id) => typeof id === "string")
    && Array.isArray(a.misses) && a.misses.every((id) => typeof id === "string")
    && Number.isInteger(a.at) && a.at >= 0 && Number.isInteger(a.total) && a.total >= 0
    ? { key: a.key, queue: [...a.queue], at: a.at, total: a.total, misses: [...a.misses] } : null;
  return {
    seen, done, streak, active,
    roast: typeof raw.roast === "boolean" ? raw.roast : true,
    easy: typeof raw.easy === "boolean" ? raw.easy : false,
  };
}
let save = defaultSave();
try { save = cleanSave(JSON.parse(localStorage.getItem(KEY))); } catch {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
// seen[id] = [was the latest answer right (1 or 0), time of that answer, review box, next review time]
const isRight = (q) => save.seen[q.id]?.[0] === 1;
const isMissed = (q) => save.seen[q.id]?.[0] === 0;
const isDueQ = (q) => isDue(save.seen[q.id]);
const masteryOf = (q) => mastery(save.seen[q.id]);
function topicProgress(t) {
  const out = { total: t.questions.length, mastered: 0, reviewing: 0, learning: 0, fresh: 0, due: 0 };
  for (const q of t.questions) {
    const m = masteryOf(q);
    if (m === "mastered") out.mastered++;
    else if (m === "reviewing") out.reviewing++;
    else if (m === "learning") out.learning++;
    else out.fresh++;
    if (isDueQ(q)) out.due++;
  }
  return out;
}

/* ---------- helpers ---------- */
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const on = (sel, fn) => app.querySelectorAll(sel).forEach((el) => el.addEventListener("click", () => fn(el)));
function show(html) {
  app.innerHTML = html;
  scrollTo(0, 0);
  app.focus({ preventScroll: true });
}
const canSpeak = "speechSynthesis" in window;
function speak(text) {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.92;
  const voice = speechSynthesis.getVoices().find((v) => v.lang.replace("_", "-") === "en-US");
  if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}

const whyRight = (q) => (q.type === "story" ? q.topic.rule : q.type === "choose" ? q.options.find((o) => o.right).why : q.why);
const ruleFor = (q) => (q.type === "story" ? q.topic.rule : whyRight(q));

/* ---------- choosing questions ---------- */
// Missed first, then new, then the ones you got right longest ago.
function pick(pool, n) {
  const rank = (q) => (isMissed(q) ? 0 : save.seen[q.id] ? 2 : 1);
  return shuffle(pool)
    .sort((a, b) => rank(a) - rank(b) || (save.seen[a.id]?.[1] || 0) - (save.seen[b.id]?.[1] || 0))
    .slice(0, n);
}
function mixed() {
  // At most half are old misses, so every round also covers new ground.
  const missed = pick(all.filter(isMissed), ROUND / 2);
  const rest = pick(all.filter((q) => !isMissed(q)), ROUND - missed.length);
  return shuffle([...missed, ...rest]);
}
// A short daily session: due reviews first, plus two new questions when there are any.
function reviewQuestions() {
  const due = pick(all.filter(isDueQ), ROUND - 2);
  const fresh = pick(all.filter((q) => !save.seen[q.id]), 2);
  const picked = [...due, ...fresh];
  return picked.length ? shuffle(picked) : mixed();
}

const REPO = "https://github.com/Ozfer/wrong-way-english";
const footer = `<footer><a href="${REPO}">Source code on GitHub</a>
  <a href="${REPO}/blob/main/LICENSE-EXCEPTION.md">Free software: GPL version 3 with an app store exception</a></footer>`;

/* ---------- home ---------- */
function home() {
  const right = all.filter(isRight).length, missed = all.filter(isMissed).length;
  const due = all.filter(isDueQ).length, fresh = all.filter((q) => !save.seen[q.id]).length;
  const mastered = all.filter((q) => masteryOf(q) === "mastered").length;
  const started = Object.keys(save.seen).length > 0;
  const courseLine = doneCount() ? `${doneCount()} of ${steps.length} lessons done${streakNow() ? `, ${streakText()}` : ""}` : "Short lessons, easiest first. It saves your place.";
  const reviewLine = !due && started ? " · no reviews due today" : "";
  show(`
    <section class="sign">
      <h1>Wrong Way English</h1>
      <p>Tough drills for modern American English. Get one wrong and you'll find out exactly why.</p>
      ${due ? `<button class="btn go" data-review>Review due (${due})</button>` : ""}
      <button class="btn ${due ? "" : "go"}" data-course>${doneCount() ? "Continue the course" : "Start the course"}</button>
      <p class="under">${courseLine}${reviewLine}</p>
    </section>
    <div class="stack"><button class="btn" data-mix>Quick grill: ${ROUND} random questions</button></div>
    ${missed ? `<div class="stack"><button class="btn" data-missed>Fix my mistakes (${missed})</button></div>` : ""}
    ${started ? `<p class="note">You have ${right} of ${all.length} questions right · ${mastered} mastered${fresh ? ` · ${fresh} not tried` : ""}.</p>` : ""}
    <label class="switch"><input type="checkbox" data-roast ${save.roast ? "checked" : ""}><span>Roast my wrong answers (pirate, medieval, caveman)</span></label>
    <label class="switch tight"><input type="checkbox" data-easy ${save.easy ? "checked" : ""}><span>Easy mode: multiple choice instead of whole sentences</span></label>
    <input class="search" type="search" placeholder="Find a topic, like past tense" aria-label="Find a topic">
    <div data-list></div>
    ${footer}`);
  const list = app.querySelector("[data-list]");
  const draw = (term) => {
    const words = term.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = topics.filter((t) => words.every((w) => `${t.title} ${t.group} ${t.rule}`.toLowerCase().includes(w)));
    const groups = [...new Set(hits.map((t) => t.group))];
    list.innerHTML = groups.map((g) => `<h2>${esc(g)}</h2><ul class="topics">${hits.filter((t) => t.group === g).map((t) => {
      const p = topicProgress(t), full = p.mastered === p.total;
      return `<li><button data-topic="${t.id}"><span class="num">${t.number}</span><span>${esc(t.title)}</span><span class="score ${full ? "full" : ""}">${p.mastered}/${p.total}<small>mastered</small></span></button></li>`;
    }).join("")}</ul>`).join("") || `<p class="note">No topic matches that. Try a shorter word, like "past" or "the."</p>`;
    on("[data-topic]", (el) => { location.hash = "/topic/" + el.dataset.topic; });
  };
  draw("");
  app.querySelector(".search").addEventListener("input", (e) => draw(e.target.value));
  app.querySelector("[data-roast]").addEventListener("change", (e) => { save.roast = e.target.checked; store(); });
  app.querySelector("[data-easy]").addEventListener("change", (e) => { save.easy = e.target.checked; store(); });
  on("[data-review]", () => start(reviewQuestions(), { again: reviewQuestions, review: true }));
  on("[data-course]", () => { location.hash = "/course"; });
  on("[data-mix]", () => start(mixed(), { again: mixed }));
  on("[data-missed]", () => start(pick(all.filter(isMissed), ROUND), { again: mixed }));
}

/* ---------- topic ---------- */
function topicPage(t) {
  const next = topics[t.number], missed = t.questions.filter(isMissed), p = topicProgress(t);
  const startedTopic = p.mastered + p.reviewing + p.learning > 0;
  show(`
    <div class="top"><button class="link" data-home>All topics</button></div>
    <div class="exit">Topic ${t.number}</div>
    <section class="sign"><h1>${esc(t.title)}</h1><p>${esc(t.rule)}</p>
      ${startedTopic ? `<div class="bar" role="progressbar" aria-label="Mastery" aria-valuemin="0" aria-valuemax="${p.total}" aria-valuenow="${p.mastered}"><i style="width:${(100 * p.mastered) / p.total}%"></i></div>
      <p class="under">${p.mastered} of ${p.total} mastered${p.due ? ` · ${p.due} due for review` : ""}</p>` : ""}
      <button class="btn go" data-go>Start: ${t.questions.length} questions</button></section>
    ${missed.length ? `<h2>You missed these last time</h2><ul class="missed">${missed.map((q) => `<li><b>${esc(solved(q))}</b>${esc(whyRight(q))}</li>`).join("")}</ul>` : ""}
    ${next ? `<div class="stack"><button class="btn" data-next>Next topic: ${esc(next.title)}</button></div>` : ""}`);
  on("[data-home]", () => { location.hash = "/"; });
  on("[data-next]", () => { location.hash = "/topic/" + next.id; });
  on("[data-go]", () => start(shuffle(t.questions), { topic: t }));
}

/* ---------- quiz ---------- */
let round = null;
function start(questions, opts) {
  round = { queue: questions, at: 0, total: questions.length, misses: [], ...opts };
  if (location.hash === "#/quiz") ask(); else location.hash = "/quiz";
}

function ask() {
  keepPlace(round.at);
  const q = round.queue[round.at];
  if (!q) return results();
  if (q.type === "story") return askStory(q);
  const d = save.easy ? null : drill(q);
  if (d) return askSentence(q, d);
  const retry = round.at >= round.total;
  const label = { choose: q.prompt?.includes("___") ? "Fill in the blank" : "Pick the best one", tap: "Tap the mistake", type: "Type the correct form" }[q.type];
  let sign, controls = "";
  if (q.type === "tap") {
    const chunk = (s) => s.trim().split(/\s+/).filter(Boolean).map((w) => `<button data-word>${esc(w)}</button>`).join("");
    // Punctuation right after the bracket stays attached to the wrong word.
    const [, tail, rest] = q.after.match(/^(\S*)(.*)$/);
    sign = `<div class="words">${chunk(q.before)}<button data-word data-bad>${esc(q.wrong + tail)}</button>${chunk(rest)}</div>`;
  } else {
    sign = `<div class="big">${esc(q.prompt).replace("___", '<span class="gap" role="img" aria-label="blank">&nbsp;</span>')}</div>`;
  }
  if (q.type === "choose") {
    round.options = shuffle(q.options);
    controls = `<div class="stack">${round.options.map((o, i) => `<button class="btn opt" data-opt="${i}">${esc(o.text)}</button>`).join("")}</div>`;
  } else if (q.type === "type") {
    controls = `<form class="stack"><input class="typed" aria-label="Your answer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button class="btn go">Check</button></form>`;
  }
  show(`${header(q, retry)}
    <section class="sign" data-sign>${sign}</section>
    <p class="task" data-task>${label} <span class="score">${esc(q.topic.title)}</span></p>
    <div data-controls>${controls}</div>`);
  onQuit();
  on("[data-opt]", (el) => { const o = round.options[el.dataset.opt]; grade(q, !!o.right, o); });
  on("[data-word]", (el) => grade(q, "bad" in el.dataset, { text: el.textContent }));
  app.querySelector("form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = app.querySelector(".typed").value.trim();
    if (text) grade(q, q.answers.some((a) => clean(a) === clean(text)), { text });
  });
}

const header = (q, retry) => `
    <div class="top"><button class="link" data-quit>Quit</button>
      <div class="bar"><i style="width:${(100 * round.at) / round.queue.length}%"></i></div>
      <span class="count">${round.at + 1}/${round.queue.length}</span></div>
    <div class="exit">${retry ? "Second try" : "Topic " + q.topic.number}</div>`;
const onQuit = () => on("[data-quit]", () => { const lesson = round.step; round = null; location.hash = lesson ? "/course" : "/"; });

/* ---------- whole-sentence drills ---------- */
// First meeting: build it from scrambled words (or retype it, for half of the find-the-mistake ones).
// After you've seen it: always retype a broken version.
// What to show above the answer: the sentence to fix, or the prompt around the blank.
const lead = (d) => (d.change ? `<p class="context">${esc(d.change.task)}</p><div class="big source">${esc(d.change.source)}</div>`
  : `${d.prompt ? `<p class="context">${esc(d.prompt)}</p>` : ""}${d.context ? `<p class="context">${esc(d.context)}</p>` : ""}`);
const hintFor = (q) => `<details class="rule" data-hint><summary>Need a hint?</summary><p><b>${esc(q.topic.title)}.</b> ${esc(q.topic.rule)}</p></details>`;

function askSentence(q, d) {
  const flawed = d.change ? null : broken(d), typing = d.change ? save.seen[q.id] : flawed && (save.seen[q.id] || (!round.step && q.type === "tap" && q.id.charCodeAt(q.id.length - 1) % 2));
  const end = d.target.match(/[.!?]+$/)[0];
  const context = lead(d), hint = hintFor(q);
  const sign = typing ? `${context}${flawed && !d.prompt ? `<div class="big">${esc(flawed.text)}</div>` : ""}`
    : `${context}<div class="words line" data-line aria-label="Your sentence" aria-live="polite"></div>`;
  const controls = typing
    ? `<form class="stack"><textarea class="typed" rows="3" aria-label="Your corrected sentence" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></textarea><button class="btn go">Check</button></form>`
    : `<div class="words tiles" data-tiles></div><div class="stack"><button class="btn go" data-check disabled>Check</button></div>`;
  const task = typing
    ? (d.change ? "Type the new sentence." : "This is wrong. Type the whole sentence the right way.")
    : d.change ? "Build the new sentence. Some tiles don't belong."
    : q.type === "tap" ? "Build the corrected sentence. Some tiles don't belong."
    : "Build the sentence. Some tiles don't belong.";
  show(`${header(q, round.at >= round.total)}
    <section class="sign" data-sign>${sign}</section>
    <p class="task" data-task>${task}</p>
    <div data-controls>${controls}${hint}</div>`);
  onQuit();

  if (typing) {
    const box = app.querySelector(".typed"), form = app.querySelector("form");
    form.addEventListener("submit", (e) => { e.preventDefault(); if (box.value.trim()) gradeSentence(q, d, box.value.trim(), flawed); });
    box.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); form.requestSubmit(); } });
    return;
  }
  const tiles = shuffle([...words(d.target), ...decoys(d)]), placed = [];
  const draw = (focus) => {
    app.querySelector("[data-line]").innerHTML = placed.map((t, i) => `<button data-out="${i}">${esc(tiles[t])}</button>`).join("") + (placed.length ? `<span class="end">${end}</span>` : '<span class="empty">Tap words below to put them here</span>');
    app.querySelector("[data-tiles]").innerHTML = tiles.map((w, t) => `<button data-in="${t}" ${placed.includes(t) ? "disabled" : ""}>${esc(w)}</button>`).join("");
    app.querySelector("[data-check]").disabled = !placed.length;
    on("[data-in]", (el) => { placed.push(+el.dataset.in); draw(); });
    on("[data-out]", (el) => { placed.splice(+el.dataset.out, 1); draw(); });
    if (focus !== false) app.querySelector("[data-tiles] button:not(:disabled)")?.focus({ preventScroll: true });
  };
  draw(false);
  on("[data-check]", () => gradeSentence(q, d, placed.map((t) => tiles[t]).join(" ") + end, null));
}

function gradeSentence(q, d, text, flawed) {
  const ok = matches(d, text);
  const alt = ok && clean(text) !== clean(d.target);
  const copied = !ok && flawed && clean(text) === clean(flawed.text);
  const parts = diff(text, d.target), end = d.target.match(/[.!?]+$/)[0];
  const sign = lead(d) + (ok ? `<div class="big">${esc(d.target)}</div>`
    : `<div class="big">${parts.map(([kind, w]) => (kind === "same" ? esc(w) : kind === "extra" ? `<s>${esc(w)}</s>` : `<span class="fix">${esc(w)}</span>`)).join(" ")}${end}</div>`);

  const hit = ok ? null : reason(d, text);
  let body = "";
  if (!ok) {
    if (save.roast && hit?.exact && VIBES[hit.option.vibe]) body += `<span class="vibe">${VIBES[hit.option.vibe]}</span>`;
    if (copied) body += "<p>That's the broken sentence again. Something in it has to change.</p>";
    else if (parts.every(([kind]) => kind === "same")) body += "<p>The words are right. Check the capitals, commas, and apostrophes.</p>";
    else if ([...words(text)].map(clean).sort().join() === words(d.target).map(clean).sort().join()) body += "<p>You have the right words in the wrong order.</p>";
    else if (parts.some(([kind]) => kind === "missing")) body += "<p>Some words from the model sentence are missing. Build the whole sentence from the prompt above.</p>";
    if (hit && hit.option.text) body += `<p><b>${esc(hit.option.text)}:</b> ${esc(hit.option.why)}</p>`;
  }
  // Both sentences together, so it's easy to judge "Mine is correct too".
  const compare = ok
    ? `<p><b>${esc(text)}</b></p>${alt ? `<p class="counted">Also correct. Model answer: <b>${esc(d.target)}</b></p>` : ""}`
    : `<dl class="compare"><dt>Your answer</dt><dd>${esc(text)}</dd><dt>Correct answer</dt><dd>${esc(d.target)}</dd></dl>${copied ? "" : '<button class="link" data-appeal>Mine is correct too</button>'}`;
  body = compare + body + `<p>${esc(whyRight(q))}</p>`;
  const others = q.type === "choose" ? q.options.filter((o) => !o.right && o !== hit?.option) : [];
  if (others.length) body += `<ul class="others">${others.map((o) => `<li><b>${esc(o.text)}:</b> ${esc(o.why)}</li>`).join("")}</ul>`;
  finish(q, ok, sign, body);
}

/* ---------- stories: a, an, the, or nothing ---------- */
const CHOICES = ["a", "an", "the", ""];
const wordName = (w) => w || "no word";
function askStory(q) {
  const picks = q.blanks.map(() => undefined);
  let active = 0;
  show(`${header(q, round.at >= round.total)}
    <section class="sign" data-sign><div class="big story" data-story></div></section>
    <p class="task" data-task>Fill in every blank. Some need no word at all.</p>
    <div data-controls><div class="picks">${CHOICES.map((w, i) => `<button class="btn" data-pick="${i}">${wordName(w)}</button>`).join("")}</div>
      <div class="stack"><button class="btn go" data-check disabled>Check</button></div>${hintFor(q)}</div>`);
  onQuit();
  const draw = () => {
    app.querySelector("[data-story]").innerHTML = storyParts(q, picks).map((p) => (p.text !== undefined ? esc(p.text)
      : `<button class="slot ${p.blank === active ? "active" : ""}" data-slot="${p.blank}" aria-label="Blank ${p.blank + 1}: ${p.word === undefined ? "empty" : wordName(p.word)}">${p.word === undefined ? "&nbsp;" : p.word || "–"}</button>`)).join("");
    app.querySelector("[data-check]").disabled = picks.includes(undefined);
    on("[data-slot]", (el) => { active = +el.dataset.slot; draw(); });
  };
  draw();
  on("[data-pick]", (el) => {
    picks[active] = CHOICES[el.dataset.pick];
    // Move to the next empty blank, wrapping around. Stay put when they're all filled.
    const order = picks.map((_, i) => (active + 1 + i) % picks.length), next = order.find((i) => picks[i] === undefined);
    if (next !== undefined) active = next;
    draw();
  });
  on("[data-check]", () => gradeStory(q, picks));
}
function gradeStory(q, picks) {
  const right = (i) => q.blanks[i].answers.includes(picks[i]);
  const ok = picks.every((_, i) => right(i));
  const fixed = storyParts(q, picks.map((p, i) => (right(i) ? p : q.blanks[i].answers[0])));
  const sign = `<div class="big">${fixed.map((p) => {
    if (p.text !== undefined) return esc(p.text);
    if (right(p.blank)) return p.word ? `<b>${p.word}</b>` : "";
    return `${picks[p.blank] ? `<s>${picks[p.blank]}</s> ` : ""}${p.word ? `<span class="fix">${p.word}</span>` : ""}`;
  }).join("")}</div>`;
  const body = `<ol class="blanks">${q.blanks.map((b, i) => `<li>${right(i) ? `<b>${wordName(picks[i])}</b>, right.`
    : `You picked <b>${wordName(picks[i])}</b>. It's <b>${b.answers.map(wordName).join("</b> or <b>")}</b>.`} ${esc(b.why)}</li>`).join("")}</ol>`;
  finish(q, ok, sign, body);
}

const markup = (before, wrong, right, after) =>
  `<div class="big">${esc(before)}${wrong ? `<s>${esc(wrong)}</s> ` : ""}${right ? `<span class="fix">${esc(right)}</span>` : ""}${esc(after)}</div>`;

function grade(q, ok, answer) {
  // Correct the sentence on the sign itself.
  let sign;
  if (q.type === "tap") sign = markup(q.before, q.wrong, q.fix, q.after);
  else if (q.type === "type") {
    const [a, b] = q.prompt.replace(/ ?\([^)]*\)/, "").split("___");
    sign = markup(a, ok ? "" : answer.text, q.answers[0], b);
  } else {
    const right = q.options.find((o) => o.right).text;
    if (q.prompt.includes("___")) {
      const [a, b] = q.prompt.split("___");
      const glue = /^'/.test(right) && ok ? a.trimEnd() : a;
      sign = markup(glue, ok || answer.text === "(no word)" ? "" : answer.text, right === "(no word)" ? "" : right, b);
    } else sign = `<p>${esc(q.prompt)}</p>` + markup("", ok ? "" : answer.text, right, "");
  }

  const good = q.type === "choose" ? q.options.find((o) => o.right) : { why: q.why };
  let body = "";
  if (!ok) {
    if (save.roast && VIBES[answer.vibe]) body += `<span class="vibe">${VIBES[answer.vibe]}</span>`;
    if (q.type === "choose") body += `<p><b>${esc(answer.text)}:</b> ${esc(answer.why)}</p>`;
    if (q.type === "tap") body += `<p><b>${esc(answer.text)}</b> is fine. The mistake is <b>${esc(q.wrong)}</b>.</p>`;
    if (q.type === "type") body += `<p>You typed <b>${esc(answer.text)}</b>. The answer is <b>${esc(q.answers[0])}</b>.</p>`;
  }
  body += `<p>${q.type === "choose" ? `<b>${esc(good.text)}:</b> ` : ""}${esc(good.why)}</p>`;
  const others = q.type === "choose" ? q.options.filter((o) => !o.right && o !== answer) : [];
  if (others.length) body += `<ul class="others">${others.map((o) => `<li><b>${esc(o.text)}:</b> ${esc(o.why)}</li>`).join("")}</ul>`;
  finish(q, ok, sign, body);
}

// Saves the result and shows the verdict.
function finish(q, ok, sign, body) {
  const at = round.at, first = at < round.total, now = Date.now(), previous = save.seen[q.id];
  save.seen[q.id] = schedule(previous, ok, now);
  store();
  // A missed question comes back at the end. In the course, it keeps coming back until it's right.
  const requeue = !ok && (first || round.step);
  if (!ok && first) round.misses.push(q);
  if (requeue) round.queue.push(q);
  round.at = at + 1;
  keepPlace(round.at);
  app.querySelector("[data-sign]").innerHTML = sign;
  app.querySelector("[data-task]").remove();
  app.querySelector("[data-controls]").innerHTML = `
    <section class="verdict ${ok ? "" : "no"}" tabindex="-1"><h2>${ok ? "Right" : "Wrong way"}</h2>${body}
      <details class="rule"><summary>The rule: ${esc(ruleFor(q))}</summary><p>Topic: ${esc(q.topic.title)}. ${esc(q.topic.rule)}</p></details></section>
    <div class="dock"><div>${canSpeak ? '<button class="btn hear" data-hear>Hear it</button>' : ""}<button class="btn go" data-next>Next</button></div></div>`;
  on("[data-appeal]", (el) => {
    save.seen[q.id] = schedule(previous, true, Date.now());
    store();
    if (first) round.misses.pop();
    if (requeue) round.queue.pop();
    keepPlace(round.at);
    el.outerHTML = "<p class=\"counted\">OK, counted as right.</p>";
  });
  on("[data-hear]", () => speak(solved(q)));
  on("[data-next]", () => { if (canSpeak) speechSynthesis.cancel(); ask(); });
  const box = app.querySelector(".verdict");
  box.focus({ preventScroll: true });
  scrollTo(0, 0);
}

function results() {
  if (round.step) return lessonDone();
  const { total, misses, topic, again, review } = round, right = total - misses.length;
  const line = misses.length === 0 ? "Clean sweep. You sound like you grew up here."
    : right / total >= 0.7 ? "Solid. Clean up the ones below and you're set."
    : "Rough round, and that's what the drills are for. Read these, then go again.";
  show(`
    <section class="sign"><h1>${right} of ${total} right the first time</h1><p>${line}</p>
      <button class="btn go" data-again>${topic ? "Drill this topic again" : review ? "Review again" : "Grill me again"}</button></section>
    <div class="stack"><button class="btn" data-home>All topics</button></div>
    ${misses.length ? `<h2>What you missed</h2><ul class="missed">${misses.map((q) =>
      `<li><b>${esc(solved(q))}</b>${esc(whyRight(q))}</li>`).join("")}</ul>` : ""}`);
  on("[data-again]", () => start(topic ? shuffle(topic.questions) : again(), { topic, again, review }));
  on("[data-home]", () => { round = null; location.hash = "/"; });
}

/* ---------- the course ---------- */
const doneCount = () => steps.filter((s) => save.done[s.key]).length;
const nextStep = () => steps.find((s) => !save.done[s.key]);
const stepName = (s) => (s.test ? `Unit ${s.unit.number} test` : s.topic.title + (s.parts > 1 ? ` (${s.part} of ${s.parts})` : ""));

// Days are counted on the phone's own calendar.
const dayKey = (ago = 0) => { const d = new Date(); d.setDate(d.getDate() - ago); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const streakNow = () => ([dayKey(), dayKey(1)].includes(save.streak.last) ? save.streak.days : 0);
const streakText = () => `${streakNow()} day${streakNow() === 1 ? "" : "s"} in a row`;

// Remembers the exact question, so closing the page in the middle of a lesson loses nothing.
function keepPlace(at) {
  if (!round.step) return;
  save.active = { key: round.step.key, queue: round.queue.map((q) => q.id), at, total: round.total, misses: round.misses.map((q) => q.id) };
  store();
}
function resume() {
  const a = save.active, step = a && steps.find((s) => s.key === a.key);
  const find = (ids) => ids.map((id) => all.find((q) => q.id === id));
  const queue = step ? find(a.queue) : [], misses = step ? find(a.misses) : [];
  if (!queue.length || queue.includes(undefined) || misses.includes(undefined) || a.at > queue.length || a.total > queue.length) {
    save.active = null; store(); return false; // the questions changed or the save is broken
  }
  round = { step, queue, at: a.at, total: a.total, misses };
  return true;
}

function beginStep(step) {
  let questions;
  if (step.test) questions = shuffle(step.questions).slice(0, Course.TEST_SIZE);
  else {
    // Two questions from earlier lessons first, so old rules don't fade.
    const earlier = steps.slice(0, step.at).filter((s) => !s.test && save.done[s.key]).flatMap((s) => s.questions);
    questions = [...pick(earlier, 2), ...step.questions];
  }
  start(questions, { step });
}

function coursePage() {
  const next = nextStep(), active = save.active && steps.find((s) => s.key === save.active.key);
  const row = (s) => {
    const done = save.done[s.key], here = s === next;
    return `<li class="${done ? "done" : here ? "here" : ""}"><button data-step="${s.at}" ${done || here ? "" : "disabled"}><span class="dot" aria-hidden="true">${done ? "✓" : ""}</span><span>${esc(stepName(s))}</span><span class="score">${done ? "Done" : here ? "Next" : ""}</span></button></li>`;
  };
  show(`
    <div class="top"><button class="link" data-home>Home</button><span class="count">${streakNow() ? streakText() : ""}</span></div>
    <section class="sign"><h1>${next ? "The course" : "You finished the course"}</h1>
      <p>${doneCount()} of ${steps.length} lessons done</p>
      <div class="bar"><i style="width:${(100 * doneCount()) / steps.length}%"></i></div>
      ${active ? `<button class="btn go" data-resume>Pick up where you left off: ${esc(stepName(active))}</button>`
        : next ? `<button class="btn go" data-step="${next.at}">${doneCount() ? "Next" : "Start"}: ${esc(stepName(next))}</button>` : "<p>Every lesson is done. Tap any of them to practice again.</p>"}
    </section>
    ${units.map((u) => {
      const n = u.steps.filter((s) => save.done[s.key]).length, test = u.steps.at(-1);
      return `<details class="unit" ${next?.unit === u ? "open" : ""}><summary><span><b>Unit ${u.number}: ${esc(u.title)}</b></span><span class="score ${n === u.steps.length ? "full" : ""}">${n}/${u.steps.length}</span></summary>
        <ol class="road">${u.steps.map(row).join("")}</ol>
        ${save.done[test.key] ? "" : `<button class="link" data-skip="${test.at}">Know this already? Take the test to skip Unit ${u.number}</button>`}</details>`;
    }).join("")}
    <h2>Move your progress</h2>
    <p class="note first">Progress is saved in this browser only. If you clear your browser data, it's gone. Save a backup to keep it safe or move it to another phone.</p>
    <div class="stack"><button class="btn" data-backup>Save a backup file</button>
      <button class="btn" data-restore>Load a backup file</button><input type="file" accept=".json,application/json" hidden></div>
    <p class="note" data-status role="status"></p>
    ${footer}`);
  on("[data-home]", () => { location.hash = "/"; });
  const carryOn = () => { if (resume()) location.hash = "/quiz"; else coursePage(); };
  on("[data-resume]", carryOn);
  on("[data-step], [data-skip]", (el) => {
    const i = el.dataset.step ?? el.dataset.skip;
    if (save.active?.key === steps[i].key) carryOn(); else location.hash = "/lesson/" + i;
  });
  on("[data-backup]", backup);
  const file = app.querySelector("input[type=file]");
  on("[data-restore]", () => file.click());
  file.addEventListener("change", () => { const chosen = file.files[0]; file.value = ""; restore(chosen); });
}

function lessonPage(step) {
  const again = save.done[step.key];
  show(`
    <div class="top"><button class="link" data-back>Back to the course</button></div>
    <div class="exit">Unit ${step.unit.number}</div>
    <section class="sign"><h1>${esc(stepName(step))}</h1>
      <p>${step.test ? `${Course.TEST_SIZE} questions from the whole unit. Get ${Math.ceil(Course.TEST_SIZE * Course.PASS)} right the first time to pass.` : esc(step.topic.rule)}</p>
      <button class="btn go" data-go>${again ? "Practice again" : step.test ? "Start the test" : "Start the lesson"}</button></section>`);
  on("[data-back]", () => { location.hash = "/course"; });
  on("[data-go]", () => beginStep(step));
}

function lessonDone() {
  const { step, total, misses } = round, right = total - misses.length;
  const passed = !step.test || right >= Math.ceil(total * Course.PASS);
  if (passed) {
    save.done[step.key] = 1;
    if (step.test) step.unit.steps.forEach((s) => { save.done[s.key] = 1; }); // passing the test covers the unit
  }
  if (save.streak.last !== dayKey()) save.streak = { last: dayKey(), days: streakNow() + 1 };
  save.active = null;
  store();
  round = null;
  const next = nextStep();
  show(`
    <section class="sign"><h1>${step.test ? (passed ? `Unit ${step.unit.number} passed` : "Not yet") : "Lesson done"}</h1>
      <p>${right} of ${total} right the first time. ${streakText()}.</p>
      ${passed ? "" : `<p>You need ${Math.ceil(total * Course.PASS)} to pass. Read these, then try again.</p>`}
      <button class="btn go" data-next-step>${!passed ? "Try the test again" : next ? `Next: ${esc(stepName(next))}` : "See the whole course"}</button></section>
    <div class="stack"><button class="btn" data-stop>Stop here for now</button></div>
    ${misses.length ? `<h2>What you missed</h2><ul class="missed">${misses.map((q) => `<li><b>${esc(solved(q))}</b>${esc(whyRight(q))}</li>`).join("")}</ul>` : ""}`);
  on("[data-next-step]", () => { location.hash = !passed ? "/lesson/" + step.at : next ? "/lesson/" + next.at : "/course"; });
  on("[data-stop]", () => { location.hash = "/course"; });
}

function backup() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: KEY, save })], { type: "application/json" }));
  a.download = "wrong-way-english-progress.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
async function restore(file) {
  if (!file) return;
  const say = (text) => { const p = app.querySelector("[data-status]"); if (p) p.textContent = text; };
  let data;
  try { data = JSON.parse(await file.text()); } catch {}
  const s = data?.app === KEY && data.save;
  if (!plain(s) || !plain(s.seen) || !plain(s.done) || !plain(s.streak) || typeof s.streak.last !== "string"
    || !Number.isInteger(s.streak.days) || s.streak.days < 0) return say("That isn't a backup from this site. Pick the file named wrong-way-english-progress.json.");
  const next = cleanSave({ ...s, active: null });
  const count = Object.keys(next.done).length;
  if (doneCount() && !confirm(`Replace the progress on this phone (${doneCount()} lessons) with the backup (${count} lessons)?`)) return;
  save = next;
  store();
  coursePage();
  say("Backup loaded.");
}

/* ---------- keyboard: 1 to 4 picks an answer ---------- */
addEventListener("keydown", (e) => {
  if (e.target.matches("input, textarea") || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^[1-4]$/.test(e.key)) app.querySelector(`[data-opt="${e.key - 1}"], [data-pick="${e.key - 1}"]`)?.click();
  if (e.key === "Enter" && !e.target.closest("button, summary")) { const n = app.querySelector(".dock [data-next]"); if (n) { e.preventDefault(); n.click(); } }
});

function route() {
  const [, page, id] = location.hash.split("/");
  const t = page === "topic" && topics.find((x) => x.id === id);
  const stepAt = /^\d+$/.test(id || "") ? Number(id) : -1;
  if (t) topicPage(t);
  else if (page === "course") coursePage();
  else if (page === "lesson" && stepAt >= 0 && stepAt < steps.length) lessonPage(steps[stepAt]);
  else if (page === "quiz" && (round || resume())) ask();
  else home();
}
addEventListener("hashchange", route);
route();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
