const { parseBank, solved, fill, clean } = globalThis.Grammar;
const topics = parseBank(window.BANK);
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
let save = { seen: {}, roast: true };
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
// seen[id] = [was the latest answer right (1 or 0), time of that answer]
const isRight = (q) => save.seen[q.id]?.[0] === 1;
const isMissed = (q) => save.seen[q.id]?.[0] === 0;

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

const whyRight = (q) => (q.type === "choose" ? q.options.find((o) => o.right).why : q.why);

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

/* ---------- home ---------- */
function home() {
  const right = all.filter(isRight).length, missed = all.filter(isMissed).length;
  const started = Object.keys(save.seen).length > 0;
  show(`
    <section class="sign">
      <h1>Wrong Way English</h1>
      <p>Tough drills for modern American English. Get one wrong and you'll find out exactly why.</p>
      <button class="btn go" data-mix>${started ? "Grill me again" : "Grill me"}: ${ROUND} questions</button>
    </section>
    ${missed ? `<div class="stack"><button class="btn" data-missed>Fix my mistakes (${missed})</button></div>` : ""}
    ${started ? `<p class="note">You have ${right} of ${all.length} questions right.</p>` : ""}
    <label class="switch"><input type="checkbox" data-roast ${save.roast ? "checked" : ""}><span>Roast my wrong answers (pirate, medieval, caveman)</span></label>
    <input class="search" type="search" placeholder="Find a topic, like past tense" aria-label="Find a topic">
    <div data-list></div>`);
  const list = app.querySelector("[data-list]");
  const draw = (term) => {
    const words = term.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = topics.filter((t) => words.every((w) => `${t.title} ${t.group} ${t.rule}`.toLowerCase().includes(w)));
    const groups = [...new Set(hits.map((t) => t.group))];
    list.innerHTML = groups.map((g) => `<h2>${esc(g)}</h2><ul class="topics">${hits.filter((t) => t.group === g).map((t) => {
      const n = t.questions.filter(isRight).length, full = n === t.questions.length;
      return `<li><button data-topic="${t.id}"><span class="num">${t.number}</span><span>${esc(t.title)}</span><span class="score ${full ? "full" : ""}">${n}/${t.questions.length}</span></button></li>`;
    }).join("")}</ul>`).join("") || `<p class="note">No topic matches that. Try a shorter word, like "past" or "the."</p>`;
    on("[data-topic]", (el) => { location.hash = "/topic/" + el.dataset.topic; });
  };
  draw("");
  app.querySelector(".search").addEventListener("input", (e) => draw(e.target.value));
  app.querySelector("[data-roast]").addEventListener("change", (e) => { save.roast = e.target.checked; store(); });
  on("[data-mix]", () => start(mixed(), { again: mixed }));
  on("[data-missed]", () => start(pick(all.filter(isMissed), ROUND), { again: mixed }));
}

/* ---------- topic ---------- */
function topicPage(t) {
  const next = topics[t.number], missed = t.questions.filter(isMissed);
  show(`
    <div class="top"><button class="link" data-home>All topics</button></div>
    <div class="exit">Topic ${t.number}</div>
    <section class="sign"><h1>${esc(t.title)}</h1><p>${esc(t.rule)}</p>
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
  const q = round.queue[round.at];
  if (!q) return results();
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
  show(`
    <div class="top"><button class="link" data-quit>Quit</button>
      <div class="bar"><i style="width:${(100 * round.at) / round.queue.length}%"></i></div>
      <span class="count">${round.at + 1}/${round.queue.length}</span></div>
    <div class="exit">${retry ? "Second try" : "Topic " + q.topic.number}</div>
    <section class="sign" data-sign>${sign}</section>
    <p class="task" data-task>${label} <span class="score">${esc(q.topic.title)}</span></p>
    <div data-controls>${controls}</div>`);
  on("[data-quit]", () => { round = null; location.hash = "/"; });
  on("[data-opt]", (el) => { const o = round.options[el.dataset.opt]; grade(q, !!o.right, o); });
  on("[data-word]", (el) => grade(q, "bad" in el.dataset, { text: el.textContent }));
  app.querySelector("form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = app.querySelector(".typed").value.trim();
    if (text) grade(q, q.answers.some((a) => clean(a) === clean(text)), { text });
  });
}

const markup = (before, wrong, right, after) =>
  `<div class="big">${esc(before)}${wrong ? `<s>${esc(wrong)}</s> ` : ""}${right ? `<span class="fix">${esc(right)}</span>` : ""}${esc(after)}</div>`;

function grade(q, ok, answer) {
  save.seen[q.id] = [ok ? 1 : 0, Date.now()];
  store();
  if (!ok && round.at < round.total) {
    round.misses.push(q);
    round.queue.push(q); // it comes back at the end
  }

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
  app.querySelector("[data-sign]").innerHTML = sign;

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

  app.querySelector("[data-task]").remove();
  app.querySelector("[data-controls]").innerHTML = `
    <section class="verdict ${ok ? "" : "no"}" tabindex="-1"><h2>${ok ? "Right" : "Wrong way"}</h2>${body}
      <details class="rule"><summary>The rule: ${esc(q.topic.title)}</summary><p>${esc(q.topic.rule)}</p></details></section>
    <div class="dock"><div>${canSpeak ? '<button class="btn hear" data-hear>Hear it</button>' : ""}<button class="btn go" data-next>Next</button></div></div>`;
  on("[data-hear]", () => speak(solved(q)));
  on("[data-next]", () => { if (canSpeak) speechSynthesis.cancel(); round.at++; ask(); });
  const box = app.querySelector(".verdict");
  box.focus({ preventScroll: true });
  scrollTo(0, 0);
}

function results() {
  const { total, misses, topic, again } = round, right = total - misses.length;
  const line = misses.length === 0 ? "Clean sweep. You sound like you grew up here."
    : right / total >= 0.7 ? "Solid. Clean up the ones below and you're set."
    : "Rough round, and that's what the drills are for. Read these, then go again.";
  show(`
    <section class="sign"><h1>${right} of ${total} right the first time</h1><p>${line}</p>
      <button class="btn go" data-again>${topic ? "Drill this topic again" : "Grill me again"}</button></section>
    <div class="stack"><button class="btn" data-home>All topics</button></div>
    ${misses.length ? `<h2>What you missed</h2><ul class="missed">${misses.map((q) =>
      `<li><b>${esc(solved(q))}</b>${esc(whyRight(q))}</li>`).join("")}</ul>` : ""}`);
  on("[data-again]", () => start(topic ? shuffle(topic.questions) : again(), { topic, again }));
  on("[data-home]", () => { round = null; location.hash = "/"; });
}

/* ---------- keyboard: 1 to 4 picks an answer ---------- */
addEventListener("keydown", (e) => {
  if (e.target.matches("input") || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^[1-4]$/.test(e.key)) app.querySelector(`[data-opt="${e.key - 1}"]`)?.click();
  if (e.key === "Enter" && !e.target.closest("button, summary")) { const n = app.querySelector(".dock [data-next]"); if (n) { e.preventDefault(); n.click(); } }
});

function route() {
  const [, page, id] = location.hash.split("/");
  const t = page === "topic" && topics.find((x) => x.id === id);
  if (t) topicPage(t);
  else if (page === "quiz" && round) ask();
  else home();
}
addEventListener("hashchange", route);
route();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
