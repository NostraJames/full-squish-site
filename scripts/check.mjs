#!/usr/bin/env node
// Site checker: node built-ins only. Exits 1 on any failure.
// Checks: title/description/lang/viewport/h1, img alt, broken internal links and #anchors,
// and NO third-party loads (src, link href, srcset, CSS url()/@import, iframes, forms, preconnect).
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, resolve, relative, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const siteDir = join(root, "site");
const SITE_URL = (process.env.SITE_URL || "https://nostrajames.github.io/full-squish-site").replace(/\/$/, "");

// Owner-supplied values still pending. Expected placeholders are reported as LAUNCH BLOCKERS: the normal run
// passes with them, `node scripts/check.mjs --launch` exits non-zero while any remain. Anything else in
// [[double brackets]] always fails.
const LAUNCH = process.argv.includes("--launch");
const EXPECTED_PLACEHOLDERS = ["[[TESTFLIGHT_URL]]", "[[RESPONSE_TIME]]", "[[GOVERNING_LAW]]"];
const isExpected = (ph) => EXPECTED_PLACEHOLDERS.includes(ph) || /^\[\[OWNER_DECISION_[A-Z0-9_]+\]\]$/.test(ph);
const blockers = [];
const errors = [];
const notes = [];
const fail = (file, msg) => errors.push(`${relative(root, file)}: ${msg}`);

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(siteDir);
const htmlFiles = files.filter((f) => f.endsWith(".html"));
const cssFiles = files.filter((f) => f.endsWith(".css"));

const isExternal = (u) => /^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(u.trim()) && !/^(?:mailto|tel):/i.test(u);
const isSkippable = (u) => /^(?:mailto:|tel:|data:|javascript:|#)/i.test(u.trim()) || u.trim() === "";

function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([a-zA-Z_:][-\w:.]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? "";
  }
  return out;
}

const idCache = new Map();
function idsOf(file) {
  if (!idCache.has(file)) {
    const html = readFileSync(file, "utf8");
    idCache.set(file, new Set([...html.matchAll(/\sid\s*=\s*["']([^"']+)["']/g)].map((m) => m[1])));
  }
  return idCache.get(file);
}

let baseHref = false; // set per page when it declares <base href="SITE_URL/">
function resolveInternal(fromFile, url) {
  let [pathPart, hash] = url.split("#");
  pathPart = pathPart.split("?")[0];
  let target;
  if (pathPart === "") target = baseHref ? join(siteDir, "index.html") : fromFile; // with <base>, "#x" points at the site root
  else if (baseHref && !pathPart.startsWith("/")) target = resolve(siteDir, pathPart); // <base href> = site root
  else target = resolve(dirname(fromFile), pathPart);
  if (!target.startsWith(siteDir)) return { missing: true, target };
  if (existsSync(target) && statSync(target).isDirectory()) target = join(target, "index.html");
  return { missing: !existsSync(target), target, hash };
}

for (const f of htmlFiles) {
  const html = readFileSync(f, "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const base = html.match(/<base\b[^>]*>/i);
  baseHref = false;
  if (base) {
    if (attrs(base[0]).href !== SITE_URL + "/") fail(f, `<base href> must be ${SITE_URL}/`);
    else baseHref = true;
  }
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1].trim();
  if (!title) fail(f, "missing <title>");
  const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => attrs(m[0]));
  const desc = metaTags.find((a) => a.name === "description");
  if (!desc || !desc.content?.trim()) fail(f, "missing meta description");
  if (!metaTags.some((a) => a.name === "viewport")) fail(f, "missing meta viewport");
  if (!/<html[^>]*\slang=/i.test(html)) fail(f, "missing html lang");
  if (!/<main\b/i.test(html)) fail(f, "missing <main> landmark");
  if ((html.match(/<h1\b/gi) || []).length !== 1) fail(f, "expected exactly one <h1>");
  if (!/rel=["']canonical["']/i.test(html)) fail(f, "missing canonical link");
  // apple-itunes-app (Smart App Banner) is intentionally absent until the app is live on the App Store.
  for (const m of html.matchAll(/<script\b([^>]*)>/gi)) {
    const a = attrs(m[1]);
    if (a.type !== "application/ld+json") fail(f, "executable <script> found (site ships no JS)");
  }
  if (/\sstyle=["'][^"']*url\(/i.test(html)) fail(f, "inline style with url()");
  for (const m of html.matchAll(/\sonclick|\sonload|\sonerror/gi)) fail(f, "inline event handler " + m[0].trim());

  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!("alt" in attrs(m[0]))) fail(f, `<img> missing alt: ${m[0].slice(0, 80)}`);
  }

  // Anything that makes the browser load a resource: must be same-origin.
  const loaders = [];
  for (const m of html.matchAll(/<(img|script|iframe|embed|source|video|audio|track|input|object)\b[^>]*>/gi)) {
    const a = attrs(m[0]);
    for (const k of ["src", "data"]) if (a[k]) loaders.push(a[k]);
    if (a.srcset) a.srcset.split(",").forEach((s) => loaders.push(s.trim().split(/\s+/)[0]));
  }
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const a = attrs(m[0]);
    const rel = (a.rel || "").toLowerCase();
    if (rel.includes("canonical") || rel.includes("alternate") || rel.includes("sitemap")) continue; // not loaded
    if (/preconnect|dns-prefetch|prefetch/.test(rel) && a.href) loaders.push(a.href);
    else if (a.href) loaders.push(a.href);
  }
  for (const m of html.matchAll(/<form\b[^>]*>/gi)) { const a = attrs(m[0]); if (a.action) loaders.push(a.action); }
  for (const m of html.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)|@import\s+["']([^"']+)["']/gi)) loaders.push(m[1] || m[2]); // inline styles
  for (const u of loaders) if (isExternal(u)) fail(f, `third-party resource loaded: ${u}`);

  // Internal links and resources
  const refs = [];
  for (const m of html.matchAll(/<a\b[^>]*>/gi)) { const a = attrs(m[0]); if (a.href) refs.push(a.href); }
  refs.push(...loaders);
  for (const u of new Set(refs)) {
    if (isSkippable(u) && !u.startsWith("#")) continue;
    if (u === "[[TESTFLIGHT_URL]]") continue; // expected placeholder, reported below
    if (/^\/(?!\/)/.test(u.trim())) { fail(f, `root-absolute link breaks under the project path: ${u}`); continue; }
    if (isExternal(u)) continue; // plain <a> to another site is navigation, not a load
    const r = resolveInternal(f, u);
    if (r.missing) { fail(f, `broken internal link: ${u}`); continue; }
    if (r.hash && r.target.endsWith(".html") && !idsOf(r.target).has(r.hash)) fail(f, `missing anchor #${r.hash} in ${relative(siteDir, r.target)}`);
  }
  const phs = [...new Set(html.match(/\[\[[^\]]*\]\]/g) || [])];
  for (const ph of phs) {
    if (isExpected(ph)) blockers.push(`${relative(root, f)}: ${ph}`);
    else fail(f, `unexpected placeholder ${ph}`);
  }
  if (/\[Confirm/i.test(html)) fail(f, "draft '[Confirm ...]' note leaked into the page");
  if (/<!--\s*(DRAFT|DEV-PLACEHOLDER)/i.test(readFileSync(f, "utf8"))) fail(f, "draft/dev comment in published HTML");
}

for (const f of cssFiles) {
  const css = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  for (const m of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)|@import\s+(?:url\()?["']([^"']+)["']/gi)) {
    const u = m[1] || m[2];
    if (isExternal(u)) fail(f, `third-party resource in CSS: ${u}`);
    else if (/^\/(?!\/)/.test(u)) fail(f, `root-absolute url() in CSS: ${u}`);
    else if (!/^data:/i.test(u) && resolveInternal(f, u).missing) fail(f, `broken CSS url(): ${u}`);
  }
}

for (const req of ["robots.txt", "sitemap.xml", ".nojekyll", "404.html", "index.html", "favicon.ico"]) {
  if (!existsSync(join(siteDir, req))) fail(join(siteDir, req), "required file missing");
}

console.log(`checked ${htmlFiles.length} html, ${cssFiles.length} css files`);
notes.forEach((n) => console.log("note: " + n));
if (blockers.length) console.log(`LAUNCH BLOCKERS (${blockers.length}, owner to resolve):\n` + blockers.map((b) => "  - " + b).join("\n"));
if (LAUNCH && blockers.length) errors.push(`launch blocked by ${blockers.length} unresolved placeholder(s)`);
if (errors.length) { console.error(errors.map((e) => "FAIL " + e).join("\n")); process.exit(1); }
console.log("OK");
