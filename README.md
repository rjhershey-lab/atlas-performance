# ATLAS V1
A dependency-free, editable mobile-first PWA. No account or API key required for local features.

## Run on computer
Extract ZIP, open folder in VS Code. Open index.html for basic tracking, or run `python -m http.server 8000` from this folder and visit http://localhost:8000. Use a local server for service worker testing.

## Phone installation (free hosting)
Create a GitHub repository, upload the contents of this folder to its root, then Settings > Pages > Deploy from a branch > main / root. Open the published HTTPS URL in iPhone Safari, Share > Add to Home Screen. Public repository means source code is public; do not upload personal backup files or API keys. Local data is separate on each browser/device. Export/import JSON to transfer manually. Hosting is not performed by this package.

## Edit
style.css: theme variables and layout. app.js: default profile, food library, training plans, calculator, rendering and persistence. index.html: shell. manifest.json and icon.png: installation branding. sw.js: offline shell cache; bump cache version after changes. No build tooling required.

## Scope and limitations
Food photos can be captured and previewed, but there is no automatic food recognition yet. Use manual macros or the approximate food library. Live AI needs a secure backend with a vision provider and nutrition database; never put secret keys in browser code. No barcode scanning, live influencer retrieval, conversational AI, accounts, cloud sync or Apple Health in V1. Coach is rule-based. The training plan is original, not an authenticated celebrity routine. Initial profile is provisional; verify it in Settings. Food values are estimates, not medical advice. Backups contain personal data; store privately. Browser storage may be cleared. Public release needs privacy policy, accessibility/security testing and account/data architecture if syncing. 

The GitHub starter uses generic sample profile values; enter your own in Settings. Never upload exported personal logs to a public repository.

## V1.6
Local-first training preferences, template routines, optional injury flags, cardio timer and history, recovery check-ins, weekly activity totals. Legacy owner sync remains opt-in; never share its code. Browser storage is not encrypted and may be cleared; export backups. Food scan sends images to the configured AI service. No multi-user authentication or encrypted cloud storage yet. Injury flags are not medical advice. Upload app.js, index.html, style.css and sw.js together.
