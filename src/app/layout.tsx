import type { Metadata, Viewport } from "next";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, HOME_TITLE, HOME_DESCRIPTION } from "@/lib/seo";
import type { NavLink } from "@/lib/content";
import { Bebas_Neue, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { getContent } from "@/lib/content";
import SiteChrome from "@/components/SiteChrome";
import GoogleTagManager from "@/components/GoogleTagManager";
import { fetchCookieBanner } from "@/sanity/lib/queries";
import legalJson from "../../public/legal.json";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  keywords:
    "addio al celibato barcellona, addio al nubilato barcellona, pacchetti celibato barcellona, festa addio celibato barcellona, spogliarellista barcellona, limousine barcellona, party boat barcellona, catamarano barcellona",
  authors: [{ name: "Addio al Celibato Barcellona" }],
  // Site-wide OG defaults only. canonical and og:url are set per page (never here),
  // so no page can inherit the home canonical by accident.
  openGraph: {
    siteName: SITE_NAME,
    locale: "it_IT",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [data, cookieBanner] = await Promise.all([
    getContent(),
    fetchCookieBanner(),
  ]);
  const json = legalJson.cookie_banner;
  const legalData = cookieBanner?.btn_accept
    ? cookieBanner
    : json;

  return (
    <html
      lang="it"
      className={`${bebas.variable} ${jakarta.variable}`}
    >
      <head>
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
      </head>
      <body className="bg-[#080808] text-white antialiased font-jakarta">
        {/* GTM noscript fallback — immediately after <body> as required */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M6BMVW8"
            height="0" width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <GoogleTagManager />
        <SiteChrome
          links={data.navbar.links as NavLink[]}
          extraMobileLinks={(data.navbar.mobile_extra_links ?? []) as NavLink[]}
          logoLine1={data.navbar.logo_line1}
          logoLine2={data.navbar.logo_line2}
          ctaLabel={data.navbar.mobile_cta_label ?? data.navbar.cta_label}
          whatsapp={data.site.whatsapp}
          legalData={legalData}
        />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
