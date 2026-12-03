import { useState } from "react";
import { HELPER_OPTIONS, CHEAT_ROWS } from "../data/cheatsheet.js";

export default function Cheatsheet() {
  const [choice, setChoice] = useState("");
  const chosen = HELPER_OPTIONS.find((o) => o.value === choice);

  return (
    <>
      <section>
        <h2>Which function do I need?</h2>
        <p className="sec-sub">Stuck mid-worksheet? Pick what you're trying to do:</p>
        <div className="helper">
          <label htmlFor="helperSel" style={{ fontWeight: 700, display: "block", marginBottom: "10px" }}>I want to…</label>
          <select id="helperSel" value={choice} onChange={(e) => setChoice(e.target.value)}>
            <option value="">Choose a task…</option>
            {HELPER_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          {chosen && (
            <div className="helper-out">
              Use <span className="mono">{chosen.uses}</span>
              <br />
              {chosen.tip}
            </div>
          )}
        </div>
      </section>

      <section>
        <h2>Cheat sheet</h2>
        <p className="sec-sub">Every function in the unit, on one table. The examples all use the class practice data.</p>
        <div className="cheat-scroll">
          <table className="cheat">
            <thead>
              <tr>
                <th>Function / formula</th>
                <th>What it does</th>
                <th>Example (class data)</th>
                <th>Answer</th>
              </tr>
            </thead>
            <tbody>
              {CHEAT_ROWS.map((row, i) => (
                <tr key={i}>
                  <td>{row.fn}</td>
                  <td>{row.does}</td>
                  <td>{row.example}</td>
                  <td>{row.answer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
