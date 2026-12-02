import Link from "next/link";
import { absoluteCric4AllUrl } from "@/lib/seo";
import { PRACTICE_DELIVERIES, practiceTotals } from "@/lib/scoring-practice";
import Practice from "./practice";

export const metadata = {
  title: "Cricket Scoring Practice: Work Through an Over | Cric4All",
  description: "Practice recording a cricket over with wides, no-balls and byes. Check your totals and learn how to reconcile a scorecard before match day.",
  alternates: { canonical: absoluteCric4AllUrl("/guides/scoring-practice") },
};
export default function ScoringPracticePage() {
  const totals = practiceTotals();
  return <div className="c4-article-page"><article className="c4-article">
    <p className="c4-eyebrow">Free scorer training · Worked example</p>
    <h1>Can you reconcile a cricket over?</h1>
    <p className="c4-article-intro">A scorecard must tell the same story from the batter, bowler and team perspectives. Practice on this fictional over before you score a live match. Assume a six-ball over, one-run wide and no-ball penalties, and no wickets.</p>
    <h2>Delivery log</h2>
    <ol className="c4-practice-log">{PRACTICE_DELIVERIES.map((delivery, index) => <li key={index}>{delivery.event}</li>)}</ol>
    <Practice />
    <h2>Worked solution</h2>
    <p>A scores {totals.a} and B scores {totals.b}. The extras total {totals.extras}: one wide, one no-ball and one bye. The team finishes at {totals.runs}/0 after {totals.legal} legal deliveries (1.0 overs). Although eight deliveries were recorded, two were not legal balls.</p>
    <p>The bowler concedes {totals.bowler} runs, not {totals.runs}, because the bye is a team extra rather than a run charged to the bowler. The initial single puts B on strike. Neither the wide without running nor the boundary off the no-ball changes ends. The bye returns A to strike. After the final dot ball, the over-end change of ends makes B the striker for the next over.</p>
    <h2>Use the same checks in Cric4All</h2>
    <ol className="c4-article-list"><li>Before recording an extra, identify whether it is a wide, no-ball, bye or leg bye.</li><li>For a no-ball hit to the boundary, record the runs from the bat separately from the penalty.</li><li>At the over break, compare the team total with batter runs plus extras, then check legal deliveries and the next striker.</li><li>If an entry is wrong, use the scoring correction workflow and verify the resulting scorecard before continuing. Do not change a match just to force statistics to agree.</li></ol>
    <p>For unusual incidents or local rule variations, use the umpire's decision and the competition playing conditions. Read the <a href="https://www.lords.org/mcc/the-laws-of-cricket">MCC Laws of Cricket</a> for the underlying rules.</p>
    <div className="c4-article-actions"><Link href="/guides/cricket-scoring">Scoring guide</Link><Link href="/guides/cricket-calculators">Cricket calculators</Link><Link href="/explore">Public match records</Link></div>
  </article></div>;
}
