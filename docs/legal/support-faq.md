<!--
DRAFT. Drafting aid, not legal advice.
Developer checks before publishing (also see docs/APP-GATES.md): confirm the in-app menu names used below (Settings, Export, Reset, Wrench key),
the minimum iOS version, and the current Anthropic console link.
-->

# Support and FAQ

**Full Squish**: mountain bike suspension tuning. Last updated: 15 December 2026

Need help? Email **mtb.fullsquish@gmail.com**. Include your iPhone model, iOS version, the app version (Settings > About & legal > About) and what happened. Please do not send your API key.

## Where is my data?

On your device only, in the app's local database. There is no account and no server. I cannot see or recover it. Details: [Privacy Policy](../privacy/).

## How do I export my data?

Settings > Data > Export data. The app creates a JSON file you can save to Files, AirDrop or share. Do this before deleting the app or changing phones, because I have no copy.

## How do I delete my data?

- **Everything in the app:** Settings > Data > Reset all data (also removes your saved key and Wrench permission). This cannot be undone.
- **Just your Wrench key:** Settings > Coach > Remove key (this also withdraws your Wrench permission).
- **Everything including the app:** delete the app from your device. Backups you made stay in your own backup until you delete them.

## Can I move my data to a new phone?

Restore your device backup, or export the JSON before you switch and keep it somewhere safe. (Importing it is not guaranteed in this version.)

## How do units work?

You can choose psi or bar, lb or kg, and mi or km. Changing a unit converts the values you see. Your saved values are not lost. If something looks wrong after switching, tell me.

## What are "factory baselines"?

For 40 of the 78 forks and shocks in the catalog, the app has a starting point taken from the manufacturer's published manual, with the source shown. The others start mid-range as a placeholder. Baselines are a reference, not a guarantee: always check the current manufacturer manual and the limits printed on your component. See the [Terms](../terms/).

## What about coil springs?

You pick the spring rate. The app does not recommend one. Use the manufacturer's spring chart or ask a qualified mechanic for the right rate for your weight and bike.

## Are the suggestions safe to use?

They are starting points. Check pressure, spring and torque limits, inspect your bike, and test carefully. You ride at your own risk. Full text in the [Terms](../terms/).

## What is Wrench and how do I set it up?

Wrench is an optional AI coach. It needs **your own Anthropic API key**, which you create in your Anthropic account (use Anthropic's current documentation to find the console). Paste it in Settings > Coach > AI coach key. The key is stored in your device's secure keychain, and chats go from your phone directly to Anthropic. Anthropic bills your account for usage. I never see your key or your chats. After you save a key, the app shows what will be sent and asks your permission before the first message. Turn sending off any time in Settings > Wrench (AI coach). By default, each message includes only your question, the chat so far, and whether you use psi or bar. Two switches (off by default, in Settings > Wrench (AI coach) and on the permission screen) add more: "Include my bike and tune" adds your bike (make, model, year, frame type), fork and shock details, and your active tune with its settings; "Include recent rides" adds up to 4 recent rides (trail, location text, mood, notes). It never includes your name, weight, email or other tunes. This applies from the app build that includes the default-off change (issue #150); earlier TestFlight builds had the switches on by default.

## Wrench says my key is invalid, or gives an error.

Check the key was copied completely, your Anthropic account has credit, and the key has not been revoked. Create a new key and replace the old one. Errors from Anthropic's service are outside my control.

## Is Wrench always right?

No. It is an AI and can be wrong. Treat it as a second opinion, not an authority.

## TestFlight problems

- **I cannot join the beta.** The public link may have reached its tester limit or been switched off. Email me.
- **The build disappeared or says it expired.** TestFlight builds expire after 90 days. Install the newer build from TestFlight.
- **It will not install.** Make sure your iOS is 15.1 or later (check the version shown in TestFlight), and that you have free space.
- **How do I send feedback?** In TestFlight, tap the app, then Send Beta Feedback (it can include a screenshot), or email me.

## I found a mistake in a sourced value.

Please email me the component, the value, and a link or page number for the right figure.

## Contact

James Teeling, **mtb.fullsquish@gmail.com**. I reply as soon as I can, but this is a one-person project.

*Full Squish is not affiliated with Fox, RockShox, SRAM, Öhlins or any other brand named in the app.*
