# Wrong Way English

Grammar drills for modern American English, built for phones. Every wrong answer comes with a reason.

**Use it: https://ozfer.github.io/wrong-way-english/**

- 99 topics and 935 questions, from plurals and articles to conditionals and phrasal verbs
- A course of short lessons, easiest first, with unit tests, a daily streak, and review of old rules
- Build whole sentences from scrambled words with tempting extras, or retype a broken sentence correctly
- Fill in stories with a, an, the, or nothing, and change sentences into negatives, questions, and other times
- Easy mode switches to multiple choice
- Missed questions come back at the end of the round, and again in later rounds
- Spaced review brings questions back after 1, 3, 7, 14, and 30 days; home shows what's due and each topic shows mastery
- Optional roasts for sentences that sound like a pirate, a poet, or a caveman
- Progress is saved on your own phone. You can save it to a file and load it on another phone. There are no accounts and no tracking.

## Run it on your computer

There's nothing to install or build. Serve the folder and open it:

    python -m http.server 8765

## Add or change questions

Questions are plain text in `bank/`. Each line starts with a marker:

    # id | Group | Title | Rule
    @ id of a topic that already exists, to add more questions to it
    ? Question with a ___ blank, or a prompt with no blank
    + right answer | why it's right
    - wrong answer | roast | why it's wrong
    ! Tap question with the [mistake] in brackets. | the fix | why
    ~ A story with [] blanks for a, an, the, or no word
    * the | why (one line per blank, "-" for no word, "/" between answers that both work)
    > Make it negative: She works here. (then + and - lines)
    & Another accepted full sentence for a ?, ! or > sentence drill
    = Typing question with a ___ (hint). | answer/another answer | why

New topics also need a place in the course: add the id to a unit in `course.js`.

Use `(no word)` for an empty answer and `(delete)` when the fix is to remove the word.

Roast codes: `c` caveman, `m` medieval, `p` pirate, `r` robot, `t` translated word for word, `b` toddler, `.` none.

Then check your work:

    node tests/check.cjs

## License

GNU General Public License, version 3, with an extra permission for app stores. See [LICENSE](LICENSE) and [LICENSE-EXCEPTION.md](LICENSE-EXCEPTION.md).

The bundled Overpass font is licensed under the SIL Open Font License; see [fonts/OFL.txt](fonts/OFL.txt).
