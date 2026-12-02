"use client";
import { useState } from "react";
import { practiceTotals } from "@/lib/scoring-practice";

const questions = [
  ["runs", "Team runs", "Add all batter runs plus wides, no-balls and the bye."],
  ["legal", "Legal deliveries", "Neither the wide nor the no-ball counts toward the over."],
  ["extras", "Total extras", "One wide, one no-ball and one bye."],
  ["bowler", "Runs charged to the bowler", "Include batter runs, wides and no-balls, but not the bye."],
];
export default function Practice() {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const totals = practiceTotals();
  const complete = questions.every(([key]) => /^\d+$/.test(answers[key] || "") && Number.isSafeInteger(Number(answers[key])));
  return <section className="c4-practice" aria-labelledby="practice-title">
    <h2 id="practice-title">Check your own scorecard</h2>
    <p>Use the delivery list above. Enter whole numbers, then compare them with the answer key. No account or match creation is needed.</p>
    <form onSubmit={event => { event.preventDefault(); if (complete) setChecked(true); }}>
      <div className="c4-practice-grid">
        {questions.map(([key, label, explanation]) => <div key={key}>
          <label htmlFor={`practice-${key}`}>{label}</label>
          <input id={`practice-${key}`} type="number" min="0" step="1" inputMode="numeric" required value={answers[key] ?? ""} onChange={event => {setAnswers(previous => ({ ...previous, [key]: event.target.value })); setChecked(false);}} />
          {checked && <p className="c4-practice-feedback">{Number(answers[key]) === totals[key] ? "Correct." : `Correct answer: ${totals[key]}.`} {explanation}</p>}
        </div>)}
      </div>
      <div className="c4-practice-actions"><button type="submit" disabled={!complete}>Check answers</button><button type="button" onClick={() => {setAnswers({}); setChecked(false);}}>Try again</button></div>
      <p role="status">{checked ? `${questions.filter(([key]) => Number(answers[key]) === totals[key]).length} of ${questions.length} correct.` : ""}</p>
    </form>
  </section>;
}
