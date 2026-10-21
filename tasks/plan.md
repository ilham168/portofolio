# Implementation Plan — Theme & i18n (Dark/Light + Bilingual)

Spec: `SPEC.md`
Branch: `feature/theme-i18n`
Root: `protfile/`

## Strategy

Deliver changes through small, verifiable, thin vertical slices. Each slice is tested and verified in headless browser before committing atomically. No code proceeds without passing verification.

---

## Slices & Dependencies

| Slice | Focus | Dependencies | Files Touched | Verification |
|---|---|---|---|---|
| **Slice 1** | Refactor hardcoded CSS colors to variables | — | `protfile/style.css` | Screenshot diff on Dark theme to guarantee 100% visual identity. `node --check`. |
| **Slice 2** | Theme toggle UI, localStorage, and anti-flash | Slice 1 | `protfile/index.html`, `protfile/project2–5.html`, `protfile/style.css`, `protfile/script.js` | Anti-flash test in `<head>`, toggle clicks persist in `localStorage`, keyboard accessibility. |
| **Slice 3** | Light theme palette & dynamic elements (Particles + Blobs) | Slice 2 | `protfile/style.css`, `protfile/particles.js`, `protfile/script.js` | Visual verification of light theme on all sections, particle contrast, smooth theme switch without reload. |
| **Slice 4** | i18n core engine & toggle UI (Navbar & Hero slice) | Slice 2 | `protfile/i18n.js`, `protfile/index.html`, `protfile/style.css`, `protfile/script.js` | Language toggle switches Navbar & Hero synchronously, localStorage persistence, anti-flash, no `innerHTML`. |
| **Slice 5** | Complete i18n translation of `index.html` | Slice 4 | `protfile/i18n.js`, `protfile/index.html`, `protfile/script.js` | Full page translation check (About, Services, Projects, Contact, Typewriter, CV notification, metadata). |
| **Slice 6** | i18n translation for project detail pages (2–5) | Slice 5 | `protfile/i18n.js`, `protfile/project2.html` … `project5.html` | Verification of detail pages in EN and ID, nav back links, media labels, metadata. |
| **Slice 7** | Polish, Accessibility, Responsive layout, and Audit | Slice 1–6 | All HTML/CSS/JS files | Headless Chrome audit at 375px/768px/1280px across both themes and both languages. Zero console errors. |

---

## Verification Checkpoints

After each slice:
1. `node --check` on all modified JavaScript files.
2. Headless Chrome screenshot and DOM check at 375px, 768px, and 1280px.
3. Verify zero console errors, zero failed requests.
4. Verify accessibility (focus visible, aria attributes).
5. Verify no regressions on dark theme.
6. Commit atomically.

---

## Risks & Mitigations

| Risk | Mitigation |
|---|---|
| FOUT (Flash of Unstyled Theme / Language) | Blocking inline script in `<head>` setting `data-theme` and applying language translations before initial paint. |
| XSS through translations | Strict adherence to `textContent` and `setAttribute` exclusively. No `innerHTML` usage anywhere. |
| Corrupt or manipulated localStorage values | Strict whitelist validation (`theme === 'dark' \|\| theme === 'light'`, `lang === 'en' \|\| lang === 'id'`). |
| Inadvertent dark mode color shifts | CSS variable refactoring verified with pixel-level screenshot diffing before any light rules are activated. |
| Particles reload or stutter when toggling theme | Dynamic color re-reading via custom event / observer without re-creating particle array or resetting `(x, y)` coordinates. |
| Indonesian text overflows on narrow screens (375px) | Responsive verification for pill buttons, badges, navbars, and card titles with flex-wrap and clamp spacing. |
