"use client";
import { useState } from "react";
import { statRatio } from "@/lib/cricket-guide-stats.mjs";
const ok = value => value.trim() !== "" && Number.isSafeInteger(Number(value)) && Number(value) >= 0;
const fmt = value => value.toFixed(2);
function Field({ label, value, set }) {
  return <label style={{ display: "grid", gap: 6, flex: "1 1 135px", minWidth: 0, fontWeight: 600 }}>{label}
    <input type="number" min="0" step="1" inputMode="numeric" value={value} onChange={event => set(event.target.value)} style={{ width: "100%", boxSizing: "border-box", padding: 12, fontSize: 16, borderRadius: 8, border: "1px solid #8190a6", background: "transparent", color: "inherit" }} />
  </label>;
}
export default function Calculator() {
  const [r, sr] = useState("75"), [b, sb] = useState("60"), [br, sbr] = useState("42"), [bfaced, sbfaced] = useState("30");
  const [rf, srf] = useState("150"), [bf, sbf] = useState("120"), [ra, sra] = useState("130"), [ba, sba] = useState("120");
  const [avgRuns, setAvgRuns] = useState("90"), [dismissals, setDismissals] = useState("2");
  const [conceded, setConceded] = useState("48"), [wickets, setWickets] = useState("3"), [bowled, setBowled] = useState("48");
  const battingAverage = statRatio(avgRuns, dismissals);
  const bowlingAverage = statRatio(conceded, wickets);
  const bowlingStrike = statRatio(bowled, wickets);
  const valid = ok(r) && ok(b) && +b > 0;
  const strikeValid = ok(br) && ok(bfaced) && +bfaced > 0;
  const nv = [rf, bf, ra, ba].every(ok) && +bf > 0 && +ba > 0;
  const section = { border: "1px solid #8190a655", borderRadius: 12, padding: "clamp(12px, 3vw, 20px)", margin: "20px 0" };
  const row = { display: "flex", flexWrap: "wrap", gap: 12, margin: "12px 0" };
  const nrr = +rf * 6 / +bf - +ra * 6 / +ba;
  return <section aria-label="Interactive cricket calculators">
    <div style={section}><h2>Run rate and bowling economy</h2><p>Enter team runs and legal deliveries for run rate. For bowling economy, enter only runs charged to the bowler and that bowler's legal deliveries.</p><div style={row}><Field label="Runs" value={r} set={sr} /><Field label="Legal deliveries" value={b} set={sb} /></div>{valid ? <p aria-live="polite"><strong>Run rate / economy:</strong> {fmt(+r * 6 / +b)}</p> : <p role="status">Enter nonnegative whole runs and at least one legal delivery.</p>}</div>
    <div style={section}><h2>Batting strike rate</h2><p>Use the batter's own runs and balls faced from the scorecard, not the innings legal-ball total.</p><div style={row}><Field label="Batter runs" value={br} set={sbr} /><Field label="Balls faced" value={bfaced} set={sbfaced} /></div>{strikeValid ? <p aria-live="polite"><strong>Strike rate:</strong> {fmt(+br * 100 / +bfaced)}</p> : <p role="status">Enter nonnegative whole runs and at least one ball faced.</p>}</div>
    <div style={section}><h2>Batting average calculator</h2><p>Enter total batter runs and dismissals. Not-out innings do not count as dismissals.</p><div style={row}><Field label="Total batter runs" value={avgRuns} set={setAvgRuns}/><Field label="Dismissals" value={dismissals} set={setDismissals}/></div><p aria-live="polite"><strong>Batting average:</strong> {battingAverage === null ? "Unavailable — enter whole counts and at least one dismissal." : fmt(battingAverage)}</p></div>
    <div style={section}><h2>Bowling average and strike rate calculators</h2><p>Use runs charged to the bowler, legal balls and wickets credited to that bowler. Do not count run-outs as bowler wickets.</p><div style={row}><Field label="Runs conceded" value={conceded} set={setConceded}/><Field label="Wickets credited" value={wickets} set={setWickets}/><Field label="Legal balls bowled" value={bowled} set={setBowled}/></div><div aria-live="polite"><p><strong>Bowling average:</strong> {bowlingAverage === null ? "Unavailable" : fmt(bowlingAverage)}</p><p><strong>Bowling strike rate:</strong> {bowlingStrike === null ? "Unavailable" : `${fmt(bowlingStrike)} balls per wicket`}</p>{(bowlingAverage === null || bowlingStrike === null) && <p>Enter nonnegative whole counts and at least one credited wicket.</p>}</div></div>
    <div style={section}><h2>Net run rate (NRR)</h2><p>Enter aggregate totals after applying any competition-specific all-out or shortened-match rules.</p><div style={row}><Field label="Runs scored" value={rf} set={srf} /><Field label="Balls faced" value={bf} set={sbf} /></div><div style={row}><Field label="Runs conceded" value={ra} set={sra} /><Field label="Balls bowled" value={ba} set={sba} /></div>{nv ? <div aria-live="polite"><p><strong>Scoring rate:</strong> {fmt(+rf * 6 / +bf)}</p><p><strong>Conceding rate:</strong> {fmt(+ra * 6 / +ba)}</p><p><strong>NRR:</strong> {nrr > 0 ? "+" : ""}{fmt(nrr)}</p></div> : <p role="status">Enter nonnegative whole runs and at least one legal ball for both sides.</p>}</div>
  </section>;
}
