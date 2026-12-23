# Mizan Personal Finance

Mizan is a local-first mobile web app. The HTML, CSS and JavaScript are the complete application. It does not call a finance API or send transactions to a server. Your ledger lives in this browser's IndexedDB, with a localStorage fallback. Use the JSON backup button regularly: browser data belongs to one browser/device and is not a cloud sync.

## Open it on a computer

Open `index.html` directly for a quick try. For offline caching and home-screen installation, serve the folder from HTTPS.

## Put it on your iPhone for free

GitHub Pages is one free HTTPS option:

1. Sign in to GitHub and create a new **public** repository. The repository contains only app code; your finance data is never uploaded there.
2. Upload every file from this folder to the repository's top level: `index.html`, `app.js`, `styles.css`, `manifest.json`, `sw.js`, and `icon.svg`.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then the `main` branch and `/ (root)`. Save.
4. Wait for GitHub Pages to show the HTTPS site address. Open that address on the iPhone in **Safari**.
5. Tap **Share** (square with arrow) → **Add to Home Screen** → **Add**. Open Mizan from the new home-screen icon.

The web app is free and does not need the App Store or a paid native build. The repository is public, so keep only these app files there. Financial data remains in Safari on the iPhone. A second phone or browser has separate data; use **Reports → Download full backup** and **Restore backup** to move data manually.

## Financial behavior

- Money is stored as integer cents (minor units of DH).
- First use: enter your salary, savings target and opening savings in Settings, and your monthly net spending amount in Budgets. Those personal amounts stay in the browser on your device.
- Enter the net amount you want to budget for the month, then enter weekly IN-WEEK and WEEKEND amounts. Mizan multiplies each by the number of weekly periods touched by that month, then splits the remaining monthly budget evenly across DIVERS weeks. If you leave the net amount at its suggested value, it uses salary minus the savings target and active credit installments. Switch DIVERS to manual from the Budgets page.
- The target is never booked as savings automatically. The explicit confirmation button records an actual contribution once per month. Other deposits and withdrawals are separate ledger entries.
- Transfers update the source and destination only; they are not income or spending. Expenses change the selected category balance.
- Active monthly credit installments reduce the available allocation. Repayments are recorded against a selected credit; full repayment marks it paid and removes future installments.
- Weekly balances use Monday–Friday and Friday–Monday periods. Each period starts with the configured weekly amount plus the prior period's surplus or deficit. A Return button takes you back to the screen you opened it from.
- Month-end report creation asks for actual received salary, extra income, savings and fixed obligations. It saves a report snapshot and prepares the next month only after confirmation.
- The reminder date is the last business weekday before the month's final calendar day. Saturdays, Sundays and holidays added in Settings move it earlier. Official Moroccan holiday dates are not downloaded automatically; add dates in Settings.

## Backups and privacy

IndexedDB persists across browser restarts on the same device, but clearing website data can erase it. Download a full JSON backup regularly and keep a copy outside the iPhone. CSV export is for the selected month. Do not store the backup in a public repository.

## Current limits

- No multi-device sync or automatic cloud backup. Each browser has its own local ledger; use the JSON backup to move data manually.
- Official banking holidays must be entered in Settings. iOS does not receive a background push reminder from this standalone build; a pending month-end check appears when you open the app.
- Weekly periods are fixed to Monday–Friday and Friday–Monday. Weekly carry is calculated from saved entries and the month-end report stores a snapshot, but there is no editable week-by-week close ledger.
- Reports export CSV. PDF export and full historical trend charts are not included.
- A free HTTPS host is still needed before the app can be added to the iPhone Home Screen. No live URL is included in this archive.

