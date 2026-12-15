# Full Squish website

Marketing, support and legal pages for the Full Squish iOS app (mountain bike suspension tuning).
Static site, no trackers, no cookies, no analytics: the site follows the same promise as the app.

## Pages
- `/` landing page
- `/privacy/` privacy policy (App Store requirement)
- `/support/` support and FAQ (App Store requirement)
- `/terms/` terms of use

## Develop
Static HTML/CSS in `site/`. Open `site/index.html`, or serve it:

```
python3 -m http.server 8080 --directory site
```

Pages are generated: edit the body fragments in `scripts/content/*.html` (or `scripts/build.mjs` for the shared
header, footer and meta tags), then run:

```
node scripts/build.mjs    # writes site/**/*.html, robots.txt, sitemap.xml
node scripts/check.mjs    # titles, descriptions, alt text, broken links, NO third-party loads
```

Both use only Node built-ins (no npm install). Set `SITE_URL=https://yourdomain` before building once a custom
domain exists; it drives canonical URLs, Open Graph tags and the sitemap.

## Placeholders
The owner fills these in (search `scripts/content` and `scripts/build.mjs`); they show highlighted until then:
`[[SUPPORT_EMAIL]]`, `[[DEVELOPER_NAME]]`, `[[LAST_UPDATED]]`. `check.mjs` lists any still present.

## Assets
Self-hosted, no CDNs: Space Grotesk and JetBrains Mono (SIL OFL 1.1; licences in `site/assets/fonts/`), icons
derived from the app icon. The checker fails the build if any page or stylesheet loads a third-party resource.

## Deploy
GitHub Pages via `.github/workflows/pages.yml`: on push to `main` it rebuilds, runs the checks, and publishes
`site/`. In the repo settings set Pages source to "GitHub Actions".

## Docs
- `docs/REQUIREMENTS.md`: what Apple (and Google Play later) require on the website and in the listing.
- `docs/DESIGN.md`: landing page and onboarding design brief (tokens, components, copy, accessibility, SEO).
- `docs/legal/`: drafts of the privacy policy, terms, support FAQ and App Store Connect answers (drafting aids, not legal advice; lawyer review recommended).
