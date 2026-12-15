# App Store Connect: answers to paste

Last updated: 2026-12-15. **Drafting aid, not legal advice.** Wording of App Store Connect screens changes: where I could not read Apple's exact screen text this session, the answer says so. Apple's sources are in `docs/REQUIREMENTS.md`.

**Never paste a real API key into this repo.** The demo key below goes into App Store Connect only.

## 1. App information

| Field | Answer |
|---|---|
| Bundle ID | `com.fullsquish.app` |
| App id | `6773829015` |
| Name (max 30 chars) | Full Squish |
| Subtitle (max 30) | Suspension tuning notebook (suggestion; no brand names) |
| Primary / secondary category | Sports / Utilities (owner decision; avoid Health & Fitness and Kids) |
| Copyright | `2026 James Teeling` |
| Privacy Policy URL | https://nostrajames.github.io/full-squish-site/privacy/ |
| Support URL | https://nostrajames.github.io/full-squish-site/support/ |
| Marketing URL (optional) | https://nostrajames.github.io/full-squish-site/ |
| Privacy Choices URL (optional) | Leave blank, or use the privacy page (section 5). |
| Keywords (max 100 bytes) | Do **not** include Fox, RockShox, Ohlins, SRAM, etc. Use generic terms: mtb, suspension, sag, fork, shock, tune, mountain bike, setup. |
| Sign-in required | No |
| Developer name shown | James Teeling (individual account, set at first app creation, cannot be changed) |

Description tip: you may refer to brands in plain text only where necessary and accurate, with a non-affiliation line at the end. Safer: say "settings for popular forks and shocks".

## 2. App Privacy (nutrition label)

**Recommended answer (Option A):**

- "Do you or your third-party partners collect data from this app?" -> **No** ("No, we do not collect data from this app", per a summary of Apple's page; verify the exact wording on screen). Result: "Data Not Collected".
- **Re-assessed for the default-off build (issue #150):** the answer stays **A**. Apple's test is whether data is transmitted off the device so that *you and/or your third-party partners* can access it; that depends on who can reach the data, not on how much is sent, so default-off does not change the definition question. It does make A easier to defend: by default only what the rider types, the chat so far and psi/bar leave the device, the rider must tap "Allow and continue", and bike/tune or ride data goes only if the rider flips a switch (5.1.1(iii) data minimization, 5.1.2(i) permission). If you prefer the cautious route, B is now simpler (see below). Owner decision; the recommendation changes only if App Review disagrees.
- Reasoning: Apple defines "collect" as transmitting data off device so that "you and/or your third-party partners" can access it longer than needed in real time. I (the developer) cannot access any data. Wrench sends rider-chosen content directly to Anthropic with the rider's own key and account; Anthropic is not an SDK or partner whose code is embedded. This is my interpretation: Apple does not address this case. See `REQUIREMENTS.md`.

**Fallback (Option B), if App Review asks or the owner prefers caution:**

| Question | Answer |
|---|---|
| Data type | User Content -> **Other User Content** (the free-form chat). That alone covers the default. Bike/tune and ride text only go if the rider switches them on, and are also free text under Other User Content. Wrench context contains no weight, name or health data (verified by the website lead against the code). The psi/bar setting is not a data type Apple lists, so it needs no entry. The ride "location" is typed text, not device location, so I do not suggest a Location type. |
| Purpose | **App Functionality** only |
| Linked to the user's identity? | No (no account; I cannot link it to anyone) |
| Used for tracking? | No |
| Other types (contact, identifiers, usage, diagnostics, location...) | Not collected |

You can change the label at any time without a new build.

## 3. Age rating

Apple's current questionnaire (read this session as category lists, not the exact questions) covers: In-App Controls, Capabilities, Mature Themes, Medical or Wellness, Sexuality or Nudity, Violence, Chance-Based Activities. Suggested answers:

| Category | Item | Answer |
|---|---|---|
| In-App Controls | Parental Controls / Age Assurance | No |
| Capabilities | Unrestricted Web Access | No (answer Yes only if the app embeds a general web view) |
| Capabilities | User-Generated Content | No (nothing is shared with other users) |
| Capabilities | Social Media / Messaging and Chat / Shared Location | No |
| Capabilities | Advertising | No |
| Mature Themes | Profanity, Horror/Fear, Alcohol/Tobacco/Drugs, Dating | None |
| Medical or Wellness | Medical or Treatment Information / Health or Wellness Topics | None (bike setup, not health) |
| Sexuality or Nudity | all | None |
| Violence | all | None |
| Chance-Based Activities | all | None |
| Made for Kids | Do not select |

Expected rating: **4+**. Caveats: (1) Apple has no AI-chatbot item in what I read; Wrench replies come from a third party, so a reviewer may ask. Be ready to explain that it only discusses bike setup and that the rider uses their own account. (2) If Apple's screen has a question I could not see, answer it honestly. (3) Apple's page said an "Unrated" app cannot be published and that "Made for Kids" cannot be changed after approval.

## 4. Export compliance

- Info.plist: `ITSAppUsesNonExemptEncryption` = **NO** (boolean false).
- Apple's text: set to NO if the app, "including any third-party libraries it links against", uses no encryption "or only uses forms of encryption that are exempt from export compliance documentation requirements"; encryption "built into the operating system", such as HTTPS through URLSession, is exempt.
- If the questionnaire still appears in ASC, choose that the app uses only encryption in the OS / standard HTTPS. Exact wording was not retrieved.
- Check first: no custom crypto, no encrypted export file, no bundled crypto library. If any exists, stop and re-assess (documentation may be needed).
- Uncertain: Apple does not say whether an exempt-only app needs anything for France.

## 5. EULA, content rights, DSA

- **EULA:** use Apple's standard EULA (do not add a custom one).
- **Content rights:** owner decision. If no manual text, images, diagrams or logos are used: "does not contain, show, or access third-party content" is defensible. Otherwise answer Yes and confirm rights.
- **DSA trader status:** owner decision. Trader (individual): address or P.O. Box, phone and email are published on EU product pages, with verification. Non-trader: nothing published, and EU consumers are told consumer-protection law does not apply to contracts with you. **No address or phone is in this repo.**

## 6. TestFlight test information

| Field | Answer |
|---|---|
| Beta App Description (required; mention default-off sharing if testers are on the #150 build) | "Full Squish is a local-only mountain bike suspension tuning notebook. All data stays on your phone. Please test creating a bike, saving a tune, changing units, exporting and resetting data. Wrench (AI coach) is optional and needs your own Anthropic API key." |
| Feedback Email (required) | mtb.fullsquish@gmail.com |
| Public link | Enable only when ready. Set a tester limit. Disable the link when the limit is reached. |
| Builds | Expire after 90 days. Plan a fresh build before then. |

## 7. Notes for App Review (paste)

```
Full Squish is a local-only mountain bike suspension tuning notebook. There are no accounts, no backend, no analytics, no ads and no tracking. All data (bikes, tunes, rides, rider name/weight/units) is stored in a local SQLite database on the device. The only data portability features are a JSON export and a "Reset all data" button.

Everything works without signing in. You can explore: add a bike, choose a fork or shock, save a tune, change units, try the coil spring flow (the app does not recommend a spring rate), export and reset.

Optional feature: "Wrench", an AI coach. It is off until the user pastes their OWN Anthropic API key (stored in the iOS Keychain; never sent to us). Chats go directly from the device to Anthropic's API under the user's account; we run no server. The app shows a permission screen and asks for explicit permission before the first message is sent (Guideline 5.1.2(i)). In the build that includes #150, the two sharing switches ("Include my bike and tune", "Include recent rides") are OFF by default: unless the user switches them on, a message contains only the user's question, the chat so far and the pressure unit (psi or bar). Switching them on adds bike, fork/shock and active tune, or up to 4 recent rides (trail, location text, mood, notes). Wrench is not needed for any other feature.

To test Wrench without your own key, use this temporary demo key (a dedicated, spend-limited key that will be revoked after review):
    [PASTE DEMO KEY HERE IN APP STORE CONNECT ONLY - never commit to git]
Steps: Settings > Coach > AI coach key > Add > paste key > Save (the permission screen opens; the two switches are off, tap "Allow and continue"; optionally switch them on to see bike and ride context used) > open the Wrench orb and ask, for example, "My fork feels harsh on small hits, what should I try?"

Safety: suspension advice is a starting point, not a substitute for the manufacturer's manual or a qualified mechanic. The app says so at first launch and next to recommendations. Factory baselines come from manufacturers' published manuals, shown with sources. The app is not affiliated with any brand named in it. We do not use brand logos.

Privacy policy: https://nostrajames.github.io/full-squish-site/privacy/
Support: https://nostrajames.github.io/full-squish-site/support/
Contact: mtb.fullsquish@gmail.com
```

**Demo key checklist (owner):** create a key just for review in a separate Anthropic workspace if offered, set a low spend limit if the console allows (verify), paste it only into ASC review notes, and **revoke it after approval**. Apple's guideline 2.1 allows a built-in demo mode in place of a demo account only "with prior approval". The review contact fields in ASC (name, phone, email) are not shown on the App Store (not verified this session): use the support email, and a phone is the owner's call.

## 8. Before you press Submit

- Privacy page, support page and terms page are live at the URLs above.
- In-app: link to privacy policy, Wrench consent screen, safety notice, licences screen, About with brand disclaimer.
- Screenshots show no real personal data, no brand logos.
- Gates G1 to G5: see `docs/APP-GATES-REVIEW.md` (G3/G4 partly met; fix the list there first). Site pages must be live because the app links to them.
- Keep `PrivacyInfo.xcprivacy`, the App Store label and the policy on the same option (A or B).
- Replace the screenshot headline "Skip the manual".
- Info.plist export key is false (verified) and `PrivacyInfo.xcprivacy` exists (verified); check Xcode's privacy report on the archive.
- ASC answers match this file; Option A/B for the label decided by the owner.
