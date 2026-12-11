import { NextResponse } from "next/server";
import activitiesDetail from "../../../public/activities-detail.json";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL as BASE } from "@/lib/seo";

// Single flat sitemap (no index, no sub-sitemaps): every indexable page with its
// final URL (https, no www, trailing slash). Excluded on purpose: noindex legal
// pages (cookie policy), blog pagination (/page/N/, noindex) and the activities
// listed in EXCLUDED_ACTIVITY_SLUGS.

// Revalidated hourly so new Sanity blog posts appear without a redeploy.
export const revalidate = 3600;

type ActivityDetail = { slug: string; category: string; images: string[] };

const EXCLUDED_ACTIVITY_SLUGS = new Set(["xxx-show-trasgressione-massima", "body-sushi"]);

// ── WP lastmod dates per activity slug ─────────────────────────────────────
const ACTIVITY_DATES: Record<string, string> = {
  "addio-al-celibato-con-limousine":               "2024-02-27",
  "addio-al-celibato-con-spogliarellista":         "2026-05-22",
  "addio-al-celibato-collettivo":                  "2025-05-12",
  "addio-al-celibato-con-spogliarellista-e-limousine": "2026-05-22",
  "addio-al-celibato-spogliarellista-show":        "2026-02-02",
  "xxx-show-trasgressione-massima":                "2024-02-27",
  "body-sushi":                                    "2024-02-27",
  "addio-al-celibato-barcellona-limobus":          "2024-02-27",
  "addio-al-celibato-giretto-in-limo":             "2024-02-27",
  "cocktail-lab-barcellona":                       "2026-04-14",
  "addio-al-celibato-catamarano-barcellona":       "2026-05-22",
  "addio-al-celibato-in-barca-a-vela-privata":     "2024-03-31",
  "addio-al-celibato-beerbike":                    "2026-05-22",
  "addio-al-celibato-bubble-football":             "2024-02-27",
  "addio-al-celibato-paintball-outdoor":           "2025-05-12",
  "escape-room-barcellona":                        "2024-03-31",
  "vespa-gps":                                     "2024-03-31",
  "camp-nou-experience":                           "2024-02-27",
  "addio-celibato-paddle-surf-barcellona":         "2024-03-31",
  "addio-al-nubilato-in-catamarano-a-barcellona":  "2026-05-22",
  "addio-nubilato-beerbike-barcellona":            "2026-05-22",
  "night-club-di-barcellona":                      "2026-08-05",
  "addio-al-celibato-archery-tag":                 "2026-05-06",
  "segway-barcellona-tour":                        "2026-05-06",
  "addio-al-celibato-altre-attivita":              "2026-05-06",
  "addio-celibato-tutti-al-mare-barcellona":       "2026-08-05",
};

// ── Extra images (for activities whose JSON images array is empty) ──────────
const EXTRA_IMAGES: Record<string, string[]> = {
  "addio-al-celibato-con-spogliarellista":         ["/images/2017-ADDIO-CLASSICO-S.jpg"],
  "addio-al-celibato-con-spogliarellista-e-limousine": ["/images/2017-CENALIMOSTRIPPERDISCO.jpg"],
  "addio-al-celibato-spogliarellista-show":        ["/images/2017-ADDIO-SPICY-MIX-S.jpg"],
  "xxx-show-trasgressione-massima":                ["/images/2017-XXX-SHOW-copy.jpg"],
  "body-sushi":                                    ["/images/2017-bodysushi2.jpg"],
  "addio-al-celibato-giretto-in-limo":             ["/images/2017-GIRETTO-IN-LIMO.jpg"],
  "cocktail-lab-barcellona":                       ["/images/2017-cocktail-lab.jpg"],
};

const NUBILATO: Array<{ slug: string; lastmod: string; image?: string }> = [
  { slug: "addio-al-nubilato-con-spogliarellista-a-barcellona", lastmod: "2026-02-02", image: "/images/2026-cena-strip-disco-nubilato-1.png" },
  { slug: "addio-nubilato-spogliarello-limousine-barcellona",   lastmod: "2024-02-27", image: "/images/2017-CENALIMODISCO-S.jpg" },
  { slug: "addio-nubilato-spogliarellista-limousine-barcellona",lastmod: "2024-03-21", image: "/images/2017-All-Inclusive-Gold-Nubilato.jpg" },
  { slug: "addio-nubilato-spogliarellista-show-barcellona",     lastmod: "2024-02-27", image: "/images/2017-Stri-show-nubilato-S.jpg" },
  { slug: "addio-al-nubilato-collettivo-barcellona",            lastmod: "2025-05-12", image: "/images/2017-ADDIO-SPICY-MIX-S.jpg" },
  { slug: "cheeky-butler-barcellona",                           lastmod: "2026-05-06", image: "/images/2018-Cheeky-Butler-3.jpg" },
  { slug: "caccia-al-tesoro-addio-nubilato-barcellona",         lastmod: "2024-03-31", image: "/images/2024-journey-1130732_1280.jpg" },
  { slug: "addio-al-nubilato-barcellona-limobus",               lastmod: "2024-02-27", image: "/images/2017-Limobus-S.jpg" },
  { slug: "addio-nubilato-giretto-limo",                        lastmod: "2024-02-27", image: "/images/2017-GIRETTO-IN-LIMO.jpg" },
  { slug: "escape-room-game-nubilato-barcellona",               lastmod: "2025-05-12", image: "/images/2018-Escape-Room-Barcellona-Celibato.jpg" },
  { slug: "migliori-discoteche-barcellona",                     lastmod: "2025-05-12", image: "/images/2017-migliori-discoteche-di-barcellona-2.jpg" },
  { slug: "addio-nubilato-bodysushi-barcellona",                lastmod: "2024-02-19", image: "/images/2017-bodysushi2.jpg" },
  { slug: "addio-al-nubilato-barcellona-marines",               lastmod: "2024-02-27", image: "/images/2017-Barcellona-Marines.jpg" },
];

function parseDate(raw: string): string {
  const d = new Date(raw);
  if (!isNaN(d.getTime())) return d.toISOString().split("T")[0];
  // Try "Month DD, YYYY" format
  const m = raw.match(/(\w+)\s+(\d+),?\s+(\d{4})/);
  if (m) {
    const months: Record<string, string> = {
      Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
      Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12",
    };
    const mo = months[m[1].slice(0, 3)] ?? "01";
    return `${m[3]}-${mo}-${m[2].padStart(2, "0")}`;
  }
  return "2024-01-01";
}

function escapeXml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function imageLoc(src: string): string {
  return src.startsWith("http") ? src : `${BASE}${src}`;
}

function urlEntry(
  path: string,
  lastmod: string,
  changefreq: string,
  priority: string,
  images: string[] = [],
): string {
  const imgs = images
    .map((s) => `\n    <image:image><image:loc>${escapeXml(imageLoc(s))}</image:loc></image:image>`)
    .join("");
  return `  <url>
    <loc>${escapeXml(`${BASE}${path}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${imgs}
  </url>`;
}

export async function GET() {
  const staticPages = [
    urlEntry("/", "2026-06-10", "weekly", "1.0", ["/images/2017-ADDIO-SPICY-MIX-S.jpg"]),
    urlEntry("/attivita/", "2024-02-27", "weekly", "0.9"),
    urlEntry("/attivita/notturne/", "2026-05-06", "weekly", "0.85", ["/images/2017-ADDIO-CLASSICO-S.jpg"]),
    urlEntry("/attivita/pomeridiane/", "2026-05-06", "weekly", "0.85", ["/images/2017-ALTRE-ATTIVITA.jpg"]),
    urlEntry("/addio-al-nubilato/", "2026-05-22", "weekly", "0.85", ["/images/2026-addio-nubilato-home-size-ok.jpg"]),
    urlEntry("/addio-al-celibato-barcellona-contatti/", "2024-02-27", "monthly", "0.8"),
    urlEntry("/chi-siamo-idee-per-laddio-al-celibato/", "2024-02-27", "monthly", "0.6", ["/images/2017-ADDIO-CLASSICO-S.jpg"]),
    urlEntry("/addio-al-celibato-barcellona-blog/", "2026-06-10", "weekly", "0.75"),
    urlEntry("/domande-frequenti-addio-al-celibato/", "2026-08-04", "monthly", "0.65"),
  ];

  const activities = (activitiesDetail as ActivityDetail[])
    .filter((a) => !EXCLUDED_ACTIVITY_SLUGS.has(a.slug))
    .map((a) =>
      urlEntry(
        `/attivita/${a.category}/${a.slug}/`,
        ACTIVITY_DATES[a.slug] ?? "2026-08-05",
        "monthly",
        "0.7",
        a.images.length > 0 ? a.images : (EXTRA_IMAGES[a.slug] ?? []),
      ),
    );

  const nubilato = NUBILATO.map((a) =>
    urlEntry(`/addio-al-nubilato/${a.slug}/`, a.lastmod, "monthly", "0.65", a.image ? [a.image] : []),
  );

  const posts = await getAllPosts();
  const blog = posts
    .filter((p) => p.slug)
    .map((p) =>
      urlEntry(
        `/${p.slug}/`,
        parseDate(p.date ?? ""),
        "monthly",
        "0.5",
        typeof p.featuredImage === "string" && p.featuredImage ? [p.featuredImage] : [],
      ),
    );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...staticPages, ...activities, ...nubilato, ...blog].join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
