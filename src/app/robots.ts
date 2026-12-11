import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// LLM / search crawlers listed explicitly so their access is visible at a glance.
// They get exactly the same rules as "*" (a named group overrides "*" entirely,
// so it must repeat the disallow).
const LLM_BOTS = [
  "GPTBot",          // OpenAI ChatGPT
  "ChatGPT-User",    // ChatGPT browsing
  "OAI-SearchBot",   // OpenAI search
  "ClaudeBot",       // Anthropic Claude
  "anthropic-ai",    // Anthropic general
  "PerplexityBot",   // Perplexity AI
  "Google-Extended", // Google Gemini / AI Overviews
  "Googlebot",       // Google Search (covers AI Overviews)
  "cohere-ai",       // Cohere Command
  "FacebookBot",     // Meta AI
  "Applebot",        // Apple AI
  "Bytespider",      // ByteDance / TikTok AI
  "YouBot",          // You.com AI search
  "CCBot",           // Common Crawl (used by many AI training runs)
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ["*", ...LLM_BOTS],
        allow: [
          "/",
          // Kept crawlable on purpose: Google needs page JS/CSS to render, and
          // all <Image> files are served from /_next/image (image search).
          "/_next/static/chunks/",
          "/_next/static/css/",
          "/_next/image",
        ],
        // Blocks the rest of /_next/ (fonts/media, build manifests, RSC data).
        disallow: ["/_next/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
