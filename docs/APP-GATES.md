# Pre-publish gates

Last updated: 2026-12-15. Drafting aid, not legal advice.

The privacy policy and terms in `docs/legal/` describe the **intended** behaviour of the app. As of the website lead's read-only review of the app code, the app does not yet do everything they say. **Do not publish the policy pages, enable the public TestFlight link, or submit to App Review until every gate below is done**, or the policy would contain untrue statements (and App Review may reject under the cited guidelines). Each gate is written so it can be copied into a GitHub issue.

Guideline text: https://developer.apple.com/app-store/review/guidelines/ (page footer "Last Updated: October 16, 2026").

Verified by the website lead (no action): API key stored `WHEN_UNLOCKED_THIS_DEVICE_ONLY` (no iCloud sync); `ITSAppUsesNonExemptEncryption` is false; `PrivacyInfo.xcprivacy` exists; no analytics or crash SDKs.

---

## G1. Per-use consent before the first Wrench message

**Today:** only a disclosure line inside the add-key modal.
**Why:** 5.1.2(i): "You must clearly disclose where personal data will be shared with third parties, including with third-party AI, and obtain explicit permission before doing so." Apple does not say whether a policy line alone suffices; an in-app prompt is the safe reading.
**Policy sentences that depend on it:** privacy.md section 4 "Your permission" (and the "ask again" sentence in section 11); app-store-answers.md review notes; FAQ "What is Wrench".

Acceptance criteria:
- [ ] Before the first message is ever sent, a dedicated screen or sheet (not only the add-key modal) is shown with two clear choices: allow and decline.
- [ ] It names Anthropic and says the data goes straight from the device to Anthropic under the rider's own key, and that the developer never sees it.
- [ ] It lists what each message includes: question and chat, bike make/model/year/frame type, fork and shock details, active tune, up to 4 recent rides (trail, location text, mood, notes). It says name, weight, units, email and other tunes are not sent.
- [ ] It warns that ride notes and trail/location names are free text that may contain personal information.
- [ ] It links to the privacy policy and to Anthropic's privacy policy.
- [ ] Declining sends nothing, and the rest of the app works normally.
- [ ] The decision is stored locally and can be withdrawn (a switch in Wrench settings, or deleting the key).
- [ ] If the set of data sent changes in a later version, the prompt is shown again before sending.
- [ ] Nothing is sent to Anthropic before consent, including a "test key" call (if a key check is needed, make it send no user content).

## G2. Option to turn off context (recommended). Update: implemented; defaults OFF from #150

**Today:** no setting; context is always included.
**Why:** 5.1.1(iii): "Apps should only request access to data relevant to the core functionality of the app and should only collect and use data that is required to accomplish the relevant task." Not strictly required by Apple, but it makes G1 meaningful and is the policy's "control" story. The policy was reworded so it does **not** promise this setting; remove this gate only if the owner decides to accept that.

Acceptance criteria:
- [ ] A Wrench setting to send questions only (no bike, tune or ride context), default is now OFF (owner decision, app issue #150, from the build that includes it).
- [ ] Optional: separate switch for recent rides, since they hold free text.
- [ ] The G1 prompt states the current choice, and the chat screen shows what will be included.
- [ ] If implemented, update privacy.md section 4 and the FAQ to mention it.

## G3. In-app link to the privacy policy

**Today:** none.
**Why:** 5.1.1(i): all apps must include a privacy policy link "within the app in an easily accessible manner".
**Depends:** policy URL must be live and match.

Acceptance criteria:
- [ ] Link in Settings or About opens `https://nostrajames.github.io/full-squish-site/privacy/`.
- [ ] Same link inside the G1 prompt and the add-key screen.
- [ ] The link text says "Privacy Policy" and works offline-fail gracefully (opens in the system browser).
- [ ] The same URL is entered in App Store Connect.

## G4. About and Licences screen

**Today:** none.
**Why:** 5.2.4 ("Don't suggest or imply that Apple is a source or supplier of the App") and 5.2.1 (third-party marks, our non-affiliation statement); open-source and font licences require their notices to ship with the app. Support email and version help App Review and users.
**Policy sentences that depend on it:** terms.md section 6 (no affiliation) and section 9 (open source and fonts); privacy.md section 12 contact.

Acceptance criteria:
- [ ] About shows app name, version and build, support email `mtb.fullsquish@gmail.com`, links to Privacy and Terms and Support pages.
- [ ] Brand disclaimer text: not affiliated with, endorsed or sponsored by any manufacturer named; names are trademarks of their owners; not made or endorsed by Apple or Anthropic.
- [ ] Licences screen lists every third-party package and font (Space Grotesk, JetBrains Mono, and all dependencies) with the full licence text. Generated from a dependency audit, not typed by hand.
- [ ] Sources screen or per-baseline link naming each manual and revision used for factory baselines.
- [ ] No brand logos anywhere in the app or screenshots.

## G5. Safety notice

**Today:** none.
**Why:** 1.4 ("If your app behaves in a way that risks physical harm, we may reject it"). 1.4.1 is about medical apps and does not directly apply, but the same logic does for advice that affects safety-critical equipment. The terms (section 3) and FAQ promise this notice.
**Policy sentences that depend on it:** terms.md section 3; support-faq.md "Are the suggestions safe to use?"; app-store-answers.md review notes ("The app says so at first launch and next to recommendations").

Acceptance criteria:
- [ ] First-launch notice, acknowledged once, saying: suggestions are starting points; not a substitute for the manufacturer's manual or a qualified mechanic; check pressure, spring and torque limits; ride at your own risk.
- [ ] A short line near every pressure, sag, click and spring suggestion, and under Wrench replies ("AI can be wrong. Check the manual.").
- [ ] Coil spring screen states the app makes no spring-rate recommendation.
- [ ] Factory baselines show their source; mid-range defaults say there is no sourced baseline.
- [ ] Notice reachable again from About.
- [ ] Wrench is labelled as AI in the chat UI.

---

## Still to confirm in code (no gate yet)

- In-app labels for Export, Reset all data and Remove key match privacy.md section 5 and the FAQ.
- The API key and chat content are never logged or written to disk outside the database.
- The app makes no network calls other than Anthropic (and Apple system services).
- No general web view is embedded (changes the age-rating answer).
- Minimum iOS version for the FAQ.
