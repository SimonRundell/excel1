import { Link, Navigate, useParams } from "react-router-dom";
import { FUNCTIONS, findFunction } from "../data/functions.jsx";

export default function FunctionPage() {
  const { id } = useParams();
  const fn = findFunction(id);
  if (!fn) return <Navigate to="/lookup" replace />;

  const index = FUNCTIONS.indexOf(fn);
  const prev = index > 0 ? FUNCTIONS[index - 1] : null;
  const next = index < FUNCTIONS.length - 1 ? FUNCTIONS[index + 1] : null;

  return (
    <section className="fn-page">
      <Link className="back-link" to="/lookup">← All functions</Link>
      <nav className="fn-nav" aria-label="Choose a function">
        {FUNCTIONS.map((f) => (
          <Link key={f.id} to={`/fn/${f.id}`} className={"fn-chip" + (f.id === fn.id ? " active" : "")}>
            {f.shortName || f.name}
          </Link>
        ))}
      </nav>
      <h2>
        <span className="fn-page-name">{fn.name}</span>
        <span className="fn-aka">— {fn.aka}</span>
      </h2>
      <p className="sec-sub fn-page-what">{fn.what}</p>
      <p className="fn-syntax fn-syntax-page">{fn.syntax}</p>
      <div className="fn-detail-page">{fn.detail}</div>
      {fn.practice && (
        <div className="fn-prac-cta">
          <p>Ready to try it yourself?</p>
          <Link className="btn primary" to={`/prac/${fn.practice.slug}`}>Practise it: {fn.practice.label} →</Link>
        </div>
      )}
      <div className="prev-next">
        {prev ? <Link className="btn" to={`/fn/${prev.id}`}>← {prev.shortName || prev.name}</Link> : <Link className="btn" to="/lookup">← All functions</Link>}
        {next ? <Link className="btn" to={`/fn/${next.id}`}>{next.shortName || next.name} →</Link> : <Link className="btn" to="/practice">Start practising →</Link>}
      </div>
    </section>
  );
}
