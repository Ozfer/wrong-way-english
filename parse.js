// Turns the plain-text question bank into topics. Shared by the site and the tests.
(function (root) {
  function hash(s) {
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }
  const parts = (s) => s.split(" | ").map((x) => x.trim());

  function parseBank(texts) {
    const topics = [];
    let topic, q;
    texts.join("\n").split(/\r?\n/).forEach((raw, i) => {
      const line = raw.trim();
      if (!line) return;
      const mark = line[0], body = line.slice(2);
      const bad = (why) => { throw new Error(`Bank line ${i + 1}: ${why}: ${line}`); };
      const add = (question) => {
        if (!topic) bad("question before any topic");
        q = { id: topic.id + ":" + hash(body), topic, ...question };
        topic.questions.push(q);
      };
      if (mark === "#") {
        const p = parts(body);
        if (p.length !== 4) bad("a topic needs 4 parts");
        topic = { id: p[0], group: p[1], title: p[2], rule: p[3], questions: [] };
        q = null;
        topics.push(topic);
      } else if (mark === "@") {
        topic = topics.find((t) => t.id === body); // add to a topic defined earlier
        q = null;
        if (!topic) bad("no such topic");
      } else if (mark === "?") {
        add({ type: "choose", prompt: body, options: [], accept: [] });
      } else if (mark === "+") {
        if (q?.type !== "choose") bad("a right answer needs a ? or > question");
        const p = parts(body);
        if (p.length !== 2) bad("a right answer needs 2 parts");
        q.options.push({ text: p[0], right: true, why: p[1] });
        q.id += "-" + hash(p[0]); // several questions share the prompt "Which one is right?"
      } else if (mark === "-") {
        if (q?.type !== "choose") bad("a wrong answer needs a ? or > question");
        const p = parts(body);
        if (p.length !== 3) bad("a wrong answer needs 3 parts");
        q.options.push({ text: p[0], vibe: p[1], why: p[2] });
      } else if (mark === ">") {
        add({ type: "choose", change: true, prompt: body, options: [], accept: [] });
      } else if (mark === "&") {
        if (!q?.accept) bad("another accepted answer needs a ?, ! or > question");
        q.accept.push(body);
      } else if (mark === "~") {
        add({ type: "story", texts: body.split("[]"), blanks: [] });
      } else if (mark === "*") {
        const p = parts(body);
        if (p.length !== 2 || q?.type !== "story") bad("a story answer needs 2 parts and a ~ story");
        q.blanks.push({ answers: p[0].split("/").map((a) => (a === "-" ? "" : a)), why: p[1] });
      } else if (mark === "!") {
        const p = parts(body), m = p[0].match(/^(.*)\[(.+)\](.*)$/);
        if (p.length !== 3 || !m) bad("a tap question needs 3 parts and [brackets]");
        add({ type: "tap", before: m[1], wrong: m[2], after: m[3], fix: p[1] === "(delete)" ? "" : p[1], why: p[2], accept: [] });
      } else if (mark === "=") {
        const p = parts(body);
        if (p.length !== 3) bad("a typing question needs 3 parts");
        add({ type: "type", prompt: p[0], answers: p[1].split("/"), why: p[2] });
      } else bad("unknown line type");
    });
    // Keep each group together, then number the topics in the order people see them.
    const groups = [...new Set(topics.map((t) => t.group))];
    topics.sort((a, b) => groups.indexOf(a.group) - groups.indexOf(b.group));
    topics.forEach((t, i) => { t.number = i + 1; });
    return topics;
  }

  const tidy = (s) => {
    s = s.replace(/\s+/g, " ").replace(/ ([.,!?])/g, "$1").replace(/ '(ll|ve|re|s|m|d)\b/g, "'$1").trim();
    return s.replace(/^(["']?)([a-z])/, (_, a, b) => a + b.toUpperCase());
  };
  const upper = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  // Splits a story into plain text and blanks, with capitals only where a filled-in sentence starts.
  // An open blank keeps the next word lowercase, so a capital never gives the answer away.
  function storyParts(q, picks) {
    const out = [];
    let carry = false;
    q.texts.forEach((text, i) => {
      if (carry) text = text.replace(/^( *)(\w)/, (_, a, b) => a + b.toUpperCase());
      out.push({ text });
      if (i === q.blanks.length) return;
      const start = /(^|[.?!] )$/.test(q.texts[i]) , word = picks[i];
      carry = start && word === "";
      out.push({ blank: i, word: word && start ? upper(word) : word });
    });
    return out;
  }
  const storyText = (q, picks) => tidy(storyParts(q, picks).map((p) => p.text ?? p.word).join(""));

  // The finished, correct sentence for a question.
  function solved(q) {
    return finish(q).replace(/ \([^)]*\)$/, ""); // drop a hint like "(both mom and dad)"
  }
  function finish(q) {
    if (q.type === "story") return storyText(q, q.blanks.map((b) => b.answers[0]));
    if (q.type === "tap") return tidy(q.before + q.fix + q.after);
    if (q.type === "type") return tidy(q.prompt.replace(/ ?\([^)]*\)/, "").replace("___", q.answers[0]));
    return fill(q, q.options.find((o) => o.right).text);
  }
  function fill(q, text) {
    if (!q.prompt.includes("___")) return text;
    const word = text === "(no word)" ? "" : text;
    const gap = /^'/.test(word) ? / ?___/ : /___/;
    return tidy(q.prompt.replace(gap, () => word));
  }
  const clean = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?]+$/, "").replace(/\s+/g, " ").trim();


  /* ---------- whole-sentence drills ---------- */
  const words = (s) => s.replace(/[.!?]+$/, "").split(/\s+/).filter(Boolean);
  const bare = (w) => w.toLowerCase().replace(/[’‘]/g, "'").replace(/[,.!?]/g, "");

  // Treats "I am" and "I'm" as the same, and ignores capitals and commas.
  function loose(s) {
    return clean(s).replace(/[,.!?]/g, "")
      .replace(/\bcan't\b|\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/n't\b/g, " not")
      .replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will").replace(/\bi'm\b/g, "i am")
      .replace(/\b(it|he|she|that|there|what|where|who|how)'s\b/g, "$1 is").replace(/\blet's\b/g, "let us")
      .replace(/\s+/g, " ").trim();
  }
  const strict = (s) => s.replace(/[’‘]/g, "'").replace(/[.!?]+$/, "").replace(/\s+/g, " ").trim();

  // Turns a question into a sentence to produce, or returns null if it isn't one.
  // { target, prompt?, context, accept, wrongs: [{ text, option }] }
  function drill(q) {
    if (q.type === "type" || q.type === "story") return null;
    if (q.change) {
      const at = q.prompt.indexOf(": "), right = q.options.find((o) => o.right);
      return { change: { task: q.prompt.slice(0, at), source: q.prompt.slice(at + 2) }, target: right.text, accept: q.accept || [], context: "",
        wrongs: q.options.filter((o) => !o.right).map((o) => ({ text: o.text, option: o })) };
    }
    if (q.type === "tap") {
      if (/"/.test(q.before + q.after)) return null;
      return { target: solved(q), prompt: tidy(q.before + q.wrong + q.after), accept: q.accept || [], context: "",
        wrongs: [{ text: tidy(q.before + q.wrong + q.after), option: { why: q.why } }] };
    }
    const right = q.options.find((o) => o.right).text, wrongs = q.options.filter((o) => !o.right);
    if (!q.prompt.includes("___")) {
      if (!/[.?!]$/.test(right) || /"/.test(right) || right.split(" ").length < 3) return null;
      return { target: right, accept: q.accept || [], context: /^Which/.test(q.prompt) ? "" : q.prompt,
        wrongs: wrongs.map((o) => ({ text: o.text, option: o })) };
    }
    if (/"/.test(q.prompt)) return null;
    // Only the sentence with the blank gets built. The prompt shows where it belongs.
    const hint = (q.prompt.match(/ \([^)]*\)$/) || [""])[0];
    const bits = q.prompt.slice(0, q.prompt.length - hint.length).split(/(?<=[.!?]) +/);
    const at = bits.findIndex((b) => b.includes("___"));
    const make = (text) => fill({ prompt: bits[at] }, text);
    const target = make(right);
    if (words(target).length < 3) return null;
    return { target, accept: q.accept || [], context: q.prompt,
      wrongs: wrongs.map((o) => ({ text: make(o.text), option: o })) };
  }

  // Extra words that would tempt someone, taken from the wrong answers.
  function decoys(d) {
    const used = new Set(words(d.target).map(bare)), out = [];
    for (const w of d.wrongs) for (const x of words(w.text)) {
      if (!used.has(bare(x)) && out.length < 5) { used.add(bare(x)); out.push(x); }
    }
    // Then the usual mix-ups for words that are already in the sentence.
    const mixups = { is: "are", are: "is", was: "were", were: "was", has: "have", have: "has", a: "an", an: "a", "don't": "doesn't", "doesn't": "don't", i: "me", he: "him", they: "them", we: "us", my: "me", she: "her" };
    for (const x of words(d.target).map((w) => mixups[bare(w)])) if (x && out.length < 3 && !used.has(x)) { used.add(x); out.push(x); }
    for (const x of ["did", "be", "been"]) if (out.length < 2 && !used.has(x)) out.push(x);
    return out;
  }

  // A clearly broken version to retype. Skips ones that are only stiff, old, or a different meaning.
  function broken(d) {
    const w = d.wrongs.find((x) => !x.option.vibe || "cbp".includes(x.option.vibe)) || d.wrongs.find((x) => x.option.vibe === "t");
    return w && strict(w.text) !== strict(d.target) ? w : null;
  }
  function matches(d, text) {
    if (d.accept?.some((a) => loose(a) === loose(text))) return true;
    // When a wrong answer differs only by capitals, commas, or a contraction, those have to be exact.
    if (d.wrongs.some((w) => loose(w.text) === loose(d.target))) return strict(text) === strict(d.target);
    return loose(text) === loose(d.target);
  }

  // Finds the most relevant reason for a wrong sentence.
  function reason(d, text) {
    const same = d.wrongs.find((w) => strict(w.text) === strict(text)) || d.wrongs.find((w) => loose(w.text) === loose(text) && loose(text) !== loose(d.target));
    if (same) return { exact: true, option: same.option };
    const good = new Set(words(d.target).map(bare)), mine = words(text).map(bare).filter((x) => !good.has(x));
    const near = d.wrongs.find((w) => words(w.text).some((x) => mine.includes(bare(x))));
    return near ? { exact: false, option: near.option } : null;
  }

  // Word by word comparison: [["same" | "extra" | "missing", word], ...]
  function diff(mine, right) {
    const a = words(mine), b = words(right), t = a.map(() => []);
    const len = (i, j) => (i >= a.length || j >= b.length ? 0 : (t[i][j] ??= bare(a[i]) === bare(b[j]) ? 1 + len(i + 1, j + 1) : Math.max(len(i + 1, j), len(i, j + 1))));
    const out = [];
    let i = 0, j = 0;
    while (i < a.length || j < b.length) {
      if (i < a.length && j < b.length && bare(a[i]) === bare(b[j])) { out.push(["same", b[j]]); i++; j++; }
      else if (i < a.length && (j >= b.length || len(i + 1, j) >= len(i, j + 1))) out.push(["extra", a[i++]]);
      else out.push(["missing", b[j++]]);
    }
    return out;
  }

  root.Grammar = { parseBank, solved, fill, clean, words, drill, decoys, broken, matches, reason, diff, storyParts };
})(globalThis);
