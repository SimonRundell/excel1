/** "Which function do I need?" helper dropdown — option label plus the formula/tip shown when picked. */
export const HELPER_OPTIONS = [
  { value: "mean", label: "Work out the average (mean) of some numbers", uses: "AVERAGE (the mean)", tip: "=AVERAGE(range) — or a weighted formula like =((C1*C2)+(D1*D2))/SUM(B2:F2) when each value has a frequency, like the class ages." },
  { value: "mode", label: "Find the number that comes up most often", uses: "MODE", tip: "=MODE(range) — the range must list every individual value, e.g. every age in one column." },
  { value: "median", label: "Find the middle number", uses: "MEDIAN", tip: "=MEDIAN(range) — Excel orders the values and picks (or averages) the middle one." },
  { value: "range", label: "Measure how spread out the numbers are", uses: "MAX − MIN (a formula)", tip: "=MAX(range)-MIN(range) — there is no RANGE function; largest minus smallest gives the spread." },
  { value: "sum", label: "Add up a column or row of numbers", uses: "SUM", tip: "=SUM(range) — adds every number; blank cells are ignored. Use the fill handle to repeat it across columns." },
  { value: "count", label: "Count how many numbers there are", uses: "COUNT", tip: "=COUNT(range) — counts cells containing numbers only, so blank months don't count." },
  { value: "hlookup", label: "Look up a label written across the top of a table", uses: "HLOOKUP", tip: '=HLOOKUP("label", table, 2, FALSE) — the label sits in the top row and the answer is in a row below it.' },
  { value: "vlookup", label: "Look up a label written down the side of a table", uses: "VLOOKUP", tip: '=VLOOKUP("label", table, column_number, FALSE) — the label sits in the first column and the answer is to its right.' },
  { value: "if", label: "Return different answers depending on a test", uses: "IF / Nested IF", tip: "=IF(test, value_if_true, value_if_false) — nest another IF in the false part to test more conditions." },
];

/** The full "every function in the unit" reference table. */
export const CHEAT_ROWS = [
  { fn: "=AVERAGE(range)", does: "Mean — total ÷ how many", example: "Weighted: =((C1*C2)+(D1*D2))/SUM(B2:F2)", answer: "16.27" },
  { fn: "=MODE(range)", does: "Most common value", example: "=MODE(A2:A13) on the ages list", answer: "16" },
  { fn: "=MEDIAN(range)", does: "Middle value when ordered", example: "=MEDIAN(A2:A11) on the ages list", answer: "16" },
  { fn: "=MAX(range)-MIN(range)", does: "Range — largest minus smallest", example: "=MAX(B1:F1)-MIN(B1:F1)", answer: "4" },
  { fn: "=SUM(range)", does: "Adds up all the numbers", example: "=SUM(B2:B13) — 2024 sales", answer: "2064" },
  { fn: "=COUNT(range)", does: "Counts cells containing numbers", example: "=COUNT(B2:B13) — months with sales", answer: "10" },
  { fn: "=HLOOKUP(value, table, row, FALSE)", does: "Finds a label across the top row, returns the value below it", example: '=HLOOKUP("Videos",A1:G2,2,FALSE)', answer: "22" },
  { fn: "=VLOOKUP(value, table, col, FALSE)", does: "Finds a label down the first column, returns the value to its right", example: "Use when labels run down a column", answer: "—" },
  { fn: "=IF(test, true, false)", does: "Different answers depending on a test; nest IFs for more options", example: "Nested IF for “Games” on Worksheet 5a", answer: "16" },
  { fn: "=MAX / =MIN(range)", does: "Largest / smallest value", example: "=MAX(B1:F1) · =MIN(B1:F1)", answer: "19 · 15" },
  { fn: '=SUMIF / =COUNTIF(range,"criteria")', does: "Sum or count only cells matching a condition (extension)", example: '=COUNTIF(B2:B13,">150")', answer: "6" },
];
