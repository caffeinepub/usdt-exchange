# USDT Exchange

## Current State
- Full-stack USDT-to-INR exchange app (1 USDT = ₹118)
- Internet Identity (ICP) authentication — login opens an external II popup
- Landing page with "Login to Trade" button that triggers II login flow
- After login, ProfileSetup page collects name + UPI ID, then redirects to /dashboard
- AppLayout sidebar with nav links (Dashboard, Deposit, Exchange, Withdraw, History, Admin)
- DepositPage: form with USDT amount + transaction hash
- No QR code or crypto address shown to users on deposit page
- No neon/glow animations anywhere in the UI
- No custom login credentials (all auth via Internet Identity)

## Requested Changes (Diff)

### Add
- **Simple username/password login form** on LandingPage in place of the II login button. Default credentials: username `usdtking`, password `user4912`. On success, store auth state in localStorage/sessionStorage and show the main app (skip profile setup redirect — go straight to dashboard). No redirect to any external URL.
- **USDT deposit QR code** on DepositPage showing the uploaded QR image (`/assets/uploads/Screenshot-2026-03-04-201019-1.png`) with the crypto address `TTv5LNczW5ETb17i9ZF6CRDLtc9E9uLZXM` displayed below it and a copy-to-clipboard button.
- **Neon blinking/glowing lights effect** across the entire app — decorative animated neon light strips/orbs on all pages (Landing, AppLayout background), implemented as CSS keyframe animations + absolutely-positioned decorative elements. Colors: electric teal, gold, and magenta/pink neon. The lights should blink/pulse and have colored glow/blur effects.

### Modify
- **LandingPage**: Replace the Internet Identity login button with a simple username/password form. Keep branding and hero section. On correct credentials show dashboard; on wrong credentials show an error message. No external redirect.
- **AuthGate in App.tsx**: Support a local auth mode. If user is locally authenticated (localStorage flag), skip II identity check and render the app directly. Skip ProfileSetup for locally-authed users.
- **DepositPage**: Add a section at the top showing the QR code image and crypto address with copy button before the deposit submission form.
- **index.css**: Add neon glow and blink keyframe animations for use throughout the app.

### Remove
- No features removed.

## Implementation Plan
1. Add neon animation keyframes and utility classes to `index.css` (blink-neon, glow-pulse, neon-border animations).
2. Add decorative neon light components/elements to AppLayout and LandingPage background.
3. Modify `App.tsx` AuthGate to check localStorage for local auth (`usdt_local_auth`) and bypass II check if present. Skip ProfileSetup for local auth users.
4. Rewrite `LandingPage.tsx` login section: replace II button with username/password form. On submit validate against hardcoded `usdtking`/`user4912`, set localStorage `usdt_local_auth=true`, trigger re-render to show app.
5. Update `DepositPage.tsx` to show QR code image + crypto address + copy button at the top of the deposit form.
