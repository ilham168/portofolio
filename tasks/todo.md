# Task List — Theme & i18n

## Slice 1 — Refactor hardcoded CSS colors to variables
- [x] Refactor hardcoded background, border, text, card, and glow colors in `protfile/style.css` to CSS variables in `:root`.
  - Acceptance: Dark theme values remain bit-for-bit identical to current production values.
  - Verify: Chrome headless screenshot diff comparing before and after on index.html.
  - Files: `protfile/style.css`
- [x] Commit Slice 1.

## Slice 2 — Theme toggle UI, localStorage, and anti-flash
- [x] Add inline anti-flash script in `<head>` and meta color-scheme/theme-color to all 5 HTML files.
- [x] Implement theme toggle button (desktop navbar + mobile menu) with sun/moon icons and dynamic aria-label.
- [x] Implement theme persistence in `localStorage` with `'dark' | 'light'` whitelist.
  - Acceptance: Reloading page preserves theme without flash; keyboard accessible.
  - Verify: Test simulated reload with localStorage preset; inspect `data-theme` on `<html>`.
  - Files: `protfile/index.html`, `protfile/project2.html` … `project5.html`, `protfile/style.css`, `protfile/script.js`
- [x] Commit Slice 2.

## Slice 3 — Light theme palette & dynamic elements (Particles + Blobs)
- [x] Add `[data-theme="light"]` token overrides for all sections, cards, text, buttons, and shadows in `style.css`.
- [x] Update `particles.js` to dynamically transition colors between dark and light themes without canvas reset or reload.
- [x] Adjust cyan background blobs for light theme with reduced opacity.
  - Acceptance: Light theme passes WCAG AA contrast; particles are clearly visible on light; dark theme remains 100% unchanged.
  - Verify: Headless screenshot capture in both themes; check computed styles and particle rendering.
  - Files: `protfile/style.css`, `protfile/particles.js`, `protfile/script.js`
- [x] Commit Slice 3.

## Slice 4 — i18n core engine & toggle UI (Navbar & Hero slice)
- [x] Create `protfile/i18n.js` with dictionary structure and safe DOM update engine (`textContent` + `setAttribute` only).
- [x] Add language toggle pill `[ EN | ID ]` in navbar and mobile menu with `aria-pressed`.
- [x] Tag Navbar and Hero elements with `data-i18n` and `data-i18n-attr`.
- [x] Wire language detection (navigator.language), localStorage persistence, and whitelist validation.
  - Acceptance: Clicking EN/ID instantly updates Navbar and Hero text; no `innerHTML` used; persists on reload.
  - Verify: `node --check protfile/i18n.js`; test language toggle and verify text changes.
  - Files: `protfile/i18n.js`, `protfile/index.html`, `protfile/style.css`, `protfile/script.js`
- [x] Commit Slice 4. (`fc42099`)

## Slice 5 — Complete i18n translation of `index.html`
- [x] Add complete Indonesian translations for About, Services, Projects, Contact, and Footer in `protfile/i18n.js`.
  - Note: the page has no `<footer>` element, so the dictionary omits that section.
- [x] Add `data-i18n` attributes to all visible text in `protfile/index.html`.
- [x] Update typewriter strings and CV download toast notification to follow active language.
- [x] Update `<title>` and `<meta name="description">` dynamically on language switch.
  - Acceptance: Whole `index.html` seamlessly translates between EN and ID; typewriter cycles translated phrases.
  - Verify: Visual inspection of all sections in ID and EN at 375px, 768px, 1280px; zero missing keys.
  - Files: `protfile/i18n.js`, `protfile/index.html`, `protfile/script.js`
- [x] Commit Slice 5. (`e0102cb`)

## Slice 6 — i18n translation for project detail pages (2–5)
- [x] Add translations for detail pages (`project2.html` – `project5.html`) in `protfile/i18n.js`.
- [x] Integrate `i18n.js` and theme toggle script into `project2.html` … `project5.html`.
- [x] Add `data-i18n` and `data-i18n-attr` to detail pages (titles, descriptions, back button, CTA, media labels).
  - Acceptance: All detail pages support both dark/light theme and EN/ID language toggle.
  - Verify: Test each detail page in headless Chrome for both themes and languages.
  - Files: `protfile/i18n.js`, `protfile/project2.html` … `project5.html`
- [x] Commit Slice 6. (`716eaa4`)

## Slice 7 — Polish, Accessibility, Responsive layout, and Audit
- [x] Verify keyboard accessibility, focus rings, and aria attributes for all toggles.
- [x] Test layout at 375px, 768px, and 1280px to ensure longer Indonesian text does not break styling.
- [x] Perform console error check and link validation across all 5 pages.
- [x] Audit contrast and reduced-motion behavior.
- [x] Prove the dark theme is unchanged vs. `redesign/web3-theme` (computed-style parity for every element and pseudo-element).
- [x] Fix the light-theme `--gradient-fill` final stop so white `--on-accent` text reaches AA (5.93:1).
  - Acceptance: Clean console, WCAG AA compliance, zero layout breakage, atomic commit.
  - Verify: Headless Chrome audit script with automated report.
  - Result: 0 failures across all audits. The only remaining contrast deviations are two
    pre-existing dark-theme pairs (`.cta-btn` 3.70:1, `.nav-link.active` 3.52:1) that are
    inherited verbatim from `redesign/web3-theme` and deliberately preserved.
  - Files: `protfile/style.css`, `protfile/particles.js`, `SPEC.md`
- [x] Commit Slice 7.
