import Link from "next/link";
import HomeTrainingVideo from "@/components/home-training-video";
import GrowthTracker from "@/components/growth-tracker";
import { absoluteCric4AllUrl } from "@/lib/seo";

export const metadata = {
  title: "Free Live Cricket Scoring App & League Management | Cric4All",
  description: "Free cricket scoring app for local matches, clubs and leagues. Score ball by ball online or offline, share live scorecards, and track player statistics. No app download required.",
  alternates: { canonical: absoluteCric4AllUrl("/") },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Free Live Cricket Scoring App | Cric4All",
    description: "Live and offline cricket scoring, DLS/rain workflows, public scorecards, league management and player statistics.",
    url: absoluteCric4AllUrl("/"), type: "website", siteName: "Cric4All",
  },
};

const features = [
  ["🏏", "Ball-by-ball scoring", "Record runs, extras, wickets, striker changes and bowlers while Cric4All builds the scorecard as the match happens."],
  ["📴", "Offline-friendly match day", "Keep scoring practical when ground connectivity is unreliable and continue with the same match workflow."],
  ["📊", "Statistics with context", "Turn completed matches into batting, bowling, partnership, form, milestone, record and leaderboard views."],
  ["🌍", "Public spectator experience", "Share public league and match pages so supporters can follow fixtures, results and scorecards without scorer access."],
  ["🏆", "League management", "Organize teams, players, fixtures, standings, permissions and league workflows alongside match scoring."],
  ["🌧", "Real match situations", "Support rain and DLS workflows, super overs, powerplays and other situations that simple score counters do not cover."],
];

export default function HomePage() {
  return (
    <main className="home-lite c4-content-home">
      <GrowthTracker eventType="LANDING_VIEW" />

      <section className="home-hero-lite">
        <div className="home-hero-grid">
          <div className="home-left">
            <div className="home-badge">🏏 Cric4All • Score Anywhere</div>
            <h1>Free live cricket scoring app for clubs and local matches</h1>
            <p className="c4-home-summary">Score ball by ball online or offline, share live scorecards and manage your cricket league.</p>
            <div className="home-actions-lite home-action-grid">
              <Link href="/score-now" className="home-action-card home-primary"><span className="home-action-icon">🏏</span><span className="home-action-label">Score a Match</span></Link>
              <Link href="/login" className="home-action-card home-signin-cta"><span className="home-action-icon">🔐</span><span className="home-action-label">Sign In</span></Link>
              <Link href="/dashboard" className="home-action-card home-dashboard-cta"><span className="home-action-icon">📊</span><span className="home-action-label">Open Dashboard</span></Link>
            </div>
            <div className="home-trust-row"><span>⚡ Quick setup</span><span>📴 Offline capable</span><span>🌧 Rain / DLS</span><span>🔗 Share live</span></div>
            <a href="#training-video" className="c4-text-link">▶ Watch the training video</a>
            <div className="c4-article-actions" style={{marginTop:12,paddingTop:0,borderTop:0}}><Link href="/cricket-scoring-app">Live &amp; offline scoring walkthrough</Link><Link href="/live-cricket-scores">Community live cricket scores</Link></div>
            <p className="c4-home-note">No app install required to get started. Create the match first, then Cric4All opens the normal scorer workflow.</p>
          </div>
          <div className="home-right">
            <div className="feature-card"><span>🏏</span><h3>Live Scoring</h3><p>Ball-by-ball scoring that becomes a lasting scorecard.</p></div>
            <div className="feature-card"><span>📊</span><h3>Player Statistics</h3><p>Batting, bowling, fielding and match history from completed games.</p></div>
            <div className="feature-card"><span>🌍</span><h3>Share Live</h3><p>Public spectator links for friends, family and clubs.</p></div>
          </div>
        </div>
      </section>

      <HomeTrainingVideo />

      <section className="c4-editorial-section c4-soft-section" aria-labelledby="free-cricket-scoring">
        <p className="c4-eyebrow">Score your own cricket matches</p>
        <h2 id="free-cricket-scoring">How to score a cricket match online for free</h2>
        <p className="c4-lead">Use Cric4All on your phone, tablet or laptop, without installing an app. It is built for community matches, practice games, clubs and leagues rather than a feed of professional international cricket scores.</p>
        <div className="c4-feature-grid">
          <article className="c4-content-card"><h3>1. Set up your match</h3><p>Open Score a Match, enter the teams and match details, and sign in or create a free account when prompted to continue.</p></article>
          <article className="c4-content-card"><h3>2. Score every delivery</h3><p>Select the batters and bowler, then record runs, extras and wickets. Check the scorecard at over breaks and correct mistakes using the scorer controls.</p></article>
          <article className="c4-content-card"><h3>3. Share live scores</h3><p>Use the spectator link for a shareable match. Completed public matches can contribute to team records and player statistics.</p></article>
        </div>
        <div className="c4-article-actions"><Link href="/score-now">Start scoring a match for free</Link><Link href="/explore">View community cricket scorecards</Link><Link href="/guides/scoring-practice">Try a scoring exercise</Link></div>
        <p className="c4-lead">Scoring works with offline-friendly match workflows when connectivity is unreliable. Spectators need a connection to receive live updates; public calculators and practice exercises can be used without an account. Contributions are voluntary.</p>
      </section>

      <section className="c4-support-home" aria-labelledby="support-cric4all-heading">
        <div>
          <p className="c4-eyebrow">Community supported</p>
          <h2 id="support-cric4all-heading">Help keep Cric4All growing</h2>
          <p>Enjoying the scoring, scorecards and public league features? Voluntary contributions help cover hosting, maintenance and continued development. No contribution is required to use Cric4All.</p>
        </div>
        <Link href="/support" className="c4-support-home-link">♡ Support Us →</Link>
      </section>

      <section className="c4-editorial-section" aria-labelledby="why-cric4all">
        <p className="c4-eyebrow">Built around real community cricket</p>
        <h2 id="why-cric4all">More than a scoreboard</h2>
        <p className="c4-lead">A cricket match creates much more than a final total. Partnerships, spells, wickets, milestones, standings and season stories all matter. Cric4All keeps those pieces connected so a league can score today and understand the season later.</p>
        <div className="c4-feature-grid">
          {features.map(([icon, title, text]) => <article className="c4-content-card" key={title}><span className="c4-card-icon">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="c4-editorial-section c4-soft-section">
        <div className="c4-two-column">
          <div><p className="c4-eyebrow">For scorers</p><h2>Keep the match moving</h2><p>Scorers need fast controls and dependable safeguards. Cric4All tracks innings state, strike, bowlers and match progress while keeping public spectator views separate from scorer actions.</p><Link className="c4-text-link" href="/guides/cricket-scoring">Read the cricket scoring guide →</Link></div>
          <div><p className="c4-eyebrow">For players and spectators</p><h2>Make completed matches useful</h2><p>Public Cric4All pages turn match data into scorecards, standings, statistics, records and recent form, giving the cricket community a useful destination before, during and after match day.</p><Link className="c4-text-link" href="/explore">Explore public leagues →</Link></div>
        </div>
      </section>

      <section className="c4-editorial-section">
        <p className="c4-eyebrow">Learn Cric4All</p><h2>Useful cricket resources</h2>
        <div className="c4-resource-grid">
          <Link href="/guides/scoring-practice"><strong>Practice scoring an over</strong><span>Try a worked scorecard exercise with wides, no-balls and byes.</span></Link>
          <Link href="/guides/cricket-calculators"><strong>Cricket calculators</strong><span>Check run rate, economy and net run rate without signing in.</span></Link>
          <Link href="/guides"><strong>Cricket knowledge hub</strong><span>Browse practical guides for scoring, NRR, DLS, Super Overs, statistics and match day.</span></Link>
          <Link href="/guides/cricket-statistics"><strong>Cricket statistics explained</strong><span>Batting averages, strike rates, bowling economy and worked scorecard examples.</span></Link>
          <Link href="/guides/cricket-extras"><strong>What are extras in cricket?</strong><span>Five types of extras and their impact on the scorecard.</span></Link>
          <Link href="/guides/cricket-scoring"><strong>Cricket scoring guide</strong><span>Understand runs, extras, wickets, overs and the scorer workflow.</span></Link>
          <Link href="/guides/league-management"><strong>League management guide</strong><span>Plan teams, fixtures, roles, public pages and season records.</span></Link>
          <Link href="/help"><strong>Cric4All help</strong><span>Step-by-step guidance for creating leagues, teams and matches.</span></Link>
          <Link href="/about"><strong>About Cric4All</strong><span>Why the platform exists and how it serves community cricket.</span></Link>
        </div>
      </section>
    </main>
  );
}
