import Link from "next/link";
import prisma from "@/lib/prisma";
import { absoluteCric4AllUrl, publicPageRobots } from "@/lib/seo";
import { summarizePublicInnings, buildPublicMatchResult } from "@/lib/public-match-result";
import { COMPLETED_PUBLIC_STATUSES, hasSubstantialScorecard } from "@/lib/public-content-quality";
import RecentPublicResults from "@/components/recent-public-results";
import styles from "../cricket-scoring-app/product.module.css";

export const dynamic = "force-dynamic";
const title = "Live Cricket Scores: Local & Community Matches | Cric4All";
const description = "Follow live cricket scores from public community matches on Cric4All. Open individual match scorecards, explore league results or start scoring your own match for free.";
export const metadata = { title, description, alternates: { canonical: absoluteCric4AllUrl("/live-cricket-scores") }, robots: publicPageRobots(true), openGraph: { title, description, url: absoluteCric4AllUrl("/live-cricket-scores"), type: "website", siteName: "Cric4All" } };

export default async function LiveCricketScores() {
  let matches = [], unavailable = false;
  try {
    matches = await prisma.match.findMany({
      where: { status: "IN_PROGRESS", league: { visibility: "PUBLIC", slug: { not: null } } },
      orderBy: { createdAt: "desc" }, take: 20,
      select: { id: true, battingFirstTeamId: true, teamAId: true, teamBId: true,
        teamA: { select: { name: true } }, teamB: { select: { name: true } },
        league: { select: { name: true, slug: true } },
        balls: { select: { inningsNo: true, totalRuns: true, isWicket: true, wicketType: true, legalDelivery: true } } },
    });
  } catch (error) {
    unavailable = true;
    console.error("[PUBLIC_LIVE_SCORES_FAILED]", error);
  }
  let recentResults = [];
  try {
    const completed = await prisma.match.findMany({
      where: { status: { in: [...COMPLETED_PUBLIC_STATUSES] }, league: { visibility: "PUBLIC", slug: { not: null } } },
      orderBy: { endedAt: "desc" }, take: 24,
      include: { teamA: { select: { name: true } }, teamB: { select: { name: true } }, league: { select: { name: true, slug: true } },
        balls: { select: { inningsNo: true, totalRuns: true, isWicket: true, wicketType: true, legalDelivery: true } } },
    });
    recentResults = completed.flatMap(match => {
      if (!hasSubstantialScorecard(match) || !match.league?.slug || !match.teamA?.name || !match.teamB?.name) return [];
      const first = summarizePublicInnings(match.balls, 1), second = summarizePublicInnings(match.balls, 2);
      if (!first.legalBalls || !second.legalBalls) return [];
      const firstA = Number(match.battingFirstTeamId || match.teamAId) === Number(match.teamAId);
      return [{ id: String(match.id), slug: match.league.slug, league: match.league.name,
        firstTeam: firstA ? match.teamA.name : match.teamB.name, secondTeam: firstA ? match.teamB.name : match.teamA.name,
        first, second, result: buildPublicMatchResult(match) }];
    }).slice(0, 6);
  } catch (error) {
    console.error("[PUBLIC_LIVE_RECENT_RESULTS_FAILED]", error);
  }
  return <div className={styles.page}>
    <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / Live cricket scores</nav>
    <header className={styles.hero}><p className={styles.eyebrow}>Community match center</p><h1>Live cricket scores from local and community matches</h1><p>Follow games scored by Cric4All users in public leagues. This is a community score service, not a comprehensive international cricket feed. No account is required to browse public matches.</p><div className={styles.actions}><Link href="/explore">Recent results and public leagues</Link><Link href="/score-now">Score your own match</Link></div></header>
    <section className={styles.panel}>
      <h2>Matches in progress</h2>
      <p>Scores reflect the recorded deliveries available when this page loads. Refresh this page for a new snapshot, or open a match to follow its scorecard. Updates may be delayed if the scorer is offline.</p>
      {unavailable ? <p>Match data is temporarily unavailable. Try refreshing later or visit Explore.</p> : !matches.length ? <p>No public matches are currently listed as in progress. Check <Link href="/explore">recent completed scorecards and league fixtures</Link> instead.</p> : <div className={styles.cards}>
        {matches.map(match => {
          const firstA = Number(match.battingFirstTeamId || match.teamAId) === Number(match.teamAId);
          const first = summarizePublicInnings(match.balls, 1), second = summarizePublicInnings(match.balls, 2);
          const firstName = firstA ? match.teamA?.name : match.teamB?.name;
          const secondName = firstA ? match.teamB?.name : match.teamA?.name;
          if (!match.league?.slug || !firstName || !secondName) return null;
          return <article className={styles.card} key={match.id}>
            <p><Link href={`/leagues/${match.league.slug}`}>{match.league.name}</Link> · In progress</p>
            <h3>{firstName} vs {secondName}</h3>
            <p>{firstName}: {first.runs}/{first.wickets} ({first.overs} ov)</p>
            {match.balls.some(ball => Number(ball.inningsNo) === 2) ? <p>{secondName}: {second.runs}/{second.wickets} ({second.overs} ov)</p> : <p>Second innings not recorded yet.</p>}
            <Link href={`/leagues/${match.league.slug}/matches/${match.id}`}>Open match scorecard →</Link>
          </article>;
        })}
      </div>}
    </section>
    <RecentPublicResults results={recentResults} />
    <section className={styles.panel}><h2>Find scorecards even when no match is live</h2><p>Open <Link href="/explore">Explore</Link> to browse real completed match scorecards and public leagues. Choose a competition to see its available fixtures, results, standings and player records. Match pages provide recorded scorecards and, where available, a link to the spectator view.</p><h2>How to publish your own community cricket score</h2><p>Register or sign in, create a match with the correct teams, and record deliveries as the game happens. Use the spectator sharing control to send the scorecard to friends and players. Public discovery requires the appropriate public league visibility.</p><div className={styles.actions}><Link href="/cricket-scoring-app">Learn live and offline cricket scoring</Link><Link href="/#training-video">Watch the training video</Link></div></section>
  </div>;
}
