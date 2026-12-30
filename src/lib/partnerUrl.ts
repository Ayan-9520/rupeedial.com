export const PROFILE_ORIGIN = "https://pro.rupeedial.com";

export function isProHost() {
  return typeof window !== "undefined" && window.location.hostname === "pro.rupeedial.com";
}

/** Every partner profile opens on pro.rupeedial.com/{slug}. */
export function partnerPageHref(slug: string) {
  if (isProHost()) return `/${slug}`;
  return `${PROFILE_ORIGIN}/${slug}`;
}

export function partnerPageLabel(slug: string) {
  return `pro.rupeedial.com/${slug}`;
}
