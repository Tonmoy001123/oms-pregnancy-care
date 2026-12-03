Mom's Pregnancy Care — Mother's Joyful Pink Edition

Features:
- Refreshed soft blush/pink mother-and-baby dashboard inspired by the supplied reference image
- 40-week pregnancy journey
- Five daily meal sections with multiple sample options
- Add/delete custom foods
- Customizable meal times in Settings (defaults: 08:00, 11:00, 13:30, 16:30 and 20:00)
- Confirm "মা খাবার খেয়েছে" after eating; then the home-page countdown runs to the next scheduled meal
- Live digital clock and food countdown on the homepage (standalone Mom Timer Watch removed)
- Each of the five meal headings displays its scheduled time in 12-hour format
- Medicine name, dose, time, frequency, edit/delete
- In-app ongoing/upcoming medicine reminders; repeat every 10 minutes while app is open until confirmed
- Water tracker, Bengali/English toggle, localStorage and JSON backup export
- Offline app shell through service worker

Important limitations:
- Custom meal times must be in chronological order. Food and medicine reminders are checked while the app page is open/foregrounded; food reminders repeat every 10 minutes until the meal is confirmed. iOS may suspend timers and notifications when the app is closed or in the background. Reliable background alerts require a push-notification service/backend.
- Food times can be changed in Settings; saving updates meal headings, the next-meal countdown, and reminder schedule. A changed meal time creates a fresh reminder for that time.
- The countdown begins after the user confirms a due meal, and counts toward the next scheduled meal time.
- Meal suggestions are general examples, not individualized medical advice. Confirm nutrition and food safety with Finnish neuvola/healthcare professionals. Follow clinician/pharmacist instructions for medicines and doses.

Update existing GitHub Pages deployment:
1. Download and unzip this new ZIP on your computer.
2. Open your existing GitHub repository.
3. Before replacing files, download the old repository contents or create a backup branch.
4. Upload/replace the repository's existing site files with ALL files from this ZIP, keeping the same repository and Pages source folder (usually repository root).
5. Commit the changes to the branch/folder configured in Settings -> Pages.
6. Wait for GitHub Pages deployment to finish, then open the site URL and hard-refresh it.
7. If the old version remains cached, close the installed PWA, reopen the website, and refresh. The service worker cache version has been incremented.
8. On iPhone Safari, use Share -> Add to Home Screen. If the old home-screen app still shows, remove that old shortcut and add the updated site again.

Data safety:
- The app stores personal data in this browser's localStorage under the key "momcare". The updated app keeps this key to preserve existing browser data when the same origin/domain is used.
- Before updating, open the old app and use Backup Download. Keep the JSON backup safe.
- Do not change the GitHub Pages repository/domain/path if you want the same localStorage origin to remain. LocalStorage is tied to the exact origin; a different URL may not see the old data.

Pink V6 additions:
- Medicine frequency now includes every 2 days, every 3 days, and once weekly. These schedules repeat at the saved medicine time, anchored to the date the medicine entry was first created. Confirming a dose acknowledges only that occurrence; the next scheduled occurrence remains active.
- Existing medicine entries are migrated to a daily frequency by default when their previous frequency was stored as Bengali text.
- Foods in each meal section can be edited or deleted. Built-in food edits/deletions are saved for the corresponding 4-week menu cycle; custom foods remain editable/deletable.
- Add an extra meal section with its own title, time, and comma-separated food options. Extra meal sections also participate in meal-time reminders and the next-meal countdown.
- Medicine and food reminders still require the app to be open/foregrounded for reliable checking; background delivery is not guaranteed on iOS without a push service.


Pink V7 update:
- The homepage food list is now read-only: it shows meal choices and checkboxes, with no Edit/Delete controls.
- Edit and Delete controls remain in the Food Chart section only. Changes made there are saved to the shared momcare data and immediately reflected on the homepage food list.
- Service worker cache is bumped to mom-care-v7 so the updated interface is fetched after deployment.
