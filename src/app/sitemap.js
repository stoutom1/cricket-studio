import prisma from "@/lib/prisma";
import { absoluteCric4AllUrl, seoDate } from "@/lib/seo";
import { hasSubstantialScorecard, hasSubstantialLeague } from "@/lib/public-content-quality";

export const dynamic = "force-dynamic";

const PUBLIC_PAGES = ["/", "/cricket-scoring-app", "/live-cricket-scores", "/explore", "/about", "/help", "/guides",
  "/guides/cricket-scoring", "/guides/cricket-calculators", "/guides/scoring-practice",
  "/guides/league-management", "/guides/cricket-extras", "/guides/net-run-rate",
  "/guides/rain-dls", "/guides/super-over", "/guides/cricket-statistics",
  "/guides/match-day", "/contact", "/privacy", "/terms"];

export default async function sitemap() {
  // Do not manufacture fresh lastModified dates on every crawl.
  const entries = PUBLIC_PAGES.map(path => ({ url: absoluteCric4AllUrl(path) }));
  let leagues;
  try {
    leagues = await prisma.league.findMany({
      where: { visibility: "PUBLIC", slug: { not: null } },
      select: { slug: true, _count: { select: { teams: true } }, matches: {
        select: { id: true, status: true, endedAt: true, lockedAt: true,
          _count: { select: { balls: true } } },
      } },
    });
  } catch (error) {
    console.error("[PUBLIC_SITEMAP_DB_FAILED]", error);
    // Keep the independent public resources discoverable during a DB outage.
    return entries;
  }
  for (const league of leagues) {
    if (!hasSubstantialLeague(league)) continue;
    entries.push({ url: absoluteCric4AllUrl(`/leagues/${league.slug}`) });
    for (const match of league.matches.filter(hasSubstantialScorecard)) {
      const lastModified = seoDate(match.lockedAt || match.endedAt);
      entries.push({ url: absoluteCric4AllUrl(`/leagues/${league.slug}/matches/${match.id}`),
        ...(lastModified ? { lastModified } : {}) });
    }
  }
  return [...new Map(entries.map(entry => [entry.url, entry])).values()];
}
