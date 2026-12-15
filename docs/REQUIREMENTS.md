# Full Squish: App Store and website requirements

Last updated: 2026-12-15. Research date: 2026-12-15.

> **Drafting aid, not legal advice.** This file and everything in `docs/legal/` were prepared by an AI assistant from public web pages read on the research date. Apple, Google and Anthropic change their rules often. Re-check each source before relying on it, and have a lawyer review the privacy policy and terms before you rely on them. Where a point is my interpretation, or I could not read the source, it says so.

## Open owner decisions (all in one place)

1. **EU DSA declaration: trader or non-trader.** Trader (individual) = address or P.O. Box, phone and email published on EU product pages, plus verification. Non-trader = nothing published, and EU consumers are told consumer-protection law does not apply to your contracts. Depends on whether you act commercially. Also decide if the support page needs a postal address or phone under local law. No address or phone is in this repo.
2. **Category.** Suggested Sports (primary) and Utilities (secondary); avoid Health & Fitness and Kids.
3. **EULA.** Apple standard EULA (recommended) or a custom plain-text one.
4. **Anthropic bring-your-own-key terms.** Is the app consistent with Anthropic's Commercial Terms ("not for consumer use") and Usage Policy when the rider is the customer? No clause banning it was found. Ask Anthropic or a lawyer.
5. Smaller: privacy label Option A (recommended) or B; content-rights answer; governing law in the terms; demo key for App Review.

**Pre-publish gates:** the app does not yet match the privacy policy. See [`APP-GATES.md`](APP-GATES.md).

## Project facts these answers rest on

| Fact | Value |
|---|---|
| App | Full Squish, local-only mountain bike suspension tuning, iOS first (TestFlight, then App Store) |
| Bundle id / ASC app id | `com.fullsquish.app` / `6773829015` |
| Apple account | Individual. Seller name = legal name: **James Teeling** |
| Support email (public, owner-approved) | `mtb.fullsquish@gmail.com` |
| Site (GitHub Pages project site, no custom domain) | `https://nostrajames.github.io/full-squish-site/` |
| Privacy / Support / Terms URLs | `.../privacy/`, `.../support/`, `.../terms/` |
| Data | All on device (SQLite). No accounts, backend, analytics, ads, tracking. JSON export and "Reset all data" |
| Wrench (optional AI coach) | Rider supplies their own Anthropic API key (device Keychain, this device only). By default (from the build that includes #150) a message carries only the question, the chat so far and the psi/bar unit. Two switches, default off, add bike/fork/shock/active tune, or up to 4 recent rides (trail, location text, mood, note). Never sent: rider name, weight, email, weight/distance units, bike nickname, other tunes. Verified against the code by the website lead |

## Status key

- **have**: done or decided.
- **need**: required, not done yet.
- **owner decision**: only the owner can choose or supply it.

---

## 1. App Store Connect

| Item | Status | Detail / recommendation | Source |
|---|---|---|---|
| Privacy Policy URL | have (URL fixed, page to publish) | Required for iOS. Use `https://nostrajames.github.io/full-squish-site/privacy/`. Draft: `docs/legal/privacy.md`. Page must be publicly reachable before submission. | [App information](https://developer.apple.com/help/app-store-connect/reference/app-information/) |
| Support URL | have (URL fixed, page to publish) | Required. Apple says it must "lead to actual contact information (legal address, email address, telephone number), as may be required by local law" (summary of the page, not verbatim). The support page will carry the email. **Postal address / phone: see "Address and phone" below.** | [Platform version information](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information) |
| Marketing URL | have (optional) | Optional. Use the site root. | same |
| Copyright | have | Required, "year then owner": `2026 James Teeling`. Apple adds the © symbol. | same |
| Category | owner decision | Recommend **Sports** primary, Utilities secondary. Avoid Health & Fitness: it invites medical-app scrutiny (1.4.1). Category list was not fetched, so confirm names in ASC. Choose a general category, not Kids. | [App information](https://developer.apple.com/help/app-store-connect/reference/app-information/) |
| Name / subtitle / keywords | need | Name 2 to 30 chars, subtitle max 30, keywords max 100 bytes. **Do not put Fox, RockShox, Öhlins etc. in name, subtitle or keywords** (2.3.7: do not pack metadata "with trademarked terms"). | [Guidelines 2.3.7](https://developer.apple.com/app-store/review/guidelines/), [App information](https://developer.apple.com/help/app-store-connect/reference/app-information/) |
| Description / promo text / screenshots | need | Description max 4000 chars, plain text. Screenshots must not show real personal data (2.3.9). Brand names appear as plain text in the catalog only: no logos. Screenshot sizes not fetched. | same |
| Age rating questionnaire | need | Answers in `app-store-answers.md`. Expected result 4+. "Unrated" apps cannot be published. See section 5 for caveats. | [Age ratings](https://developer.apple.com/help/app-store-connect/reference/age-ratings), [Set an age rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating) |
| App Privacy label | need | See "Privacy label analysis" below. Recommended: **Data Not Collected** (owner confirms). | [App privacy details](https://developer.apple.com/app-store/app-privacy-details/) |
| Export compliance | have (key verified false in code) | Set `ITSAppUsesNonExemptEncryption` = `NO` in Info.plist if the app (and every library it links) uses only OS-provided encryption such as HTTPS via URLSession. Apple: encryption "built into the operating system... is exempt from export documentation upload requirements" and the key should be `NO` when the app "only uses forms of encryption that are exempt". Apple does not state in so many words that "HTTPS-only = NO"; that is the natural reading. Check no third-party library or own code implements proprietary crypto. France is a regulated country; Apple's overview does not say whether an exempt-only app needs French paperwork. Treat as unconfirmed. | [Complying with encryption export regulations](https://developer.apple.com/documentation/security/complying-with-encryption-export-regulations), [key reference](https://developer.apple.com/documentation/bundleresources/information-property-list/itsappusesnonexemptencryption), [ASC overview](https://developer.apple.com/help/app-store-connect/manage-app-information/overview-of-export-compliance) |
| EULA | owner decision | Recommend Apple's **standard EULA** (applies in all countries; no extra field). A custom EULA is plain text only and replaces it for chosen countries. Publish `/terms/` as the site terms and safety disclaimer. Standard EULA text was not read this session. | [Custom license agreement](https://developer.apple.com/help/app-store-connect/manage-app-information/provide-a-custom-license-agreement), [Standard EULA](https://www.apple.com/legal/internet-services/itunes/appstore/dev/stdeula/) |
| Content rights | owner decision | Apple: apps with third-party content "must have all the necessary rights to that content". The exact ASC question wording was not retrieved. My reading: the catalog uses factual settings and product names with no copied manual text, images or logos, so "no third-party content" is defensible; Wrench output comes from the rider's own Anthropic account. Confirm no manual text, diagrams or logos were copied. | [App information](https://developer.apple.com/help/app-store-connect/reference/app-information/) |
| Developer (seller) name | have | Individual accounts: name = legal name, shown under the app name, cannot be changed later. | [Set your developer name](https://developer.apple.com/help/app-store-connect/create-an-app-record/set-your-developer-name) |
| EU DSA trader status | owner decision | Every developer declares trader or non-trader. **Trader (individual):** address or P.O. Box, phone and email are shown on EU product pages, plus verification. **Non-trader:** no contact details shown; EU consumers are told consumer-protection rights do not apply to contracts with you. Whether you are a trader depends on whether you act for commercial purposes (paid app, in-app purchases, business use). Apple's page does not decide that for you. A P.O. Box is accepted for individuals. | [DSA trader requirements](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements) |
| Address and phone | owner decision | **Not placed anywhere in the repo.** Where Apple may need them: (a) trader declaration, shown on EU product pages; (b) Support URL "as may be required by local law". If you declare non-trader, only the email is needed on the site. | same, plus [platform version info](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information) |
| App Review information and notes | need | Draft in `app-store-answers.md`, incl. how to test Wrench without our key (a dedicated, revocable demo key pasted in ASC only). Apple allows demo mode instead of a demo account only "with prior approval". | [Guideline 2.1](https://developer.apple.com/app-store/review/guidelines/) |
| TestFlight external testing | need | Beta App Description and Feedback Email required. First build gets full Beta App Review. Builds expire after 90 days. Up to 10,000 external testers. Public link can be disabled at any time. Link expiry: not found in Apple's text, treat as unverified. A privacy policy URL is not listed in Apple's test-information page (summary), but the app record needs one anyway. | [TestFlight](https://developer.apple.com/testflight/), [Invite external testers](https://developer.apple.com/help/app-store-connect/test-a-beta-version/invite-external-testers), [Test information](https://developer.apple.com/help/app-store-connect/test-a-beta-version/provide-test-information), [Overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview) |
| Privacy manifest (`PrivacyInfo.xcprivacy`) | have (file exists; check Xcode privacy report) | Apple's documentation page returned no content this session. From memory: apps and third-party SDKs that use "required reason" APIs (UserDefaults, file timestamps, disk space and similar) must declare reasons. Check Xcode's privacy report on the archive. Do not rely on this line without checking Apple's page. | [Privacy manifest files](https://developer.apple.com/documentation/bundleresources/privacy-manifest-files) |

### Privacy label analysis (Wrench)

What Apple's text says (verbatim, [App privacy details](https://developer.apple.com/app-store/app-privacy-details/)):

- "Collect" means "transmitting data off the device in a way that allows **you and/or your third-party partners** to access it for a period longer than what is necessary to service the transmitted request in real time."
- "Third-party partners" means "analytics tools, advertising networks, third-party SDKs, or other external vendors whose code you've added to your app."
- "Data that is processed only on device is not 'collected' and does not need to be disclosed."
- Apple does not say how to treat a direct call from the app to a service the *user* has their own account with. It does not mention AI providers in the label rules. That is a gap in the text, not an answer.
- You may "update your answers at any time" without a new app build.

Analysis:

1. Bikes, tunes, rides, rider name and weight stay in on-device SQLite. Not collected.
2. Wrench sends prompt content to Anthropic, which then holds it (Anthropic says API inputs and outputs are deleted within 30 days, [source](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data), dated July 1, 2026). That is data leaving the device and held longer than real time.
3. The question is whether *you or a third-party partner* can access it. We (the developer) never receive or can access it: no backend, key never sent to us. Anthropic is not an SDK whose code we embed; the rider contracts with Anthropic using their own key and account, a bit like a user typing into a web browser. On a literal reading of Apple's definition this is **not collection by us**.
4. Counter-argument: a reviewer could say Anthropic is an "external vendor" the app sends data to, so the label should disclose User Content. Apple's text does not rule that out.

**Recommendation:** answer **Data Not Collected**, and make the Wrench disclosure and consent very visible in the app, the privacy policy and the review notes (that is what guideline 5.1.2(i) actually demands). Keep **Option B** ready (declare "Other User Content", purpose "App Functionality", not linked to identity, not used for tracking). Option B is the safer fallback if App Review pushes back, and you can switch without a new build. This is my interpretation, not Apple's stated rule: **owner decision**.

### Why not simply declare it?

Over-declaring is safer from a rejection point of view but drops the "Data Not Collected" display, and it would be a statement about data you never touch. Under-declaring risks a 2.3 (accurate metadata) or 5.1.1 complaint. Both are defensible, so decide with the owner's risk appetite.

---

## 2. Website (static, GitHub Pages)

| Item | Status | Detail | Source |
|---|---|---|---|
| `/privacy/` | need | Publish `docs/legal/privacy.md` as HTML. Must be public, explicit about data collected, uses, third parties, retention/deletion and how to revoke consent (5.1.1(i)). | [5.1.1(i)](https://developer.apple.com/app-store/review/guidelines/) |
| `/support/` | need | Publish `docs/legal/support-faq.md`. Show `mtb.fullsquish@gmail.com`. | [App information](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information) |
| `/terms/` | need | Publish `docs/legal/terms.md`. | n/a |
| Landing page | need | What the app is, no-tracking promise, TestFlight link, brand disclaimer, Apple legal line, footer links to privacy/support/terms, copyright `© 2026 James Teeling`. | n/a |
| Non-affiliation / trademark notice | need | "Full Squish is not affiliated with, endorsed or sponsored by Fox, RockShox/SRAM, Öhlins or any other brand named. All names are trademarks of their owners and are used only to identify components." Also in the app (About screen). | [5.2.1](https://developer.apple.com/app-store/review/guidelines/) |
| App Store badge | need (after launch) | Use only Apple's artwork, unmodified, one per layout, min height 40 px on screen, clear space 1/4 badge height. No translation. Credit Apple where you give legal notice. Do not show the "Download" badge before the app is available: use a plain "Join the TestFlight beta" link until release (Apple provides a pre-order badge for pre-orders). Apple's pages do not say whether you may host the SVG yourself; self-hosting the unmodified file keeps the "no third-party requests" promise but is **unconfirmed**. Never refer to "iPhone app name": write "app name for iPhone". | [Marketing guidelines](https://developer.apple.com/app-store/marketing/guidelines/) |
| Apple legal line | need | Suggested footer: "Apple, the Apple logo and iPhone are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc., registered in the U.S. and other countries." Built from Apple's published formats. Confirm against the page when the badge goes live. | [Marketing guidelines](https://developer.apple.com/app-store/marketing/guidelines/), [Third-party trademark guidelines](https://www.apple.com/legal/intellectual-property/guidelinesfor3rdparties.html) |
| No cookies / trackers / CDNs | have (policy), keep | Self-host all assets. No cookie banner is needed if nothing is stored or read on the device (ePrivacy rule from general knowledge, not verified this session). | n/a |
| Fonts licence | need | Space Grotesk and JetBrains Mono are, to my knowledge, SIL Open Font License 1.1. Verify in each font's repo, ship the licence text next to the font files, and link a `/licenses/` page. | n/a (unverified) |
| Host logging statement | need | Say the host (GitHub Pages) may log technical request data such as IP addresses under GitHub's own privacy statement. I could not confirm GitHub's exact wording this session (the Pages limits page does not mention it), so the draft policy says "may". | [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) |
| 404 page | need | Plain page with link home. | n/a |
| Repo hygiene | have | Public repo. Only the owner-approved name and support email appear. No address, phone, keys. | n/a |

## 3. In-app

| Item | Status | Detail | Source |
|---|---|---|---|
| Privacy policy link in app | need (gate G3; none today) | "within the app in an easily accessible manner" (5.1.1(i)). Add to Settings/About. | [5.1.1(i)](https://developer.apple.com/app-store/review/guidelines/) |
| Wrench consent screen | have in code (gate G1 met in review; see APP-GATES-REVIEW.md) | 5.1.2(i): "You must clearly disclose where personal data will be shared with third parties, including with third-party AI, and obtain explicit permission before doing so." Show before the first Wrench message: what is sent, to whom (Anthropic), under your own key, link to Anthropic's privacy policy, and a way to say no. Apple does not say whether a policy update alone is enough; forum reports are mixed. Use an in-app prompt. | [5.1.2(i)](https://developer.apple.com/app-store/review/guidelines/), [TechCrunch on the Nov 2025 change](https://techcrunch.com/2025/11/13/apples-new-app-review-guidelines-clamp-down-on-apps-sharing-personal-data-with-third-party-ai) |
| Control over context sent | have in code (gate G2 met in review); from the build that includes #150 both switches default OFF | Rider controls bike/tune/ride context for Wrench and see what is included. Supports data minimization (5.1.1(iii)). | [5.1.1(iii)](https://developer.apple.com/app-store/review/guidelines/) |
| AI disclosure | need | Label Wrench as AI. Anthropic's Usage Policy says consumer-facing chatbots "must disclose to users that they are interacting with AI" (summary). Show "Wrench can be wrong" on chat. | [Anthropic usage policy](https://www.anthropic.com/legal/aup), [Commercial terms](https://www.anthropic.com/legal/commercial-terms) |
| Safety notice | need (gate G5; none today) | First-launch notice and a short line wherever pressures, sag or spring advice appear: starting points only, check the manufacturer's manual and limits, ride at own risk. 1.4 covers apps that "behave in a way that risks physical harm". 1.4.1 is about medical apps, so does not directly apply, but the same logic applies. | [1.4](https://developer.apple.com/app-store/review/guidelines/) |
| Sources shown | need | Each factory baseline shows its manual and revision. Mid-range defaults say "no sourced baseline". | n/a |
| Key handling | have (verified: WHEN_UNLOCKED_THIS_DEVICE_ONLY, no iCloud sync) | Keychain, secure entry field, never logged, never sent anywhere but Anthropic. Confirm it is never logged. Delete-key control. | n/a |
| Export / reset / delete key | have | Existing features. Reference them in privacy policy and FAQ with the exact in-app labels (developer to confirm). | n/a |
| Account deletion | not applicable | No account. 5.1.1(v) only applies if account creation is offered. | [5.1.1(v)](https://developer.apple.com/app-store/review/guidelines/) |
| ATT prompt | not needed | No tracking. Do not add `NSUserTrackingUsageDescription`. | [5.1.2(i)](https://developer.apple.com/app-store/review/guidelines/) |
| Open source / font licences | need (gate G4; no Licences screen today) | In-app "Licences" screen listing every third-party package and font with its licence text. Run a dependency licence audit. SQLite is public domain (general knowledge). | n/a |
| About screen | need (gate G4; none today) | Version, support email, links to privacy/terms, brand disclaimer, no-Apple-endorsement note (5.2.4). | [5.2.4](https://developer.apple.com/app-store/review/guidelines/) |
| Minimum functionality (4.2) | have (assess) | Native app with local database, calculations and catalog, well beyond a "repackaged website". | [4.2](https://developer.apple.com/app-store/review/guidelines/) |
| No third-party content (5.2.1/5.2.2) | have (assess) | Brand names only as text. Manuals are cited, not copied or fetched. Do not copy manual text, diagrams or logos. Factual settings numbers are generally not protected by copyright in many jurisdictions (general knowledge, lawyer to confirm). | [5.2](https://developer.apple.com/app-store/review/guidelines/) |

## 4. Privacy law basics for a no-collection app

| Law | What applies | Statement to make | Source |
|---|---|---|---|
| GDPR / UK GDPR | Art. 13 duties attach to a controller that collects personal data from a person. A no-collection app probably has none for the app. Support emails and the host's server logs are the edge cases. UK ICO page was not read. | Say what is stored (on device), that we collect nothing, who processes anything (Anthropic for Wrench, Apple for TestFlight/App Store, GitHub for hosting), what happens to support emails, rights, and the right to complain to a regulator. | [GDPR Art. 13](https://gdpr-info.eu/art-13-gdpr/) |
| ePrivacy (cookies) | No cookies, no localStorage, no trackers: no consent banner needed. Not verified this session. | "This site sets no cookies." | n/a |
| CCPA/CPRA | Applies to businesses that exceed $25M revenue, or handle data of 100,000+ California residents, or earn 50%+ from selling data. A single-developer app with no collection meets none (my judgment). | Short California note: we do not sell or share personal information. | [CA AG](https://oag.ca.gov/privacy/ccpa) |
| COPPA | Applies to services "directed to children under 13" or with actual knowledge of collecting from under-13s. | "Not directed to children under 13; we collect no personal information from anyone." Wrench needs a third-party account with its own eligibility rules. | [FTC COPPA](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa) |
| Apple Kids Category | 1.3 and 5.1.4 apply to Kids Category apps. | Do not choose the Kids Category. Avoid "for kids" wording (2.3.8). A 4+ age rating is a content rating, not a child-directed claim. | [5.1.4](https://developer.apple.com/app-store/review/guidelines/) |
| Apple 5.1.1(ix) | Highly regulated fields must be submitted by a legal entity, not an individual. | Suspension tuning is not in that list. | [5.1.1(ix)](https://developer.apple.com/app-store/review/guidelines/) |

## 5. Anthropic, brand and licence points

| Item | Status | Detail | Source |
|---|---|---|---|
| Anthropic data handling | have (cite) | Anthropic says API inputs and outputs are deleted within 30 days (exceptions: policy violations up to 2 years, legal requirements, zero-retention agreements). The Commercial Terms say Anthropic "may not train models on Customer Content from Services". Cite as "at the time of writing" and link, because the rider's own account terms govern. | [Retention](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data), [Commercial terms](https://www.anthropic.com/legal/commercial-terms) |
| Anthropic terms for BYO-key apps | owner decision | I found no clause banning apps that ask users for their own API key. The Usage Policy bars routing through consumer subscriptions and misrepresenting the client. The Commercial Terms say the services are "not for consumer use", so how this fits when the rider is the customer is an open question. Ask a lawyer or Anthropic. | [AUP](https://www.anthropic.com/legal/aup), [Commercial terms](https://www.anthropic.com/legal/commercial-terms) |
| "Claude" / "Anthropic" naming | need | Use "Anthropic" factually. Do not put "Claude" in the app name or marketing until you read Anthropic's trademark guidelines (not read this session). | [Trademark guidelines](https://www.anthropic.com/legal/trademark-guidelines) |
| Brand names (Fox, RockShox, Öhlins...) | need | Nominative use only: names identify compatible parts; no logos; no suggestion of endorsement; never in ASC name/subtitle/keywords; disclaimer on site and in app. Apple 5.2.1: "Don't use protected third-party material such as trademarks, copyrighted works, or patented ideas in your app without permission." Whether plain-text product names fall under that is a legal judgement. A lawyer should confirm. | [5.2.1](https://developer.apple.com/app-store/review/guidelines/) |
| Cited manuals | need | Cite title, revision and URL. Do not reproduce text, tables as images, or diagrams. | n/a |
| Apple trademarks | need | Do not use "iPhone", "iOS" or "App Store" in the app name or domain. Never start a URL with an Apple trademark. Do not imply Apple endorsement (5.2.4). | [Trademark guidelines](https://www.apple.com/legal/intellectual-property/guidelinesfor3rdparties.html) |

## 6. Later (Android / Google Play)

All short; none of this is needed for the iOS release.

| Item | Status | Detail | Source |
|---|---|---|---|
| Data safety form | need (later) | Required even for apps that collect nothing, with a link to the privacy policy. "Collect" means transmitting data off the device. Google does not say whether a user-initiated send to a third-party API with the user's own key counts, so the same question as Apple. | [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469) |
| Privacy policy | need (later) | Must be linked in Play Console and in the app, active, public, non-geofenced, "no PDFs". GitHub Pages URL qualifies. Apps that access no personal data must still submit one. | [User data policy](https://support.google.com/googleplay/android-developer/answer/10144311) |
| Target API level | need (later) | Page says: from August 31, 2026 new apps and updates must target Android 16 (API 36) or higher. Check Play Console for the current value. | [Target API](https://support.google.com/googleplay/android-developer/answer/11926878) |
| Personal-account testing rule | need (later) | For personal accounts created after Nov 13, 2023: at least 12 testers opted in continuously for at least 14 days before production access. Also device verification with a real Android phone. | [Testing requirements](https://support.google.com/googleplay/android-developer/answer/14151465), [Device verification](https://support.google.com/googleplay/android-developer/answer/14316361) |
| Families policy | not triggered | Applies if children are a target audience. Do not target children. | [Families](https://support.google.com/googleplay/android-developer/answer/9893335) |
| AI-generated content policy | unverified | Page not read. Read before release. | n/a |
| IARC content rating | unverified | Not read. | n/a |
| Developer identity / address checks for personal accounts | unverified | Google's "developer verification" article was not read. | [Topic page](https://support.google.com/googleplay/android-developer/topic/16689288) |

---

## What was verified, and how

| Source | How well read |
|---|---|
| App Review Guidelines (page footer "Last Updated: October 16, 2026"): 1.1, 1.4, 2.1, 2.3, 4.1, 4.2, 5.1.1, 5.1.2, 5.1.4, 5.2.1 to 5.2.5 | Verbatim |
| App Privacy Details page | Verbatim |
| ASC help pages (app information, age ratings, export, EULA, developer name, DSA) | Model summaries, not verbatim. Apple's pages show only "Copyright 2026" with no revision date |
| Encryption key pages | Verbatim, from Apple's mirrored documentation data |
| Marketing guidelines (badge) | Verbatim. Trademark page: short quotes only |
| TestFlight pages | `/testflight/` verbatim; the three help pages summarised |
| Anthropic commercial terms (effective Jun 17, 2025), usage policy (effective Dec 8, 2026), privacy (effective Dec 10, 2026), retention article (July 1, 2026) | Read; some clauses are summaries |
| CCPA (Aug 28, 2026), FTC COPPA, GDPR Art. 13 | Read; the CCPA policy-content sentence is a summary |
| Google Play pages listed in section 6 | Read as listed |

**Not retrieved:** privacy manifest docs, standard EULA text, the ASC export questionnaire wording, the exact "Data Not Collected" label wording (summary says "No, we do not collect data from this app"), screenshot sizes, Apple's "upcoming requirements", any 2025 age-rating deadline, UK ICO guidance, GitHub's privacy statement, Anthropic's trademark guidelines, Google's AI-content, IARC and identity-verification pages.
