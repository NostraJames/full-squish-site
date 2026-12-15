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

## Deploy
GitHub Pages from the `main` branch via `.github/workflows/pages.yml`.

## Docs
- `docs/REQUIREMENTS.md`: what Apple (and Google Play later) require on the website and in the listing.
- `docs/legal/`: drafts of the privacy policy, terms, support FAQ and App Store Connect answers (drafting aids, not legal advice; lawyer review recommended).
