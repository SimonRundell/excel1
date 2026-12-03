# Excel Functions Practice — React app

A React + Vite rewrite of the static `index.html` site in the repo root. Same pages, same CSS design — restructured as components, plus one upgrade over the static version: the practice worksheets are now **real, live spreadsheets** (not text boxes) that a student can click into, type formulas in and watch calculate, exactly like Excel.

## Running it

```
npm install
npm run dev
```

Then open the printed local URL in a browser.

## What's different from the static site

The original `index.html` checked a formula typed into a plain text box against a hidden evaluator. This version embeds an actual spreadsheet grid (lifted from the `xl` spreadsheet-trainer project — a separate repo, HyperFormula doing the calculating and `react-datasheet-grid` doing the rendering) seeded with each worksheet's class data. Students:

- Click the designated answer cell (shaded pale yellow) and type a real formula starting with `=`.
- See it calculate immediately, the same way Excel would — so they can try things, see they're wrong, and try again, before ever pressing Check.
- Can resize columns (drag the handle that appears on a column border) and right-click a row/column header to delete it, same as a real spreadsheet.
- Press **Check** to have the app read that cell's *computed value* and compare it to the expected answer — so any correct method gets the tick, not just one specific formula.

## Project layout

- `src/data/` — reference content: the 11 functions, 7 practice worksheets, quiz questions and cheat sheet, kept as plain data so the pages are generated rather than duplicated by hand.
- `src/data/worksheets.jsx` — each worksheet's seed data (a small spreadsheet "doc") plus which cell(s) hold the answer.
- `src/data/tasks.js` — the pass/fail rules for each practice task: expected value, tolerance, which function name it should nudge the student towards, hints, and the model answer shown in "Show the answer".
- `src/spreadsheet/` — the embedded live grid, lifted from the `xl` project:
  - `Grid.jsx` / `FormulaBar.jsx` — the spreadsheet UI itself.
  - `PracticeGrid.jsx` — a thin wrapper that seeds one grid per worksheet and exposes `getValue(a1)` / `getRaw(a1)` so the Check button can read a cell.
  - `engine/` — the HyperFormula wrapper, cell-address helpers, and `modePlugin.js` (HyperFormula doesn't ship a `MODE` function, so one is registered here to match real Excel).
- `src/hooks/useProgress.js` — tracks which practice tasks are solved, persisted to `localStorage`.
- `src/pages/` — one component per site section; `FunctionPage.jsx` and `Practice.jsx` are data-driven and render all 11 function pages / 7 worksheets respectively.
- `src/components/` — shared chrome: top nav, hero, footer.

Routing uses `react-router-dom`'s `HashRouter`, so URLs like `#/fn/average` or `#/prac/mean` are bookmarkable and work with the browser's back/forward buttons.

## Teaching notes

Written for a colleague picking this up without having built it — nothing here requires knowing React.

**How marking actually works.** Each worksheet has one or two "answer cells" (shaded pale yellow). Check doesn't compare what the student typed to a model answer string — it reads the *calculated result* of that cell and compares the number. That means a student who writes `=F1-B1` instead of the taught `=MAX(B1:F1)-MIN(B1:F1)` for Range still gets the tick, which is correct (both are valid Excel), but it also means a student can occasionally land on the right *number* by a method you wouldn't want to encourage (e.g. typing the literal answer `16.27` instead of a formula). To catch the worst of that:
- Every task requires the formula start with `=` (typing a bare number is rejected outright).
- Most tasks (Mode, Median, HLOOKUP, Nested IF, SUM, COUNT) additionally require the correct function name to appear in the formula — e.g. the Mode worksheet rejects a correct-looking answer that doesn't contain `MODE(`.
- The Mean worksheet is the one exception with no function-name requirement (a weighted mean is legitimately built several ways), but if a student gets the right number without referencing any cell, the success message gently nudges them to rebuild it from the cells instead.

**If a student says "it won't let me click the cell" or "nothing happens when I type":** this usually means they're clicking the *display* of the cell rather than getting it into edit mode — a single click should select it (you'll see the formula bar above the grid show the cell address, e.g. "B3"), then typing starts editing immediately. If the grid genuinely seems unresponsive, a page refresh resolves almost everything, since the spreadsheet state for an unsolved worksheet isn't meant to be precious.

**Progress resets if cleared.** The "✓ Cracked" tags and progress bar are saved via the browser's `localStorage`, scoped to that specific browser profile on that specific device. There's no account system and nothing is sent anywhere. This means:
- A student's progress will *not* follow them from a college PC to their laptop, or survive "Clear browsing data".
- It's genuinely private and offline-friendly (no tracking, nothing to sign in to), which is the trade-off.
- For anything you need as *evidence* (coursework), tell students to screenshot the "✓ Correct" feedback and the formula bar, same advice as the footer already gives — don't rely on the tick marks surviving to the next lesson.

**Resetting a worksheet for a demo.** There's no explicit reset button — navigate away and back (or refresh the page) to get a worksheet's grid back to its seeded starting state. The "✓ Cracked" progress tracking is separate from the grid's live contents, so refreshing clears what a student typed but not their earned ticks.

**Extending this for a new topic or class.** Everything a non-developer would want to tweak lives in `src/data/`:
- Wording, descriptions and hints: edit the relevant entry in `worksheets.jsx`, `functions.jsx`, `quiz.js` or `cheatsheet.js` directly — they're mostly plain English strings.
- A new worksheet needs: a seed grid (`src/data/worksheets.jsx`, following the existing pattern), a checking rule (`src/data/tasks.js`), and it needs adding to the `WORKSHEETS` array. Anyone comfortable editing a spreadsheet-shaped JavaScript object can do this with the existing ones as a template — you don't need to touch anything under `src/spreadsheet/`.
- Changing which Excel functions are *available* to students in the grid (beyond SUM/AVERAGE/VLOOKUP/etc. that are already supported) is a developer task, not a content one — see `src/spreadsheet/engine/formulaEngine.js`.

**Browser requirements.** Needs JavaScript enabled and a reasonably current browser (Chrome, Edge, Firefox, Safari — anything from the last few years). No internet connection is required once the page has loaded, other than for the Google Fonts used for styling.

## Licence

Created by Angie Stainforth (angiestainforth@exe-coll.ac.uk), Dept of Cybersecurity and Digital Technologies, Exeter College. Released under [Creative Commons BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) — see [../LICENSE](../LICENSE). React version engineered by Simon Rundell (simonrundell@exe-coll.ac.uk), 

The embedded spreadsheet grid uses [HyperFormula](https://hyperformula.handsontable.com/), which is dual licensed (AGPL v3 / commercial) — the app uses it under the `gpl-v3` key, which is appropriate for a freely shared educational tool. If this app is ever redistributed commercially or run as a hosted service, check HyperFormula's licensing terms first.
