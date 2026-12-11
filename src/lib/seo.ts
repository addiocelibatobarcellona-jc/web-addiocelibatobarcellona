// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for the canonical origin and URL format.
// Canonical: https, no www, trailing slash (matches trailingSlash: true).
// ─────────────────────────────────────────────────────────────────────────────

export const SITE_URL = "https://addioalcelibato-barcellona.it";
export const SITE_NAME = "Addio al Celibato Barcellona";

/** Main site image (home hero), absolute non-www URL — default og:image. */
export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/images/2017-ADDIO-SPICY-MIX-S.jpg`,
  width: 424,
  height: 283,
  alt: "Addio al Celibato Barcellona – Agenzia italiana dal 2017",
};

const OWN_HOST = /^https?:\/\/(www\.)?addioalcelibato-barcellona\.it/i;

/**
 * Normalises an internal link to its final URL so no click goes through a redirect:
 * - absolute links to our own domain (http, www) become root-relative
 * - a trailing slash is added to page paths (not to files like /sitemap.xml)
 * External links, mailto:, tel:, and #anchors are returned untouched.
 */
export function normalizeHref(href: string): string {
  if (!href) return href;
  let h = href.trim().replace(OWN_HOST, "");
  if (h === "") h = "/";
  if (!h.startsWith("/") || h.startsWith("//")) return href;

  const match = h.match(/^([^?#]*)(.*)$/);
  const path = match?.[1] ?? h;
  const rest = match?.[2] ?? "";
  const lastSegment = path.split("/").pop() ?? "";
  const needsSlash = !path.endsWith("/") && !lastSegment.includes(".");
  return `${needsSlash ? `${path}/` : path}${rest}`;
}

/** Absolute canonical URL for a root-relative path. */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${normalizeHref(path)}`;
}

/** Deep-walks content data and normalises every `href` / `*_href` string field. */
export function normalizeLinks<T>(data: T): T {
  if (Array.isArray(data)) return data.map(normalizeLinks) as T;
  if (data && typeof data === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(data as Record<string, unknown>)) {
      out[k] =
        typeof v === "string" && (k === "href" || k.endsWith("_href"))
          ? normalizeHref(v)
          : normalizeLinks(v);
    }
    return out as T;
  }
  return data;
}

export const HOME_TITLE = "Addio al Celibato Barcellona | Agenzia Italiana dal 2017";
export const HOME_DESCRIPTION =
  "Dal 2017 la tua agenzia per addio al celibato e nubilato a Barcellona. Pacchetti con discoteche, catamarano, limousine e attività. Preventivo gratuito!";
