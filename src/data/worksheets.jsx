/** Structured content for the seven practice worksheets shown on the Practice page. */

/** Converts a flat {A1: value} map into the {A1: {v: value}} shape the grid engine expects. */
function cells(map) {
  const out = {};
  Object.entries(map).forEach(([a1, v]) => {
    out[a1] = { v };
  });
  return out;
}

/** Subtle highlight marking the cell(s) students should type their answer into. */
const ANSWER_CELL_BG = "var(--amber-bg)";

function sheet(id, rows, cols, cellMap, answerCells = []) {
  const cellObjects = cells(cellMap);
  answerCells.forEach((a1) => {
    cellObjects[a1] = { ...(cellObjects[a1] || {}), style: { ...(cellObjects[a1] && cellObjects[a1].style), bg: ANSWER_CELL_BG } };
  });
  return {
    id,
    name: "Sheet1",
    rows,
    cols,
    cells: cellObjects,
    rowStyles: {},
    colStyles: {},
    colWidths: {},
    rowHeights: {},
    merges: [],
    freeze: { rows: 0, cols: 0 },
  };
}

const ageCells = {
  A1: "What is your age?", B1: 15, C1: 16, D1: 17, E1: 18, F1: 19,
  A2: "How many people?", B2: 0, C2: 22, D2: 8, E2: 0, F2: 0,
};

const phoneCells = {
  A1: "Social Media", B1: "Phonecalls", C1: "Internet", D1: "Shopping", E1: "Emails", F1: "Games", G1: "Videos",
  A2: 27, B2: 30, C2: 30, D2: 21, E2: 4, F2: 16, G2: 22,
};

function ageListCells(values) {
  const out = { A1: "Age" };
  values.forEach((v, i) => {
    out[`A${i + 2}`] = v;
  });
  return out;
}

const salesCells = {
  A1: "Month", B1: 2024, C1: 2025,
  A2: "January", B2: 125, C2: 126,
  A3: "February", B3: 136, C3: 147,
  A4: "March", B4: 156, C4: 163,
  A5: "April",
  A6: "May", B6: 564, C6: 145,
  A7: "June", B7: 125,
  A8: "July", B8: 158, C8: 124,
  A9: "August", B9: 136, C9: 175,
  A10: "September", B10: 159, C10: 235,
  A11: "October", C11: 196,
  A12: "November", B12: 226, C12: 325,
  A13: "December", B13: 279, C13: 152,
  A14: "Total Sales Value:",
  A15: "Number of Months that made Sales:",
};

export const WORKSHEETS = [
  {
    id: "mean",
    panelId: "p-mean",
    tabLabel: "1 · Mean",
    wsTag: "Worksheet 1 · Mean",
    heading: "What is the mean age?",
    headingTaskId: "mean",
    description: (
      <>
        Survey question: "What is your age?" — 30 people answered. A plain AVERAGE won't work here because each age was chosen by a different number of people. Build the <strong>weighted</strong> formula: multiply each age by how many people chose it, add those up, then divide by the total number of people (30).
      </>
    ),
    seed: sheet("mean", 3, 6, { ...ageCells, A3: "Mean age →" }, ["B3"]),
    cellNote: "Row 1 = the age · Row 2 = how many people gave that age. Click cell B3 and type your formula there.",
    inputs: [{ taskId: "mean", label: "Mean age", cell: "B3" }],
    answerKey: {
      heading: "Answer for this worksheet only",
      intro: "Try the worksheet and press Check first — open this only to check the Mean answer.",
      entries: [{ summary: "1 · Mean", formula: "=((C1*C2)+(D1*D2))/SUM(B2:F2)", result: "16.27", why: "(16×22) + (17×8) = 488, and 488 ÷ 30 people = 16.27." }],
    },
  },
  {
    id: "mode",
    panelId: "p-mode",
    tabLabel: "2 · Mode",
    wsTag: "Worksheet 2 · Mode",
    heading: "Which age appears most often?",
    headingTaskId: "mode",
    description: (
      <>
        MODE needs every individual answer listed, so the survey ages have been typed out one per cell in column A (this is a shorter practice list in the same style). Use <strong>MODE</strong> to find the age that appears most often.
      </>
    ),
    seed: sheet("mode", 14, 2, { ...ageListCells([16, 17, 16, 15, 16, 18, 16, 17, 16, 15, 16, 19]), A14: "Mode →" }, ["B14"]),
    cellNote: "The ages live in A2:A13. Click cell B14 and type your formula there.",
    inputs: [{ taskId: "mode", label: "Mode", cell: "B14" }],
    answerKey: {
      heading: "Answer for this worksheet only",
      intro: "Try the worksheet and press Check first — open this only to check the Mode answer.",
      entries: [{ summary: "2 · Mode", formula: "=MODE(A2:A13)", result: "16", why: "16 appears 6 times in the list — more than any other age." }],
    },
  },
  {
    id: "median",
    panelId: "p-median",
    tabLabel: "3 · Median",
    wsTag: "Worksheet 3 · Median",
    heading: "What is the middle age?",
    headingTaskId: "median",
    description: (
      <>
        The median is the middle value when the numbers are in order. You don't need to sort them yourself — use <strong>MEDIAN</strong> on this list of ages. With an even count of values, Excel averages the two middle ones.
      </>
    ),
    seed: sheet("median", 12, 2, { ...ageListCells([15, 16, 17, 16, 19, 16, 18, 16, 17, 16]), A12: "Median →" }, ["B12"]),
    cellNote: "The ages live in A2:A11 — ten values, so the median comes from the two middle ones. Click cell B12 and type your formula there.",
    inputs: [{ taskId: "median", label: "Median", cell: "B12" }],
    answerKey: {
      heading: "Answer for this worksheet only",
      intro: "Try the worksheet and press Check first — open this only to check the Median answer.",
      entries: [{ summary: "3 · Median", formula: "=MEDIAN(A2:A11)", result: "16", why: "Ordered, the two middle values are both 16, so the median is 16." }],
    },
  },
  {
    id: "range",
    panelId: "p-range",
    tabLabel: "4 · Range",
    wsTag: "Worksheet 4 · Range",
    heading: "How spread out are the ages?",
    headingTaskId: "range",
    description: (
      <>
        The range measures spread: <strong>largest number − smallest number</strong>. There's no RANGE function, so build the formula yourself — either subtract the cells directly, or use MAX and MIN on the ages row from Worksheet 1.
      </>
    ),
    seed: sheet("range", 3, 6, { ...ageCells, A3: "Range →" }, ["B3"]),
    cellNote: "The ages are in B1:F1. Click cell B3 and type your formula there.",
    inputs: [{ taskId: "range", label: "Range", cell: "B3" }],
    answerKey: {
      heading: "Answer for this worksheet only",
      intro: "Try the worksheet and press Check first — open this only to check the Range answer.",
      entries: [{ summary: "4 · Range", formula: "=MAX(B1:F1)-MIN(B1:F1)", result: "4", why: "19 − 15 = 4. Typing =F1-B1 gets the same answer." }],
    },
  },
  {
    id: "hlookup",
    panelId: "p-hlookup",
    tabLabel: "5 · HLOOKUP",
    wsTag: "Worksheet 5 · HLOOKUP",
    heading: 'How many people picked "Videos"?',
    headingTaskId: "hlookup",
    description: (
      <>
        Survey question: "What are the main activities you use your phone for?" The labels run <strong>across a row</strong>, so this is a job for <strong>HLOOKUP</strong>. Look up <strong>"Videos"</strong> and return its number of people from row 2 of the table. Remember: the range_lookup part is <strong>FALSE</strong> for an exact match.
      </>
    ),
    seed: sheet("hlookup", 3, 7, { ...phoneCells, A3: "Videos →" }, ["B3"]),
    cellNote: "Table array = A1:G2 · the labels are row 1 of the table · the numbers are row 2 of the table. Click cell B3 and type your formula there.",
    inputs: [{ taskId: "hlookup", label: "HLOOKUP result", cell: "B3" }],
    answerKey: {
      heading: "Answer for this worksheet only",
      intro: "Try the worksheet and press Check first — open this only to check the HLOOKUP answer.",
      entries: [{ summary: "5 · HLOOKUP", formula: '=HLOOKUP("Videos",A1:G2,2,FALSE)', result: "22", why: 'Finds "Videos" in the top row, then returns the number below it in row 2 of the table.' }],
    },
  },
  {
    id: "nested",
    panelId: "p-nested",
    tabLabel: "5a · Nested IF",
    wsTag: "Worksheet 5a · Extension — Nested IF",
    heading: "Same answer, no lookup: use a Nested IF",
    headingTaskId: "nestedif",
    description: (
      <>
        Extension task: get the number of people who picked <strong>"Games"</strong> from the same table — but this time <strong>without HLOOKUP</strong>. Chain IF tests together: test A1, if it isn't "Games" test B1, then C1, and so on, returning the number underneath the match.
      </>
    ),
    seed: sheet("nested", 3, 7, { ...phoneCells, A3: "Games →" }, ["B3"]),
    cellNote: (
      <>
        Pattern: <span className="mono">=IF(A1="Games",A2, IF(B1="Games",B2, …))</span> — keep nesting inside the "false" part, and close every bracket. Click cell B3 and type your formula there.
      </>
    ),
    inputs: [{ taskId: "nestedif", label: "Nested IF result", cell: "B3" }],
    answerKey: {
      heading: "Answer for this worksheet only",
      intro: "Try the worksheet and press Check first — open this only to check the Nested IF answer.",
      entries: [
        {
          summary: "5a · Nested IF",
          formula: '=IF(A1="Games",A2,IF(B1="Games",B2,IF(C1="Games",C2,IF(D1="Games",D2,IF(E1="Games",E2,F2)))))',
          result: "16",
          why: 'The tests fail until F1 = "Games" matches, returning F2 = 16.',
        },
      ],
    },
  },
  {
    id: "sumcount",
    panelId: "p-sumcount",
    tabLabel: "6 · SUM & COUNT",
    wsTag: "Worksheet 6 · SUM and COUNT",
    heading: "Monthly sales totals",
    headingTaskId: null,
    description: (
      <>
        Calculate the <strong>total sales</strong> and <strong>how many months products were sold in</strong>. Some months are blank — they made no sales. Crack both formulas below, then try filling them across into column C for the 2025 figures yourself (ungraded, just like the FILL handle in real Excel).
      </>
    ),
    seed: sheet("sumcount", 15, 3, salesCells, ["B14", "B15"]),
    cellNote: '2024 figures are in B2:B13 · 2025 figures are in C2:C13 · blank cells have no sale that month. Click B14 and B15 and type your formulas there.',
    inputs: [
      { taskId: "sum", label: "Total 2024 sales (row 14)", cell: "B14" },
      { taskId: "count", label: "Months with 2024 sales (row 15)", cell: "B15" },
    ],
    answerKey: {
      heading: "Answers for this worksheet only",
      intro: "This worksheet has two formulas plus the 2025 extension — open just the one you need. No other worksheet answers are shown here.",
      entries: [
        { summary: "6 · SUM — 2024", formula: "=SUM(B2:B13)", result: "2064", why: "125+136+156+564+125+158+136+159+226+279 = 2064. April and October are blank." },
        { summary: "6 · COUNT — 2024", formula: "=COUNT(B2:B13)", result: "10", why: "10 of the 12 months have a number. April and October are blank, and COUNT skips blanks." },
        { summary: "6 · Extension — 2025", formula: '=SUM(C2:C13) · =COUNT(C2:C13)', result: "1788 · 10", why: "Filled across to 2025: SUM = 1788 and COUNT = 10 (April and June are blank in 2025)." },
      ],
    },
  },
];

export function findWorksheet(id) {
  return WORKSHEETS.find((w) => w.id === id);
}
