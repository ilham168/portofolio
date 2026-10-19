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

- [ ] Replace inline CSS with shared `style.css`; keep `#0f0f0f` background.
- [ ] Add canvas, particles, shared header/back link, project meta, poster + `preload="none"` videos.
- [ ] Preserve all text/media/links; fix Calendar typo.
- [ ] Verify and commit.

## Slice 6 — Images

- [ ] Generate 800/1200px WebP derivatives in `images/optimized/`.
- [ ] Use `<picture>` with original fallback; add width/height; lazy below hero; eager hero.
- [ ] Extract/assign video posters without re-encoding.
- [ ] Verify and commit.

## Slice 7 — Verification

- [ ] Console errors, failed requests, broken local links.
- [ ] Responsive screenshots at 375/768/1280.
- [ ] Background comparison; particle FPS; reduced motion; touch.
- [ ] Lighthouse if executable; otherwise document manual checklist.
- [ ] Verify and commit.

## Slice 8 — Review

- [ ] Self-review quality/security/simplification.
- [ ] Confirm content inventory unchanged (approved edits only).
- [ ] Final summary + local run instructions.
