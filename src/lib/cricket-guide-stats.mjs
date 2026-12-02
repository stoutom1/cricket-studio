// Public guide calculations only; do not use these to modify match records.
export const isWholeCount = value => typeof value === "string" && value.trim() !== "" && Number.isSafeInteger(Number(value)) && Number(value) >= 0;
export function statRatio(numerator, denominator, factor = 1) {
  if (!isWholeCount(numerator) || !isWholeCount(denominator) || Number(denominator) === 0) return null;
  return Number(numerator) / Number(denominator) * factor;
}
