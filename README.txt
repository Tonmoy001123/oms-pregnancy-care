Mom's Pregnancy Care — PWA starter

Files:
- index.html: app interface
- app.js: food selection, custom foods, medicine list, week setting, water tracker, local storage
- manifest.webmanifest: install metadata
- sw.js: offline app shell cache
- icon-192.png and icon-512.png: app icons

How to install on iPhone 16 Pro Max:
1. Upload the contents of this folder to an HTTPS website (for example, a static hosting provider).
2. Open that HTTPS address in Safari on the iPhone.
3. Tap Share -> Add to Home Screen -> Add.
4. Open the installed app and set the current pregnancy week in Settings.

Important limitations:
- This is a working starter PWA source, not yet published on a public website.
- iPhone installation requires HTTPS hosting. A ZIP file alone cannot be installed as a Home Screen app.
- Food/medicine selections and custom entries are saved locally in that iPhone browser using localStorage. Export a backup before clearing Safari website data or changing devices.
- The app includes basic notification permission testing, but it does not yet schedule reliable timed reminders. Reliable scheduled push notifications require a push service/backend and additional setup.
- The sample meal ideas are general examples, not a medical diet. Confirm food safety and personal nutrition needs with Finnish neuvola/healthcare professionals. Follow clinician instructions for medicines and doses.
- The app's 10-month journey is represented as 40 weeks; pregnancy dating should follow the dating confirmed by neuvola/ultrasound.
