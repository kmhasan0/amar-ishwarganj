# আমার ঈশ্বরগঞ্জ — Website (v1.7.22, web)

Static website version of the v1.7.22 Admin extension (NewURL build, promotion-detail fix included).

## Files
- `index.html` — home / search / categories / promotion / submit / settings (loads `shim.js`, `cloud-config.js`, `app.js`)
- `admin.html` — admin panel (loads `shim.js`, `auth-config.js`, `admin.js`)
- `app.js` — former popup.js, `popup.html` references changed to `index.html`
- `shim.js` — chrome.storage.local + chrome.runtime backed by localStorage (same data keys as the extension, prefixed `ishwarganj:`)
- `cloud-config.js` — Apps Script Web App URL (same deployment as the extension)
- `admin.js` — admin code, API_URL is the same new deployment
- `auth-config.js` — admin password verifier (salted PBKDF2 hash only, same as extension)
- `style.css`, `logo.png`

## Backend
No Apps Script redeploy needed. Same Google Sheet + same Web App URL as the v1.7.22 NewURL extension. Data, submissions, promotion, notice and admin token all go to the same backend.

## Hosting
Upload all files (at the root of the hosting folder) to any static host — GitHub Pages, Netlify, Vercel, or any web hosting. Open `index.html`. No build step, no server code.
