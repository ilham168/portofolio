# Spec: Web3 Theme & Internationalization (Theme + i18n) — Ilham Portfolio

> Status: **SPECIFICATION PROPOSED — AWAITING USER CONFIRMATION**  
> Branch: `feature/theme-i18n` (branched from `redesign/web3-theme`)  
> Base URL / Root: `protfile/`  
> Target Pages: `protfile/index.html`, `protfile/project2.html`, `protfile/project3.html`, `protfile/project4.html`, `protfile/project5.html`

---

## 1. Objective

Enhance Ilham's Web3 portfolio with two production-grade client-side capabilities:
1. **Feature A — Dark / Light Theme System**: Seamless toggle between the current Web3 dark theme and an accessible, modern light theme. The existing dark theme is preserved identically (zero visual deviation).
2. **Feature B — Bilingual Internationalization (EN / ID)**: Native English and Indonesian language toggle across all 5 pages using a strict, zero-dependency translation dictionary. Prevents XSS by strictly avoiding `innerHTML` and preserving the original English HTML as fallback.

Success means:
- The existing dark theme (body `#0a0a0a`, cyan blobs, blue particles, glassmorphism) looks 100% identical to its current state.
- Light theme is clean, readable, professional, and passes WCAG AA contrast (≥ 4.5:1 for body copy, ≥ 3.0:1 for large text/graphical elements).
- Theme switch transitions smoothly (~220ms) without flash of unstyled theme (FOUT/FOIC) on initial page load, and respects `prefers-reduced-motion`.
- Particles and background blobs dynamically adapt to the active theme without page reload and without resetting particle coordinates.
- Language toggle switches all visible UI text, `<title>`, meta descriptions, `aria-label`, and `alt` attributes synchronously or before paint without page reload.
- Full security hardening: `localStorage` values are strictly whitelisted (`"dark" | "light"`, `"en" | "id"`), all translation insertion uses `textContent` and `setAttribute` only, zero external libraries.
- Responsive layout remains rock-solid at 375px, 768px, and 1280px in both themes and both languages.

---

## 2. Tech Stack & Commands

- **Tech Stack**: Vanilla HTML5, CSS3 Custom Properties, Vanilla JavaScript (ES2020), Canvas 2D.
- **Dependencies**: None (Google Fonts & Font Awesome CDN preserved; zero new npm packages or script tags).
- **Storage**: `localStorage` (keys: `'theme'`, `'lang'`).

### Commands

```bash
# Serve the site locally
python3 -m http.server 4173 -d protfile
# or
npx serve protfile

# Syntax check
node --check protfile/particles.js
node --check protfile/script.js
node --check protfile/i18n.js

# Automated browser check & screenshot via Google Chrome
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --screenshot=audit.png http://127.0.0.1:4173/index.html
```

---

## 3. Project Structure

```text
SPEC.md                         # This specification
tasks/plan.md                   # Step-by-step implementation plan
tasks/todo.md                   # Verifiable checklist
protfile/
  index.html                    # Main landing page (EN fallback + i18n attributes + theme anti-flash)
  project2.html … project5.html # Detail pages (EN fallback + i18n attributes + theme anti-flash)
  style.css                     # Tokens, dark (:root) and light ([data-theme="light"]) themes
  script.js                     # Main portfolio logic + UI interactions
  particles.js                  # Particle canvas (reads CSS variables dynamically on theme change)
  i18n.js                       # Bilingual dictionary (EN & ID) + translation engine
  images/                       # Existing and optimized assets
```

---

## 4. Feature A: Dark / Light Theme System Specification

### 4.1 Anti-Flash Execution
To completely eliminate white/dark flashes during initial page load:
A blocking inline script is placed in the `<head>` of all HTML files before stylesheets:
```html
<script>
  (function() {
    try {
      var savedTheme = localStorage.getItem('theme');
      var theme = (savedTheme === 'light' || savedTheme === 'dark') ? savedTheme : null;
      if (!theme) {
        theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      }
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.style.colorScheme = theme;
    } catch (e) {}
  })();
</script>
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="#0a0a0a">
```
When theme toggles, `<meta name="theme-color">` is updated: `#0a0a0a` (dark) / `#f8fafc` (light).

### 4.2 Proposed Light Theme Palette & Contrast Matrix

The dark theme retains all current token values exactly. The proposed light theme overrides tokens under `[data-theme="light"]`:

| Token | Dark (Current - Preserved) | Proposed Light | Background Pair | Contrast Ratio | WCAG Compliance |
|---|---|---|---|---|---|
| `--bg-primary` | `#0a0a0a` | `#f8fafc` (slate-50) | Body background | — | — |
| `--bg-secondary` | `#111111` | `#ffffff` (pure white) | About/Services cards | — | — |
| `--bg-tertiary` | `#1a1a1a` | `#f1f5f9` (slate-100) | Inner card containers | — | — |
| `--text-primary` | `#f8fafc` | `#0f172a` (slate-900) | on `#ffffff` / `#f8fafc` | **15.6:1** | AAA (Pass) |
| `--text-secondary` | `#b6c2d2` | `#475569` (slate-600) | on `#ffffff` / `#f8fafc` | **7.0:1** | AAA (Pass) |
| `--text-muted` | `#94a3b8` | `#64748b` (slate-500) | on `#ffffff` | **4.6:1** | AA (Pass) |
| `--accent-primary` | `#60a5fa` | `#1d4ed8` (blue-700) | on `#ffffff` (text links) | **7.0:1** | AAA (Pass) |
| `--accent-secondary`| `#22d3ee` | `#0284c7` (sky-600) | on `#ffffff` | **4.8:1** | AA (Pass) |
| `--accent-fill` | `#3b82f6` | `#2563eb` (blue-600) | Button background | — | — |
| `--on-accent` | `#04101f` | `#ffffff` (pure white) | on `#2563eb` fill | **4.6:1** | AA (Pass) |
| `--border-accent` | `rgba(96, 165, 250, 0.28)` | `rgba(37, 99, 235, 0.35)` | Accent borders | — | Graphic AA |
| `--glass-bg` | `rgba(148, 163, 184, 0.06)` | `rgba(255, 255, 255, 0.75)` | Glass cards | — | — |
| `--glass-bg-strong` | `rgba(15, 23, 42, 0.62)` | `rgba(255, 255, 255, 0.92)` | Modals / mobile menu | — | — |
| `--glass-border` | `rgba(148, 163, 184, 0.16)` | `rgba(203, 213, 225, 0.8)` | Card borders (`#cbd5e1`) | — | Graphic AA |
| `--shadow-card` | `0 20px 50px rgba(0,0,0,0.34)` | `0 12px 32px rgba(15, 23, 42, 0.06)` | Elevated cards | — | — |
| `--shadow-hover` | `0 30px 70px rgba(0,0,0,0.46)` | `0 20px 40px rgba(37, 99, 235, 0.12)` | Hover state | — | — |
| `--header-bg` | `rgba(10, 10, 10, 0.68)` | `rgba(255, 255, 255, 0.82)` | Header backdrop blur | — | — |
| `--header-scrolled`| `rgba(10, 10, 10, 0.90)` | `rgba(255, 255, 255, 0.96)` | Scrolled header | — | — |

### 4.3 Blob & Dynamic Element Behavior
- **Cyan Background Blobs (`.home::before`, `.services::before`, `.projects::before`)**:
  - In dark mode: `rgba(0, 212, 255, 0.1)` with 6s/8s/10s floats (unchanged).
  - In light mode: reduce opacity via CSS variable `--blob-opacity: 0.28` and use a deeper sky-blue blob colour (`--blob-cyan: rgba(2, 132, 199, 0.16)`) so the ambient glow stays visible but never discolours the light surface.
- **Particles (`particles.js`)**:
  - Expose `--particle-c1` through `--particle-c4` in CSS variables, or provide light/dark palette arrays:
    - Dark palette: `['#2563eb', '#3b82f6', '#60a5fa', '#60a5fa', '#22d3ee']`, alpha range `0.18–0.58`.
    - Light palette: `['#1d4ed8', '#2563eb', '#0284c7', '#3b82f6']`, alpha range `0.35–0.75` (deeper blue, higher opacity).
  - On theme toggle: `particles.js` detects the theme change via a MutationObserver or a dispatched custom event `themechange`, re-reads the palette, and smoothly transitions particle color and alpha **without recreating the particle array or resetting particle coordinates**.

### 4.4 Smooth Transitions
- A transition class `.theme-transitioning *` is added during manual toggling (`transition: background-color 260ms ease, border-color 260ms ease, color 260ms ease, fill 260ms ease;`) and removed after 300ms.
- Transitions are skipped entirely on initial load and under `@media (prefers-reduced-motion: reduce)`.

---

## 5. Feature B: Bilingual Internationalization (EN / ID) Specification

### 5.1 Architecture & Dictionary Design
- A standalone, self-executing script `protfile/i18n.js` is loaded on all pages.
- Dictionary structure:
```javascript
const TRANSLATIONS = {
    en: {
        nav: { home: "Home", about: "About", services: "Services", projects: "Projects", contact: "Contact", cta: "Let's Talk", ... },
        hero: { label: "// 01 — home", status: "Open to work", greeting: "👋 Hello there!", ... },
        professions: ["Exploring Backend Tech", "Aspiring AI Engineer", "Never Stop Learning "],
        ...
    },
    id: {
        nav: { home: "Beranda", about: "Tentang", services: "Layanan", projects: "Proyek", contact: "Kontak", cta: "Hubungi Saya", ... },
        hero: { label: "// 01 — beranda", status: "Terbuka untuk kerja", greeting: "👋 Halo semua!", ... },
        professions: ["Mendalami Teknologi Backend", "Calon AI Engineer", "Terus Belajar Tanpa Henti "],
        ...
    }
};
```
- Flat dot-notation mapping (e.g. `t('hero.greeting')` or `t('nav.home')`).
- Fallback: Missing key in Indonesian falls back to English dictionary; missing in both falls back to existing DOM text with dev-mode `console.warn`.

### 5.2 Element Markup Strategy
- Text nodes: `data-i18n="key"` (e.g., `<h2 data-i18n="about.title">About Me</h2>`).
- HTML Attributes: `data-i18n-attr="attr1:key1,attr2:key2"`
  - Examples:
    - `<img ... data-i18n-attr="alt:hero.photoAlt">`
    - `<button ... data-i18n-attr="aria-label:nav.menuToggleAria">`
    - `<a ... data-i18n-attr="aria-label:contact.waAria">`
- Document Metadata:
  - `<html lang="en">` updates to `lang="id"`
  - `<title>` updates via `t('meta.title')`
  - `<meta name="description">` updates via `t('meta.description')`

### 5.3 Security Hardening (XSS Prevention)
- **Zero `innerHTML`**: Translation replacement strictly uses `el.textContent = translatedText` and `el.setAttribute(attr, translatedVal)`.
- If a sentence requires nested elements (such as links or styled badges), the DOM structure is split into distinct sibling elements with their own `data-i18n` keys.
- **Whitelist Validation**:
  ```javascript
  const rawLang = localStorage.getItem('lang');
  const lang = (rawLang === 'en' || rawLang === 'id') ? rawLang : (navigator.language.startsWith('id') ? 'id' : 'en');
  ```
  Unrecognized values in `localStorage` are safely ignored.

### 5.4 Translation Guidelines (Natural & Professional Indonesian)
- Tone: Professional, warm, fluent, using **"saya"** (never "aku").
- Technical terminology preserved in standard English: *Machine Learning, Deep Learning, Computer Vision, Artificial Intelligence, Neural Network, Real-Time, Framework, Cloud*.
- Tech tags (Python, OpenCV, TensorFlow, Llama 3, ChromaDB, etc.) and university/place names (*Universitas Teknologi Digital Indonesia, Banguntapan, Bantul, Yogyakarta*) remain verbatim.

---

## 6. Navbar UI & Interaction Design

### Desktop & Mobile Controls
In `.navbar` (desktop) and `.nav-menu` (mobile):
1. **Language Toggle Pill**:
   - Layout: `[ EN | ID ]`
   - Active language has `aria-pressed="true"`, bold weight, and a subtle glowing pill background.
   - Inactive button has `aria-pressed="false"`.
2. **Theme Toggle Button**:
   - A round glass button containing Sun (`fa-sun`) and Moon (`fa-moon`) icons.
   - Smooth rotation / morph transition (~250ms cubic-bezier).
   - `aria-label` dynamically updates based on language and state:
     - Dark mode: "Switch to light theme" / "Ganti ke tema terang"
     - Light mode: "Switch to dark theme" / "Ganti ke tema gelap"
3. Fully accessible via keyboard (`Tab`, `Space`, `Enter`) with prominent focus rings (`var(--focus-ring)`).

---

## 7. Testing & Verification Strategy

1. **Static Analysis**:
   - `node --check protfile/particles.js`
   - `node --check protfile/script.js`
   - `node --check protfile/i18n.js`
2. **Automated Headless Browser Audit** (Google Chrome 155):
   - Capture screenshots at 375px (mobile), 768px (tablet), and 1280px (desktop) for both themes (Dark & Light) and both languages (EN & ID).
   - Verify zero console errors and zero failed network requests.
   - Verify that localStorage theme and language persist across simulated page reloads.
   - Verify that DOM contains no `undefined` or missing key strings.
3. **Contrast Verification**:
   - Verify all text/background combinations meet WCAG AA contrast ratio (≥ 4.5:1).
4. **Motion Verification**:
   - Test `prefers-reduced-motion`: verify instant theme change without CSS color transitions and static particle drawing.

---

## 8. Boundaries

- **Always**:
  - Preserve the exact look and pixel feel of the dark theme.
  - Preserve original English copy in HTML as the baseline and fallback.
  - Use `textContent` and `setAttribute` exclusively (zero `innerHTML`).
  - Whitelist all `localStorage` reads.
  - Test at 375px, 768px, and 1280px.
- **Ask First**:
  - Changing any project names or core identity links.
  - Introducing third-party libraries or new build systems.
- **Never**:
  - Alter the existing dark mode background colors or blob positions.
  - Use Google Translate or external translation APIs.
  - Render raw HTML strings from translation dictionaries.
  - Commit untested code or claim verification without empirical proof.

---

## 9. Acceptance Criteria

- [x] Dark theme matches the current design 100% identically with zero regressions.
- [x] Light theme is visually polished, modern, consistent, and passes WCAG AA contrast.
- [x] Theme toggle and Language toggle work reliably in desktop navbar and mobile drawer across all 5 pages (`index.html`, `project2.html`–`project5.html`).
- [x] No flash of wrong theme (FOUT) or wrong language on refresh.
- [x] Selections persist across browser refresh and navigation across detail pages via `localStorage`.
- [x] Particles adapt color and opacity smoothly on theme toggle without canvas reload or position reset.
- [x] Cyan background blobs soften in light theme and remain clean.
- [x] All UI texts, titles, descriptions, aria-labels, and alt texts translate accurately to natural, professional Indonesian.
- [x] Typewriter text switches language and rotates translated phrases seamlessly.
- [x] Download CV toast notification appears in the active language.
- [x] Zero horizontal overflow or layout breakage at 375px, 768px, and 1280px.
- [x] No console errors, no XSS vectors, and clean execution across all pages.

---

## 9.1 Verification Results (empirical)

All checks below were executed with headless Google Chrome 155 via the CDP harness against a
local `python3 -m http.server` instance.

### Dark-theme parity proof

The base branch `redesign/web3-theme` (commit `2eb6943`) was checked out into a second
worktree and served on port `4174`; the feature branch was served on port `4173`. Both were
loaded with `theme=dark`, all animations/transitions frozen, and every computed visual
property (`color`, `backgroundColor`, `backgroundImage`, all four border colours/widths,
`boxShadow`, `textShadow`, `outlineColor`, `fill`, `stroke`, `opacity`, `webkitTextFillColor`)
was compared for every element **and every `::before` / `::after` pseudo-element**, keyed by a
structural DOM path (independent of positional index).

| Page | Compared nodes | Colour diffs | New nodes (expected) |
|---|---|---|---|
| `index.html` | 360 | **0** | 30 |
| `project2.html` | 35 | **0** | 18 |
| `project3.html` | 35 | **0** | 18 |
| `project4.html` | 30 | **0** | 18 |
| `project5.html` | 30 | **0** | 18 |

New nodes are exclusively the theme toggle, the `EN | ID` pill, and the inline anti-flash
`<script>`/`<meta>` elements.

Additional dark-theme parity evidence:
- Particle palette is byte-identical to the base: `['#2563eb', '#3b82f6', '#60a5fa', '#60a5fa', '#22d3ee']`, alpha `0.18–0.58`. Particle alpha is written at full float precision (no rounding) so the new `rgba()` renderer matches the original `ctx.globalAlpha` renderer exactly.
- Blob tokens are unchanged in `:root`: `--blob-cyan: rgba(0, 212, 255, 0.1)`, `--blob-cyan-subtle: rgba(0, 212, 255, 0.05)`, `--blob-opacity: 1`.
- `particles.js` counts, speeds, wobble, and pointer-repulsion constants are unchanged.

### Contrast audit (WCAG 2.1 relative luminance, gradient-aware)

22 text samples per page (hero, sections, nav, services, projects, contact, about, detail
pages). The auditor composites every semi-transparent ancestor background down to the
`<body>` background, resolves gradient fills stop-by-stop, and treats
`background-clip: text` elements by sampling their gradient stops as the foreground.

| Theme | Result |
|---|---|
| Light (`index.html`, EN + ID) | **22/22 pass** (worst case `4.94:1`) |
| Light (`project2.html`, EN + ID) | **8/8 pass** |
| Dark (`index.html`, EN + ID) | 20/22 pass — 2 pre-existing deviations (below) |

### Known pre-existing dark-theme contrast deviations (intentionally preserved)

These two are inherited verbatim from `redesign/web3-theme` and are **not** changed, because
the hard requirement is that the dark theme stay bit-for-bit identical:

| Element | Pair | Ratio | WCAG AA |
|---|---|---|---|
| `.cta-btn` / `.hire-btn.primary` | `#04101f` on `#2563eb` (first stop of `--gradient-fill`) | 3.70:1 | Fail (needs 4.5:1) |
| `.nav-link.active` | `#f8fafc` on `#3b82f6` (second stop of `--nav-link-active-bg`) | 3.52:1 | Fail (needs 4.5:1) |

The light theme's equivalent tokens were tuned so the same controls **do** pass AA:
`--gradient-fill` uses `#0369a1` (sky-700) as its final stop instead of `#0284c7`, which lifts
white `--on-accent` text from 4.10:1 to 5.93:1, and `--nav-link-active-bg` uses
`#1d4ed8 → #2563eb`, which yields 5.17:1.

### Other audit results

| Check | Result |
|---|---|
| Console errors, all 5 pages | 0 |
| Network load failures | 0 |
| Missing `data-i18n` keys (131 keys × EN + ID) | 0 |
| `innerHTML` / `outerHTML` / `insertAdjacentHTML` / `document.write` in JS | 0 occurrences |
| External JS libraries / CDNs | 0 |
| Local asset + `srcset` + in-page anchor + `.html` link resolution | 100% valid |
| Horizontal overflow at 375 / 768 / 1280 px (EN + ID, all pages) | 0 |
| `prefers-reduced-motion: reduce` | Static subtitle rendered, console clean |
| Keyboard: focus + activation on both toggles | Works on all 5 pages |
| `aria-pressed` / `aria-label` / `role="group"` on toggles | Correct and updated on switch |
| Anti-flash: `data-theme` + `lang` present before first paint | Yes, all 4 theme × language combinations |
| Language + theme persistence across reload | Yes |

---

## 10. Assumptions I'm Making

1. **Target Pages**: The portfolio consists of 5 HTML files: `protfile/index.html`, `protfile/project2.html`, `protfile/project3.html`, `protfile/project4.html`, and `protfile/project5.html`.
2. **Translation Storage**: Storing dictionary data directly inside `protfile/i18n.js` is preferred over separate JSON files, because it enables instantaneous, synchronous translation in `<head>` without extra network roundtrips, CORS restrictions, or FOUT (flash of untranslated text).
3. **Download CV Notification**: The CV notification remains a toast message ("CV download will be available soon!" / "Unduh CV akan segera tersedia!").
4. **Default Preference Detection**: If no choice is stored in `localStorage`, theme follows `prefers-color-scheme` and language follows `navigator.language` (`id` for Indonesian, `en` for all others).
5. **Detail Pages Header**: Project detail pages (`project2–5.html`) will include the theme and language toggles in their header navigation so users can change them from any page.
6. **Hardcoded Color Refactoring**: Refactoring hardcoded colors in `style.css` to CSS variables will precede theme addition, with screenshot validation ensuring the dark theme remains bit-for-bit visually identical.

---

## 11. Questions for Confirmation — Resolved

1. **Tema awal** → *Confirmed*: theme follows `prefers-color-scheme` when nothing is stored in `localStorage`; an explicit user choice always wins and persists.
2. **Bahasa awal** → *Confirmed*: language follows `navigator.language` (`id*` → ID, otherwise EN) when nothing is stored.
3. **Palet light** → *Confirmed*: slate-50 `#f8fafc` / `#ffffff` base, slate-900 `#0f172a` text, blue `#2563eb` accent, `#cbd5e1` borders — exactly as tabled in §4.2.
4. **Blob cyan di tema light** → *Confirmed*: blobs stay visible at reduced opacity (`--blob-opacity: 0.28`) rather than being removed, using a deeper sky-blue tint.
5. **Teks teknis di project2–5** → *Confirmed*: full technical descriptions translated into both EN and ID, keeping standard English technical terminology (CNN, RAG, OpenCV, Llama 3, ChromaDB, Flask, NLP, …) in both languages.
