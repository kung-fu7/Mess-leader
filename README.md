# Mess Ledger — installable PWA with Share support

This folder is a complete, ready-to-host app. Once deployed and installed on an
**Android phone with Chrome**, PhonePe's (or any app's) **Share** button will list
"Mess Ledger" as a target — tapping it opens the app with the receipt image
already attached, ready for you to fill in the amount and who paid.

## Files
- `index.html` — the app itself
- `share-target.html` — tiny page the OS opens right after a share
- `sw.js` — service worker (makes the app installable + catches shared images)
- `manifest.json` — declares the app as installable and registers it as a Share Target
- `storage.js` — shared IndexedDB storage (roommates, entries, receipts)
- `icon-192.png`, `icon-512.png` — app icons

## Why hosting is required
Share Target only works for **installed, HTTPS-hosted** PWAs — it cannot work
from a file opened locally (`file://`) or from inside a chat interface. You need
a real HTTPS URL.

## Deploy in 5 minutes (pick one, all free)

### Option A — GitHub Pages
1. Create a new GitHub repo, e.g. `mess-ledger`.
2. Upload all files in this folder to the repo root.
3. Go to **Settings → Pages**, set source to the `main` branch, root folder.
4. Your app will be live at `https://<your-username>.github.io/mess-ledger/`.

### Option B — Netlify (drag and drop)
1. Go to https://app.netlify.com/drop
2. Drag this whole folder onto the page.
3. Netlify gives you an HTTPS URL immediately (e.g. `https://random-name.netlify.app`).

### Option C — Vercel
1. `npm i -g vercel` (or use the Vercel dashboard's "Add New Project" → drag-and-drop).
2. From inside this folder, run `vercel --prod`.

## Installing it on your phone (Android + Chrome)
1. Open your deployed URL in Chrome on your phone.
2. Tap the **⋮ menu → "Add to Home screen" / "Install app"**.
3. Open it once from the home screen (so the service worker registers and Chrome
   recognizes it as a share target — this can take a moment, sometimes needs the
   app opened once and the phone's Chrome restarted).

## Using it with PhonePe
1. Complete a payment in PhonePe.
2. On the success screen, tap **Share**.
3. **Mess Ledger** should now appear in the share sheet alongside WhatsApp etc.
4. Tap it — the app opens with the payment screenshot already attached as the
   receipt. Fill in amount, category, paid by, and split — tap **Add entry**.

## Important limitations
- **Android + Chrome (or other Chromium browsers) only.** iOS Safari does not
  support the Web Share Target API — this is a platform limitation on Apple's
  side, not something fixable in the app.
- PhonePe's Share button shares an **image** of the success screen, not
  structured payment data — so the amount still needs to be typed in by hand
  (PhonePe doesn't hand over a machine-readable amount/date to third-party apps).
- Data is stored locally on the device (IndexedDB), per browser/installation —
  it doesn't sync between your phone and a roommate's phone automatically.
