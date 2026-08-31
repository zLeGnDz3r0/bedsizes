/** Site URL for canonicals, sitemap, and robots.
 * Prefer NEXT_PUBLIC_SITE_URL (production domain).
 * Fall back to the Vercel deployment hostname at build time.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return stripSlash(withHttps(explicit));

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return stripSlash(withHttps(vercel));

  return "http://localhost:3000";
}

function withHttps(value: string): string {
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

function stripSlash(value: string): string {
  return value.replace(/\/$/, "");
}

export const SITE_NAME = "bedsizes";
export const SITE_TAGLINE = "Mattress dimensions in inches and cm";
