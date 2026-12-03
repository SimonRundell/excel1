import { useState } from "react";
import { QUIZ_QUESTIONS } from "../data/quiz.js";

export default function Quiz() {
  const [answers, setAnswers] = useState({});

  const done = Object.keys(answers).length;
  const right = Object.values(answers).filter(Boolean).length;

  let scoreSuffix = "";
  if (done === QUIZ_QUESTIONS.length) {
    scoreSuffix = right === QUIZ_QUESTIONS.length ? " — full marks!" : " — check the explanations above for the ones that caught you out.";
  }

  return (
    <section>
      <h2>Quick-fire quiz</h2>
      <p className="sec-sub">
        No typing — just pick the right formula. <strong>Score: {right} of {QUIZ_QUESTIONS.length}{scoreSuffix}</strong>
      </p>
      {QUIZ_QUESTIONS.map((q, i) => (
        <QuizQuestion key={i} q={q} onAnswered={(correct) => setAnswers((prev) => ({ ...prev, [i]: correct }))} />
      ))}
    </section>
  );
}

function QuizQuestion({ q, onAnswered }) {
  const [answered, setAnswered] = useState(null);

  function pick(index) {
    if (answered !== null) return;
    setAnswered(index);
    onAnswered(index === q.correct);
  }

  return (
    <div className="quiz-q">
      <h3>{q.question}</h3>
      <div className="opts">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correct;
          let cls = "opt";
          if (answered !== null) {
            if (isCorrect) cls += " right";
            else if (i === answered) cls += " wrong";
          }
          return (
            <button key={i} className={cls} disabled={answered !== null} onClick={() => pick(i)}>
              {opt}
            </button>
          );
        })}
      </div>
      {answered !== null && (
        <div className={`q-fb ${answered === q.correct ? "ok" : "err"}`}>
          <strong>{answered === q.correct ? "✓ Correct." : "Not quite."}</strong> {q.explanation}
        </div>
      )}
    </div>
  );
}
