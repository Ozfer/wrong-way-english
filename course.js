// The course: every topic in teaching order, cut into short lessons. Shared by the site and the tests.
(function (root) {
  const UNITS = [
    ["First sentences", "be pronoun-case plurals a-an third-person negatives questions"],
    ["People, places, things", "the this-that possessives possessive-pronouns it-there zero-article uncountable quantifiers"],
    ["Every day and right now", "continuous have-got word-order adjectives prep-time prep-place commands numbers"],
    ["What happened", "past-regular past-irregular didnt past-continuous used-to for-since-ago spelling"],
    ["Plans and polite requests", "future modals requests able-may-might gerund-infinitive translated confusing-words contractions"],
    ["Comparing and connecting", "comparatives adverbs too-enough connectors agreement auxiliaries tags modern"],
    ["Phrasal verbs and prepositions", "phrasal phrasal-in-out phrasal-on-off phrasal-up-down phrasal-away-back prep-verbs verb-prep-more noun-adj-prep time-place-more"],
    ["Have done and what if", "present-perfect past-of-have-perfect perfect-continuous past-perfect conditionals better-time punctuation american-british"],
    ["Nouns and pronouns, the hard parts", "the-names noun-noun of-mine all-both some-any-more reflexive relative relative-more whoever"],
    ["Verbs, the hard parts", "future-forms modal-past wish passive passive-more causative reported ing-or-to prep-ing purpose see-doing"],
    ["Sounding polished", "compare-more degree-even conditions-more like-as structure inversion"],
  ];
  const SIZE = 6;

  function buildCourse(topics) {
    const steps = [];
    const units = UNITS.map(([title, ids], u) => {
      const unit = { title, number: u + 1, topics: [], steps: [] };
      const add = (step) => { step.unit = unit; step.at = steps.length; steps.push(step); unit.steps.push(step); };
      for (const id of ids.split(" ")) {
        const topic = topics.find((t) => t.id === id);
        if (!topic) throw new Error("Course lists a missing topic: " + id);
        unit.topics.push(topic);
        // Even pieces, so there's never a one-question lesson.
        const n = Math.ceil(topic.questions.length / SIZE);
        for (let i = 0; i < n; i++) {
          const cut = (k) => Math.round((k * topic.questions.length) / n);
          add({ key: `${id}/${i + 1}`, topic, part: i + 1, parts: n, questions: topic.questions.slice(cut(i), cut(i + 1)) });
        }
      }
      add({ key: `test/${u + 1}`, test: true, questions: unit.topics.flatMap((t) => t.questions) });
      return unit;
    });
    return { units, steps };
  }
  root.Course = { buildCourse, TEST_SIZE: 12, PASS: 0.8 };
})(globalThis);
