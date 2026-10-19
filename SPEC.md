# Spec: Web3 Modern Redesign — Ilham Portfolio

> Status: **APPROVED — implementation in progress**.
> Branch: `redesign/web3-theme` (created from `main` @ `a375262`)

## Objective

Redesign the visual layer of Ilham's static portfolio into a modern Web3 aesthetic while preserving all existing content, section order, links, and imagery. Add a blue "antigravity" particle field on every page. The existing background is a hard constraint and must not change.

Success means:

- The original dark background (colors, gradients, glow blobs) is visually unchanged.
- Particles float above that background but behind readable/interactive content on all 6 pages.
- Every section and project page feels like one consistent Web3 theme.
- No content, contact detail, link, or project order changes without explicit approval.
- Lighthouse Performance / Accessibility / Best Practices ≥ 90 (mobile preset) on the main page, and no regressions on project pages.
- No console errors, broken links, or broken images.

## Scope

### In scope

- `protfile/style.css` — full visual redesign, single stylesheet.
- `protfile/script.js` — navigation, scroll reveal, active section, mobile menu, subtle card tilt, existing CV notification behavior.
- `protfile/particles.js` — new, vanilla Canvas 2D antigravity particles.
- `protfile/index.html` — structure/class changes for the new layout; content text preserved.
- `protfile/project2.html` … `project5.html` — replace inline CSS with shared stylesheet, same content, add particles and nav/back link.
- Google Fonts: Space Grotesk (display), Inter (body, already in use), JetBrains Mono (labels/tags), with system fallbacks.
- Optimized image derivatives (WebP) used via `<picture>` with original JPG/PNG fallbacks; originals are kept.
- `SPEC.md`, `tasks/plan.md`, `tasks/todo.md`.

### Out of scope (do not add)

- Frameworks, build tools, npm dependencies, bundlers.
- Real wallet/blockchain integration, fake transaction features, blog, contact form, CMS.
- New sections, new projects, new copy, new contact channels.
- Replacing or deleting any original asset.
- Changing the deploy setup (site stays static in `protfile/`).
- Three.js, tsparticles, GSAP, or any animation library.

## Background Contract (must not change)

Read from the current CSS:

| Element | Current background | Action |
|---|---|---|
| `body` | `#0a0a0a` | Keep exactly |
| `.about` | `#111111` | Keep exactly |
| `.services` | `#111111` | Keep exactly |
| `.projects` | `#0a0a0a` | Keep exactly |
| `.home` | radial cyan glow `rgba(0,212,255,.03)` | Keep exactly |
| `.home::before` | blurred cyan blob, `float 6s` | Keep exactly |
| `.services::before` | blurred cyan blob, `float 8s` | Keep exactly |
| `.projects::before` | blurred cyan blob, `float 10s reverse` | Keep exactly |
| Project pages | `#0f0f0f` | Keep exactly |

Rules:

- No full-page overlay, tint, scrim, or background image may be added on top of these.
- The canvas is transparent and draws only particles.
- Stacking order: section background/decor → particles canvas → section content → sticky header.
- Existing decorative blobs are retained; the particle layer sits above them.
- New blue accents (`#3b82f6`, `#60a5fa`) are for text, borders, buttons, glows, and particles — not for replacing the background.

## Design Tokens

```css
:root {
  /* Existing background tokens stay unchanged */
  --bg-primary: #0a0a0a;
  --bg-secondary: #111111;
  --bg-tertiary: #1a1a1a;

  /* Web3 blue system */
  --blue-300: #93c5fd;
  --blue-400: #60a5fa;
  --blue-500: #3b82f6;
  --blue-600: #2563eb;
  --cyan-400: #22d3ee;
  --violet-400: #a78bfa;

  --accent-primary: #60a5fa;   /* text accents, 7.79:1 on #0a0a0a */
  --accent-fill: #3b82f6;      /* fills; pair with --on-accent */
  --on-accent: #04101f;        /* 5.2:1 on #3b82f6 */
  --text-primary: #f8fafc;     /* 18.9:1 */
  --text-secondary: #b6c2d2;   /* 10.9:1 */
  --text-muted: #94a3b8;       /* 7.7:1 */

  --gradient-text: linear-gradient(100deg, #60a5fa 0%, #22d3ee 55%, #a78bfa 100%);
  --gradient-fill: linear-gradient(135deg, #2563eb 0%, #3b82f6 55%, #22d3ee 130%);

  --glass-bg: rgba(148, 163, 184, 0.06);
  --glass-bg-strong: rgba(15, 23, 42, 0.62);
  --glass-border: rgba(148, 163, 184, 0.16);
  --border-accent: rgba(96, 165, 250, 0.28);
  --glow-blue: 0 0 40px rgba(59, 130, 246, 0.22);
  --glow-blue-strong: 0 20px 60px rgba(37, 99, 235, 0.28);

  --font-display: 'Space Grotesk', 'Inter', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;

  --radius: 18px;
  --radius-pill: 999px;
  --transition: 220ms cubic-bezier(0.2, 0.7, 0.2, 1);
}
```

Contrast notes: body text uses `--text-secondary` or lighter; never `#555` on dark. Blue text on dark uses `#60a5fa` or `#93c5fd`. Dark text is used on blue-filled buttons.

## Particles Specification (`particles.js`)

- One `<canvas id="particle-field">`, `position: fixed; inset: 0; width/height: 100%; pointer-events: none; z-index: 1;`.
- Transparent canvas; no CSS background. Content containers get `position: relative; z-index: 2`; header stays `z-index: 1000`.
- Count: `clamp(round(width * height / 9000), 24, 150)`; cap 60 when `innerWidth <= 768`; reduce to ~35 static particles under reduced motion.
- DPR: `min(devicePixelRatio, 2)`.
- Particle model: position, velocity, base drift, wobble phase/amplitude, size 1–3px, opacity 0.15–0.6, shape dot (≈70%) or dash (≈30%, length 4–10px). Rotation follows velocity direction.
- Palette: `#2563eb`, `#3b82f6`, `#60a5fa`, occasional `#22d3ee`.
- Motion: slow random drift + sinusoidal wobble; wrap around edges with a margin.
- Pointer repel: radius 140px (desktop), force eases in/out; particle returns to its drift after leaving radius. `pointermove` on desktop, `touchmove` with `{ passive: true }` on touch; no pointer interaction when reduced motion is active.
- Performance: one `requestAnimationFrame` loop; no per-frame object/array allocation; pause on `visibilitychange` (hidden); debounce resize ~180ms; no shadowBlur per particle; target 60fps.
- Accessibility: `prefers-reduced-motion: reduce` → draw a static field once, no rAF, no pointer listeners. Canvas is `aria-hidden="true"` and never captures clicks.
- Loaded on `index.html` and `project2.html`–`project5.html`.

## Visual / Layout Direction

### Shared

- Sticky blurred header, pill nav, active-section highlight; hamburger button (real `<button>` with `aria-expanded`) under 768px.
- Section labels in mono, e.g. `// 01 — about`.
- Terminal/on-chain details: `0x…` hash-style project IDs, token-style tech chips, `● Open to work` pulsing status badge.
- Glass cards: translucent, 1px border, `backdrop-filter: blur(...)`, blue glow on hover/focus.
- Text gradient for main headings; solid accessible colors for body copy.
- Scroll reveal via IntersectionObserver using CSS classes; stagger with `--delay`; disabled under reduced motion.
- Subtle pointer tilt on project cards (fine pointers only, disabled under reduced motion).
- Focus-visible rings (`2px solid #93c5fd`, 3px offset) on all interactive elements.
- All existing links get correct `rel="noopener noreferrer"` when `target="_blank"`.
- Motion budget: CSS transitions 180–300ms; no competing infinite animations except the existing background blobs and the particle field.

### Page-by-page

1. **Home** — hero grid; status badge; gradient "Ilham"; typewriter subtitle preserved; existing description verbatim; Hire Me / Download CV; social icons; profile photo with three floating badges retained.
2. **About** — label, gradient title, existing three paragraphs, Education/Location glass cards, Download CV.
3. **Services** — five cards, numbered `0x01`–`0x05`, existing icon/title/description/tags.
4. **Projects** — six cards, hash-style ID, existing image/title/description/tags/links, hover overlay with demo + GitHub actions.
5. **Contact** — five contact items in glass cards; all emails/phone/URLs verbatim.
6. **Project detail pages** — shared navbar (brand + back to home + Let's Talk), label, title, description, screenshot grid, video, existing links. Content verbatim. Videos get `preload="metadata"` and poster images.

## Content Invariants

- All headings, paragraphs, badges, tags, email, phone, URLs, and project order stay as in the current files.
- Images are reused, never deleted. Optimized derivatives may be added and referenced with original fallbacks.
- The existing typewriter professions array is preserved.
- "Download CV" currently has no file and shows a "coming soon" notification; keep that behavior unless told otherwise.
- No name/typo changes until approved (see Open Questions).

## Tech Stack

- HTML5, CSS3, vanilla JavaScript (ES2020), Canvas 2D.
- Google Fonts CSS (Space Grotesk, Inter, JetBrains Mono) + existing Font Awesome CDN.
- No package.json, no build step, no framework.

## Commands

```bash
# Serve the site locally (repo root)
npx serve protfile
# or
python3 -m http.server 4173 -d protfile

# Syntax check
node --check protfile/particles.js
node --check protfile/script.js

# Lighthouse (mobile) against local server
npx lighthouse http://localhost:3000/index.html --preset=desktop --view
npx lighthouse http://localhost:3000/index.html --form-factor=mobile --view
```

## Project Structure

```text
SPEC.md                    # this spec
tasks/plan.md              # implementation plan
tasks/todo.md              # verifiable task list
protfile/
  index.html
  project2.html … project5.html
  style.css                # single stylesheet for all pages
  script.js                # main interactions (page-aware, no-ops when absent)
  particles.js             # canvas particle field
  images/                  # existing assets (kept)
  images/optimized/        # new WebP derivatives (originals remain)
```

## Code Style

```js
const COUNT_PER_AREA = 9000;

function createParticle(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.24,
    vy: (Math.random() - 0.5) * 0.24,
    size: 1 + Math.random() * 2,
    alpha: 0.15 + Math.random() * 0.45,
    dash: Math.random() < 0.3,
    angle: Math.random() * Math.PI * 2,
    phase: Math.random() * Math.PI * 2
  };
}
```

- 2-space indent in JS, 4-space in CSS/HTML to match existing files? → **Decision: keep 4 spaces in CSS/HTML, 4 in JS to match current files.**
- `const`/`let`, no globals beyond one IIFE per file, no inline event handlers.
- CSS custom properties for every color/radius/timing; no one-off magic colors.
- Prefer existing utility classes and one shared card pattern.

## Testing / Verification Strategy

No automated test suite exists. Verification is manual + Lighthouse:

1. `node --check` both JS files.
2. Serve locally, load all 6 pages at 375px, 768px, 1280px.
3. Check console errors, failed requests, broken images/links (script-assisted crawl).
4. Confirm background pixels/colors match the original (screenshot comparison of each section).
5. Confirm particles: visible, pointer repel, touch repel, pause on tab hide, reduced-motion static mode, canvas does not block clicks.
6. Measure FPS via a temporary `requestAnimationFrame` counter in DevTools; target ~60fps.
7. Lighthouse mobile + desktop on `index.html`; spot-check project pages.
8. Verify every content string against the inventory (manual diff).

## Boundaries

- **Always:** preserve content, links, images, section order, and background; verify in browser before moving on; keep commits atomic.
- **Ask first:** renaming title/brand/alt text; fixing "Calender"; hiding project 4/5 GitHub actions; adding/removing any link; changing the Vercel root directory; adding any dependency.
- **Never:** replace the background; delete assets; add wallet/blockchain functionality; add frameworks/libraries; commit secrets; force-push; push to `main`.

## Acceptance Criteria

- [ ] Original background colors/gradients/blobs unchanged on all pages.
- [ ] Blue antigravity particles render above the background, below content, on all 6 pages.
- [ ] Particles react to pointer/touch, return smoothly, and run ~60fps; no click interception.
- [ ] `prefers-reduced-motion` shows a static/minimal field and disables UI motion.
- [ ] All sections and project pages use the same Web3 visual system.
- [ ] Responsive at 375 / 768 / 1280 without overflow or overlap.
- [ ] No console errors, broken links, or broken images.
- [ ] Lighthouse mobile: Performance / Accessibility / Best Practices ≥ 90 on `index.html`.
- [ ] Content inventory is unchanged (except explicitly approved edits).
- [ ] `SPEC.md`, `tasks/plan.md`, `tasks/todo.md` committed; local run instructions documented.

## Approved Decisions (2026-10-19)

1. **Title:** main page `<title>` becomes exactly `Portofolio Ilham`; navbar brand stays `ilham.`. Detail pages use `My Projects – Portofolio Ilham`.
2. **Alt text:** "Asep" → "Ilham" (both hero and about images).
3. **Typo:** "Calender" → "Calendar" in `index.html` and `project5.html`.
4. **Project 1 image:** `Cleveroad1.jpg` confirmed correct; keep.
5. **GitHub links:** hide GitHub actions for project 4 and 5; never invent URLs.
6. **Background motion:** keep cyan blobs and blue particles together at normal density. If it looks too busy or heavy, reduce particle density and report it.
7. **CV:** keep Download CV buttons with the "coming soon" notification.
8. **Vercel:** root directory is `protfile/`; deployment structure unchanged.
9. **WebP derivatives:** add under `images/optimized/`; originals unchanged; resize to ~800–1200px display size (not format-only); use `<picture>` with original fallback; add width/height; lazy-load below-hero images only (hero stays eager).
10. **Videos:** `testchat.mp4` and the other videos must not be re-encoded. Use `preload="none"` + poster, no autoplay. Ask before any re-encode.
11. **Cleanup:** fix the stray `</a>` in `index.html` and the low-contrast contact/title styles as part of the visual pass.

## Assumptions I'm Making

1. The site is deployed as static files with `protfile/` as the web root.
2. The dark background is intentional and must be preserved pixel-for-pixel; "background" includes the cyan glow blobs.
3. Content is English/Indonesian as-is; no copy editing beyond the approved items above.
4. Font Awesome stays; no icon-library migration.
5. Adding Google Fonts and image derivatives is acceptable; no JS libraries.
6. "Download CV" remains a non-functional placeholder with the current notification until a CV exists.
7. Project pages may be restructured for shared styling as long as their text, media, links, and order stay the same.
8. Particle color may shift to blue while the existing background glows stay cyan; the mix is intentional.
9. Lighthouse/Playwright will only be reported as verified if actually executed; otherwise a manual checklist is provided.
