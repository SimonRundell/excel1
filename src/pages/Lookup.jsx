import { useState } from "react";
import { Link } from "react-router-dom";
import { FUNCTIONS } from "../data/functions.jsx";

export default function Lookup() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const visible = FUNCTIONS.filter((fn) => {
    if (!q) return true;
    const hay = (fn.search + " " + fn.name + " " + fn.aka).toLowerCase();
    return hay.indexOf(q) !== -1;
  });

  return (
    <section>
      <h2>Function lookup — pick a function</h2>
      <p className="sec-sub">Each function now has its own page. Search or pick one below to open just that function — its syntax, steps, worked example and watch-outs, with nothing else on the page.</p>
      <div className="search-row">
        <input
          type="search"
          placeholder='Search a function — try "middle", "total" or "lookup"…'
          aria-label="Search functions"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {visible.length === 0 && (
        <p className="no-results">No function matches that search. Try "sum", "average", "mode", "median", "range", "count" or "lookup".</p>
      )}
      <div className="lookup-grid">
        {visible.map((fn) => (
          <article className="fn-card" key={fn.id}>
            <div className="fn-head">
              <span className="fn-name">{fn.name}</span>
              <span className="fn-aka">— {fn.aka}</span>
              <p className="fn-what">{fn.what}</p>
            </div>
            <p className="fn-syntax">{fn.syntax}</p>
            <Link className="btn fn-open-btn" to={`/fn/${fn.id}`}>Open the {fn.name} page →</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
