// Fictional practice over: no player or production match data is used.
// Six legal balls plus a wide and a no-ball. Standard one-run penalties.
export const PRACTICE_DELIVERIES = Object.freeze([
  { event: "A scores one", bat: 1, wide: 0, noBall: 0, bye: 0, legal: true, batter: "A" },
  { event: "B receives a wide; no running", bat: 0, wide: 1, noBall: 0, bye: 0, legal: false, batter: "B" },
  { event: "B hits four off a no-ball", bat: 4, wide: 0, noBall: 1, bye: 0, legal: false, batter: "B" },
  { event: "B plays a dot ball", bat: 0, wide: 0, noBall: 0, bye: 0, legal: true, batter: "B" },
  { event: "B scores two", bat: 2, wide: 0, noBall: 0, bye: 0, legal: true, batter: "B" },
  { event: "One bye; A takes strike", bat: 0, wide: 0, noBall: 0, bye: 1, legal: true, batter: "B" },
  { event: "A hits four", bat: 4, wide: 0, noBall: 0, bye: 0, legal: true, batter: "A" },
  { event: "A plays a dot ball", bat: 0, wide: 0, noBall: 0, bye: 0, legal: true, batter: "A" },
]);
export function practiceTotals(deliveries = PRACTICE_DELIVERIES) {
  return deliveries.reduce((sum, d) => ({
    runs: sum.runs + d.bat + d.wide + d.noBall + d.bye,
    extras: sum.extras + d.wide + d.noBall + d.bye,
    bowler: sum.bowler + d.bat + d.wide + d.noBall,
    legal: sum.legal + Number(d.legal),
    a: sum.a + (d.batter === "A" ? d.bat : 0),
    b: sum.b + (d.batter === "B" ? d.bat : 0),
  }), { runs: 0, extras: 0, bowler: 0, legal: 0, a: 0, b: 0 });
}
