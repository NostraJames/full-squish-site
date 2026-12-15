#!/usr/bin/env node
// Tiny static site builder: node built-ins only.
// Wraps scripts/content/<page>.html body fragments in the shared header/footer and writes site/.
// Usage: node scripts/build.mjs   (SITE_URL=https://example.com node scripts/build.mjs)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = (process.env.SITE_URL || "https://nostrajames.github.io/full-squish-site").replace(/\/$/, "");
const APP_ID = "6773829015";
const SITE_NAME = "Full Squish";

const pages = [
  { src: "index", out: "index.html", path: "/", nav: "home",
    title: "Full Squish: mountain bike suspension tuning, kept on your phone",
    desc: "Full Squish is a local-only suspension tuning app for mountain bikers. Save tunes, find sag and pressure starting points. No accounts, no tracking." },
  { src: "privacy", out: "privacy/index.html", path: "/privacy/", nav: "privacy",
    title: "Privacy Policy | Full Squish",
    desc: "Full Squish keeps all your data on your device. No accounts, no analytics, no ads, no tracking. Read the full privacy policy." },
  { src: "support", out: "support/index.html", path: "/support/", nav: "support",
    title: "Support | Full Squish",
    desc: "Help with Full Squish: getting started, common questions, and how to contact support." },
  { src: "terms", out: "terms/index.html", path: "/terms/", nav: "terms",
    title: "Terms of Use | Full Squish",
    desc: "The terms of use for the Full Squish mountain bike suspension tuning app." },
  { src: "404", out: "404.html", path: "/404.html", nav: "", noindex: true,
    title: "Page not found | Full Squish",
    desc: "That page could not be found." },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// All links and assets are relative, computed from page depth. 404.html is the exception in mechanism only:
// GitHub Pages serves it at any depth, so it declares <base href> with the full site URL and then uses the
// same relative paths as the home page (no root-absolute paths anywhere).
const prefixFor = (p) => "../".repeat(p.out.split("/").length - 1);

function layout(p, body) {
  const pre = prefixFor(p);
  const url = SITE_URL + p.path;
  const nav = [
    ["home", "", "Home"], ["support", "support/", "Support"],
    ["privacy", "privacy/", "Privacy"], ["terms", "terms/", "Terms"],
  ].map(([k, href, label]) =>
    `<li><a href="${pre}${href}"${p.nav === k ? ' aria-current="page"' : ""}>${label}</a></li>`).join("\n          ");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">${p.out === "404.html" ? `\n  <base href="${SITE_URL}/">` : ""}
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.desc)}">
  <meta name="theme-color" content="#F5EFE2">
  <meta name="apple-itunes-app" content="app-id=${APP_ID}">${p.noindex ? '\n  <meta name="robots" content="noindex">' : ""}
  <link rel="canonical" href="${url}">
  <link rel="icon" href="${pre}favicon.ico" sizes="48x48">
  <link rel="icon" type="image/png" sizes="32x32" href="${pre}assets/img/favicon-32.png">
  <link rel="apple-touch-icon" href="${pre}assets/img/apple-touch-icon.png">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(p.desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE_URL}/assets/img/og.png">
  <meta property="og:image:alt" content="The Full Squish app icon on a cream background">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(p.title)}">
  <meta name="twitter:description" content="${esc(p.desc)}">
  <meta name="twitter:image" content="${SITE_URL}/assets/img/og.png">
  <link rel="preload" href="${pre}assets/fonts/SpaceGrotesk-latin-var.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${pre}assets/css/tokens.css">
  <link rel="stylesheet" href="${pre}assets/css/base.css">
  <link rel="stylesheet" href="${pre}assets/css/components.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="${pre}"><img src="${pre}assets/img/icon-512.png" width="36" height="36" alt="">Full Squish</a>
      <nav aria-label="Main">
        <ul class="nav">
          ${nav}
        </ul>
      </nav>
    </div>
  </header>
  <main id="main">
${body.trimEnd().replaceAll("{{ROOT}}", pre)}
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <div>
        <p><strong>Full Squish</strong> &middot; &copy; James Teeling</p>
        <p class="promise">No accounts &middot; No analytics &middot; No ads &middot; No tracking</p>
      </div>
      <nav aria-label="Footer">
        <ul>
          <li><a href="${pre}support/">Support</a></li>
          <li><a href="${pre}privacy/">Privacy</a></li>
          <li><a href="${pre}terms/">Terms</a></li>
        </ul>
      </nav>
    </div>
  </footer>
</body>
</html>
`;
}

function write(rel, data) {
  const f = join(root, "site", rel);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, data);
}

for (const p of pages) {
  const body = readFileSync(join(root, "scripts/content", p.src + ".html"), "utf8");
  write(p.out, layout(p, body));
}

write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join("\n")}
</urlset>
`);
write(".nojekyll", "");
console.log(`built ${pages.length} pages for ${SITE_URL}`);
