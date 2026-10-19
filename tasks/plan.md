# Implementation Plan — Web3 Redesign

Spec: `SPEC.md` (approved 2026-10-19)
Branch: `redesign/web3-theme`
Site root: `protfile/`

## Strategy

Ship thin vertical slices. Each slice is verified before the next one starts and committed atomically. The particle field goes first because it is the riskiest new subsystem and because its z-index contract affects every later layout decision.

## Order

| # | Slice | Depends on | Files |
|---|---|---|---|
| 1 | Particle field on the existing design | — | `particles.js`, `style.css`, 5 HTML pages |
| 2 | Design tokens, base layer, navbar, hero | 1 | `style.css`, `script.js`, `index.html` |
| 3 | About + Services | 2 | `style.css`, `index.html`, `script.js` |
| 4 | Projects + Contact + HTML cleanup | 3 | `style.css`, `index.html`, `script.js` |
| 5 | Project detail pages 2–5 | 2 | `style.css`, `project2–5.html` |
| 6 | WebP derivatives, responsive images, video posters | 2 | `index.html`, `project2–5.html`, `images/optimized/*` |
| 7 | Accessibility/performance polish + browser verification | 1–6 | all |
| 8 | Self-review, simplification, final docs | 7 | all |

## Verification Checkpoints

After every slice:

1. `node --check protfile/particles.js && node --check protfile/script.js`
2. Serve: `python3 -m http.server 4173 -d protfile`
3. Chrome headless screenshots at 375×812, 768×1024, 1280×900.
4. Console errors: CDP/Playwright if available; otherwise manual checklist.
5. Confirm background contract unchanged.
6. Commit with a small, descriptive message.

## Risks / Mitigations

| Risk | Mitigation |
|---|---|
| Canvas hides section backgrounds or covers content | Canvas `z-index: 1`; content containers `z-index: 2`; header `z-index: 1000`; verify with screenshots |
| Particle canvas blocks clicks | `pointer-events: none`; verify links/buttons |
| Blob + particle field too busy | Compare screenshot; lower particle count only if needed and report |
| Lighthouse < 90 due to 2.6MB/about image and CDN fonts | WebP derivatives, `width/height`, lazy loading, preconnect, eager hero |
| Massive videos hurt project pages | `preload="none"` + poster; no re-encode |
| Mobile menu overflow/scroll lock | `aria-expanded`, Escape, click-outside, body lock, resize close |
| Reduced motion ignored | CSS media query + JS `matchMedia` guard + static particle draw |
| Content drift during rewrite | Diff every section against the inventory before final commit |

## Rollback

- `main` is untouched and remains the Vercel production branch until a deliberate merge.
- Every slice is a separate commit on `redesign/web3-theme`; revert one commit or abandon the branch.
- Deployment is static; no database or server state to roll back.
