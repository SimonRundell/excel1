/**
 * Metadata and reference content for every function page under "Function lookup".
 * `id` drives the route (/fn-<id>) and the practice-page link target.
 * Page order in this array also drives the prev/next chain on each function page.
 */

const Arg = ({ children }) => <span className="arg">{children}</span>;

export const FUNCTIONS = [
  {
    id: "average",
    name: "AVERAGE",
    aka: "the MEAN",
    search: "average mean add up divide total how many weighted frequency",
    what: (
      <>
        Adds up a set of numbers and divides by how many numbers there are. This is how you calculate the <strong>mean</strong>.
      </>
    ),
    syntax: (
      <>
        =AVERAGE(<Arg>range</Arg>)
      </>
    ),
    practice: { slug: "mean", label: "Mean worksheet" },
    detail: (
      <>
        <h4>Step by step</h4>
        <ol>
          <li>Click the cell where the answer should go.</li>
          <li>
            Type <code>=AVERAGE(</code>
          </li>
          <li>Drag across the cells you want to average.</li>
          <li>
            Close the bracket <code>)</code> and press Enter.
          </li>
        </ol>
        <h4>Worked example — class age data</h4>
        <div className="ex">
          <p style={{ margin: "0 0 6px" }}>
            Ages 15–19 were chosen by 0, 22, 8, 0, 0 people. A plain AVERAGE of the ages row would be wrong — it ignores <em>how many</em> people picked each age. You need a weighted formula:
          </p>
          <span className="mono">=((C1*C2)+(D1*D2))/SUM(B2:F2)</span>
          <p style={{ margin: "6px 0 0" }}>(16×22) + (17×8) = 488, and 488 ÷ 30 people = <strong>16.27</strong></p>
        </div>
        <div className="watchout">
          <strong>Watch out:</strong> the double brackets matter. They make Excel do both multiplications <em>before</em> the division (BODMAS).
        </div>
      </>
    ),
  },
  {
    id: "mode",
    name: "MODE",
    aka: "most common",
    search: "mode most often common frequent appears",
    what: (
      <>
        Returns the value that appears <strong>most often</strong> in a set of numbers.
      </>
    ),
    syntax: (
      <>
        =MODE(<Arg>range</Arg>)
      </>
    ),
    practice: { slug: "mode", label: "Mode worksheet" },
    detail: (
      <>
        <h4>Step by step</h4>
        <ol>
          <li>MODE needs every individual value listed — e.g. all 30 ages typed into one long column.</li>
          <li>
            Click your answer cell and type <code>=MODE(</code>
          </li>
          <li>Drag down the whole column of values.</li>
          <li>Close the bracket and press Enter.</li>
        </ol>
        <h4>Worked example — class age data</h4>
        <div className="ex">
          <p style={{ margin: "0 0 6px" }}>With all the ages in a column (22 people aged 16, 8 people aged 17), the value that appears most often is 16:</p>
          <span className="mono">=MODE(A1:A30)</span>
          <p style={{ margin: "6px 0 0" }}>Answer: <strong>16</strong></p>
        </div>
        <div className="watchout">
          <strong>Watch out:</strong> MODE works on a list of individual values, not on a frequency table. A frequency table has to be expanded into a list first.
        </div>
      </>
    ),
  },
  {
    id: "median",
    name: "MEDIAN",
    aka: "middle value",
    search: "median middle value centre ordered",
    what: (
      <>
        Returns the <strong>middle value</strong> when the numbers are put in order from smallest to largest.
      </>
    ),
    syntax: (
      <>
        =MEDIAN(<Arg>range</Arg>)
      </>
    ),
    practice: { slug: "median", label: "Median worksheet" },
    detail: (
      <>
        <h4>Step by step</h4>
        <ol>
          <li>
            Click your answer cell and type <code>=MEDIAN(</code>
          </li>
          <li>Drag across (or down) all the values.</li>
          <li>Close the bracket and press Enter — Excel sorts them for you.</li>
        </ol>
        <h4>Worked example — class age data</h4>
        <div className="ex">
          <p style={{ margin: "0 0 6px" }}>If there are two middle numbers, Excel averages them — e.g. (16 + 16) ÷ 2 = 16:</p>
          <span className="mono">=MEDIAN(A1:A30)</span>
          <p style={{ margin: "6px 0 0" }}>Answer for the class ages: <strong>16</strong></p>
        </div>
        <div className="watchout">
          <strong>Watch out:</strong> you don't need to sort the data yourself first. MEDIAN does the ordering internally.
        </div>
      </>
    ),
  },
  {
    id: "range",
    name: "RANGE",
    aka: "a formula, not a function",
    search: "range spread largest smallest max min difference",
    what: (
      <>
        Measures how <strong>spread out</strong> numbers are: the largest number minus the smallest number. There is no RANGE function — you build it from MAX and MIN.
      </>
    ),
    syntax: (
      <>
        =MAX(<Arg>range</Arg>) − MIN(<Arg>range</Arg>)
      </>
    ),
    practice: { slug: "range", label: "Range worksheet" },
    detail: (
      <>
        <h4>Step by step</h4>
        <ol>
          <li>
            Find the largest value with <code>MAX</code>.
          </li>
          <li>
            Find the smallest value with <code>MIN</code>.
          </li>
          <li>Subtract: largest − smallest.</li>
        </ol>
        <h4>Worked example — class age data</h4>
        <div className="ex">
          <p style={{ margin: "0 0 6px" }}>Ages run from 15 up to 19:</p>
          <span className="mono">=MAX(B1:F1)-MIN(B1:F1)</span>
          <p style={{ margin: "6px 0 0" }}>
            19 − 15 = <strong>4</strong>. Typing the cells directly works too: <span className="mono">=F1-B1</span>
          </p>
        </div>
        <div className="watchout">
          <strong>Watch out:</strong> range is a single number that describes spread — it is not the list of cells. Don't confuse "range of data" with "a cell range" like B2:F2.
        </div>
      </>
    ),
  },
  {
    id: "sum",
    name: "SUM",
    aka: "total",
    search: "sum total add up sales altogether",
    what: <>Adds up every number in a range. Empty cells are ignored.</>,
    syntax: (
      <>
        =SUM(<Arg>range</Arg>)
      </>
    ),
    practice: { slug: "sumcount", label: "SUM & COUNT worksheet" },
    detail: (
      <>
        <h4>Step by step</h4>
        <ol>
          <li>Click the cell under (or beside) the numbers.</li>
          <li>
            Type <code>=SUM(</code> and drag across the numbers.
          </li>
          <li>Close the bracket, press Enter.</li>
          <li>
            To repeat it for the next column, use the <strong>fill handle</strong> — drag the small square on the cell corner across.
          </li>
        </ol>
        <h4>Worked example — monthly sales</h4>
        <div className="ex">
          <p style={{ margin: "0 0 6px" }}>Total 2024 sales from the SUM &amp; COUNT worksheet:</p>
          <span className="mono">=SUM(B2:B13)</span>
          <p style={{ margin: "6px 0 0" }}>Answer: <strong>2064</strong></p>
        </div>
      </>
    ),
  },
  {
    id: "count",
    name: "COUNT",
    aka: "how many",
    search: "count how many number of entries cells blanks",
    what: (
      <>
        Counts how many cells in a range contain <strong>numbers</strong>. Empty cells and text are ignored.
      </>
    ),
    syntax: (
      <>
        =COUNT(<Arg>range</Arg>)
      </>
    ),
    practice: { slug: "sumcount", label: "SUM & COUNT worksheet" },
    detail: (
      <>
        <h4>Step by step</h4>
        <ol>
          <li>
            Click your answer cell and type <code>=COUNT(</code>
          </li>
          <li>Drag across the range you want to count.</li>
          <li>Close the bracket and press Enter.</li>
        </ol>
        <h4>Worked example — monthly sales</h4>
        <div className="ex">
          <p style={{ margin: "0 0 6px" }}>April and October had no 2024 sales, so they don't count:</p>
          <span className="mono">=COUNT(B2:B13)</span>
          <p style={{ margin: "6px 0 0" }}>Answer: <strong>10</strong> months made sales — not 12.</p>
        </div>
        <div className="watchout">
          <strong>Watch out:</strong> COUNT only counts numbers. Its cousin <code>COUNTA</code> counts anything that isn't empty, including text.
        </div>
      </>
    ),
  },
  {
    id: "hlookup",
    name: "HLOOKUP",
    aka: "look across a row",
    search: "hlookup horizontal lookup row table find across top",
    what: (
      <>
        Searches <strong>across the first row</strong> of a table for a value, then returns information from a row <strong>below</strong> it in the same column. H = Horizontal.
      </>
    ),
    syntax: (
      <>
        =HLOOKUP(<Arg>lookup_value</Arg>, <Arg>table_array</Arg>, <Arg>row_index_num</Arg>, <Arg>FALSE</Arg>)
      </>
    ),
    practice: { slug: "hlookup", label: "HLOOKUP worksheet" },
    detail: (
      <>
        <h4>The four parts</h4>
        <ul>
          <li>
            <strong>lookup_value</strong> — what you're searching for, e.g. <code>"Videos"</code> or a cell containing it.
          </li>
          <li>
            <strong>table_array</strong> — the whole table, labels row included.
          </li>
          <li>
            <strong>row_index_num</strong> — which row of the <em>table</em> holds the answer (row 2 = the numbers row). Count within the table, not the sheet row numbers.
          </li>
          <li>
            <strong>FALSE</strong> — always use FALSE for an exact match. TRUE finds the closest match instead.
          </li>
        </ul>
        <h4>Using the fx button (from class)</h4>
        <ol>
          <li>
            Click the <strong>fx</strong> symbol on the toolbar.
          </li>
          <li>If HLOOKUP isn't listed, type it into the "Search for a function" box.</li>
          <li>Fill in the four parts above and click OK.</li>
        </ol>
        <h4>Worked example — phone activities</h4>
        <div className="ex">
          <p style={{ margin: "0 0 6px" }}>How many people chose Videos?</p>
          <span className="mono">=HLOOKUP("Videos",A1:G2,2,FALSE)</span>
          <p style={{ margin: "6px 0 0" }}>Answer: <strong>22</strong></p>
        </div>
      </>
    ),
  },
  {
    id: "vlookup",
    name: "VLOOKUP",
    aka: "look down a column",
    search: "vlookup vertical lookup column table find down",
    what: (
      <>
        Searches <strong>down the first column</strong> of a table for a value, then returns information from a column to the <strong>right</strong> in the same row. V = Vertical.
      </>
    ),
    syntax: (
      <>
        =VLOOKUP(<Arg>lookup_value</Arg>, <Arg>table_array</Arg>, <Arg>col_index_num</Arg>, <Arg>FALSE</Arg>)
      </>
    ),
    practice: null,
    detail: (
      <>
        <h4>Which lookup do I need?</h4>
        <ul>
          <li>
            Labels run <strong>down a column</strong>, data in rows → <strong>VLOOKUP</strong>.
          </li>
          <li>
            Labels run <strong>across a row</strong>, data in columns → <strong>HLOOKUP</strong>.
          </li>
        </ul>
        <h4>Step by step</h4>
        <ol>
          <li>
            Click your answer cell and type <code>=VLOOKUP(</code>
          </li>
          <li>Give the value to find, then the whole table.</li>
          <li>Count columns from the left of the table to the answer column — that's your col_index_num.</li>
          <li>
            Finish with <code>,FALSE)</code> for an exact match.
          </li>
        </ol>
        <div className="watchout">
          <strong>Watch out:</strong> VLOOKUP can only look to the <strong>right</strong> of the column it searches. If your answer column is on the left, rearrange the table.
        </div>
      </>
    ),
  },
  {
    id: "if",
    name: "IF & Nested IF",
    shortName: "IF",
    aka: "decisions",
    search: "if statement nested condition test decision else branch",
    what: (
      <>
        Tests a condition and returns one value if it's true, another if it's false. A <strong>nested IF</strong> puts another IF inside the "false" part to test more options.
      </>
    ),
    syntax: (
      <>
        =IF(<Arg>test</Arg>, <Arg>value_if_true</Arg>, <Arg>value_if_false</Arg>)
      </>
    ),
    practice: { slug: "nested", label: "Nested IF worksheet" },
    detail: (
      <>
        <h4>Step by step</h4>
        <ol>
          <li>
            Type <code>=IF(</code> then your test, e.g. <code>A1="Games"</code>.
          </li>
          <li>After a comma, what to return if the test is true.</li>
          <li>
            After another comma, what to return if false — or another whole <code>IF(...)</code> to keep testing. That's the nesting.
          </li>
          <li>Count your brackets: one closing bracket per IF.</li>
        </ol>
        <h4>Worked example — phone activities</h4>
        <div className="ex">
          <p style={{ margin: "0 0 6px" }}>A nested IF can do the same job as the HLOOKUP — test each activity in turn until one matches "Games":</p>
          <span className="mono">=IF(A1="Games",A2,IF(B1="Games",B2,IF(C1="Games",C2,…)))</span>
          <p style={{ margin: "6px 0 0" }}>Answer: <strong>16</strong>. Both methods work — a lookup is usually shorter and easier to extend; a nested IF gets long and bracket-heavy with lots of options.</p>
        </div>
        <div className="watchout">
          <strong>Watch out:</strong> text in a test needs quote marks: <code>A1="Games"</code>, not <code>A1=Games</code>.
        </div>
      </>
    ),
  },
  {
    id: "minmax",
    name: "MIN & MAX",
    aka: "smallest & largest",
    search: "min max smallest largest biggest lowest highest",
    what: (
      <>
        <strong>MAX</strong> returns the largest number in a range; <strong>MIN</strong> returns the smallest. Together they build the Range formula.
      </>
    ),
    syntax: (
      <>
        =MAX(<Arg>range</Arg>) &nbsp;·&nbsp; =MIN(<Arg>range</Arg>)
      </>
    ),
    practice: { slug: "range", label: "Range worksheet" },
    detail: (
      <>
        <h4>Worked example — class age data</h4>
        <div className="ex">
          <span className="mono">=MAX(B1:F1)</span> → <strong>19</strong> &nbsp;·&nbsp; <span className="mono">=MIN(B1:F1)</span> → <strong>15</strong>
          <p style={{ margin: "6px 0 0" }}>
            Combine them for the range: <span className="mono">=MAX(B1:F1)-MIN(B1:F1)</span> → <strong>4</strong>
          </p>
        </div>
      </>
    ),
  },
  {
    id: "sumif",
    name: "SUMIF & COUNTIF",
    aka: "extension",
    search: "sumif countif criteria condition only if matching extension",
    what: (
      <>
        Like SUM and COUNT, but only for cells that <strong>match a condition</strong> — e.g. total sales for months over 150 only.
      </>
    ),
    syntax: (
      <>
        =SUMIF(<Arg>range</Arg>, <Arg>"criteria"</Arg>) · =COUNTIF(<Arg>range</Arg>, <Arg>"criteria"</Arg>)
      </>
    ),
    practice: null,
    detail: (
      <>
        <h4>Worked example — monthly sales</h4>
        <div className="ex">
          <p style={{ margin: "0 0 6px" }}>How many months had 2024 sales over 150?</p>
          <span className="mono">=COUNTIF(B2:B13,"&gt;150")</span>
          <p style={{ margin: "6px 0 0" }}>Answer: <strong>6</strong> (Mar 156, May 564, Jul 158, Sep 159, Nov 226, Dec 279)</p>
        </div>
        <div className="watchout">
          <strong>Watch out:</strong> the criteria goes in quote marks, including the comparison symbol: <code>"&gt;150"</code>.
        </div>
      </>
    ),
  },
];

export function findFunction(id) {
  return FUNCTIONS.find((f) => f.id === id);
}
