import { Link } from "react-router-dom";
import { FUNCTIONS } from "../data/functions.jsx";

export default function Home() {
  return (
    <>
      <section className="home-intro">
        <h2>Choose where to go</h2>
        <p className="sec-sub">Pick a topic to start — look a function up first, or jump straight into the practice worksheets.</p>
        <div className="home-grid">
          <div className="home-card">
            <h3>Formula basics</h3>
            <p>The four rules every formula follows — equals sign, cell references, ranges and brackets.</p>
            <Link className="btn" to="/basics">Open Formula basics</Link>
          </div>
          <div className="home-card">
            <h3>Function lookup</h3>
            <p>Search and open any function — AVERAGE, MODE, MEDIAN, SUM, COUNT, HLOOKUP, VLOOKUP, IF and more — with steps and worked examples.</p>
            <Link className="btn" to="/lookup">Open Function lookup</Link>
          </div>
          <div className="home-card">
            <h3>Practice worksheets</h3>
            <p>All 7 class worksheets as Excel-style grids. Type a real formula and get it checked on the spot.</p>
            <Link className="btn primary" to="/practice">Open Practice worksheets</Link>
          </div>
          <div className="home-card">
            <h3>Quick-fire quiz</h3>
            <p>Six quick questions — pick the right formula, no typing needed.</p>
            <Link className="btn" to="/quiz">Open Quick-fire quiz</Link>
          </div>
          <div className="home-card">
            <h3>Cheat sheet</h3>
            <p>The "Which function do I need?" helper plus every function in the unit on one table.</p>
            <Link className="btn" to="/cheatsheet">Open Cheat sheet</Link>
          </div>
        </div>
        <h3 style={{ margin: "28px 0 6px", fontSize: "19px" }}>Every function, on its own page</h3>
        <p className="sec-sub" style={{ marginBottom: "12px" }}>Jump straight to the one function you need — each page covers just that function.</p>
        <div className="home-fn-grid">
          {FUNCTIONS.map((fn) => (
            <Link key={fn.id} to={`/fn/${fn.id}`}>{fn.name}</Link>
          ))}
        </div>
      </section>
    </>
  );
}
