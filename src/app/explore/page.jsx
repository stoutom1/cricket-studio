import Link from "next/link";
import prisma from "@/lib/prisma";
import { absoluteCric4AllUrl } from "@/lib/seo";
import { COMPLETED_PUBLIC_STATUSES, hasSubstantialScorecard } from "@/lib/public-content-quality";
import { buildPublicMatchResult, summarizePublicInnings } from "@/lib/public-match-result";
import ExploreClient from "@/components/explore-client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Community Cricket Live Scores & Match Scorecards | Cric4All",
  alternates: { canonical: absoluteCric4AllUrl("/explore") },
  description:
    "Explore community cricket live scores, completed match scorecards, public leagues, teams and player statistics. Follow local cricket matches on Cric4All.",
};

export default async function ExplorePage() {
  const session = await getServerSession(authOptions);

let followedLeagueIds = [];
if (session?.user?.email) {
  const user = await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
    include: {
      leagueFollowers: true,
    },
  });

  followedLeagueIds =
    user?.leagueFollowers?.map(
      (f) => f.leagueId
    ) || [];
}
  const leagues = await prisma.league.findMany({
    where: { visibility: "PUBLIC" },
    include: {
      teams: { include: { players: true } },
      series: true,
      matches: true,
    },
    orderBy: { createdAt: "desc" },
  });
const leaguesWithFollow = leagues.map((league) => ({
  ...league,
  isFollowing: followedLeagueIds.includes(
    league.id
  ),
}));


  // Only real matches from PUBLIC leagues. Limit the extra query and keep the
  // directory available even if the optional recent-results query fails.
  let recentResults = [];
  try {
    const candidates = leagues.flatMap(league => (league.slug ? league.matches : [])
      .filter(match => COMPLETED_PUBLIC_STATUSES.includes(String(match.status || "").toUpperCase()))
      .map(match => ({ match, league })))
      .sort((a, b) => new Date(b.match.endedAt || b.match.createdAt) - new Date(a.match.endedAt || a.match.createdAt))
      .slice(0, 24);
    if (candidates.length) {
      const details = await prisma.match.findMany({
        where: { id: { in: candidates.map(({ match }) => match.id) }, league: { visibility: "PUBLIC" } },
        include: { teamA: { select: { name: true } }, teamB: { select: { name: true } },
          balls: { select: { inningsNo: true, totalRuns: true, isWicket: true, wicketType: true, legalDelivery: true } } },
      });
      const byId = new Map(details.map(match => [match.id, match]));
      recentResults = candidates.flatMap(({ match, league }) => {
        const row = byId.get(match.id);
        if (!hasSubstantialScorecard(row) || Number(row.leagueId) !== Number(league.id) || !row.teamA?.name || !row.teamB?.name) return [];
        const first = summarizePublicInnings(row.balls, 1);
        const second = summarizePublicInnings(row.balls, 2);
        if (!first.legalBalls || !second.legalBalls) return [];
        const battedFirst = Number(row.battingFirstTeamId || row.teamAId) === Number(row.teamAId);
        return [{ id: String(row.id), league: league.name, slug: league.slug,
          firstTeam: battedFirst ? row.teamA.name : row.teamB.name,
          secondTeam: battedFirst ? row.teamB.name : row.teamA.name,
          first, second, result: buildPublicMatchResult(row) }];
      }).slice(0, 6);
    }
  } catch (error) {
    console.error("[PUBLIC_RECENT_RESULTS_FAILED]", error);
  }
  return <><div className="c4-editorial-section" style={{paddingBlock:12,marginTop:8}}><Link className="c4-text-link" href="/live-cricket-scores">View community live cricket scores →</Link></div><ExploreClient leagues={leaguesWithFollow} recentResults={recentResults} /></>;
}