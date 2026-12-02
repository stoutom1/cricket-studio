/* Web ads are opt-in after site approval, owner content review and consent setup.
 * Only the editorial guide slot is active in this release. Existing publisher
 * ID and ads.txt configuration remain compatible. Native apps are excluded.
 */

export const GOOGLE_ADSENSE_CLIENT = String(
  process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT || ""
).trim();

export const ADS_ENABLED_SETTING = String(
  process.env.NEXT_PUBLIC_ADS_ENABLED || "false"
)
  .trim()
  .toLowerCase();

export const ADSENSE_SLOTS = Object.freeze({
  guide: String(process.env.NEXT_PUBLIC_ADSENSE_SLOT_GUIDE || "").trim(),
});

export function isValidAdSenseClient(value = GOOGLE_ADSENSE_CLIENT) {
  return /^ca-pub-\d+$/.test(String(value || "").trim());
}

export function isValidAdSenseSlot(value) {
  return /^\d+$/.test(String(value || "").trim());
}

export function getAdSenseSlot(placement) {
  return ADSENSE_SLOTS[placement] || "";
}

export function isAdPlacementConfigured(placement) {
  if (ADS_ENABLED_SETTING !== "true" || placement !== "guide") {
    return false;
  }

  return (
    process.env.NEXT_PUBLIC_ADSENSE_EDITORIAL_REVIEWED === "true" &&
    isValidAdSenseClient() &&
    isValidAdSenseSlot(getAdSenseSlot(placement))
  );
}

export function getAdsTxtPublisherId() {
  const explicit = String(process.env.GOOGLE_ADSENSE_PUBLISHER_ID || "").trim();

  if (/^pub-\d+$/.test(explicit)) {
    return explicit;
  }

  if (isValidAdSenseClient()) {
    return GOOGLE_ADSENSE_CLIENT.replace(/^ca-/, "");
  }

  return "";
}
