# Excel Functions Practice — React app

A React + Vite rewrite of the static `index.html` site in the repo root. Same pages, same CSS design, same practice-worksheet formula checker — restructured as components, with practice progress now saved to `localStorage`.

## Running it

```
npm install
npm run dev
```

Then open the printed local URL in a browser.

## Project layout

- `src/data/` — reference content: the 11 functions, 7 practice worksheets, quiz questions and cheat sheet, kept as plain data so the pages are generated rather than duplicated 11 times over.
- `src/lib/excelFormula.js` — the tokenizer/parser/evaluator that actually runs a student's typed formula against the worksheet's cell data (not pattern matching).
- `src/hooks/useProgress.js` — tracks which practice tasks are solved, persisted to `localStorage`.
- `src/pages/` — one component per site section; `FunctionPage.jsx` and `Practice.jsx` are data-driven and render all 11 function pages / 7 worksheets respectively.
- `src/components/` — shared chrome: top nav, hero, footer.

Routing uses `react-router-dom`'s `HashRouter`, so URLs like `#/fn-average` or `#/prac-mean` are bookmarkable and work with the browser's back/forward buttons.

## Licence

Created by Angie Stainforth (angiestainforth@exe-coll.ac.uk), Dept of Cybersecurity and Digital Technologies, Exeter College. Released under [Creative Commons BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) — see [../LICENSE](../LICENSE).
