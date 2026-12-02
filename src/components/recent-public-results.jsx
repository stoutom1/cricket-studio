import Link from "next/link";

export default function RecentPublicResults({ results = [] }) {
  if (!results.length) return null;
  return <section className="c4-results" aria-labelledby="c4-recent-results">
    <p className="c4-eyebrow">Community match records</p>
    <h2 id="c4-recent-results">Recent completed scorecards</h2>
    <p>Compare innings totals and open a match to see the recorded batting, bowling and match details.</p>
    <div className="c4-results-grid">
      {results.map(match => <article key={match.id} className="c4-result-card">
        <Link className="c4-result-league" href={`/leagues/${match.slug}`}>{match.league}</Link>
        <div className="c4-result-innings"><strong>{match.firstTeam}</strong><span>{match.first.runs}/{match.first.wickets} ({match.first.overs} ov)</span></div>
        <div className="c4-result-innings"><strong>{match.secondTeam}</strong><span>{match.second.runs}/{match.second.wickets} ({match.second.overs} ov)</span></div>
        <p className="c4-result-outcome">{match.result}</p>
        <Link className="c4-result-link" href={`/leagues/${match.slug}/matches/${match.id}`}>Full scorecard <span aria-hidden="true">→</span></Link>
      </article>)}
    </div>
  </section>;
}
