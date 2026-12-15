# Full Squish website: design brief

Status: design brief for the builder. Nothing here is implemented yet.
Owner-supplied values (decided 2026-12-15), used directly in copy:
- Support email: `mtb.fullsquish@gmail.com` (dedicated, public support address)
- Developer / seller name: `James Teeling`
- Site URL: `https://nostrajames.github.io/full-squish-site/` (GitHub Pages project site, no custom domain)
Still placeholders for the owner: `[[LAST_UPDATED]]`, `[[TESTFLIGHT_URL]]`, `[[MIN_IOS]]`, `[[RESPONSE_TIME]]`.
No other personal details (no personal email, address, phone) anywhere on the site.

**URL rule (project site).** The site is served under `/full-squish-site/`, so root-relative links (`/privacy/`) would break.
All internal links, images, CSS and fonts must be **relative**: from `/` use `privacy/`, `assets/img/...`; from `/privacy/` use `../`
(e.g. `../assets/css/site.css`, `../support/`). Every page except `404.html` lives in a directory with `index.html`, so use a trailing slash
for directory links. `404.html` is served at unpredictable depths on GitHub Pages, so it alone uses absolute URLs with the full site
prefix `/full-squish-site/` for CSS, images and links. Where this brief writes `/privacy/` etc. it names the page, not the href.

## 1. Goals and audience

**Audience.** Mountain bikers who set up their own suspension: they own a shock pump, know roughly what "sag" is, and have
at least once turned a dial and wondered what it did. Not racers with a team mechanic, not total beginners. They arrive from
a friend, a forum post, or a TestFlight link. They are on a phone about 70% of the time, often in a garage or car park.

**Goals, in order.**
1. A visitor understands in 5 seconds what the app is: *a notebook and starting-point finder for your suspension tune*.
2. They believe the privacy promise (no account, no tracking) because the site itself has none.
3. They get the app (TestFlight now, App Store later) with one clear tap.
4. They know what the first 5 minutes look like, so they do not bounce at setup.
5. Support, Privacy and Terms are one tap away (App Store requirement).

**Tone.** A mate who knows suspension. Short sentences, concrete numbers, mild humour allowed (the app says "Yo, rider.").
No hype, no "revolutionary", no "AI-powered tuning". Never promise a result ("perfect setup"). We give *starting points*
and a *place to keep your tune*.

**Vocabulary (vetted).** Use: *tune* (a saved setup; never "vibe" on the site), *sag*, *clicks*, *compression* (HSC high-speed,
LSC low-speed), *rebound*, *air spring*, *spacers* (air volume spacers), *coil spring / spring rate*, *fork*, *shock*, *travel*,
*psi / bar*. "Clicks" = detent positions counted from closed. Do not say "damping ratio", "optimal", "perfect", "dialled in for you".
Note: the current capture `02-vibes.png` still says "Pick a vibe". The app copy is changing to "tune"; do not publish that image (see 8).

## 2. Truth rules for copy (every claim checked against the project context)

| Claim we may make | Basis |
|---|---|
| Local-only: bikes, tunes, rides, name/weight/units live in SQLite on the device | context |
| No account, no backend, no analytics, no ads, no tracking | context |
| Only data leaving the phone: JSON export you start yourself; Wrench chats if you turn Wrench on | context |
| "Reset all data" button | context |
| Factory baselines come from manufacturers' published manuals; about half of the 78 forks/shocks in the library have one (40 of 78 at time of writing) | context. Number goes stale: say "about half" in prose, exact count only in the FAQ with the owner updating it |
| Forks/shocks with no baseline start mid-range of their click ranges, and the app says so | context |
| Coil support: you pick the spring rate, the app gives no spring recommendation | context |
| Units: psi/bar, lb/kg, mi/km | context |
| Wrench is optional; you bring your own Anthropic API key; key is in the device secure keychain; chats go from your phone straight to Anthropic under your account; the prompt can include bike, tune, ride context | context |

Do NOT claim: works on Android/web (later, maybe), "free" (owner decision, see open decisions), "offline" without owner check
(very likely true apart from Wrench, but unverified), accuracy of starting points, any rider count, ratings, press, or reviews.
No testimonials. No fabricated numbers. The app reports starting points and keeps notes; it does not "learn" from you.

## 3. Page structure (`/`)

Single scrolling page, mobile-first, 8 sections plus footer. Nav anchors: *How it works, Features, Get the app, FAQ*, then
Support. Top-level order:

1. Header / nav
2. Hero
3. How it works (3 steps)
4. Feature highlights (6 cards)
5. Screens strip (real app captures)
6. Privacy promise strip (ink band)
7. Wrench (carbon band)
8. Get started / onboarding (`#get-started`)
9. FAQ teaser (`<details>`, 5 items, link to `/support/`)
10. Footer

Separate pages: `/privacy/`, `/support/`, `/terms/`, `404.html` (see 6.6). Onboarding is a section on `/`, not a separate page, but
`/#get-started` is the canonical deep link for TestFlight/App Store emails and QR codes.

### 3.1 Header / nav
- Left: icon (app-icon-512.png at 36px, radius 10) + wordmark "Full Squish" (Space Grotesk 700) with sun-orange full stop: `Full Squish.`
- Right (>=768px): text links How it works · Features · FAQ · Support, then a small primary button "Get the app" -> `#get-started`.
- Mobile (<768px): wordmark + "Get the app" button only. No hamburger, no JS. Section links are skipped on mobile; the page is short enough to scroll. Footer carries the full link list.
- Sticky? No. Static header; fewer overlay problems with iOS Safari.
- Skip link first in DOM: "Skip to content".

### 3.2 Hero
- Eyebrow (mono, uppercase): `SUSPENSION TUNING, KEPT ON YOUR PHONE`
- H1: **Find your starting tune. Keep every tune you try.**
- Sub (max 2 lines): "Full Squish gives you a sensible starting point for sag, air pressure and clicks on your fork and shock, then keeps a log of what you changed and how the ride felt. No account. Nothing leaves your phone."
- Primary CTA: state-driven button (see 4.1), default "Get it on TestFlight". Secondary text link: "How it works ↓".
- Under CTA, small muted line: "iPhone only for now. Android and web may come later."
- Trust chips row (3, mono, small): `NO ACCOUNT` · `NO TRACKING` · `DATA STAYS ON YOUR PHONE`
- Visual: two phone captures (`app-fork-detail`, `app-quiver`), the first upright, the second behind/right, rotated +3deg, both with
  sticker shadow and 2px ink border, radius 28px (phone-like). Decorative sun-orange blob optional (CSS only).
  Mobile: one capture only (fork-detail), centred below the CTA. Alt text in 7.
- Hero background: `--bg` cream with the same faint wavy contour lines as the app icon/captures, as an inline SVG data URI or a small
  self-hosted SVG at 6% ink opacity (optional, decorative, `aria-hidden`).

### 3.3 How it works (3 steps)
H2: **Three steps, then go ride.**
Each step: big mono numeral `01` in a sticker tag (sun / purple / forest), H3, 1-2 sentences, and a small capture crop (optional on mobile).

1. **Add your bike.** Search your fork and shock. We fill in travel and click ranges, and the factory baseline when we have one. Pick coil or air for the shock.
2. **Set your starting tune.** Enter your weight and pick a sag target. You get a starting air pressure (or, for coil, you pick your spring rate), and starting clicks. Save it as a tune and give it a name like "Wet roots".
3. **Ride, then log it.** After the ride, tap how it felt, add a note, and tag what you want to try next (like "+1 HSC" or "+5 psi fork"). Tags are saved with the ride; they are not applied until you change the tune.

Footnote under steps (small, muted): "Starting points are a place to begin, not a verdict. Your trails and your body decide the rest."

### 3.4 Feature highlights
H2: **What's inside.** Sub: "Small app, honest about what it knows."
Six cards (2 cols tablet, 3 cols desktop, 1 col mobile). Each: coloured top stripe (as the app's bike cards), icon-free (use the stripe + mono label), H3, 2-3 lines.

1. **The Quiver** (sun) — "Keep every bike in one place, each with its fork, shock and saved tunes. Swap between tunes in a tap." (capture `quiver`)
2. **Factory baselines, sourced** (teal) — "For about half the forks and shocks in our library we have the manufacturer's published baseline from their manual. We show you where it comes from." (Owner to check: "We show you where it comes from" is only allowed if the app shows the source; otherwise cut that sentence.)
3. **No baseline? We say so.** (muted/ink border) — "When there is no published baseline, the app starts you mid-range on every click adjuster and tells you it is a guess. Then you tune from there." (copy must read as a strength, not an apology)
4. **Coil or air** (purple) — "Running a coil shock? You pick your spring rate, and the app does not tell you what to buy. Sag, clicks and notes work the same."
5. **Your units** (forest) — "psi or bar. lb or kg. miles or km. Change it any time."
6. **Ride log** (sun) — "Log how the ride felt, add notes, and tag tweaks to try next. See your last 30 days at a glance." (capture `ride-log`)

Wrench and privacy get their own bands below, not cards.

### 3.5 Screens strip
H2: **Real screens, fake bikes.** Sub: "Demo data. Your bikes are yours." (Honest, and explains the fictional "Cedar Works" brand in the captures.)
Horizontally scrolling snap row on mobile (`scroll-snap-type: x mandatory`, no JS), 4-up grid on desktop. Order: Quiver, Find your fork, Fork detail, Log a ride, Ride log.
Each in a `<figure>` with a one-line caption (mono, small): "The Quiver", "Find your fork", "Air pressure, sag and clicks", "After the ride", "The Log". Respect `prefers-reduced-motion` (no smooth scroll).

### 3.6 Privacy promise strip
Ink (`--ink`) full-width band, cream text, sun-orange accent. H2 (cream): **Your garage stays in your garage.**
Four ticks in mono-labelled columns (2x2 on mobile, 4 across on desktop):
- `NO ACCOUNT` "There is nothing to sign up for."
- `NO BACKEND` "We run no server for your data."
- `NO TRACKING` "No analytics, no ads, no cookies. This website has none either."
- `YOURS TO TAKE` "Export everything as JSON, or wipe it with Reset all data."
Link: "Read the privacy policy →" (`/privacy/`).
Fine print (small): "Bikes, tunes, rides, your name, weight and units are stored in a database on your phone. If you turn on Wrench, see below for what is sent."

### 3.7 Wrench (AI coach)
Carbon band (`--carbon` bg, `--carbon-text`), sun-orange borders per the app's Wrench sheet. Eyebrow `OPTIONAL`. H2: **Wrench: ask a coach, with your own key.**
Body: "Wrench is an optional chat coach inside the app. It is off until you add your own Anthropic API key. The key is kept in your iPhone's secure keychain and never sent to us. Chats go straight from your phone to Anthropic, under your account and your usage costs. If you want it to, the prompt can include your bike, current tune and recent rides so the answers fit your setup."
Three small bullets:
- "You bring the key, you pay Anthropic directly for what you use."
- "Nothing goes through us. We cannot see your chats or your key."
- "Skip it and the rest of the app works the same."
Caption (small, `--carbon-sub`): "Wrench is an AI. It can be wrong. Check anything that matters, and never trust it over your manufacturer's manual." Visual: a `W` roundel (CSS: ink circle with a conic purple/teal/sun ring, as in capture 02) with text "W", `aria-hidden`.
Do NOT show a fake chat transcript. No Wrench screenshot exists in the approved set.

### 3.8 FAQ teaser
H2: **Quick answers.** Five `<details>` items (see 5.5 for markup), then "More on the support page →" (`/support/`).
1. **Is it free?** "[[OWNER: pricing]]" — placeholder until the owner decides. Suggested fallback: remove this question rather than guess.
2. **Does it need an account or internet?** "No account, ever. Your data is on your phone. Only Wrench needs an internet connection." (owner to confirm offline.)
3. **Where does the starting data come from?** "Forks and shocks come with travel and click ranges. About half also have a factory baseline taken from the manufacturer's published manual. Where there is none, we start you mid-range and say so."
4. **Can I move my data?** "You can export everything as a JSON file, and Reset all data wipes the app. There is no cloud copy, so if you lose the phone without a backup of your own, the data goes with it." (Honesty; there is no iCloud sync claimed. Owner to confirm that iOS device backups are not excluded; say nothing about iCloud backup in copy.)
5. **Is my fork or shock missing?** "Tell us at mtb.fullsquish@gmail.com with the brand, model, year and travel. If you can, include a link to the manual page."

### 3.9 Footer
Ink background, cream text. Three columns on desktop, stacked on mobile.
- Col 1: icon + `Full Squish.` + one line "Suspension tuning, kept on your phone."
- Col 2 "Site": Home · How it works · Get the app · FAQ
- Col 3 "Legal & help": **Support** · **Privacy** · **Terms** (`/support/`, `/privacy/`, `/terms/`)
- Bottom row (mono, small): `© 2026 James Teeling` and a separate "Site last updated [[LAST_UPDATED]]". "Not affiliated with RockShox, Fox, Öhlins or any suspension maker. Brand names belong to their owners." (Needed: library lists manufacturer names and one capture shows a RockShox model.)
- "Apple, the Apple logo, App Store and TestFlight are trademarks of Apple Inc." in the same small line.
- Contact: `mtb.fullsquish@gmail.com` as a `mailto:` link, with the address visible as text (not only behind an icon). It is a dedicated public address, so scraping is accepted. Seller line for Apple/legal consistency: "Full Squish is made by James Teeling." (no postal address or phone; if Apple or the legal pages require one, that is the legal workstream's call).

## 4. Get started / onboarding (`#get-started`)

Section on the landing page, cream card with sticker shadow on a `--bg-2` band. Two parts: **where to get it** (state-driven CTA) and **what to expect** (first-run steps).

### 4.1 CTA states
One section, one active state at a time, chosen by the builder via a single `data-state` attribute on `#get-started` (static HTML; the owner edits one attribute and the visible block changes via CSS `[data-state=...]` rules, no JS).

| State | When | Primary control | Supporting copy |
|---|---|---|---|
| `testflight` (default) | Public TestFlight link exists | Button **"Join the TestFlight beta"** -> `[[TESTFLIGHT_URL]]` | "Free to join. You need an iPhone on iOS [[MIN_IOS]] or later and the TestFlight app from Apple. Beta builds may have rough edges, and tunes you save are on that phone only." |
| `testflight-invite` | TestFlight is invite-only | Button (secondary style, disabled-looking but a real link) **"Ask for a beta invite"** -> `mailto:mtb.fullsquish@gmail.com?subject=Full%20Squish%20beta` | "Send us the email you use for your Apple ID and we will add you." (This does mean we receive an email; say so: "We use it only to send the invite." Owner to confirm.) |
| `appstore` | Live on App Store | Official Apple **Download on the App Store** badge -> `[[APPSTORE_URL]]` (app id 6773829015 -> `https://apps.apple.com/app/id6773829015`, builder may use it once the app is live) | "iPhone. Requires iOS [[MIN_IOS]] or later." |
| `soon` | No public build yet | Non-link **"Coming to iPhone"** pill plus a mailto: **"Tell me when it's out"** (no email form, no third-party list) | "No sign-up form here, because we do not run a mailing list. Email mtb.fullsquish@gmail.com if you want a nudge." |

In `testflight` state, show the App Store badge placeholder muted below with caption "App Store: coming later" (see 4.4).
Android/web: one muted line, "Android and web are possible later. No dates."

### 4.2 What to expect (short list, before download)
H3: **What you get on day one**
- "A free-to-try beta" **(owner to confirm "free")**; keep as "A beta, so expect rough edges. Tell us what breaks."
- "Everything stays on the phone. Delete the app and the data goes with it."
- "It does not ask you to sign up. The first screen asks for your name (or nickname), weight and units."
  (Context says rider name/weight/units are stored; confirm that name is asked in onboarding. Reference file `sendit-onboarding.jsx` is a prototype with a 3-step intro; the shipped flow may differ. **Owner to verify first-run order before copy is final.**)
- "Installing from TestFlight: tap the link on your iPhone, install TestFlight if asked, then tap Install."

### 4.3 First-run steps (5, numbered, each with a one-line "why")
H3: **Your first five minutes**
1. **Tell it who is riding.** Name, weight (lb or kg), and your units. *Why: weight drives your starting air pressure.* 
2. **Add a bike.** Give it a name and, optionally, the make and year.
3. **Find your fork and shock.** Type the model. Pick your travel. *Why: sets click ranges, and loads the factory baseline if we have one.* Coil shock? Pick your spring rate yourself.
4. **Pick a sag target.** Most riders start around 20-25% on the fork and 25-30% on the shock; the app starts you from sensible defaults and you can change them. *(Numbers are a starting convention; captures show 20% fork / 30% shock. Keep "most riders start around" wording; do not state as rules.)*
5. **Save your first tune and go ride.** Name it. After the ride, log how it felt and what you would try next.
Closing line: "Not sure about a number? That is fine. Start mid-range and change one thing at a time."

Layout: vertical stepper (numbered mono circles joined by a 2px ink line) on mobile; 5-column horizontal row at >=1024px with the first three steps showing small captures (`find-fork`, `fork-detail`, `quiver`).

### 4.4 App Store badge placement rule (official only)
- **Only** Apple's official "Download on the App Store" badge, downloaded by the owner from Apple's marketing resources (https://developer.apple.com/app-store/marketing/guidelines/). Do not redraw, recolour, restyle, animate, add a shadow to, or re-typeset it. Do not generate an "App Store"-lookalike button in CSS.
- Until the app is live: render a **labelled placeholder**, a dashed 2px `--muted-text` border box, height 52px, min-width 156px, same radius as Apple's badge (~8px), text `App Store badge here (official Apple asset, add when live)` in mono 11px. It must not be a link and must be `aria-hidden="true"` or visually-hidden-labelled "App Store: coming soon". Never ship the placeholder text visible to the public: wrap it in `<!-- DEV-PLACEHOLDER -->` and hide it with `[hidden]` in the `testflight`/`soon` states.
- Placement: in the `appstore` state it is the primary CTA, left-aligned under the hero sub-copy and again in `#get-started`; never smaller than 40px tall (Apple's minimum), clear space around it of at least 1/4 of its height, never next to a competing badge of larger size. Same height as any Google Play badge later.
- TestFlight uses a plain site button (Apple does not supply a TestFlight badge). Do not use the TestFlight app icon as our CTA artwork.
- Always `alt="Download on the App Store"`, link target `https://apps.apple.com/app/id6773829015` (once live).
- Use the badge in the user's language variant; English only for now.

## 5. Design system

### 5.1 Tokens (copy verbatim into `site/assets/css/tokens.css`)

Mapped from `expo-stub/src/theme/tokens.ts`. Three **web-only additions** exist because the raw app colours fail WCAG AA as *text* on cream (see 5.7):
`--muted-text`, `--sun-text`, `--teal-text`.

```css
:root {
  /* Surfaces */
  --bg:        #F5EFE2;   /* page, warm cream */
  --bg-2:      #EFE7D5;   /* alternate bands, chips */
  --card:      #FFFEFA;   /* cards, inputs */
  --cream:     #FFF8E8;   /* text on ink */

  /* Ink */
  --ink:       #1A1410;   /* text, borders */
  --ink-2:     #3C3329;   /* secondary text */
  --hairline:  rgba(26, 20, 16, 0.10);

  /* Muted. --muted / --muted-2 are DECORATION ONLY (borders, icons, large text). */
  --muted:      #84746A;
  --muted-2:    #A8988A;
  --muted-text: #6B5D52;  /* web-only: AA body text on --bg (5.53:1) and --card (6.28:1) */

  /* Accents */
  --sun:        #FF6B35;  /* fills, stripes, big display accents. Text on it is --ink */
  --sun-soft:   rgba(255, 107, 53, 0.12);
  --sun-text:   #B8431A;  /* web-only: orange used as small text/links on cream (4.75:1 on --bg) */
  --purple:     #5B23E0;
  --teal:       #1AB0C8;  /* fills only; text on it is --ink */
  --teal-text:  #0E7490;  /* web-only: teal as text on cream (4.68:1) */
  --forest:     #1F6B4C;
  --danger:     #E11D48;  /* error/large text only on cream (4.10:1). Use --danger-text for small */
  --danger-text:#BE123C;  /* 5.49:1 on --bg */

  /* Wrench / carbon band */
  --carbon:        #15110D;
  --carbon-text:   #F6F0E3;
  --carbon-sub:    rgba(246, 240, 227, 0.72); /* app uses .50, raised to pass AA on carbon */
  --carbon-border: rgba(255, 107, 53, 0.30);

  /* On dark */
  --on-dark:        #fff;
  --on-dark-muted:  rgba(255, 255, 255, 0.72); /* app .60, raised for AA */
  --on-dark-hair:   rgba(255, 255, 255, 0.15);

  /* Type */
  --font-display: "Space Grotesk", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --font-body:    "Space Grotesk", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --font-mono:    "JetBrains Mono", "SF Mono", ui-monospace, Menlo, monospace;

  /* Type scale: fluid, mobile -> desktop. Source sizes from tokens.ts (hero 56, h1 38, h2 30, h3 22, body 14). Web body is larger (16). */
  --fs-hero: clamp(2.5rem, 1.6rem + 4.5vw, 4.5rem);   /* 40 -> 72 */
  --fs-h1:   clamp(2.25rem, 1.7rem + 2.75vw, 3.5rem); /* 36 -> 56 */
  --fs-h2:   clamp(1.75rem, 1.4rem + 1.75vw, 2.5rem); /* 28 -> 40 */
  --fs-h3:   clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem); /* 20 -> 24 */
  --fs-body: 1.0625rem;  /* 17px */
  --fs-sm:   0.875rem;   /* 14px */
  --fs-eyebrow: 0.75rem; /* 12px mono, uppercase, +0.08em */
  --lh-tight: 1.05; --lh-head: 1.15; --lh-body: 1.55;
  --ls-hero: -0.04em; --ls-h1: -0.035em; --ls-h2: -0.03em; --ls-h3: -0.02em;

  /* Spacing, 4px base */
  --s-1: 4px;  --s-2: 8px;  --s-3: 12px; --s-4: 16px; --s-5: 20px;
  --s-6: 24px; --s-8: 32px; --s-10: 40px; --s-12: 48px; --s-16: 64px;
  --s-20: 80px; --s-24: 96px;
  --section-y: clamp(3rem, 2rem + 5vw, 6rem);
  --gutter: clamp(1rem, 0.5rem + 2.5vw, 2rem);
  --measure: 62ch;
  --container: 1120px;

  /* Radius */
  --r-sm: 6px; --r-md: 10px; --r-lg: 14px; --r-xl: 18px; --r-2xl: 28px; --r-pill: 999px;

  /* Sticker shadows: hard offset, no blur. App values are black at 6-10% alpha; web uses ink for a bolder print look. */
  --shadow-soft:   2px 2px 0 rgba(26, 20, 16, 0.14);
  --shadow-card:   3px 3px 0 rgba(26, 20, 16, 0.16);
  --shadow-lifted: 5px 6px 0 rgba(26, 20, 16, 0.18);
  --shadow-sticker: 4px 4px 0 var(--ink);          /* buttons, tags, hero phone frames */

  /* Borders */
  --bw: 2px;

  /* Motion */
  --ease: cubic-bezier(0.2, 0.7, 0.3, 1);
  --t-fast: 150ms; --t: 250ms;

  /* Focus */
  --focus: 0 0 0 3px var(--bg), 0 0 0 6px var(--purple);
}
```

Breakpoints (min-width, mobile-first): `--bp-sm 480px`, `--bp-md 768px`, `--bp-lg 1024px`, `--bp-xl 1280px`. CSS custom properties cannot be used in media queries; hard-code the values.
Container: `max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter)`.

**Fonts.** Self-host, no Google Fonts CDN. Space Grotesk (variable, wght 400-700) and JetBrains Mono (400, 700), both SIL OFL 1.1: include the licence files in `site/assets/fonts/`. WOFF2 only, subset to Latin plus `→ ↓ · % ×` and punctuation. `@font-face` with `font-display: swap`, and `<link rel="preload" as="font" type="font/woff2" crossorigin>` for the Space Grotesk variable file only. The fonts are not in the app repo's assets folder (only icons), so the builder must fetch them from the official sources and verify the licence.

### 5.2 Layout & responsive behaviour (mobile-first)

| Section | < 480 | 480-767 | 768-1023 | >= 1024 |
|---|---|---|---|---|
| Header | logo + button | same | logo, 4 links, button | same, larger gaps |
| Hero | stacked: text, CTA, 1 phone | same, phone larger | text left / phones right (6/6) | 7/5 columns, 2 phones overlapped |
| Steps | 1 col, stacked | 1 col | 3 cols | 3 cols, numerals above |
| Features | 1 col | 1 col | 2 cols | 3 cols |
| Screens | snap scroller, 78% width cards | snap scroller 45% | 4 up, scroll if 5 | 5 up |
| Privacy strip | 1 col list | 2x2 | 4 across | 4 across |
| Wrench | stacked | stacked | text + roundel side by side | same |
| Get started | CTA card, vertical stepper | same | CTA left / expect right | CTA + 5-col horizontal steps below |
| FAQ | full width | full width | measure 720px centred | same |
| Footer | stacked | 2 cols | 3 cols | 3 cols |

Rules: no horizontal page scroll at 320px; min tap target 44x44px; body text never below 16px; line length <= 66ch; section vertical rhythm `var(--section-y)`; alternate `--bg` / `--bg-2` bands, with ink and carbon bands as the only dark moments (privacy, Wrench, footer).

Sticker rotation: tags and phone frames may tilt +-1 to +-3deg via `transform: rotate()` (as in the app). Never rotate body text. Tilt is removed under `prefers-reduced-motion` only if animated; static tilt is fine.

### 5.3 Components

**Button** (`.btn`)
- Base: `min-height: 52px; padding: 0 var(--s-6); border-radius: var(--r-pill); font: 700 1.0625rem var(--font-display); border: var(--bw) solid var(--ink); box-shadow: var(--shadow-sticker); transition: transform var(--t-fast) var(--ease), box-shadow var(--t-fast) var(--ease);`
- Primary: `background: var(--sun); color: var(--ink)`. **Never white text on sun (2.84:1, fails).** Ink on sun is 6.43:1.
- Secondary: `background: var(--card); color: var(--ink)`.
- Purple (rare, e.g. "Log a ride" style): `background: var(--purple); color: #fff` (7.6:1).
- Hover: `transform: translate(-1px, -1px); box-shadow: 5px 5px 0 var(--ink)`. Active: `transform: translate(3px, 3px); box-shadow: 1px 1px 0 var(--ink)`.
- Disabled-looking state is a visual style only (`.btn--muted`: `--bg-2` fill, `--muted-text` text, dashed border, no shadow); still a real link.
- Arrows `→` appended in copy for forward CTAs, as in the app ("Use this fork →").
- On ink/carbon bands: border and shadow flip to `--cream` / `--sun`.

**Tag / sticker** (`.tag`): inline-block, mono 700, uppercase, `font-size: 0.75rem`, `letter-spacing: .08em`, padding `6px 12px`, radius `--r-sm`, rotate(-2deg), colours sun (ink text), ink (cream text), purple (#fff), forest (#fff), teal (ink text). Used for step numerals and hero chips. Not interactive.

**Card** (`.card`): `background: var(--card); border: var(--bw) solid var(--ink); border-radius: var(--r-xl); padding: var(--s-6); box-shadow: var(--shadow-card);` plus optional 8px top stripe in an accent (`.card--sun/purple/forest/teal` via `border-top: 8px solid`, clipped by radius), as on the app's bike cards. Hover (only for cards that are links): lift to `--shadow-lifted` and `translate(-1px,-2px)`. Static cards do not hover-animate.

**Chip** (`.chip`): `background: var(--bg-2); border: 1px solid var(--hairline); border-radius: var(--r-md); font: 700 .8125rem var(--font-mono); padding: 4px 10px;` with a 6px accent dot before the label (sun for compression, teal for rebound), echoing the app's `HSC 3` chips. Used for the hero trust chips.

**Nav** (`.nav`): flex, space-between, `padding-block: var(--s-4)`. Links: `font-weight: 500; color: var(--ink); text-decoration: none;` underline (3px sun, `text-underline-offset: 6px`) on hover and for `aria-current`. Skip link visible on focus.

**Footer** (`.footer`): `background: var(--ink); color: var(--cream)`; links `color: var(--cream)` underlined on hover; link list headings in mono eyebrow style `--on-dark-muted`. Support / Privacy / Terms must be visible without scrolling horizontally on any width.

**Band** (`.band--ink`, `.band--carbon`): full-bleed dark sections; inner `.container`. Headings cream; accent highlights in `--sun` (large text only on dark: sun on ink is 6.43:1, fine at any size).

**FAQ accordion, no JS** (`<details>`):
```html
<div class="faq">
  <details class="faq__item">
    <summary>Does it need an account or internet?</summary>
    <div class="faq__body"><p>No account, ever. …</p></div>
  </details>
  <!-- repeat -->
</div>
```
```css
.faq__item { background: var(--card); border: var(--bw) solid var(--ink); border-radius: var(--r-lg); box-shadow: var(--shadow-soft); margin-block: var(--s-3); }
.faq__item summary { list-style: none; cursor: pointer; padding: var(--s-4) var(--s-5); min-height: 44px; font: 700 1.0625rem var(--font-display); display: flex; justify-content: space-between; gap: var(--s-4); }
.faq__item summary::-webkit-details-marker { display: none; }
.faq__item summary::after { content: "+"; font: 700 1.5rem var(--font-mono); color: var(--sun-text); }
.faq__item[open] summary::after { content: "–"; }
.faq__body { padding: 0 var(--s-5) var(--s-5); color: var(--ink-2); max-width: var(--measure); }
```
Native `<details>` is keyboard operable (Enter/Space) and announced by screen readers. Do not animate height. All answers present in DOM (also helps no-JS crawlers). Optionally `name="faq"` on each `<details>` for exclusive-open (supported in current browsers; harmless where not).

**Figure / phone frame** (`.phone`): `border: var(--bw) solid var(--ink); border-radius: var(--r-2xl); box-shadow: var(--shadow-sticker); overflow: hidden; background: var(--card);` containing `<img>` with `width/height` attributes (aspect 1320:2868 = 0.4603) to prevent layout shift. No fake device chrome, no notch.

**Stepper** (`.steps`): ordered list `<ol>`, `counter-reset`, mono numeral in a 40px ink circle with cream text; connecting 2px vertical line `--ink` at 25% opacity.

### 5.4 Imagery rules
- `<picture>` not needed: all WebP, with `srcset="…-640.webp 640w, …-1280.webp 1280w"` and `sizes` per layout (hero phone: `(min-width:1024px) 280px, 70vw`). Always `width="640" height="1391"` (aspect-correct, see 6.1), `loading="lazy"` except the hero image (`fetchpriority="high"`, no lazy), `decoding="async"`.
- App icon (`app-icon-512.png`) for logo and OG; `apple-touch-icon.png` (180) and `favicon-96.png` in `<head>`; an `.ico` is optional (builder may generate a 32px from `favicon-96.png`).
- No stock photography. If photography is wanted later, it must be owner-shot or licensed, and a fork/shock close-up, not a generic bike hero.

### 5.5 Motion and reduced motion
Max motion: button press, card hover lift, and a single 450ms rise-in for the hero (opacity+8px translate, `--ease`) as in the app's `siRise`. Nothing loops. No parallax, no autoplay.
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}
html { scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
```
Content must be fully visible with CSS animations disabled (never start elements at `opacity: 0` without a fallback).

### 5.6 Accessibility

**Contrast (WCAG 2.2, computed from the exact hex values).** Targets: 4.5:1 body/small text, 3:1 large text (>=24px or >=18.66px bold) and UI/graphics.

| Pair | Ratio | Use |
|---|---|---|
| `--ink` on `--bg` | 15.92 | body text. Pass |
| `--ink-2` on `--bg` | 10.80 | secondary text. Pass |
| `--muted-text` #6B5D52 on `--bg` / `--card` | 5.53 / 6.28 | captions, small print. Pass |
| `--muted` #84746A on `--bg` | **3.91** | **Fails for text.** Borders/icons/large only |
| `--muted-2` #A8988A on `--bg` | **2.44** | **Fails.** Decoration only, never text |
| `--ink` on `--sun` | 6.43 | button label. Pass |
| `#fff` on `--sun` | **2.84** | **Fails. Never use white on sun** |
| `--sun` on `--bg` | **2.47** | **Fails as text.** Fills/stripes/large display dots only (the "." in the wordmark is decorative, 3:1 not met but it is non-text decoration) |
| `--sun-text` #B8431A on `--bg` | 4.75 | orange links/eyebrows on cream. Pass |
| `--sun` on `--ink` | 6.43 | accent on ink band. Pass |
| `--purple` on `--bg` | 6.64 | links/headings. Pass |
| `#fff` on `--purple` | 7.60 | Pass |
| `--forest` on `--bg` | 5.61 | Pass |
| `#fff` on `--forest` | 6.43 | Pass |
| `--teal` on `--bg` | **2.27** | **Fails as text.** `--teal-text` #0E7490 is 4.68 |
| `--ink` on `--teal` | 7.02 | teal tag label. Pass |
| `--danger` on `--bg` | **4.10** | large/bold only. Small error text uses `--danger-text` #BE123C (5.49) |
| `--cream` on `--ink` | 17.23 | Pass |
| `--muted` #84746A on `--ink` | 4.07 | borderline: not for text on ink. Use `--on-dark-muted` (white at .72) |

Builder: re-run a contrast check on final CSS (e.g. axe or a script) before launch, in particular any colour overlays (carbon-sub, on-dark-muted) against the actual background, and the sticker tag text colours.

**Focus.** Never `outline: none` without a replacement. Global: `:focus-visible { outline: 3px solid var(--purple); outline-offset: 3px; border-radius: inherit; }`. On ink/carbon bands: outline `--cream` (sun on ink is 6.43 but cream is clearer next to orange buttons). The `--focus` token (cream gap + purple ring) is an alternative for buttons so the ring is visible against the ink border. Focus ring contrast vs adjacent colours must be >= 3:1: purple on cream 6.64.

**Structure.** One `<h1>` (hero). `<header>`, `<nav aria-label="Main">`, `<main id="content">`, section `aria-labelledby`, `<footer>`. Landmarks unique. `lang="en"`. Heading order has no skips.
**Links.** Link text self-explanatory ("Read the privacy policy", not "click here"); external links get no target blank (no need; avoids `noopener` thinking). Underline links in body text; colour is never the only cue.
**Images.** Every capture has real alt text (7); decorative flourishes `alt=""` or CSS backgrounds; the placeholder badge box is hidden from AT.
**Forms.** None. (No newsletter, no contact form: nothing to collect.)
**Zoom.** Layout works at 200% and 400% zoom (320 CSS px reflow); use `rem`/`clamp`, no fixed heights on text containers. No `user-scalable=no`.
**Touch.** 44px minimum targets; 8px minimum gap between adjacent targets.
**Colour-only.** Accent stripe on cards is decoration; the card title carries meaning.
**Language of the UI.** The `W` roundel is `aria-hidden`; its adjacent heading names Wrench.
**Motion.** See 5.5.

## 6. Pages in scope

### 6.1 `/` implementation notes
- Image intrinsic sizes: 640-wide files are 640x1391; 1280-wide are 1280x2782. Set `width="640" height="1391"` on all `<img>`.
- Provide `<meta name="theme-color" content="#F5EFE2">`.
- Anchors: `#how`, `#features`, `#screens`, `#privacy`, `#wrench`, `#get-started`, `#faq`.
- All internal links, images, CSS and fonts relative (see the URL rule at the top); `privacy/`, `support/`, `terms/` from `/`.
- No inline event handlers, no `<script>` at all.

### 6.2 `/support/` (design only; content mostly legal/support builder's)
Pattern: H1 "Support", an email card (`mtb.fullsquish@gmail.com`, "We reply within [[RESPONSE_TIME]]"), then the full FAQ (extend the 5 from the landing page with: how to export JSON; how to reset all data; how to add or remove your Wrench key; units; "my fork has no baseline"; "I lost my data"). Same `<details>` component. Also say what to include in a bug report (iOS version, app version, what happened, screenshot without personal info).

### 6.3 `/privacy/` and `/terms/`
Long-form reading layout: single column `max-width: 70ch`, H1, "Last updated [[LAST_UPDATED]]" in mono, table-of-contents list of anchors at top, H2s at `--fs-h3`, body 17px, `--ink` on `--bg`. No hero. Header and footer as elsewhere. Top-of-page summary card ("The short version") above the legal text on `/privacy/`: 4 bullets matching the promise strip. The legal copy belongs to the legal workstream; both must describe the Wrench disclosure (own key, direct to Anthropic, keychain) accurately.

### 6.4 `404.html`
H1 "Off the trail." Sub "That page does not exist. Head back to the start." Button "Back to home" (primary). Tag `404`. Same header/footer. Include `<meta name="robots" content="noindex">`.

## 7. Alt text (final)

| Image | Alt |
|---|---|
| `app-quiver` | "The Quiver screen in Full Squish: three demo bikes, each showing air pressure, sag and click settings for the fork and the shock." |
| `app-find-fork` | "Find your fork screen: typing 'pike' finds a RockShox Pike Ultimate fork, with travel options and the click ranges filled in." |
| `app-fork-detail` | "Fork detail screen: a 140 mm fork set to 80 psi and 20% sag, with high-speed compression, low-speed compression and rebound click settings." |
| `app-log-ride` | "Log a ride screen: a feel rating, trail notes saying the fork blows through travel on big hits, and tags for tweaks to try next." |
| `app-ride-log` | "The Log screen: six recent rides with the tune used, a note on how it felt, and which rides had tweaks tagged." |
| `app-icon-512` | "" when next to the wordmark (decorative); otherwise "Full Squish app icon: an orange coil spring on a purple background." |

Hero image alt may be shortened to the first sentence. Captions beneath screens carry the rest.

## 8. Real app art: privacy review

I opened each file and checked every pixel region for personal data. The captures are demo data: invented "Cedar Works" bike brand, generic bike names ("Loam Ranger", "Sledge", "Twig"), generic trail/location names ("North Ridge", "Cedar Hill", "Summit Park", "Town"), no rider name, no email, no photo, no GPS coordinates, no API key, no device status bar (no time, carrier or battery). Image metadata was stripped on conversion.

| File | Verdict | Notes |
|---|---|---|
| `01-quiver.png` | **Safe, copied** | Header says "Yo, rider." No name. |
| `02-vibes.png` | **Content safe, but NOT copied** | Says "Pick a vibe", "Active vibe", "4 saved". The app now says "tune"; also shows the Wrench "W" button. Recapture with "tune" wording, then add. |
| `03-smart-pick.png` | **Safe, copied** | Shows a real product name (RockShox Pike Ultimate Charger 3.1 RC2). Used as a nominative reference; the footer disclaimer covers it. Also "45 forks in library": number may drift from the "78 forks/shocks" figure we quote elsewhere, so don't write counts next to this image. |
| `04-post-ride.png` | **Safe, copied** | Trail notes are demo text. Contains emoji (Sketchy/Off/Dialed/Stoked). Says "Send mode" (not "vibe"). |
| `05-fork.png` | **Safe, copied** | Shows manufacturer's click ranges for that fork (published spec). |
| `06-ride-log.png` | **Safe, copied** | Dates "Tue 24 … Mon 9" with no month/year. Demo rides. |
| `expo-stub/assets/icons/icon.png` | **Safe, copied** | The app icon. 512px (`app-icon-512.png`) and 180px Apple touch icon made. |
| `icons/favicon.png` | **Safe, copied** | `favicon-96.png`. |
| `adaptive-*.png` | Not copied | Android adaptive-icon layers, not needed now. |

Copied to `site/assets/img/` (total about 720 KB): `app-{quiver,find-fork,fork-detail,log-ride,ride-log}-{640,1280}.webp`, `app-icon-512.png`, `apple-touch-icon.png`, `favicon-96.png`.
Remaining caveat for the owner: even though the data is invented, please glance at 01 and 06 once to confirm nothing resembles a real person's rides, since I cannot verify that the demo names are not real trails.
Also: these captures are iPhone portrait (1320x2868). Do not crop or mock them into a device frame that implies a different model than the one used.

## 9. SEO and social

**`/` `<head>`:**
- `<title>`: `Full Squish: mountain bike suspension tuning, kept on your phone` (61 chars)
- `<meta name="description">`: `Starting points for sag, air pressure and clicks on your fork and shock, plus a log of every tune and ride. Local-only iPhone app: no account, no tracking.` (155 chars)
- `<link rel="canonical" href="https://nostrajames.github.io/full-squish-site/">` (each page its own full URL; canonicals, `og:url` and `og:image` are the only absolute URLs besides `404.html`)
- `<meta name="robots" content="index,follow">` (omit on 404)
- Open Graph: `og:type=website`, `og:site_name=Full Squish`, `og:title` (as title), `og:description` (as description), `og:url`, `og:image=https://nostrajames.github.io/full-squish-site/assets/img/og-image.png` (+ `og:image:width=1200`, `og:image:height=630`, `og:image:alt`).
- Twitter/X: `twitter:card=summary_large_image`, same title/description/image. No `twitter:site` handle until one exists.
- Apple: `<meta name="apple-itunes-app" content="app-id=6773829015">` adds a Smart App Banner in iOS Safari. **Only add once the app is on the App Store**; before then it links to a non-live listing. (Does not set cookies or track.)
- `theme-color` #F5EFE2; `color-scheme: light` only (there is no dark design; do not add `prefers-color-scheme` styles now).
- Structured data (JSON-LD): `SoftwareApplication` with `name`, `operatingSystem: "iOS"`, `applicationCategory: "SportsApplication"` , `offers` omitted until pricing is decided. No `aggregateRating`, ever, until there are real reviews.
- Page titles: `/privacy/` "Privacy policy | Full Squish"; `/support/` "Support and FAQ | Full Squish"; `/terms/` "Terms of use | Full Squish". Unique description each (<=160 chars).
- `sitemap.xml` (4 URLs) and `robots.txt` allow-all with sitemap line.

**OG image spec (`og-image.png`, 1200x630, <300 KB, PNG, to be produced by the builder or owner):**
- Background `--bg` cream with the faint contour-line pattern.
- Left 60%: wordmark "Full Squish." (Space Grotesk 700, ~120px, ink, orange full stop); below it H2-style line "Find your starting tune. Keep every tune." (~44px, `--ink-2`, 2 lines max); bottom-left mono tag row `NO ACCOUNT · NO TRACKING` in ink sticker tags.
- Right 40%: one tilted (+4deg) phone capture (`app-fork-detail-1280.webp`) cropped at the bottom, ink 4px border, hard sticker shadow, partly bleeding off the right and bottom edges.
- Keep all text inside a 1080x510 safe area (platforms crop). No app store badge, no third-party logos, no faux ratings.
- Alt text: "Full Squish. Find your starting tune. Keep every tune you try. Mountain bike suspension tuning on your phone."

## 10. Performance / privacy of the site itself

- Zero third-party requests at runtime: no CDN fonts, no analytics, no embeds (no YouTube, no maps), no social widgets. Everything under `site/`.
- No cookies, no localStorage, no `<script>`. (The privacy page can then say so truthfully. If GitHub Pages' own request logs matter, the privacy copy has to mention that GitHub hosts the site; legal workstream.)
- Budget: first load under 250 KB excluding the screens below the fold; hero image <= 45 KB (the 640 webp); CSS < 25 KB unminified in one file; fonts <= 90 KB total (subset WOFF2).
- Lighthouse target on mobile: Performance, Accessibility, Best Practices, SEO all >= 95.
- `<link rel="preload">` for one font, nothing else.

## 11. Optional low-fidelity mock
Not produced. The brief plus tokens are enough for a static page of this size, and a mock would duplicate the builder's work.

## 12. Open decisions for the owner

1. **Pricing:** free, paid, or free beta? Changes the FAQ ("Is it free?"), JSON-LD offers, and TestFlight copy.
2. **TestFlight mode:** public link or invite-only? Decides the default `data-state` and whether the owner receives emails (invite requests).
3. **Minimum iOS version** `[[MIN_IOS]]` and the real TestFlight URL `[[TESTFLIGHT_URL]]`.
4. ~~Domain~~ **Decided:** no custom domain; project site URL above, relative links. Apple's Privacy Policy URL and Support URL fields will be `https://nostrajames.github.io/full-squish-site/privacy/` and `.../support/`. Reconsider a custom domain only if you later want to move the site without breaking those URLs.
5. **Offline claim:** is everything except Wrench usable offline? If yes, add "Works without a signal" to the hero chips.
6. **First-run flow:** the onboarding steps in 4.3 come from the context plus the prototype (`sendit-onboarding.jsx`, which shows "Save your vibes"-era copy); please confirm the shipped order (name / weight / units first? sag target step?) so the copy matches the real app.
7. **Factory-baseline source display:** does the app show the manual source for a baseline? If not, drop that sentence in feature card 2.
8. **Recapture `02-vibes.png`** with "tune" wording and, if wanted, a Wrench screenshot, so the Screens strip and Wrench band can show them. Until then Wrench has no screenshot by design.
9. **Brand names:** OK to show RockShox model names in screens and the footer disclaimer? (Nominative use; some owners prefer fictional models throughout.)
10. **Support SLA** `[[RESPONSE_TIME]]` (support email is decided: the dedicated public address above).
11. **Android/web:** keep "may come later" line, or say nothing until there is a plan?
12. **iCloud / device backup wording:** say nothing (current copy) or state how data is handled in iOS backups.
