/** Quick-fire quiz questions. `correct` is the index into `options`. */
export const QUIZ_QUESTIONS = [
  {
    question: "1. You need the middle value of a set of numbers, in order. Which formula?",
    options: ["=MODE(A1:A30)", "=MEDIAN(A1:A30)", "=AVERAGE(A1:A30)", "=MAX(A1:A30)-MIN(A1:A30)"],
    correct: 1,
    explanation: "MEDIAN finds the middle value. MODE is the most common, AVERAGE is the mean, and MAX−MIN is the range.",
  },
  {
    question: "2. Your labels run across the top row of a table and the values sit underneath them. Which lookup?",
    options: ["HLOOKUP — labels across a row", "VLOOKUP — labels across a row", "SUMIF", "COUNT"],
    correct: 0,
    explanation: "H = Horizontal: HLOOKUP searches across the first row. VLOOKUP searches down the first column.",
  },
  {
    question: "3. Which formula gives the range (spread) of the ages in B1:F1?",
    options: ["=RANGE(B1:F1)", "=SUM(B1:F1)", "=MAX(B1:F1)-MIN(B1:F1)", "=COUNT(B1:F1)"],
    correct: 2,
    explanation: "There is no RANGE function in Excel — you build it: largest (MAX) minus smallest (MIN). 19 − 15 = 4.",
  },
  {
    question: '4. In =HLOOKUP("Videos",A1:G2,2,FALSE), why FALSE?',
    options: ["It makes the answer negative", "It forces an exact match for “Videos”", "It searches from right to left", "It hides the formula"],
    correct: 1,
    explanation: "FALSE = exact match only. TRUE would return the closest match, which can quietly give you the wrong activity's numbers.",
  },
  {
    question: "5. April and October have no 2024 sales. What does =COUNT(B2:B13) return?",
    options: ["12 — one per month", "0", "10 — blank cells aren't counted", "2064"],
    correct: 2,
    explanation: "COUNT counts cells containing numbers only, so the two blank months are skipped: 10. (2064 is the SUM.)",
  },
  {
    question: "6. Why can't you just use =AVERAGE(B1:F1) for the mean age?",
    options: ["It ignores how many people chose each age", "AVERAGE only works on columns", "The ages are too large", "You need a $ sign first"],
    correct: 0,
    explanation: "22 people are 16 and only 8 are 17, so the mean must be weighted: ((16×22)+(17×8)) ÷ 30 = 16.27. A plain AVERAGE would give every age equal weight.",
  },
];
