# Task List — Web3 Redesign

## Slice 1 — Particle field

- [x] Create `protfile/particles.js` (Canvas 2D, no libraries).
  - Acceptance: count clamps to area/9000, max 150 desktop / 60 mobile; DPR ≤ 2; dots + dashes; blue palette; pointer/touch repel; return drift; pause on hidden; debounce resize; reduced-motion static; no allocations in the RAF loop.
  - Verify: `node --check`; browser screenshots; click a nav link through the canvas; DevTools FPS sample.
- [x] Add canvas element + particle CSS + include on `index.html` and `project2–5.html`.
  - Acceptance: canvas is fixed, full-screen, transparent, `pointer-events: none`; particles visible above section backgrounds and below content.
  - Verify: screenshots at 3 widths; background colors still match; no content covered.
- [x] Commit slice 1.

## Slice 2 — Tokens, base, navbar, hero

- [x] Replace tokens/base/background declarations in `style.css` while keeping background values exact.
- [x] Rebuild navbar (sticky blur, active highlight, mobile menu button) and hero layout.
- [x] Apply decided title, alt text, status badge, section label, gradient CTA.
- [x] Update `script.js`: mobile menu, active section, reveal, typewriter (reduced motion), header scroll.
- [x] Verify and commit.

## Slice 3 — About + Services

- [x] Rebuild About with glass highlights and fixed nesting.
- [x] Rebuild 5 service cards with mono IDs, glass, tech chips, hover glow/tilt.
- [x] Add reveal/tilt behavior and reduced-motion guards.
- [x] Verify and commit.

## Slice 4 — Projects + Contact

- [x] Rebuild 6 project cards with hash IDs, accessible links, tech chips.
- [x] Hide GitHub for projects 4 and 5; fix stray `</a>`.
- [x] Rebuild contact cards with AA contrast and all original links.
- [x] Verify and commit.

## Slice 5 — Project detail pages

- [x] Replace inline CSS with shared `style.css`; keep `#0f0f0f` background.
- [x] Add canvas, particles, shared header/back link, project meta, poster + `preload="none"` videos.
- [x] Preserve all text/media/links; fix Calendar typo.
- [x] Verify and commit.

## Slice 6 — Images

- [x] Generate 800/1200px WebP derivatives in `images/optimized/`.
- [x] Use `<picture>` with original fallback; add width/height; lazy below hero; eager hero.
- [x] Extract/assign video posters without re-encoding.
- [x] Verify and commit.

## Slice 7 — Verification

- [x] Console errors, failed requests, broken local links.
- [x] Responsive screenshots at 375/768/1280.
- [x] Background comparison; particle FPS; reduced motion; touch.
- [x] Lighthouse if executable; otherwise document manual checklist.
- [x] Verify and commit.

Lighthouse and Playwright are not installed, and `npx --no-install` cannot fetch them, so the manual checklist below was used instead.

Manual audit checklist (2026-10-19):

- [x] All 5 pages at 375/768/1280: no horizontal overflow, console errors, exceptions, failed requests, or 4xx responses.
- [x] Local links and anchors resolve; all images load from `images/optimized/`; all video posters return 200.
- [x] Background contract matches: body `#0a0a0a`, About/Services `#111111`, Projects `#0a0a0a`, detail pages `#0f0f0f`, home radial glow, and 6s/8s/10s-reverse blobs.
- [x] Canvas is `z-index: 1` with `pointer-events: none`; content is `z-index: 2`; header is `z-index: 1000`.
- [x] Particles run at 60–61fps; reduced motion draws a static field, reveals content, and disables transitions/tilt.
- [x] Touch shows the project overlay permanently with 44px links; the canvas does not intercept clicks.
- [x] Keyboard focus: 24 consecutive stops all show `2px solid #93c5fd` with a 3px offset.
- [x] Mobile menu sets `aria-expanded="true"`, locks scroll, moves focus into the menu, and restores focus on Escape.
- [x] Videos keep `preload="none"` and extracted posters; video files were not re-encoded.
- [x] No dead CSS classes or unused keyframes; `node --check` passes for both scripts.

## Slice 8 — Review

- [x] Self-review quality/security/simplification.
- [x] Confirm content inventory unchanged (approved edits only).
- [x] Final summary + local run instructions.

Self-review notes:

- No frameworks, build steps, or new runtime dependencies; only Google Fonts, Font Awesome, and local assets.
- No user-input paths, `eval`, or dynamic external URLs; external links keep `rel="noopener noreferrer"`.
- All original text, links, media, project order, and typewriter professions are preserved except the approved title, alt text, Calendar typo, hidden project 4/5 GitHub actions, and the redundant detail-page "My Featured Projects" heading replaced by the project label/title.
- Output is static and deployable from `protfile/`; no server state or secrets.

Local run instructions:

```bash
python3 -m http.server 4173 -d protfile
# open http://127.0.0.1:4173/
node --check protfile/particles.js
node --check protfile/script.js
```

Optional audit when Lighthouse is available:

```bash
npx lighthouse http://127.0.0.1:4173/index.html --form-factor=mobile --view
```
