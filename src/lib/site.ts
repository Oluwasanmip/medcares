/** Canonical site URL. Vercel injects VERCEL_PROJECT_PRODUCTION_URL; override with NEXT_PUBLIC_SITE_URL. */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}
/** The demo stays out of search engines unless you opt in with NEXT_PUBLIC_ALLOW_INDEXING=true. */
export const allowIndexing = () => process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

