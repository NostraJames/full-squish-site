<!--
DRAFT. Reviewed against the app code (branch feat/142-legal-gaps) on 2026-12-15: see docs/APP-GATES-REVIEW.md.
Open before publishing: (1) the app still needs the fixes listed in APP-GATES-REVIEW.md "Still change before App Review"
(consent copy should mention the psi/bar unit); (2) Anthropic's retention page must still be accurate (link in section 4);
(3) lawyer review.
-->

# Privacy Policy

**Full Squish** (the "app") and this website
Last updated: 15 December 2026

Full Squish is a mountain bike suspension tuning app made by **James Teeling**, an individual developer ("I", "me"). Contact: **mtb.fullsquish@gmail.com**.

## The short version

- Your bikes, tunes, rides and settings stay **on your device**. I do not receive them.
- No accounts. No analytics. No ads. No tracking. No cookies on this site.
- One optional feature, **Wrench**, sends your chat messages to **Anthropic** using **your own API key**. It is off until you add a key and agree. By default it sends only what you type, the chat so far, and whether you use psi or bar; your bike, tune and ride details are sent only if you switch them on. Section 4 explains exactly what is sent.
- You can export your data, reset it, or delete your key at any time.

## 1. What I collect

**Nothing.** The app has no backend and I run no servers for it. I cannot see your data, your key, or your chats.

## 2. What is stored on your device

- **Garage and tunes:** bikes, forks and shocks, saved tunes (click settings, sag, air pressure, coil spring rate), and rides.
- **Rider profile:** your name (if you enter one), weight, and your unit choices (psi/bar, lb/kg, mi/km).
- **App settings.**
- **Your Anthropic API key (if you add one):** stored in the iOS secure keychain on your device. It is kept on this device only (it does not sync to iCloud Keychain) and leaves it only as the credential for requests you make to Anthropic (section 4).

All of this stays on the device. If you back up your device (for example with iCloud Backup), your backup may include your garage and settings, and Apple's terms and privacy policy cover that backup. The key is stored so that it cannot be moved to another device, and it is not part of your exported data.

## 3. Things I do not do

- No accounts or sign-in.
- No analytics, crash-reporting SDKs, advertising, or tracking, and no sharing or selling of data. The app does not ask to track you across other companies' apps or sites.
- I do not use your data to build profiles.

## 4. Wrench (optional AI coach) and Anthropic

Wrench is an optional chat coach. It works only if **you** add **your own Anthropic API key**.

**How it works.** When you send a message, the app sends it **directly from your device to Anthropic's API**, using your key, under **your own Anthropic account**. The request does not pass through me. I never see your key or your chats. Anthropic bills usage to your account, and Anthropic's own terms and policies apply to you as their customer.

**What is sent.** Only when you use Wrench, and only after you allow it. From the app build that includes the default-off change (app issue #150), the two sharing switches start **off**.

*By default (both switches off), each message includes only:*

- your question and the chat so far;
- whether you show air pressure in psi or bar, because answers are written in that unit.

*If you switch on "Include my bike and tune", each message also includes:*

- the **bike**: make, model, year and frame type (not the nickname you gave it);
- its **fork and shock**: make, model, travel or stroke, eye-to-eye length, offset, whether air or coil, and the part's adjustment limits (click ranges, maximum spacers or tokens);
- your **active tune**: its name and its settings (clicks, air pressure, spacers or tokens, or coil spring rate and preload).

*If you switch on "Include recent rides", each message also includes:*

- up to your **4 most recent rides**: trail name, location text, mood and the note you wrote.

The two switches are independent. You choose them on the permission screen and can change them any time in Settings. Switching one on later does not send anything by itself; it applies from your next message.

It never sends your name, weight, email address, your other tunes, your bike's nickname, or your weight and distance units. What you type, and any tune names, ride notes, trail names and location text you switch on, are **free text you wrote**, so they may contain personal information (for example a place near your home). Please keep personal details out of them if you use Wrench.

The chat itself is not saved by the app: it is kept in memory and is gone when you close Wrench or the app.

**Your permission.** The app shows a screen listing what is sent by default and what each switch adds, and asks for your explicit permission before the first message is sent to Anthropic. Saving a key does not send anything. You can say "Not now", and the rest of the app works without Wrench.

**What Anthropic does with it.** This is Anthropic's practice, not mine, and it can change. At the time of writing (December 2026), Anthropic's published information says that for its API it deletes inputs and outputs from its backend within 30 days, with exceptions (for example content flagged for policy violations, and legal requirements), and its commercial terms say it does not train its models on customer content from its services. Read Anthropic's current documents for the details:

- Anthropic Privacy Policy: https://www.anthropic.com/legal/privacy
- Anthropic data retention: https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data
- Anthropic Commercial Terms: https://www.anthropic.com/legal/commercial-terms

**AI can be wrong.** Wrench's answers are generated by an AI model. See the [Terms](../terms/) before acting on any suggestion.

## 5. Your control

- **Export:** Settings > Data > Export data creates a JSON file you save wherever you choose. It does not contain your key.
- **Reset:** Settings > Data > Reset all data deletes your bikes, tunes, rides and profile, your saved key, your Wrench permission, and any cached export file.
- **Delete your key:** Settings > Coach > Remove key. That also withdraws your Wrench permission, so adding a key later asks again. Revoke the key in your Anthropic account to stop it working anywhere.
- **Withdraw permission:** turn off "Allow Wrench to send messages" in Settings > Wrench (AI coach), or remove the key. Sending stops immediately. Messages already sent to Anthropic are governed by Anthropic's retention (section 4); I cannot delete them for you, but you can contact Anthropic.
- **Delete the app:** removes its data from the device. Backups you made are separate. Remove your key first if you want it gone from the device keychain.

Because I hold none of your data, I have nothing to delete, correct or hand over on request. Your controls above do that directly.

## 6. This website

The site is plain static pages. It sets **no cookies**, uses no analytics, loads no third-party scripts or fonts, and uses no advertising. It is hosted on **GitHub Pages**. As with most web hosts, GitHub may log technical request information such as IP address, browser type and time under [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). I do not receive or use those logs.

## 7. Support emails

If you email **mtb.fullsquish@gmail.com**, I receive your email address and what you write. I use it only to reply and to fix problems, keep it only as long as needed to deal with your message, and do not share it. The mailbox is provided by Google, whose terms apply to that mailbox. You can ask me to delete your emails.

## 8. Other parties

- **Apple** (App Store, TestFlight): if you install through the App Store or TestFlight, Apple handles that under its own privacy policy. TestFlight feedback or crash reports you choose to send reach me through Apple.
- **Anthropic** (only if you use Wrench): see section 4.
- **GitHub** (website hosting): see section 6.

## 9. Children

The app is not directed to children under 13 and I do not knowingly collect personal information from anyone, including children. Wrench requires an Anthropic account, and Anthropic sets its own eligibility rules.

## 10. Your rights

Where laws such as the GDPR/UK GDPR or California law give you rights over personal data (access, deletion, correction, objection, complaint to a regulator), they apply to the data a controller holds. Apart from support emails (section 7), I hold none. If you are in the EU/UK you may also complain to your local data protection authority. I do not sell or share personal information as those terms are defined in California law.

## 11. Changes

If this policy changes I will update the date above. For a material change that affects what Wrench sends, the app will ask again before sending.

## 12. Contact

James Teeling, mtb.fullsquish@gmail.com

---

*Disclaimer for the owner: this is a plain-English draft, not legal advice. Have it reviewed before use.*
