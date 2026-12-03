import { useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { WORKSHEETS } from "../data/worksheets.jsx";
import { TASKS } from "../data/tasks.js";
import { useProgress } from "../hooks/useProgress.js";
import PracticeGrid from "../spreadsheet/PracticeGrid.jsx";
import { formatValue, DEFAULT_SETTINGS } from "../spreadsheet/engine/formats.js";

/** Checks one task's answer cell against its expected value, mirroring the original checker but reading from a live grid cell instead of a text box. */
function checkFormula(taskId, raw, value) {
  const task = TASKS[taskId];
  const trimmed = (raw || "").trim();
  if (!trimmed) {
    return { kind: "err", node: <>Type a formula into the answer cell first — remember it starts with <span className="mono">=</span> and uses the cell references from the table.</> };
  }
  if (trimmed.charAt(0) !== "=") {
    return { kind: "err", node: <>Nearly — formulas must start with <span className="mono">=</span>. Without it, Excel treats your typing as plain text.</> };
  }
  const upper = trimmed.toUpperCase();
  if (task.require) {
    const okReq = task.require.some((f) => upper.indexOf(f + "(") !== -1 || upper.indexOf(f + " (") !== -1);
    if (!okReq) {
      return { kind: "hintbox", node: <><strong>Right idea, wrong tool for this worksheet.</strong> {task.requireMsg}</> };
    }
  }
  if (typeof value !== "number") {
    const display = formatValue(value, { settings: DEFAULT_SETTINGS });
    return { kind: "err", node: <>Your formula returned <span className="mono">{display || "nothing"}</span> — this task needs a number. Check what your formula is pointing at.</> };
  }
  if (Math.abs(value - task.expected) <= task.tol) {
    const needsCellRefNudge = taskId === "mean" && !/[A-F][0-9]/.test(upper);
    return {
      kind: "ok",
      solved: true,
      node: (
        <>
          <strong>✓ Correct — your formula gives {formatValue(value, { settings: DEFAULT_SETTINGS })}.</strong> {task.why} {needsCellRefNudge ? task.needFn : ""}
        </>
      ),
    };
  }
  return {
    kind: "err",
    node: (
      <>
        <strong>Your formula calculates {formatValue(value, { settings: DEFAULT_SETTINGS })}</strong> — that's a working formula, but it isn't the answer for this data.{" "}
        {taskId === "mean" ? "Remember: weight each age by how many people chose it, then divide by 30 people in total." : "Re-check which cells your formula points at, then try again — or tap Hint."}
      </>
    ),
  };
}

function TaskInput({ taskId, label, cell, solved, feedback, onCheck, onHint }) {
  return (
    <div className="try">
      <label>
        {label} {solved && <span className="solved-tag">✓ Cracked</span>}
      </label>
      <p className="xl-answer-hint">
        Click cell <span className="mono">{cell}</span> in the grid above, type your formula, then press Enter.
      </p>
      <div className="formula-row">
        <button className="check-btn" onClick={() => onCheck(taskId)}>Check formula</button>
        <button className="mini-btn" onClick={() => onHint(taskId)}>Hint</button>
      </div>
      {feedback && <div className={`feedback ${feedback.kind}`} role="status">{feedback.node}</div>}
    </div>
  );
}

export default function Practice() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { solved, markSolved, solvedCount, totalTasks } = useProgress();
  const [feedback, setFeedback] = useState({});
  const gridRef = useRef(null);

  const activeId = slug && WORKSHEETS.some((w) => w.id === slug) ? slug : WORKSHEETS[0].id;
  const active = useMemo(() => WORKSHEETS.find((w) => w.id === activeId), [activeId]);

  function selectWorksheet(id) {
    setFeedback({});
    navigate(`/prac/${id}`, { replace: true });
  }

  function handleCheck(taskId) {
    const input = active.inputs.find((i) => i.taskId === taskId);
    const grid = gridRef.current;
    if (!input || !grid) {
      return;
    }
    const raw = grid.getRaw(input.cell);
    const value = grid.getValue(input.cell);
    const result = checkFormula(taskId, raw, value);
    setFeedback((prev) => ({ ...prev, [taskId]: result }));
    if (result.solved) markSolved(taskId);
  }

  function handleHint(taskId) {
    setFeedback((prev) => ({ ...prev, [taskId]: { kind: "hintbox", node: <><strong>Hint:</strong> {TASKS[taskId].hint}</> } }));
  }

  function panelHasDone(panelId) {
    return Object.keys(TASKS).some((id) => TASKS[id].panel === panelId && solved[id]);
  }

  let progressMsg = "Pick a worksheet below to begin.";
  if (solvedCount === totalTasks) progressMsg = "All worksheets cracked — you've covered every function in the unit. Screenshot-ready!";
  else if (solvedCount >= 4) progressMsg = "Over halfway — keep going.";
  else if (solvedCount >= 1) progressMsg = "Good start — try the next worksheet tab.";

  return (
    <section>
      <h2>Practice worksheets</h2>
      <p className="sec-sub">
        These are the exact worksheets from <strong>Unit 3 — Excel Practice</strong>. This is a real, live spreadsheet — click a cell, type the formula you would type in Excel, starting with <strong>=</strong>, and watch it calculate. When you're happy with your answer cell, press Check. Each worksheet shows <strong>only its own answer</strong> at the bottom — try it first, then open that one answer if you need to check.
      </p>

      <div className="progress-box">
        <strong>{solvedCount} of {totalTasks} formulas cracked</strong>
        <div className="bar" role="progressbar" aria-valuemin="0" aria-valuemax={totalTasks} aria-valuenow={solvedCount}>
          <i style={{ width: `${(solvedCount / totalTasks) * 100}%` }}></i>
        </div>
        <span style={{ fontSize: "14px", color: "var(--muted)" }}>{progressMsg}</span>
      </div>

      <p className="sec-sub" style={{ marginBottom: "12px" }}>Each worksheet is on its own page too — pick one to open just that worksheet:</p>
      <div className="prac-index-grid">
        {WORKSHEETS.map((w) => (
          <div className="prac-index-card" key={w.id}>
            <h3>{w.tabLabel}</h3>
            <p>{w.wsTag}</p>
            <Link className="btn" to={`/prac/${w.id}`}>Open {w.tabLabel} page</Link>
          </div>
        ))}
      </div>

      <div className="tabs" role="tablist" aria-label="Practice worksheets">
        {WORKSHEETS.map((w) => (
          <button key={w.id} className="tab" role="tab" aria-selected={w.id === activeId} onClick={() => selectWorksheet(w.id)}>
            {w.tabLabel}
            {panelHasDone(w.panelId) && <span className="done-dot"> ✓</span>}
          </button>
        ))}
      </div>

      <div className="panel" role="tabpanel">
        <span className="ws-tag">{active.wsTag}</span>
        <h3>
          {active.heading} {active.headingTaskId && solved[active.headingTaskId] && <span className="solved-tag">✓ Cracked</span>}
        </h3>
        <p className="task">{active.description}</p>

        <PracticeGrid key={active.id} ref={gridRef} seed={active.seed} />
        <p className="cell-note">{active.cellNote}</p>

        {active.inputs.map((input) => (
          <TaskInput
            key={input.taskId}
            taskId={input.taskId}
            label={input.label}
            cell={input.cell}
            solved={!!solved[input.taskId]}
            feedback={feedback[input.taskId]}
            onCheck={handleCheck}
            onHint={handleHint}
          />
        ))}

        {active.extensionNote && <p className="cell-note" style={{ marginTop: "14px" }}>{active.extensionNote}</p>}

        <div className="sheet-answer">
          <h4>{active.answerKey.heading}</h4>
          <p className="intro">{active.answerKey.intro}</p>
          {active.answerKey.entries.map((entry, i) => (
            <details key={`${active.id}-${i}`} style={i > 0 ? { marginTop: "10px" } : undefined}>
              <summary>
                {entry.summary} <span className="ak-show">— Show the answer</span>
              </summary>
              <div className="ak-body">
                <div className="ak-formula"><span className="mono">{entry.formula}</span></div>
                <p className="ak-meta">Result: <strong>{entry.result}</strong></p>
                <p className="ak-why">{entry.why}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
