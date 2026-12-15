#!/usr/bin/env node
// Static site builder: node built-ins only.
// - scripts/content/*.html: hand-written page bodies (landing, 404)
// - docs/legal/*.md: privacy, terms, support rendered verbatim (draft comment, [Confirm ...] notes and the
//   owner-only closing disclaimer are stripped from the HTML; the markdown keeps them)
// - site/assets/fonts/OFL-*.txt: rendered on /licenses/
// Usage: node scripts/build.mjs   (SITE_URL=https://example.com node scripts/build.mjs)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = (process.env.SITE_URL || "https://nostrajames.github.io/full-squish-site").replace(/\/$/, "");
const SITE_NAME = "Full Squish";
const EMAIL = "mtb.fullsquish@gmail.com";

// ---- Owner-editable values -------------------------------------------------------------------
const LAST_UPDATED = "15 December 2026";
const TESTFLIGHT_URL = ""; // set to the public TestFlight link, then set CTA_STATE = "testflight"
// Get-started state: "testflight-soon" (no link yet: plain text), "testflight" (public link), "invite"
// (email for an invite) or "soon" (no build yet). The App Store state is deliberately not built until the app is live.
const CTA_STATE = "testflight-soon";
// ----------------------------------------------------------------------------------------------

const ctaBlocks = {
  "testflight-soon": {
    hero: `<span class="pill">TestFlight beta coming soon</span>`,
    html: `            <h3>Get the beta</h3>
            <p><span class="pill">TestFlight beta coming soon</span></p>
            <p>You will need an iPhone and the TestFlight app from Apple. Beta builds may have rough edges, and tunes you save are on that phone only.</p>
            <p class="small muted">App Store: coming later.</p>`,
  },
  testflight: {
    hero: `<a class="btn" href="${TESTFLIGHT_URL}">Join the TestFlight beta →</a>`,
    html: `            <h3>Get the beta</h3>
            <p><a class="btn" href="${TESTFLIGHT_URL}">Join the TestFlight beta →</a></p>
            <p>You need an iPhone and the TestFlight app from Apple. Beta builds may have rough edges, and tunes you save are on that phone only.</p>
            <p class="small muted">App Store: coming later.</p>`,
  },
  invite: {
    hero: `<a class="btn btn--muted" href="mailto:${EMAIL}?subject=Full%20Squish%20beta">Ask for a beta invite →</a>`,
    html: `            <h3>Get the beta</h3>
            <p><a class="btn btn--muted" href="mailto:${EMAIL}?subject=Full%20Squish%20beta">Ask for a beta invite →</a></p>
            <p>Send the email you use for your Apple ID and we will add you. We use it only to send the invite.</p>`,
  },
  soon: {
    hero: `<span class="pill">Coming to iPhone</span>`,
    html: `            <h3>Coming to iPhone</h3>
            <p><a class="btn btn--secondary" href="mailto:${EMAIL}?subject=Full%20Squish%20news">Tell me when it's out</a></p>
            <p>No sign-up form here, because we do not run a mailing list. Email <a href="mailto:${EMAIL}">${EMAIL}</a> if you want a nudge.</p>`,
  },
};
if (!ctaBlocks[CTA_STATE]) throw new Error(`unknown CTA_STATE ${CTA_STATE}`);
if (CTA_STATE === "testflight" && !TESTFLIGHT_URL) throw new Error("CTA_STATE testflight needs TESTFLIGHT_URL");

const pages = [
  { out: "index.html", path: "/", nav: "",
    title: "Full Squish: mountain bike suspension tuning, kept on your phone",
    desc: "Starting points for sag, air pressure and clicks on your fork and shock, plus a log of every tune and ride. Local-only iPhone app: no account, no tracking.",
    ld: true },
  { out: "privacy/index.html", path: "/privacy/", nav: "privacy",
    title: "Privacy policy | Full Squish",
    desc: "Full Squish keeps your data on your phone: no accounts, no analytics, no ads, no tracking. How the app, Wrench and this website handle data." },
  { out: "support/index.html", path: "/support/", nav: "support",
    title: "Support and FAQ | Full Squish",
    desc: "Help with Full Squish: exporting and deleting your data, units, coil springs, Wrench, TestFlight problems and how to contact support." },
  { out: "terms/index.html", path: "/terms/", nav: "terms",
    title: "Terms of use | Full Squish",
    desc: "The terms of use for Full Squish, including safety, sourced data, Wrench, brand non-affiliation and liability." },
  { out: "licenses/index.html", path: "/licenses/", nav: "licenses",
    title: "Licences | Full Squish",
    desc: "Open-source fonts used on the Full Squish website: Space Grotesk and JetBrains Mono, with their SIL Open Font License text." },
  { out: "404.html", path: "/404.html", nav: "", noindex: true,
    title: "Page not found | Full Squish",
    desc: "That page does not exist. Head back to the Full Squish start page." },
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// All links/assets are relative, computed from page depth. 404.html is served at any depth on GitHub Pages,
// so it declares <base href> with the full site URL and then uses the home page's relative paths.
const prefixFor = (p) => "../".repeat(p.out.split("/").length - 1);

// ---- Markdown (small subset: headings, paragraphs, lists, tables, hr, bold/italic/code/links) --------
const slug = (t) => t.toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function inline(src) {
  const stash = [];
  const keep = (h) => `\u0000${stash.push(h) - 1}\u0000`;
  let s = src.replace(/\[\[([^\]]+)\]\]/g, (_, t) => {
    // [[OWNER DECISION: ...]] in the legal markdown: show a short marker, keep the full note in the .md only.
    const od = t.match(/^OWNER DECISION:\s*(.*)$/s);
    if (od) {
      const name = /governing law/i.test(od[1]) ? "GOVERNING_LAW" : "OWNER_DECISION_" + slug(od[1].split(/[.:]/)[0]).toUpperCase().replace(/-/g, "_").slice(0, 30);
      return keep(`<span class="ph">[[${name}]] TO BE CONFIRMED BEFORE PUBLISHING</span>`);
    }
    return keep(`<span class="ph">[[${esc(t)}]]</span>`);
  });
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => keep(`<a href="${esc(u)}">${inline(t)}</a>`));
  s = s.replace(/`([^`]+)`/g, (_, t) => keep(`<code>${esc(t)}</code>`));
  s = s.replace(/https?:\/\/[^\s<)]+[^\s<).,;:]/g, (u) => keep(`<a href="${esc(u)}">${esc(u)}</a>`));
  s = s.replace(/[\w.+-]+@[\w-]+\.[\w.-]+[\w]/g, (m) => keep(`<a href="mailto:${m}">${m}</a>`));
  s = esc(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*\w])\*([^*]+)\*(?!\w)/g, "$1<em>$2</em>");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => stash[+i]);
}

function mdBlocks(md) {
  const lines = md.replace(/\r/g, "").split("\n");
  const blocks = [];
  for (let i = 0; i < lines.length; ) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{1,3})\s+(.*)$/))) { blocks.push({ t: "h", level: m[1].length, text: m[2].trim() }); i++; }
    else if (/^---+\s*$/.test(l)) { blocks.push({ t: "hr" }); i++; }
    else if (/^\s*[-*]\s+/.test(l) || /^\s*\d+\.\s+/.test(l)) {
      const ordered = /^\s*\d+\./.test(l); const items = [];
      while (i < lines.length && (/^\s*[-*]\s+/.test(lines[i]) || /^\s*\d+\.\s+/.test(lines[i]))) { items.push(lines[i].replace(/^\s*(?:[-*]|\d+\.)\s+/, "")); i++; }
      blocks.push({ t: "list", ordered, items });
    } else if (l.startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) { rows.push(lines[i]); i++; }
      blocks.push({ t: "table", rows: rows.filter((r) => !/^\|[\s:|-]+\|?$/.test(r)).map((r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim())) });
    } else {
      const para = [];
      while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|---+\s*$|\s*[-*]\s+|\s*\d+\.\s+|\|)/.test(lines[i])) { para.push(lines[i]); i++; }
      blocks.push({ t: "p", lines: para });
    }
  }
  return blocks;
}

function blockHtml(b) {
  switch (b.t) {
    case "h": return `<h${b.level}${b.level === 2 ? ` id="${slug(b.text)}"` : ""}>${inline(b.text)}</h${b.level}>`;
    case "hr": return "<hr>";
    case "list": { const tag = b.ordered ? "ol" : "ul"; return `<${tag}>\n${b.items.map((x) => `<li>${inline(x)}</li>`).join("\n")}\n</${tag}>`; }
    case "table": { const [h, ...r] = b.rows; return `<table>\n<thead><tr>${h.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead>\n<tbody>\n${r.map((row) => `<tr>${row.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("\n")}\n</tbody>\n</table>`; }
    default: return `<p>${b.lines.map(inline).join("<br>\n")}</p>`;
  }
}

function loadLegal(name) {
  let md = readFileSync(join(root, "docs/legal", name + ".md"), "utf8");
  md = md.replace(/^\s*<!--[\s\S]*?-->\s*/, "");                  // draft/developer comment block
  md = md.replace(/[ \t]*\[Confirm[^\]]*\]/g, "");                  // '[Confirm ...]' notes stay in the .md only
  md = md.replace(/\n---\s*\n+\*Disclaimer for the owner[^\n]*\*\s*$/, "\n"); // owner-facing closing note
  return mdBlocks(md);
}

const doc = (inner) => `    <div class="container doc">\n      <div class="prose">\n${inner}\n      </div>\n    </div>`;

function toc(blocks, skip = []) {
  const hs = blocks.filter((b) => b.t === "h" && b.level === 2 && !skip.includes(b.text));
  return `<nav class="toc" aria-label="Contents">\n<h2 class="eyebrow" style="font-size:.75rem;margin:0 0 .5rem;font-family:var(--font-mono)">On this page</h2>\n<ol>\n${hs.map((h) => `<li><a href="#${slug(h.text)}">${inline(h.text)}</a></li>`).join("\n")}\n</ol>\n</nav>`;
}

// Long-form legal page with TOC; the "short version" section becomes a card.
function legalPage(name) {
  const blocks = loadLegal(name);
  const out = []; let inShort = false; let tocDone = false;
  const closeShort = () => { if (inShort) { out.push("</section>"); inShort = false; } };
  for (const b of blocks) {
    if (b.t === "h" && b.level === 2) {
      closeShort();
      if (!tocDone) { out.push(toc(blocks, ["The short version"])); tocDone = true; }
      if (b.text === "The short version") { out.push('<section class="card short" aria-labelledby="short">'); out.push(blockHtml(b).replace("<h2 ", '<h2 ').replace(`id="${slug(b.text)}"`, 'id="short"')); inShort = true; continue; }
    }
    out.push(blockHtml(b));
  }
  closeShort();
  return doc(out.join("\n"));
}

// Support: intro + email card, each H2 section (except Contact) as a <details> FAQ item.
function supportPage() {
  const blocks = loadLegal("support-faq");
  const out = []; let open = false; let faq = false;
  const close = () => { if (open) { out.push("</div></details>"); open = false; } };
  for (const b of blocks) {
    if (b.t === "h" && b.level === 2) {
      close();
      if (!faq) {
        out.push(`<div class="card emailcard"><p class="eyebrow">Email support</p><p><a href="mailto:${EMAIL}">${EMAIL}</a></p><p class="small muted" style="margin:0">We aim to reply within 24 hours. No guarantee.</p></div>`);
        out.push('<div class="faq" style="margin-inline:0">'); faq = true;
      }
      if (b.text === "Contact") { out.push("</div>"); faq = false; out.push(blockHtml(b)); continue; }
      out.push(`<details class="faq__item" id="${slug(b.text)}" name="faq"><summary>${inline(b.text)}</summary><div class="faq__body">`); open = true; continue;
    }
    out.push(blockHtml(b));
  }
  close(); if (faq) out.push("</div>");
  return doc(out.join("\n"));
}

function licensesPage() {
  const fonts = [["Space Grotesk", "OFL-SpaceGrotesk.txt", "https://github.com/floriankarsten/space-grotesk"], ["JetBrains Mono", "OFL-JetBrainsMono.txt", "https://github.com/JetBrains/JetBrainsMono"]];
  const parts = ["<h1>Licences</h1>", "<p>This website loads no third-party code or services. It uses two open-source fonts, served from this site and licensed under the SIL Open Font License 1.1. Both are free to use, including commercially. The licence texts are reproduced below.</p>"];
  for (const [name, file, src] of fonts) {
    const f = join(root, "site/assets/fonts", file);
    if (!existsSync(f)) continue;
    parts.push(`<h2 id="${slug(name)}">${name}</h2>`, `<p>Source: <a href="${src}">${src}</a></p>`, `<pre>${esc(readFileSync(f, "utf8").replace(/\r/g, "").trim())}</pre>`);
  }
  return doc(parts.join("\n"));
}

function bodyFor(p) {
  switch (p.out) {
    case "index.html": {
      const c = ctaBlocks[CTA_STATE];
      return readFileSync(join(root, "scripts/content/index.html"), "utf8")
        .replaceAll("{{HERO_CTA}}", c.hero).replaceAll("{{CTA_STATE}}", CTA_STATE).replace("{{CTA_BLOCK}}", c.html);
    }
    case "privacy/index.html": return legalPage("privacy");
    case "terms/index.html": return legalPage("terms");
    case "support/index.html": return supportPage();
    case "licenses/index.html": return licensesPage();
    default: return readFileSync(join(root, "scripts/content/404.html"), "utf8");
  }
}

function layout(p, body) {
  const pre = prefixFor(p);
  const home = pre || "./";
  const url = SITE_URL + p.path;
  const ogImg = `${SITE_URL}/assets/img/og-image.png`;
  const ogAlt = "Full Squish. Find your starting tune. Keep every tune you try. Mountain bike suspension tuning on your phone.";
  const ld = !p.ld ? "" : `\n  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: SITE_NAME, operatingSystem: "iOS", applicationCategory: "SportsApplication", description: p.desc, url: SITE_URL + "/" })}</script>`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">${p.out === "404.html" ? `\n  <base href="${SITE_URL}/">` : ""}
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.desc)}">
  <meta name="robots" content="${p.noindex ? "noindex" : "index,follow"}">
  <meta name="theme-color" content="#F5EFE2">
  <meta name="color-scheme" content="light">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="${pre}favicon.ico" sizes="48x48">
  <link rel="icon" type="image/png" sizes="96x96" href="${pre}assets/img/favicon-96.png">
  <link rel="apple-touch-icon" href="${pre}assets/img/apple-touch-icon.png">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(p.desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${ogImg}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(ogAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(p.title)}">
  <meta name="twitter:description" content="${esc(p.desc)}">
  <meta name="twitter:image" content="${ogImg}">
  <link rel="preload" href="${pre}assets/fonts/SpaceGrotesk-latin-var.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${pre}assets/css/tokens.css">
  <link rel="stylesheet" href="${pre}assets/css/base.css">
  <link rel="stylesheet" href="${pre}assets/css/components.css">${ld}
</head>
<body>
  <a class="skip" href="#content">Skip to content</a>
  <header class="header">
    <div class="container nav">
      <a class="brand" href="${home}"><img src="${pre}assets/img/app-icon-512.png" width="36" height="36" alt=""><span>Full Squish<b>.</b></span></a>
      <div class="nav__right">
        <nav aria-label="Main">
          <ul class="nav__links">
            <li><a href="${pre}#how">How it works</a></li>
            <li><a href="${pre}#features">Features</a></li>
            <li><a href="${pre}#faq">FAQ</a></li>
            <li><a href="${pre}support/"${p.nav === "support" ? ' aria-current="page"' : ""}>Support</a></li>
          </ul>
        </nav>
        <a class="btn btn--sm" href="${pre}#get-started">Get the app</a>
      </div>
    </div>
  </header>
  <main id="content">
${body.trimEnd()}
  </main>
  <footer class="footer">
    <div class="container">
      <div class="footer__cols">
        <div>
          <p class="footer__brand"><img src="${pre}assets/img/app-icon-512.png" width="36" height="36" alt=""><span>Full Squish<b>.</b></span></p>
          <p>Suspension tuning, kept on your phone.</p>
          <p>Contact: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
        </div>
        <nav aria-label="Site">
          <h2>Site</h2>
          <ul>
            <li><a href="${home}">Home</a></li>
            <li><a href="${pre}#how">How it works</a></li>
            <li><a href="${pre}#get-started">Get the app</a></li>
            <li><a href="${pre}#faq">FAQ</a></li>
          </ul>
        </nav>
        <nav aria-label="Legal and help">
          <h2>Legal &amp; help</h2>
          <ul>
            <li><a href="${pre}support/"${p.nav === "support" ? ' aria-current="page"' : ""}>Support</a></li>
            <li><a href="${pre}privacy/"${p.nav === "privacy" ? ' aria-current="page"' : ""}>Privacy</a></li>
            <li><a href="${pre}terms/"${p.nav === "terms" ? ' aria-current="page"' : ""}>Terms</a></li>
            <li><a href="${pre}licenses/"${p.nav === "licenses" ? ' aria-current="page"' : ""}>Licences</a></li>
          </ul>
        </nav>
      </div>
      <div class="footer__legal">
        <p>&copy; 2026 James Teeling &middot; Full Squish is made by James Teeling. Site last updated ${LAST_UPDATED}.</p>
        <p>Full Squish is not affiliated with, endorsed or sponsored by Fox, RockShox/SRAM, Öhlins or any other brand named. All names are trademarks of their owners and are used only to identify components.</p>
        <p>Apple, the Apple logo, iPhone and TestFlight are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc., registered in the U.S. and other countries.</p>
      </div>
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

for (const p of pages) write(p.out, layout(p, bodyFor(p)));
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join("\n")}
</urlset>
`);
write(".nojekyll", "");
console.log(`built ${pages.length} pages for ${SITE_URL}`);
