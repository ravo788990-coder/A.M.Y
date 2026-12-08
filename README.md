# AMY — Assistant Made for You

A local-first personal assistant web app by Transformative TSG.

## Run it
Open `index.html` in a modern browser, or serve this folder with a local static server. No build step is required.

## Included in this stage
- Animated CSS AMY character and conversational microcopy.
- Friendly, Sassy and Savage personality modes with a daily roast.
- Forgotten Things Detector using user-entered life notes, overdue reminders and upcoming recurring payments.
- Recurring bill/renewal calculations with weekly, monthly, quarterly and yearly frequencies.
- Month calendar with selectable days and events.
- Reminders with date, time, repeat choice and priority.
- Browser notifications (permission required).

## Important limitations
This is a front-end prototype. Data is stored in the browser's LocalStorage on the current device. It does not sync across devices, send background push notifications while the browser is closed, read email/bank accounts, or use an AI model. The detector is transparent rule-based logic, not an AI inference engine. Recurrence calculations are estimates; verify actual supplier billing dates and amounts.

## GitHub Pages
Create a repository named `amy-assistant`, upload the contents of this folder (not the outer ZIP folder), then in Settings → Pages choose Deploy from a branch → `main` → `/ (root)`.

## Privacy
Do not enter passwords, full payment card numbers, banking credentials, or sensitive identity documents. LocalStorage is not encrypted. Clear browser site data to remove local app data; export/backup functionality is not included in this prototype.
