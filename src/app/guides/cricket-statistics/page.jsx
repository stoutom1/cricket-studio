import Link from "next/link";
import { absoluteCric4AllUrl } from "@/lib/seo";

export const metadata = {
  title: "Cricket Statistics Explained: Batting & Bowling | Cric4All",
  description: "Learn cricket statistics with batting average, strike rate, bowling average, economy and fielding examples. Try free calculators and explore community scorecards.",
  alternates: { canonical: absoluteCric4AllUrl("/guides/cricket-statistics") },
};

export default function Page() {
  return <main className="c4-article-page"><article className="c4-article">
    <p className="c4-eyebrow">Cric4All Cricket Guide</p>
    <h1>Cricket statistics explained: batting, bowling and fielding</h1>
    <p className="c4-article-intro">Cricket statistics become useful when the underlying deliveries are recorded consistently. A good scorecard should let a player understand not only a total, but how that performance was produced and how it compares across a season.</p>
    <h2>Cricket statistics formulas at a glance</h2>
    <div className="c4-seo-stat-grid">
      {[
        ["Batting average", "Runs ÷ dismissals", "90 runs / 2 dismissals = 45.00"],
        ["Batting strike rate", "Runs ÷ balls faced × 100", "42 off 30 balls = 140.00"],
        ["Bowling average", "Runs conceded ÷ wickets", "48 runs / 3 wickets = 16.00"],
        ["Bowling economy", "Runs conceded × 6 ÷ legal balls", "28 runs in 24 balls = 7.00"],
        ["Bowling strike rate", "Legal balls ÷ wickets", "48 balls / 3 wickets = 16.00"],
        ["Team run rate", "Team runs × 6 ÷ legal balls", "75 runs in 60 balls = 7.50"],
      ].map(([name, formula, example]) => <article key={name} className="c4-seo-stat-card"><h3>{name}</h3><p>{formula}</p><p><strong>{example}</strong></p></article>)}
    </div>
    <p>All examples use standard six-ball overs. A rate with a zero denominator is undefined, not zero. <Link href="/guides/cricket-calculators">Calculate your own batting and bowling statistics</Link> using the free interactive tools.</p>
    <h2>Worked example: three innings and two dismissals</h2>
    <p>In a fictional three-match season, a batter scores 30 from 25 balls (out), 42 from 30 (not out) and 18 from 15 (out). The aggregate is 90 runs from 70 balls, with two dismissals. The batting average is 45.00 and the strike rate is 128.57. Dividing by three innings would incorrectly report an average of 30.00.</p>
    <h2>Worked example: a bowling spell</h2><p>A bowler records 4.2 overs, 31 runs conceded and two credited wickets. Convert 4.2 overs to 26 legal balls. Economy is 31 × 6 ÷ 26 = 7.15, average is 15.50 and bowling strike rate is 13.00. If a batter is run out during that spell, that dismissal is not a third bowler wicket.</p>
    <h2>Batting runs and strike rate</h2><p>Runs are credited to the batter when scored from the bat. Strike rate is normally runs divided by balls faced multiplied by 100. Correct treatment of wides, no-balls and other non-standard deliveries is important because not every delivery affects balls faced in the same way.</p>
<h2>Batting average</h2><p>Batting average is based on runs divided by dismissals, not simply innings played. Not-outs therefore matter. A player with few innings can also have an eye-catching average, so context and qualification thresholds are useful when displaying leaders.</p>
<h2>Bowling wickets</h2><p>Not every dismissal is credited to the bowler. Run outs, for example, are team dismissals rather than bowler wickets. Accurate dismissal types prevent bowling leaderboards from awarding wickets incorrectly.</p>
<h2>Economy and bowling average</h2><p>Economy describes runs conceded per over, while bowling average compares runs conceded with wickets credited to the bowler. Both depend on consistent attribution of extras and legal deliveries.</p>
<h2>Fielding and wicketkeeping</h2><p>Catches, run-out involvement and wicketkeeping dismissals provide additional context beyond batting and bowling. They should be recorded from the actual match event rather than inferred from the final total.</p>
<h2>Season context</h2><p>Leaderboards, records, milestones, recent form and player comparisons become more meaningful when they are built from the same eligible set of completed matches. Cric4All uses recorded match history to connect individual scorecards with longer-term league views.</p>
    <h2>From a live scorecard to season statistics</h2><p>Check that batter runs plus extras equal the innings total, that each credited wicket is assigned correctly, and that the matches included belong to the intended competition. A short sample can distort rankings, so compare matches played, innings, balls faced or balls bowled before drawing conclusions. Cric4All links recorded community matches to league statistics; <Link href="/explore">browse actual public scorecards and results</Link> rather than treating these fictional examples as player records.</p>
    <div className="c4-article-actions"><Link href="/guides/cricket-calculators">Free statistics calculators</Link><Link href="/score-now">Score your own match</Link><Link href="/guides">All cricket guides</Link><Link href="/explore">Explore public leagues</Link><Link href="/help">Cric4All help</Link></div>
    <p className="c4-guide-disclaimer">This is a general scoring and league-management guide. Use the Laws of Cricket and your competition's official playing conditions when they specify a different procedure.</p>
  </article></main>;
}
