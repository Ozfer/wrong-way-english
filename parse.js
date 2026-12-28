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
        topics.push(topic);
      } else if (mark === "?") {
        add({ type: "choose", prompt: body, options: [] });
      } else if (mark === "+") {
        const p = parts(body);
        if (p.length !== 2) bad("a right answer needs 2 parts");
        q.options.push({ text: p[0], right: true, why: p[1] });
        q.id += "-" + hash(p[0]); // several questions share the prompt "Which one is right?"
      } else if (mark === "-") {
        const p = parts(body);
        if (p.length !== 3) bad("a wrong answer needs 3 parts");
        q.options.push({ text: p[0], vibe: p[1], why: p[2] });
      } else if (mark === "!") {
        const p = parts(body), m = p[0].match(/^(.*)\[(.+)\](.*)$/);
        if (p.length !== 3 || !m) bad("a tap question needs 3 parts and [brackets]");
        add({ type: "tap", before: m[1], wrong: m[2], after: m[3], fix: p[1] === "(delete)" ? "" : p[1], why: p[2] });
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
    s = s.replace(/\s+/g, " ").replace(/ ([.,!?])/g, "$1").trim();
    return s.replace(/^(["']?)([a-z])/, (_, a, b) => a + b.toUpperCase());
  };
  // The finished, correct sentence for a question.
  function solved(q) {
    return finish(q).replace(/ \([^)]*\)$/, ""); // drop a hint like "(both mom and dad)"
  }
  function finish(q) {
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

  root.Grammar = { parseBank, solved, fill, clean };
})(globalThis);
