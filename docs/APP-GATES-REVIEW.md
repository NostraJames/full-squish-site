# App gates review: code vs policy and App Review

> **Update (owner, app issue #150):** the two Wrench switches now default OFF from the build that includes #150. This review was written when they defaulted on. G1/G2 findings still hold; the default-on caveats ("defaults-off would be the more conservative choice") are resolved. I have not re-read the #150 code, so confirm the consent screen shows what each switch adds.

Reviewed 2026-12-15 by the website/legal workstream. Read-only review of branch `feat/142-legal-gaps` (HEAD `adea855`, uncommitted edits in `app/settings.tsx` and one test were not part of what I read beyond the working tree state at review time) in `/home/nostromo17/Documents/Repos/fs-wt-legal`. Paths below are under `expo-stub/`. Not run on a device: this is a source read, so anything about runtime behaviour (the sheet opening, haptics, the first-launch overlay actually covering onboarding) is **not verified by running**. Not legal advice.

Guideline text: https://developer.apple.com/app-store/review/guidelines/ (footer "Last Updated: October 16, 2026").

## Verdict

| Gate | Verdict | One line |
|---|---|---|
| G1 consent before first send | **Met** | Enforced at send time in the only network path; two small copy inaccuracies (units, part ranges) |
| G2 context switches | **Met** | Switches in Settings and on the consent screen; prompt honours them |
| G3 privacy link | **Partly** | In Settings, About, consent screen. **Not** in the add-key sheet; `PrivacyLink` component is unused |
| G4 About / Licences / Sources | **Partly** | About and disclaimers met. Licences miss native pods and 12 packages have no text. Sources show host and year, not manual title or revision |
| G5 safety notice | **Met** | First-launch overlay, About, per-suggestion lines, AI label and warning. Coil line missing in mixed air/coil setups |

No gate has a blocking compliance gap in the code. The items most likely to hurt at App Review are in "Still change before App Review" below (dead policy links until the site is published, model id, `expo-dev-client`, the "Skip the manual" screenshot).

---

## G1. Consent before the first Wrench message: MET

Evidence:
- **One network path.** `Anthropic` is constructed only in `src/lib/ai/client.ts:73`. A grep of `app/` and `src/` finds no other use of the SDK, no `fetch`, and no key-validation call. Saving a key only writes to SecureStore (`src/components/AiKeyModal.tsx:56`) and does not contact Anthropic. So **no key check is sent before consent**.
- **Consent is read at send time**, before the key is even read: `client.ts:60-61` (`needsPrompt(consent)` throws `no-consent`). A stored key alone never enables sending (`AiKeyModal.tsx:26-31,63`). The UI also gates (`src/components/WrenchSheet.tsx:348-350`, `src/hooks/useWrenchStream.ts:106`).
- **Dev key** is read only under `__DEV__` (`src/lib/ai/key-store.ts:59-63`); it does not reach release builds (per the app lead's audit, `docs/audit/legal-audit.md` section 2).
- **Back/swipe records nothing**: no flag written, `needsPrompt(null)` is true (`app/wrench-consent.tsx:3-4`, `src/lib/ai/consent.ts:54-56`).
- **Explicit choice**: two buttons, "Allow and continue" / "Not now" (`wrench-consent.tsx:122-137`). Decline stores `allowed:false` (`consent.ts:81-83`) and shows "Nothing was sent" (`legal-copy.ts:29-30`).
- **Re-ask on change**: any stored version other than `CONSENT_VERSION` re-prompts (`consent.ts:10,54-56`). This depends on a developer remembering to bump it. Suggest a test that fails when `buildWrenchSystem` gains a field (see the list below).
- **Withdraw works**: Settings switch off calls `withdrawConsent` (`app/settings.tsx:402`, `consent.ts:85-87`); the next `streamCoach` re-reads storage and refuses (`client.ts:60-61`). Removing the key also clears consent (`settings.tsx:299-303`). Reset clears all flags and the key first (`src/lib/reset-data.ts:18-27`).
- **Chat is not stored**: held in React state only (audit section 2).
- **Logging**: only `console.warn` with a fixed reason code and HTTP status (`useWrenchStream.ts:100`, per audit). Errors never carry the key (`client.ts:41-48`).

Consent screen vs what is really sent (`src/lib/ai/wrench-prompt.ts`):

| Sent in the prompt | On consent screen / Settings | Match |
|---|---|---|
| Question and chat so far (`client.ts:85`) | `legal-copy.ts:13` | yes |
| Bike make, model, year, frame type; no nickname (`wrench-prompt.ts:88`) | `legal-copy.ts:14` | yes |
| Fork: make, model, travel, offset, air/coil (`:91-94`), max spacers (`:93,121`) | `:15` | yes, plus catalog limits (below) |
| Shock: make, model, stroke, eye-to-eye, air/coil (`:99-101`), max tokens | `:15` | yes, plus catalog limits |
| Fork and shock **click ranges** and max spacers/tokens (`:117-122`) | not listed | **minor omission**: catalog data about the part, not personal |
| Active tune: **name** and settings (`:108-111`) | `:16`, free-text warning names "Tune names" (`:22`) | yes |
| Up to 4 rides: trail, location text, mood, note (`:71-80`) | `:17` | yes |
| **Pressure display unit** (psi or bar) and air values written in it (`:66,143,180-181`) | not listed | **omission**: see below |
| Rider name, weight, email, other tunes, bike nickname | "Never sent" lists name, weight, email, other tunes (`:20`) | true: no code path reads `rider` (`wrench-prompt.ts:139-141`; test `__tests__/wrench-share.test.ts:80-82`) |

Two accuracy points:
1. **The rider's pressure unit is sent.** The test itself says "only the pressure display unit is ever included". The policy drafts said "does not send ... units". That is wrong: fixed in `privacy.md` and the FAQ. Suggest the consent copy say "whether you use psi or bar" (a copy change plus a `CONSENT_VERSION` bump, your call).
2. Air-pressure values in an active tune can reflect rider weight indirectly (the app uses weight to set starting pressure, `settings.tsx:173`). That is not sending weight, but the policy now says weight itself is not sent and does not claim more.

Default toggles are on (`consent.ts:22`). The screen still needs the explicit tap on "Allow and continue", so I treat that as explicit permission (5.1.2(i)). Whether defaulting the switches on is enough "data minimization" under 5.1.1(iii) is a judgement call; defaults-off would be the more conservative choice.

## G2. Context switches: MET

- Settings: "Include my bike and tune" and "Include recent rides" (`settings.tsx:407-422`; `legal-copy.ts:39-44`). Same switches on the consent screen (`wrench-consent.tsx:62-82`).
- The prompt honours them: with context off, no bike, part or tune (`wrench-prompt.ts:146,159-167`); rides off, no ride text (`:147,168`).
- The chat header states what is sent (`WrenchSheet.tsx:267,483`; `legal-copy.ts:52-57`).
- Independence: rides can be sent with context off. The consent screen shows the rides bullet whenever rides are on (`wrench-consent.tsx:82`). Good.
- The empty-chat line "I know your {nickname}..." (`WrenchSheet.tsx:502-505`) is local display only; the nickname is not in the prompt.

## G3. Privacy link: PARTLY

| Place | Evidence | Status |
|---|---|---|
| Settings | `settings.tsx:282` ("Privacy Policy", opens `PRIVACY_URL`) | yes |
| About | `about.tsx:40` | yes |
| Consent screen | `wrench-consent.tsx:109` | yes |
| Add-key sheet | `AiKeyModal.tsx`: no link. `src/components/PrivacyLink.tsx` says it is "Used in ... the add-key sheet" but **no file imports it** | **no** |

5.1.1(i) ("within the app in an easily accessible manner") is satisfied by Settings and About. The add-key criterion was mine. After saving a key the consent screen opens automatically (`AiKeyModal.tsx:29-32`) and has the link, so the practical gap is small. Fix: render `<PrivacyLink />` in `AiKeyModal.tsx` near line 124.

Links open the system browser (`src/lib/open-url.ts`, per audit). **They resolve only once the site pages are live.**

## G4. About, Licences, Sources: PARTLY

Met:
- About shows name and version (`about.tsx:34-36`), Privacy, Terms, Support, support email (`:40-43`), rows to Safety, Sources, Licences (`:47-49`).
- Brand disclaimer "not affiliated with, endorsed or sponsored by any manufacturer named in the app" and "not made or endorsed by Apple or Anthropic" (`about.tsx:52-53`, `legal-copy.ts:88-90`). That matches terms section 6 and 5.2.4.
- Licences list 422 packages; both fonts show the SIL OFL text including the Reserved Font Name clause (I checked `src/content/licenses.generated.json`). No manufacturer logos (audit section 6).

Not met:
- **Native notices**: React Native's Folly, glog, boost, fmt, SocketRocket etc. and SQLite are not covered (audit "Bigger items" 1).
- **12 packages have no licence text** (`boolbase, bser, client-only, drizzle-orm, fb-watchman, imurmurhash, metro-runtime, metro-source-map, react-remove-scroll-bar, server-only, standardwebhooks, tr46`; the audit counted 10, the generated file now shows 12). Apache-2.0 and MIT notices normally need the text.
- **Sources**: `app/sources.tsx:47` shows host and year only, not manual title or revision. My G4 criterion asked for both; Apple does not require it, but the FAQ and terms say a baseline is "shown with its source", which is true as worded. I removed any claim of "revision" from the drafts.

## G5. Safety notice: MET

- First launch: overlay mounted in the root layout (`app/_layout.tsx:78`), shown until acknowledged (`src/components/SafetyGate.tsx:16-18,27-37`), stored with a version (`src/lib/safety-ack.ts:7-20`), reachable again from About (`about.tsx:47`, `app/safety.tsx`). Text matches terms section 3 (`legal-copy.ts:61-71`). Runtime check that it covers onboarding was not done.
- Lines next to suggestions: sag (`app/tune/sag.tsx:317`), starting tune (`starting.tsx:157`), swap pressure (`swap-psi.tsx:193`), post-ride (`ride/post.tsx:291`), part page spring (`part/[id].tsx:428`), baseline source and "no sourced baseline" (`FactoryBaselineCard.tsx:26,65`).
- Wrench: "AI" label (`WrenchSheet.tsx:465`) and "AI can be wrong. Check the manual." under each reply (`:219`).
- Gap: on the sag screen the coil line shows only when **no** air part is shown (`sag.tsx:317`: `anyAirShown ? pressure : coil`). A bike with an air fork and a coil shock never sees "makes no spring-rate recommendation" there. Minor; the prompt itself forbids naming a rate (`wrench-prompt.ts:127`).

---

## Sentences in the website drafts: true, untrue, reword

Status after this review: **edited** means I changed the draft in this commit.

### privacy.md
| Sentence | Status |
|---|---|
| "Your bikes, tunes, rides and settings stay on your device"; "I cannot see ... your chats" | True (one network path, `client.ts:73`; no analytics, audit section 3) |
| "No accounts. No analytics. No ads. No tracking. No cookies on this site." | True for the app (audit; `PrivacyInfo.xcprivacy` `NSPrivacyTracking` false). Site is not built yet |
| Wrench "off until you add a key and agree" | True (`client.ts:60-61`) |
| §2 key "does not sync to iCloud Keychain" | True (`key-store.ts:40-43`) |
| §2 backups "may include this data" | Keep, but I do **not** claim the key is excluded: the code comment says it stays "out of iOS backups" (`key-store.ts:41`) and I could not verify that Apple behaviour. Say only that it cannot move to another device. **Edited** |
| §4 "depending on your Wrench settings" / "does not send ... units" | **Untrue before**: the psi/bar choice is sent; context and rides are switchable. **Edited** |
| §4 "Ride notes, trail names and location text are free text" | True, but tune names are free text too (`legal-copy.ts:22`). **Edited** |
| §4 "The app asks for your explicit permission before the first message" | True (`wrench-consent.tsx`, `client.ts:60`) |
| §4/§5 "remove your API key in the Wrench settings" | **Wrong label.** Settings > Coach > AI coach key > Remove key (`settings.tsx:331,337,368`). **Edited** |
| §5 withdraw | Now also a Settings switch "Allow Wrench to send messages" (`settings.tsx:398-405`). **Edited** |
| §5 Export / Reset labels | Export data, Reset all data (`settings.tsx:230,241`). Reset also clears the key, flags and cached export (`reset-data.ts`). **Edited** |
| §5 "Delete the app removes ... key from the keychain" | iOS may keep Keychain items after uninstall. I could not verify; **removed that claim** |
| §11 "app will ask again" for changed data | True while `CONSENT_VERSION` is bumped (`consent.ts:10`) |
| Chats not saved | Added: chat is memory-only (audit section 2) |

### terms.md
| Sentence | Status |
|---|---|
| §3 safety text | **Now true** (G5) and matches `legal-copy.ts:61-71` |
| §4 baseline "shown with its source" | True (`FactoryBaselineCard.tsx:65`, Sources screen) |
| §5 Wrench / own key | True |
| §6 non-affiliation, Apple and Anthropic | True (`about.tsx:52-53`) |
| §9 "listed in the app's Licences screen and on the Licences page" | **Partly**: Licences screen incomplete (G4); no website Licences page exists yet. **Edited** to drop the website page until built |
| §13 governing law | Still an owner decision |

### support-faq.md
| Sentence | Status |
|---|---|
| "Settings, then Export" / "Reset all data" / "Settings, then Wrench, then remove key" | **Labels wrong or approximate.** Now: Settings > Data > Export data; Settings > Data > Reset all data; Settings > Coach > Remove key. **Edited** |
| "app version (Settings, About)" | About is under Settings > About & legal > About. **Edited** |
| Wrench "does not include your name, weight, units or email" | **Untrue (units).** **Edited** |
| Wrench "change which context it includes" | **Now true**; added where. **Edited** |
| Minimum iOS | Audit says 15.1 (`project.pbxproj`). Added "iOS 15.1 or later"; confirm against the shipped build |
| "40 of the 78 forks and shocks" | Not checked in this review |
| Units: "saved values are not lost" | Consistent with stored psi (`wrench-prompt.ts:18`); not tested |
| Import of JSON | Not checked; wording left non-committal |

### app-store-answers.md
| Sentence | Status |
|---|---|
| Review notes "disclosure and asks for explicit permission" and "DO NOT SUBMIT until G1" | **True now.** Removed the warning; fixed steps to Settings > Coach > AI coach key > Add, then Allow and continue. **Edited** |
| Unrestricted Web Access: No | True, no web view (audit section 4) |
| Export key false; privacy manifest present | True per lead and audit section 7 |
| Option A "Data Not Collected" | Consistent with `PrivacyInfo.xcprivacy` (`NSPrivacyCollectedDataTypes` empty). **Keep manifest, App Store Connect and policy on the same option** |
| Option B data list | Reworded: free text includes tune name, trail, location text, notes; the "location" field is typed text, not device location, so I do not suggest a Location type (Apple's definition is lat/long resolution) |

## App Privacy label implications

- The code has no developer-side collection, so **Data Not Collected** (Option A) still matches the manifest, the audit and the policy. The consent flow does not change the label analysis: Apple's definition turns on whether *you or your third-party partners* can access the data, which the code supports (no relay).
- The consent screen, toggles and policy make Option A easier to defend under 5.1.2(i), but do not turn Anthropic into "not a recipient". If App Review insists, switch to Option B in App Store Connect; no build needed.

## Still change before App Review

1. **Publish the website pages first.** The app links to `/privacy/`, `/terms/`, `/support/` (`src/content/links.ts`). A 404 in review is a 5.1.1(i) / 2.1 problem.
2. **Check the model id.** `client.ts:81` uses `claude-opus-4-8`. I cannot confirm that id is valid; verify it against Anthropic's models page. If it is wrong Wrench fails for the reviewer (2.1).
3. **`expo-dev-client` is a production dependency** (audit section 3). Confirm a production EAS build has no dev menu or launcher.
4. **Screenshot headline "Skip the manual"** (`store_assets/src/compose.mjs:46`) contradicts the safety notice and terms section 3. Reviewers read screenshots (2.3). Reword; retake after the safety lines landed.
5. **Add `<PrivacyLink />` to `AiKeyModal`** and fix its caption (`AiKeyModal.tsx:125`): it says data is sent "along with your question, bike setup, and recent rides", which ignores the switches and consent. Suggest: "...along with what you have allowed it to share. You can change that in Settings."
6. **Consent copy**: add "whether you use psi or bar" and the part's adjustment ranges to the "includes" list, then bump `CONSENT_VERSION`.
7. **Add a test** that fails when the set of prompt inputs changes without a `CONSENT_VERSION` bump (snapshot the field list).
8. **Licences**: add native pod notices and vendor the 12 missing licence texts (audit "Bigger items").
9. **Sources**: store manual title and revision (audit item 3) if the owner wants the claim "each manual and revision".
10. **Coil line** on the sag screen for mixed air/coil bikes.
11. **Optional**: gate `console.warn` (`useWrenchStream.ts:100`) behind `__DEV__`; consider defaulting the share switches off.
12. **Demo key for review**: the reviewer path is Settings > Coach > AI coach key > Add > Allow and continue > open Wrench. Put the spend-limited key in App Store Connect only.
13. **Run on a device** (not done here): first-launch overlay over onboarding, consent route opening, withdraw, key removal, Reset.
