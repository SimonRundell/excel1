import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();
  return (
    <header className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="college-logo">
            <img src="/assets/exeter-college-logo.png" alt="Exeter College" width="1327" height="541" />
            <span className="college-qual">
              <span className="qual-level">Level 2 NCFE</span>
              <span className="qual-name">Data Analysis</span>
            </span>
          </div>
          <h1>
            Excel Functions
            <br />
            Practice <span className="fx">ƒx</span>
          </h1>
          <p className="lede">Look up how each function works, then prove it — type real formulas into the same practice worksheets from class and get them checked on the spot.</p>
          <div className="chips">
            <span className="chip">10 functions to look up</span>
            <span className="chip">7 class worksheets</span>
            <span className="chip">8 formulas to crack</span>
            <span className="chip">Unit 3 &amp; Unit 4</span>
          </div>
          <div className="cta-row">
            <button className="btn primary" onClick={() => navigate("/practice")}>Start practising</button>
            <button className="btn" onClick={() => navigate("/lookup")}>Function lookup</button>
          </div>
        </div>
        <div className="sheet-mock" aria-hidden="true">
          <div className="formula-bar">
            <span className="fx-badge">fx</span>
            <span className="mono">=((C1*C2)+(D1*D2))/SUM(B2:F2)</span>
          </div>
          <table>
            <tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr>
            <tr><th>1</th><td>Age?</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td></tr>
            <tr><th>2</th><td>People</td><td>0</td><td>22</td><td>8</td><td>0</td><td>0</td></tr>
            <tr><th>3</th><td>Mean</td><td className="sel" colSpan="2">16.27</td><td></td><td></td><td></td></tr>
          </table>
        </div>
      </div>
    </header>
  );
}
