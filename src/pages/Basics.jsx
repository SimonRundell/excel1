export default function Basics() {
  return (
    <section>
      <h2>Before you start: how every formula works</h2>
      <p className="sec-sub">Every function and formula in this unit follows the same four rules. Get these right and the rest is just picking the correct function name.</p>
      <div className="basics">
        <div className="basic">
          <div className="big">=</div>
          <h3>Start with equals</h3>
          <p>
            Every formula begins with <code>=</code>. Without it, Excel treats what you type as plain text and nothing calculates.
          </p>
        </div>
        <div className="basic">
          <div className="big">C2</div>
          <h3>Use cell references</h3>
          <p>
            Point at cells (<code>C2</code>) instead of typing the numbers in. If the data changes, your answer updates automatically.
          </p>
        </div>
        <div className="basic">
          <div className="big">B2:F2</div>
          <h3>Ranges use a colon</h3>
          <p>
            A colon means "everything from … to …". <code>B2:F2</code> is the whole row of cells from B2 across to F2.
          </p>
        </div>
        <div className="basic">
          <div className="big">( )</div>
          <h3>Brackets control the order</h3>
          <p>
            Excel follows BODMAS. Brackets force the part inside to calculate first — essential for the Mean formula: <code>=((C1*C2)+(D1*D2))/30</code>.
          </p>
        </div>
      </div>
    </section>
  );
}
