import Link from "next/link";
import { absoluteCric4AllUrl, publicPageRobots } from "@/lib/seo";
import styles from "./product.module.css";

const title = "Cricket Scoring App: Live & Offline Match Scoring | Cric4All";
const description = "See how Cric4All scores local cricket matches for free, handles offline deliveries, shares live scores and manages community teams. Real scoring screens and a practical match-day walkthrough.";
export const metadata = {
  title, description, alternates: { canonical: absoluteCric4AllUrl("/cricket-scoring-app") },
  robots: publicPageRobots(true),
  openGraph: { title, description, url: absoluteCric4AllUrl("/cricket-scoring-app"), type: "website", siteName: "Cric4All" },
};

export default function CricketScoringApp() {
  return <div className={styles.page}>
    <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / Cricket scoring app</nav>
    <header className={styles.hero}>
      <p className={styles.eyebrow}>Cric4All • Community cricket</p>
      <h1>Live and offline cricket scoring: see the app in action</h1>
      <p>Score your own cricket matches for free, from the first ball to the final scorecard. Cric4All runs in your browser on a phone, tablet or laptop and connects scoring with league management and player statistics.</p>
      <div className={styles.actions}><Link href="/score-now">Start scoring for free</Link><Link href="/#training-video">Watch the full training video</Link><Link href="/live-cricket-scores">Follow community live scores</Link></div>
      <p>Registration is required for scoring and management. Public scorecards and the training video can be viewed without signing in.</p>
    </header>
    <section className={styles.panel}>
      <h2>Set up a match for your competition</h2>
      <div className={styles.split}>
        <div><p>For a league fixture, open Dashboard, choose Leagues, add your teams and their players, then go to Matches → Create. Choose both teams, a series if applicable, and the batting-first team if known. Add a real venue and start time when available.</p><p>Set the overs, powerplay, wicket limit and maximum overs per bowler to match your playing conditions. Captains, vice-captains and wicketkeepers can also be assigned. Use Scheduled → Start when the teams are ready, or Active → Open Scoring to return to a match already in progress.</p><p>For a quick local game, use <Link href="/score-now">Score a Match</Link> on the homepage instead.</p></div>
        <figure><img src="/tutorials/match-creation.webp" width="799" height="744" loading="lazy" alt="Actual Cric4All match creation form showing team selection, batting first, scheduled start and venue fields"/><figcaption>Actual Cric4All match setup screen.</figcaption></figure>
      </div>
    </section>
    <section className={styles.panel}>
      <h2>Ball-by-ball live cricket scoring</h2>
      <div className={styles.split}>
        <figure><img src="/tutorials/scorer-mode.webp" width="907" height="889" loading="lazy" alt="Actual Cric4All Scorer Mode with runs, extras, wicket, swap and undo buttons"/><figcaption>Actual scoring interface, shown with a test match.</figcaption></figure>
        <div><p>Select the striker, non-striker and bowler before recording deliveries. The scorer view shows the innings total, overs, recent balls and chase information. Tap 0, 1, 2, 3, 4 or 6 for ordinary runs; use Wd, Nb, B and LB for extras, and Wkt for a dismissal. Check the additional fields when a delivery involves more than one event.</p><p>Use Swap to correct the strike when appropriate and Undo to reverse an incorrect delivery. Verify the restored players and over count before continuing. At the innings break, follow the scorer prompts and verify the target. Review the scorecard before finalizing the match.</p><p>Try the <Link href="/guides/scoring-practice">interactive scoring exercise</Link> without an account before scoring a real game.</p></div>
      </div>
    </section>
    <section className={styles.panel}>
      <h2>Offline cricket scoring: what to do when the connection drops</h2>
      <p>Prepare while connected: sign in, open the correct match, verify the players and check the sync status. Keep the scoring device available throughout the match. Supported scoring actions are saved locally when connectivity drops and can synchronize when it returns.</p>
      <ol><li>Continue supported deliveries on the same device. Do not clear browser storage or switch devices expecting unsynced balls to follow you.</li><li>When the connection returns, check the sync indicator and scorecard. If a conflict is reported, review the match state before using Retry Sync.</li><li>Confirm the server score and recent deliveries before handing scoring to another person or finalizing the result.</li></ol>
      <p>Offline scoring is not the same as offline broadcasting: spectators need connectivity, and remote score updates may lag while the scorer is offline. Some match-management operations need a connection. See the <Link href="/help">Help Center</Link> for current offline and conflict guidance.</p>
    </section>
    <section className={styles.panel}>
      <h2>Share a live cricket score with your community</h2>
      <p>In Match Center, choose your match and use Share - Spectator View when sharing is available. Send the link to your group so supporters can follow the recorded score without scorer permissions. Choose public league visibility only for competitions intended to be publicly discoverable.</p>
      <p>After the game, open Scorecard or Commentary to review the batting, bowling, wickets, partnerships and delivery history. The <Link href="/live-cricket-scores">community live-score hub</Link> and <Link href="/explore">public league directory</Link> help spectators find public matches.</p>
    </section>
    <section className={styles.panel}>
      <h2>A community cricket app beyond match scoring</h2>
      <p>League organizers can assign roles, schedule fixtures, coordinate player availability and kit responsibility, and review standings and season statistics. Players can follow batting, bowling and fielding performance from completed games. Check <Link href="/guides/league-management">league management</Link>, <Link href="/guides/cricket-statistics">cricket statistics</Link> and <Link href="/guides/cricket-calculators">free calculators</Link> for practical examples.</p>
      <h2>Common questions</h2>
      <h3>Is Cric4All free to use?</h3><p>Match scoring is free. Contributions to support the service are voluntary.</p>
      <h3>Do spectators need an account?</h3><p>Public scorecards and shared spectator links can be opened without scorer access. Private league administration requires the appropriate permissions.</p>
      <h3>Does it show international live cricket scores?</h3><p>Cric4All focuses on matches recorded by its community users, not a comprehensive professional or international score feed.</p>
      <div className={styles.actions}><Link href="/score-now">Score a cricket match</Link><Link href="/#training-video">Learn with real app screens</Link></div>
    </section>
  </div>;
}
