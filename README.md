# Coop TD Promo Hub — starter prototype

This is a responsive public-facing website prototype. It is intentionally **not connected** to Coop TD and cannot create, validate, or redeem real in-game rewards.

## Files
- `index.html` — public landing page and demo coupon-entry form
- `styles.css` — responsive design
- `script.js` — demo-only form response

## Preview locally
Open `index.html` in a browser. You can also unzip this folder on a Windows laptop and open it from File Explorer.

## Free public hosting with GitHub Pages
1. Create or sign in to a GitHub account.
2. Create a new public repository, for example `cooptd-promo-hub`.
3. Upload `index.html`, `styles.css`, and `script.js` to the repository root.
4. Open repository **Settings → Pages**.
5. Under build and deployment, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish the site. The published URL will be shown in Settings → Pages.

## Before adding real redemption
Obtain written authorization from the game publisher and ask for its official API or coupon administration process. Do not imitate private endpoints, guess coupon formats, or collect players' game passwords.

A production system needs:
- server-side API integration provided or approved by the publisher
- administrator authentication and role-based permissions
- server-side code generation and validation
- redemption limits and duplicate-redemption protection
- audit logs, rate limiting, and abuse prevention
- privacy notice and secure handling of any player identifiers

## Important hosting note
GitHub Pages hosts static files only. It cannot securely store API keys or run privileged code-generation logic. A backend and database will be needed for the admin and redemption features. Never put secret keys in browser JavaScript or a public repository.
