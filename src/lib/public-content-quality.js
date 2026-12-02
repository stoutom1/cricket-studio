// Conservative discovery rules for public scorecards, not Google's approval criteria.
export const COMPLETED_PUBLIC_STATUSES = Object.freeze([
  "COMPLETED", "COMPLETED_LOCKED", "COMPLETED_CORRECTED",
]);
export const MIN_RECORDED_DELIVERIES = 30;
export function hasSubstantialScorecard(match) {
  return COMPLETED_PUBLIC_STATUSES.includes(String(match?.status || "").toUpperCase()) &&
    Number(match?._count?.balls ?? match?.balls?.length ?? 0) >= MIN_RECORDED_DELIVERIES;
}
export function hasSubstantialLeague(league) {
  return Number(league?._count?.teams ?? league?.teams?.length ?? 0) >= 2 &&
    (league?.matches || []).some(hasSubstantialScorecard);
}
