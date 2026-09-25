# Visual Redesign (Direction A) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle every page of the CCTLC law-firm site to the approved "Direction A" design (black and gold, toned down), with the approved motion. Content is unchanged apart from the copy listed in the spec's §9.

**Architecture:** The app is Next.js 16 with a static export (`output: "export"`) and Tailwind 4.
- Design tokens and shared CSS primitives go in `app/globals.css`.
- Small shared components go in `components/`, and shared content data in `lib/`.
- Pages are server components. Only the interactive pieces are client components: header menu, reveal-on-scroll, hover spotlight, services accordion and gallery.
- Tests are plain `node:test` files that read the built `out/` HTML and CSS, so they need no new dependencies.

**Tech Stack:** Next.js 16.2.6 (App Router, static export), React 19.2, Tailwind CSS 4, TypeScript, `next/font/google`, Node 20 `node:test`, `sharp` (already installed through Next, used by the one-off logo script only).

**Spec:** `docs/superpowers/specs/2026-09-25-visual-redesign-design.md`. Read it first; this plan implements it.

## Global Constraints

- All commands run from `next-app/` unless noted. The branch is `redesign/direction-a`. Never commit to `main`.
- `next-app/AGENTS.md`: read the relevant guide in `node_modules/next/dist/docs/` before using a Next.js API you haven't checked.
- Keep `output: "export"`, `trailingSlash: true` and `images.unoptimized: true` in `next.config.ts`. Add no new runtime dependencies and no server features.
- Content is unchanged except the spec §9 items. Copy text verbatim from this plan; do not reword.
- Nav label is "News & Events" (plural). Footer copyright is "© 2026 Chris Choo & Thomas Law Chambers" with no "Benny Choo" credit.
- The firm name shows as "Chris Choo & Thomas Law Chambers" plus "ADVOCATES & SOLICITORS · 朱与林律师事务所" in the header, mobile menu and footer, at every screen size.
- Colours: `ink #0a0a0a`, `charcoal #121212`, `charcoal-2 #181818`, `footer #070707`, `line rgba(212,175,95,.22)`, `gold #d4af5f`, `gold-hi #e9cf8f`, `heading #f6f0e4`, `ivory #efe8da`, `body #d9d2c3`, `muted #b9b1a2`, `faint #7d766a`. Long text is never gold.
- Fonts:
  - Cormorant Garamond (display), Inter (body) and Noto Serif SC (Chinese name only, `preload: false`).
  - Always use lining numerals.
- Motion: plays once, each effect lasts under about a second, and everything is disabled under `prefers-reduced-motion: reduce`. The hover glow only applies with `(hover: hover) and (pointer: fine)`.
- Breakpoints (Tailwind defaults):
  - `<768` phone layouts
  - `768–1023` tablet with the ☰ menu
  - `1024–1279` compact desktop nav
  - `≥1280` full nav
- The hidden `/team-bonding` page stays out of all navigation.
- Every commit message ends with a blank line and then `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Build and test loop:** `npm run build && npm test`. The build writes `out/`, and the tests read it. `npm run dev` can run at the same time (it writes `.next/dev`).
- `npm run lint` currently fails on two errors in `components/ImagePreviewGallery.tsx`; Task 7 fixes them. Until then, lint only the files each task touches with `npx eslint <files>`.

## File Structure

| Path | Status | Responsibility |
|---|---|---|
| `app/globals.css` | rewrite (Task 1), append blocks (Tasks 2–10), cleanup (Task 11) | Tokens, base styles, shared primitives, motion system, component CSS |
| `app/layout.tsx` | modify | Fonts, root layout shell |
| `lib/site.ts` | create | Nav links, contact details, social links, Trusted Malaysia URL, `isActivePath()` |
| `lib/services.ts` | create | The 8 services: slug, title, icon, home summary, full description |
| `lib/team.ts` | create | The 3 team members and the founder teaser |
| `lib/clients.ts` | create | Ordered list of trimmed client logo paths |
| `components/Brand.tsx` | create | Firm name block (English and Chinese) |
| `components/Navbar.tsx` | rewrite | Sticky header, desktop nav, mobile menu |
| `components/Footer.tsx` | rewrite | Footer |
| `components/PageHeader.tsx` | create | Breadcrumb, H1, drawn rule and optional lede for inner pages |
| `components/Eyebrow.tsx` | create | Gold uppercase label and 44px rule |
| `components/LineIcon.tsx` | create | Gold line icon set, each shape with `pathLength={1}` |
| `components/RevealSection.tsx` | rewrite | One-time "reveal on scroll" (`fade` / `draw` variants) |
| `components/Spotlight.tsx` | create | Candlelight hover container |
| `components/ServiceList.tsx` | create | Services: desktop list and phone accordion |
| `components/TeamMember.tsx` | rewrite | One team member row |
| `components/SocialIcon.tsx` | create | Facebook, LinkedIn and Instagram glyphs (moved from the contact page) |
| `components/ImagePreviewGallery.tsx` | modify | Restyle, and fix the two lint errors |
| `components/GoldText.tsx`, `components/ServiceCard.tsx` | delete (Task 11) | Superseded |
| `app/page.tsx` and `app/*/page.tsx` | modify | Page layouts |
| `scripts/trim-logos.mjs` | create | One-off: whitespace-trimmed client logos |
| `public/img/Customer/trimmed/*.jpeg` | create (generated) | Trimmed logos |
| `scripts/serve-out.mjs`, `scripts/screenshots.mjs`, `scripts/check-interactions.mjs`, `scripts/compare-live.mjs` | create | Verification tooling |
| `tests/helpers.mjs` and `tests/*.test.mjs` | create | Build-output tests |
| `package.json`, `.gitignore` | modify | Scripts; ignore `screenshots/` |

---

### Task 1: Test harness, design tokens, fonts and shared site data

**Files:**
- Create: `next-app/tests/helpers.mjs`, `next-app/tests/foundation.test.mjs`, `next-app/lib/site.ts`
- Modify: `next-app/package.json` (scripts), `next-app/app/globals.css` (full rewrite), `next-app/app/layout.tsx`

**Interfaces:**
- Produces:
  - Test helpers `page(route)`, `markup(html)`, `text(html)`, `count(haystack, pattern)`, `css()` and `ROUTES`.
  - CSS tokens and utility colours: `bg-ink`, `bg-charcoal`, `bg-charcoal-2`, `bg-footer`, `border-line`, `text-gold`, `text-gold-hi`, `text-heading`, `text-ivory`, `text-body`, `text-muted`, `text-faint`.
  - Fonts: `font-display`, `font-zh`, `font-sans`.
  - CSS classes:
    - Layout and text: `wrap`, `eyebrow`, `rule`, `section-title`, `pull-quote`
    - Buttons and links: `btn`, `btn-primary`, `inline-link`
    - Visual: `line-icon`, `gold-frame`, `logo-tile`
    - Motion: `reveal-fade`, `reveal-draw`, `draw-item`, `draw-text`, `draw-rule`, `is-in`, `rule-draw`
    - Hover: `spotlight`, `spotlight-glow`, `spot-title`, `spot-num`
  - CSS variables: `--serif` and `--ease-out`.
  - From `lib/site.ts`: `NAV_LINKS`, `CONTACT`, `SOCIAL_LINKS`, `SocialName`, `TRUSTED_MALAYSIA_URL` and `isActivePath(pathname, href)`.

- [ ] **Step 1: Add the test script.** In `next-app/package.json`, replace the `"scripts"` block with:

```json
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "local": "npm run build && npm run start",
    "lint": "eslint",
    "test": "node --test tests/"
  },
```

- [ ] **Step 2: Create the test helpers** at `next-app/tests/helpers.mjs`:

```js
// Helpers for tests that inspect the static export in out/ (run "npm run build" first).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT = join(ROOT, "out");

export const ROUTES = [
  "/",
  "/our-services",
  "/our-team",
  "/our-panelship",
  "/news-events",
  "/contact",
  "/disclaimers",
  "/hiring",
  "/team-bonding",
];

/** Raw HTML of a built route. */
export function page(route) {
  const rel = route === "/" ? "index.html" : join(route.replace(/^\/|\/$/g, ""), "index.html");
  const file = join(OUT, rel);
  if (!existsSync(file)) throw new Error(`Missing out/${rel}. Run "npm run build" first.`);
  return readFileSync(file, "utf8");
}

/** HTML without <script> blocks, so matches only hit rendered markup (not the RSC payload). */
export function markup(html) {
  return html.replace(/<script\b[\s\S]*?<\/script>/gi, "");
}

/** Rendered text: tags stripped, common entities decoded, whitespace collapsed. */
export function text(html) {
  return markup(html)
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Number of matches of a string (literal) or RegExp. */
export function count(haystack, pattern) {
  const re =
    pattern instanceof RegExp
      ? new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`)
      : new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
  return (haystack.match(re) || []).length;
}

/** All built CSS concatenated. */
export function css() {
  const files = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (full.endsWith(".css")) files.push(full);
    }
  };
  walk(join(OUT, "_next"));
  return files.map((file) => readFileSync(file, "utf8")).join("\n");
}
```

- [ ] **Step 3: Write the failing test** at `next-app/tests/foundation.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { css, page } from "./helpers.mjs";

test("design tokens are defined", () => {
  const styles = css();
  for (const token of ["--ink:", "--charcoal:", "--line:", "--gold:", "--gold-hi:", "--heading:", "--body:", "--muted:", "--faint:"]) {
    assert.ok(styles.includes(token), `missing token ${token}`);
  }
});

test("brand fonts are self-hosted via next/font", () => {
  const styles = css();
  assert.ok(styles.includes("--font-cormorant"), "Cormorant Garamond variable missing");
  assert.ok(styles.includes("--font-noto-serif-sc"), "Noto Serif SC variable missing");
  assert.ok(styles.includes("--font-inter"), "Inter variable missing");
  assert.ok(!styles.includes("--font-playfair"), "Playfair Display should be removed");
});

test("lining numerals and reduced motion are handled globally", () => {
  const styles = css();
  assert.match(styles, /font-variant-numeric:\s*lining-nums/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
});

test("root layout renders in English", () => {
  assert.match(page("/"), /<html[^>]*lang="en"/);
});
```

- [ ] **Step 4: Run it to confirm it fails.**

Run: `npm run build && npm test`
Expected: FAIL. "missing token --ink:" and "Cormorant Garamond variable missing".

- [ ] **Step 5: Rewrite `next-app/app/globals.css`** entirely:

```css
@import "tailwindcss";

/* ============ Design tokens (spec §3) ============ */
:root {
  --ink: #0a0a0a;
  --charcoal: #121212;
  --charcoal-2: #181818;
  --footer: #070707;
  --line: rgba(212, 175, 95, 0.22);
  --gold: #d4af5f;
  --gold-hi: #e9cf8f;
  --heading: #f6f0e4;
  --ivory: #efe8da;
  --body: #d9d2c3;
  --muted: #b9b1a2;
  --faint: #7d766a;
  --serif: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;
  --ease-out: cubic-bezier(0.2, 0.7, 0.2, 1);

  /* LEGACY: used by components not yet restyled. Removed in Task 11. */
  --background: #000000;
  --foreground: #f5e3b2;
  --surface: #111111;
  --gold-light: #f8c961;
  --gold-dark: #a67f3d;
}

@theme inline {
  --color-ink: var(--ink);
  --color-charcoal: var(--charcoal);
  --color-charcoal-2: var(--charcoal-2);
  --color-footer: var(--footer);
  --color-line: var(--line);
  --color-gold: var(--gold);
  --color-gold-hi: var(--gold-hi);
  --color-heading: var(--heading);
  --color-ivory: var(--ivory);
  --color-body: var(--body);
  --color-muted: var(--muted);
  --color-faint: var(--faint);
  --font-sans: var(--font-inter);
  --font-display: var(--font-cormorant);
  --font-zh: var(--font-noto-serif-sc);

  /* LEGACY: removed in Task 11 */
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-surface: var(--surface);
  --color-gold-light: var(--gold-light);
  --color-gold-dark: var(--gold-dark);
  --font-brand: "Book Antiqua", "Palatino Linotype", "Palatino", Georgia, serif;
  --font-brand-zh: "Kaiti", "STKaiti", "KaiTi", serif;
}

/* ============ Base ============ */
@layer base {
  html {
    background: var(--ink);
  }

  body {
    background: var(--ink);
    color: var(--ivory);
    font-family: var(--font-inter), Arial, Helvetica, sans-serif;
    font-size: 15px;
    line-height: 1.7;
    font-variant-numeric: lining-nums;
  }

  :focus-visible {
    outline: 2px solid var(--gold-hi);
    outline-offset: 3px;
  }
}

/* ============ Shared primitives ============ */
@layer components {
  .wrap {
    width: 100%;
    max-width: 1200px;
    margin-inline: auto;
    padding-inline: 20px;
  }

  .eyebrow {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: var(--gold);
  }

  .rule {
    width: 44px;
    height: 1px;
    background: var(--gold);
  }

  .section-title {
    font-family: var(--serif);
    font-size: 32px;
    font-weight: 500;
    line-height: 1.12;
    color: var(--heading);
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 13px 26px;
    border: 1px solid var(--gold);
    color: var(--gold-hi);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    white-space: nowrap;
    transition:
      background-color 0.2s,
      color 0.2s,
      border-color 0.2s;
  }

  .btn:hover {
    background-color: rgba(212, 175, 95, 0.1);
  }

  .btn-primary {
    border-color: transparent;
    background: linear-gradient(180deg, #e2c47c, #c49a48);
    color: #17110a;
    font-weight: 600;
  }

  .btn-primary:hover {
    background: linear-gradient(180deg, #ead08e, #cfa653);
  }

  .line-icon {
    flex: none;
    fill: none;
    stroke: var(--gold);
    stroke-width: 1.3;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .gold-frame {
    position: relative;
    isolation: isolate;
  }

  .gold-frame::before {
    content: "";
    position: absolute;
    inset: 12px -12px -12px 12px;
    z-index: -1;
    border: 1px solid var(--gold);
  }

  .inline-link {
    color: #f3ecdf;
    text-decoration: underline;
    text-decoration-color: rgba(212, 175, 95, 0.55);
    text-underline-offset: 4px;
    transition:
      color 0.15s,
      text-decoration-color 0.15s;
  }

  .inline-link:hover {
    color: #ffffff;
    text-decoration-color: var(--gold-hi);
  }

  .logo-tile {
    padding: 6px;
    border: 1px solid rgba(212, 175, 95, 0.35);
    border-radius: 3px;
    background: #ffffff;
  }

  .pull-quote {
    margin-top: 22px;
    padding-left: 18px;
    border-left: 1px solid var(--gold);
    color: var(--gold-hi);
    font-family: var(--serif);
    font-size: 21px;
    font-style: italic;
    line-height: 1.4;
  }

  @media (min-width: 768px) {
    .wrap {
      padding-inline: 40px;
    }

    .section-title {
      font-size: 42px;
      line-height: 1.1;
    }

    .logo-tile {
      padding: 10px;
    }

    .pull-quote {
      margin-top: 28px;
      padding-left: 22px;
      font-size: 24px;
    }
  }
}

/* ============ Motion (spec §7). Neutralised by the reduced-motion block at the end. ============ */
@layer components {
  /* Block fades up once when it scrolls into view (RevealSection variant="fade"). */
  .reveal-fade {
    opacity: 0;
    transform: translateY(16px);
    transition:
      opacity 0.7s ease,
      transform 0.7s var(--ease-out);
  }

  .reveal-fade.is-in {
    opacity: 1;
    transform: none;
  }

  /* "Drawn in gold" (RevealSection variant="draw"): icons draw, .draw-text fades up, .draw-rule extends.
     --i on a .draw-item staggers it; --t on a .draw-text staggers within the item. */
  .reveal-draw .draw-item {
    --d: calc(var(--i, 0) * 150ms);
  }

  .reveal-draw .line-icon * {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    transition: stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1) var(--d, 0ms);
  }

  .reveal-draw.is-in .line-icon * {
    stroke-dashoffset: 0;
  }

  .reveal-draw .draw-text {
    opacity: 0;
    transform: translateY(12px);
    transition:
      opacity 0.7s ease calc(var(--d, 0ms) + var(--t, 0ms)),
      transform 0.7s var(--ease-out) calc(var(--d, 0ms) + var(--t, 0ms));
  }

  .reveal-draw.is-in .draw-text {
    opacity: 1;
    transform: none;
  }

  .reveal-draw.draw-rule,
  .reveal-draw .draw-rule {
    position: relative;
  }

  .reveal-draw.draw-rule::after,
  .reveal-draw .draw-rule::after {
    content: "";
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 1px;
    background: linear-gradient(90deg, var(--gold), rgba(212, 175, 95, 0.12));
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 1.1s var(--ease-out) calc(var(--d, 0ms) + 350ms);
  }

  .reveal-draw.is-in.draw-rule::after,
  .reveal-draw.is-in .draw-rule::after {
    transform: scaleX(1);
  }

  /* Gold rule under inner-page titles extends once on load. */
  .rule-draw {
    transform-origin: left;
    animation: rule-grow 0.9s var(--ease-out) 0.15s both;
  }

  /* "Candlelight" hover (Spotlight component). Desktop pointers only. */
  .spotlight {
    position: relative;
  }

  .spotlight > :not(.spotlight-glow) {
    position: relative;
  }

  .spotlight-glow {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    background: radial-gradient(380px circle at var(--x, 50%) var(--y, 50%), rgba(233, 207, 143, 0.11), transparent 65%);
    transition: opacity 0.35s;
  }

  .spotlight::before {
    content: "";
    position: absolute;
    right: 0;
    bottom: -1px;
    left: 0;
    z-index: 2;
    height: 1px;
    pointer-events: none;
    background: var(--gold);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.7s var(--ease-out);
  }

  .spotlight .line-icon {
    transition: transform 0.4s var(--ease-out);
  }

  .spot-title,
  .spot-num {
    transition: color 0.35s;
  }

  @media (hover: hover) and (pointer: fine) {
    .spotlight:hover .spotlight-glow {
      opacity: 1;
    }

    .spotlight:hover::before {
      transform: scaleX(1);
    }

    .spotlight:hover .spot-title,
    .spotlight:hover .spot-num {
      color: var(--gold-hi);
    }

    .spotlight:hover .line-icon {
      transform: translateX(4px);
    }
  }
}

@keyframes rule-grow {
  from {
    transform: scaleX(0);
  }

  to {
    transform: scaleX(1);
  }
}

/* ============ LEGACY: used by components not yet restyled. Removed in Task 11. ============ */
.inline-anchor-link {
  color: #fff4d6;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--gold-light);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

.gold-gradient {
  background: linear-gradient(180deg, rgb(190, 161, 81) 0%, rgb(248, 201, 97) 25%, rgb(166, 131, 65) 50%, rgb(248, 201, 97) 75%, rgb(248, 201, 97) 100%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.reveal-base {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 650ms ease, transform 650ms ease;
}

.reveal-base.revealed {
  opacity: 1;
  transform: translateY(0);
}

.header-wording-strong {
  font-weight: 900 !important;
}

.nav-link-strong {
  font-weight: 900 !important;
  letter-spacing: 0.02em !important;
}

.formal-heading {
  font-family: var(--font-inter), Arial, Helvetica, sans-serif;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.service-card-frame {
  position: relative;
  background: transparent;
}

/* ============ Reduced motion: show everything immediately, no transitions. ============ */
@media (prefers-reduced-motion: reduce) {
  .reveal-fade,
  .reveal-draw .draw-text,
  .reveal-base {
    opacity: 1 !important;
    transform: none !important;
  }

  .reveal-draw .line-icon * {
    stroke-dashoffset: 0 !important;
  }

  .reveal-draw.draw-rule::after,
  .reveal-draw .draw-rule::after {
    transform: none !important;
  }

  .rule-draw {
    animation: none !important;
  }

  .spotlight-glow {
    display: none !important;
  }

  *,
  *::before,
  *::after {
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    animation-duration: 0s !important;
    animation-delay: 0s !important;
  }
}
```

- [ ] **Step 6: Replace the fonts in `next-app/app/layout.tsx`** with this full file:

```tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Noto_Serif_SC } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

// Only used for 朱与林律师事务所. Google serves CJK fonts in unicode-range slices,
// so browsers download just the slices containing those characters.
const notoSerifSC = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  weight: "600",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cctlclaw.com"),
  title: "Chris Choo & Thomas Law Chambers",
  description:
    "Messrs Chris Choo & Thomas Law Chambers is a boutique full-service firm providing practical legal solutions in Malaysia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} ${notoSerifSC.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

- [ ] **Step 7: Create `next-app/lib/site.ts`** with the shared site data. Values are copied from the current `app/contact/page.tsx` and `app/page.tsx`.

```ts
export const NAV_LINKS = [
  { href: "/our-services", label: "Our Services" },
  { href: "/our-team", label: "Our Team" },
  { href: "/our-panelship", label: "Our Panelship" },
  { href: "/news-events", label: "News & Events" },
] as const;

export const CONTACT = {
  phoneDisplay: "+6 03-9540 3636",
  phoneHref: "tel:+60395403636",
  email: "cctlclaw@gmail.com",
  addressShort:
    "No. 41, Ground Floor & No. 35-1, First Floor, Jalan Manis 4, Taman Segar, 56100 Kuala Lumpur",
  addressFull:
    "No. 41, Ground Floor & No. 35-1, First Floor, Jalan Manis 4, Taman Segar, 56100, Wilayah Persekutuan Kuala Lumpur",
  mapsUrl:
    "https://www.google.com/maps/place/Chris+Choo+%26+Thomas+Law+Chambers+%E6%9C%B1%E4%B8%8E%E6%9E%97%E5%BE%8B%E5%B8%88%E4%BA%8B%E5%8A%A1%E6%89%80/@3.0894905,101.7401915,17z/data=!3m1!4b1!4m6!3m5!1s0x31cc35a59266f119:0x31f6a09b1acad99a!8m2!3d3.0894851!4d101.7427718!16s%2Fg%2F11gm8tc8dv?entry=ttu",
} as const;

export type SocialName = "Facebook" | "LinkedIn" | "Instagram";

export const SOCIAL_LINKS: { label: SocialName; href: string }[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/Chris-Choo-Thomas-Law-Chambers/61557807699134/",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/chris-choo-and-thomas-law-chambers-2383a4302/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/chrischoothomaslawchambers/",
  },
];

export const TRUSTED_MALAYSIA_URL =
  "https://www.trustedmalaysia.com/top-litigation-law-firms-malaysia/#chris-choo-amp-thomas-law-chambers";

/** True when `pathname` is the page for `href`, ignoring any trailing slash. */
export function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false;
  const clean = pathname.replace(/\/+$/, "") || "/";
  return clean === href;
}
```

- [ ] **Step 8: Run the tests again.**

Run: `npm run build && npm test`
Expected: PASS (4 tests). If the build fails on the font options, read `node_modules/next/dist/docs/01-app/03-api-reference/02-components/font.md` and adjust only the failing option.

- [ ] **Step 9: Lint the touched files.**

Run: `npx eslint app/layout.tsx lib/site.ts`
Expected: no output.

- [ ] **Step 10: Commit.**

```bash
git add package.json tests/helpers.mjs tests/foundation.test.mjs app/globals.css app/layout.tsx lib/site.ts
git commit -m "feat: add Direction A design tokens, fonts and test harness" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Header, brand block and mobile menu

**Files:**
- Create: `next-app/components/Brand.tsx`, `next-app/tests/header.test.mjs`
- Modify: `next-app/components/Navbar.tsx` (full rewrite), `next-app/app/globals.css` (append a block)

**Interfaces:**
- Consumes:
  - From `lib/site.ts`: `NAV_LINKS`, `CONTACT` and `isActivePath`.
  - CSS classes: `wrap`, `btn`, `btn-primary` and `eyebrow`.
- Produces: `Brand({ variant?: "header" | "footer" })`, which Task 3 uses.

- [ ] **Step 1: Write the failing test** at `next-app/tests/header.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { markup, page, ROUTES } from "./helpers.mjs";

const header = (route) => {
  const found = markup(page(route)).match(/<header\b[\s\S]*?<\/header>/);
  assert.ok(found, `no <header> on ${route}`);
  return found[0];
};

test("every page shows the English and Chinese firm name in the header", () => {
  for (const route of ROUTES) {
    const html = header(route);
    assert.ok(html.includes("Chris Choo &amp; Thomas"), route);
    assert.ok(html.includes("Law Chambers"), route);
    assert.ok(html.includes("Advocates &amp; Solicitors"), route);
    assert.match(html, /lang="zh-Hans"[^>]*>朱与林律师事务所</, route);
  }
});

test("desktop nav has the approved labels", () => {
  const html = header("/");
  for (const label of ["Our Services", "Our Team", "Our Panelship", "News &amp; Events", "Contact Us"]) {
    assert.ok(html.includes(`>${label}<`), `missing nav label ${label}`);
  }
  assert.ok(!html.includes(">News &amp; Event<"), "old singular label still present");
  assert.ok(!html.includes("team-bonding"), "hidden page must not be linked");
});

test("the current page is marked in the nav", () => {
  assert.match(header("/our-team"), /<a\b[^>]*aria-current="page"[^>]*>Our Team<\/a>/);
  assert.match(header("/contact"), /<a\b[^>]*aria-current="page"[^>]*>Contact Us<\/a>/);
  assert.ok(!header("/").includes('aria-current="page"'), "home has no active nav item");
});

test("mobile menu toggle is accessible and starts closed", () => {
  const html = header("/");
  assert.match(html, /<button[^>]*class="menu-toggle[^"]*"[^>]*aria-expanded="false"[^>]*aria-controls="mobile-menu"/);
  assert.match(html, /aria-label="Open menu"/);
});
```

- [ ] **Step 2: Run it to confirm it fails.**

Run: `npm run build && npm test`
Expected: FAIL in the header tests (the `zh-Hans` span, the "News &amp; Events" label and the `menu-toggle` class are missing).

- [ ] **Step 3: Create `next-app/components/Brand.tsx`:**

```tsx
type BrandProps = {
  /** "header" breaks the English name onto two lines below the lg breakpoint. */
  variant?: "header" | "footer";
};

export default function Brand({ variant = "header" }: BrandProps) {
  const isHeader = variant === "header";

  return (
    <span className="block">
      <span
        className={`block font-display leading-[1.1] font-semibold text-gold-hi ${
          isHeader ? "text-[16.5px] lg:text-[18px] lg:whitespace-nowrap xl:text-[21px]" : "text-[19px] md:text-[23px]"
        }`}
      >
        Chris Choo &amp; Thomas {isHeader ? <br className="lg:hidden" /> : null}Law Chambers
      </span>
      <span className="brand-sub mt-[3px] block whitespace-nowrap text-muted uppercase">
        Advocates &amp; Solicitors
        <span aria-hidden="true" className="mx-1">
          ·
        </span>
        <span lang="zh-Hans" className="brand-zh font-zh normal-case">
          朱与林律师事务所
        </span>
      </span>
    </span>
  );
}
```

- [ ] **Step 4: Rewrite `next-app/components/Navbar.tsx`:**

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Brand from "./Brand";
import { CONTACT, NAV_LINKS, isActivePath } from "@/lib/site";

const MENU_LINKS = [{ href: "/", label: "Home" }, ...NAV_LINKS];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // While the mobile menu is open: lock page scroll, close on Escape or when resized to desktop.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const contactActive = isActivePath(pathname, "/contact");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink">
      <div className="wrap flex h-16 items-center justify-between gap-6 lg:h-[74px]">
        <Link href="/" className="shrink-0" onClick={close}>
          <Brand variant="header" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 lg:flex xl:gap-[26px]">
          {NAV_LINKS.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`nav-link${active ? " is-active" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            aria-current={contactActive ? "page" : undefined}
            className={`btn px-4 py-2.5 xl:px-[18px]${contactActive ? " btn-primary" : ""}`}
          >
            Contact Us
          </Link>
        </nav>

        <button
          type="button"
          className="menu-toggle lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-toggle-bar" />
          <span className="menu-toggle-bar" />
          <span className="menu-toggle-bar" />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col overflow-y-auto bg-ink px-[22px] pt-2.5 pb-8 lg:hidden"
        >
          {MENU_LINKS.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-current={active ? "page" : undefined}
                className={`mobile-link${active ? " is-active" : ""}`}
              >
                {link.label}
                <span aria-hidden="true">→</span>
              </Link>
            );
          })}
          <Link href="/contact" onClick={close} className="btn btn-primary mt-7 w-full">
            Contact Us
          </Link>
          <div className="mt-auto pt-10 text-[13px] leading-[1.9] text-muted">
            <p className="eyebrow mb-1.5">Visit</p>
            <p>{CONTACT.addressShort}</p>
            <a href={CONTACT.phoneHref} className="hover:text-gold-hi">
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
```

- [ ] **Step 5: Append the header styles** to `next-app/app/globals.css`, directly **above** the `/* ============ LEGACY` comment:

```css
/* ============ Header (Task 2) ============ */
@layer components {
  .brand-sub {
    font-size: 8px;
    letter-spacing: 0.2em;
  }

  .brand-zh {
    font-size: 9.5px;
    letter-spacing: 0.14em;
  }

  .nav-link {
    padding-bottom: 3px;
    color: var(--ivory);
    font-size: 11.5px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    white-space: nowrap;
    opacity: 0.85;
    box-shadow: inset 0 -1px 0 transparent;
    transition:
      color 0.2s,
      opacity 0.2s,
      box-shadow 0.2s;
  }

  .nav-link:hover {
    color: var(--gold-hi);
    opacity: 1;
  }

  .nav-link.is-active {
    color: var(--gold-hi);
    opacity: 1;
    box-shadow: inset 0 -1px 0 var(--gold);
  }

  .menu-toggle {
    display: flex;
    width: 42px;
    height: 42px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border: 1px solid var(--line);
  }

  .menu-toggle-bar {
    display: block;
    width: 18px;
    height: 1.5px;
    background: var(--gold-hi);
    transition:
      transform 0.25s,
      opacity 0.2s;
  }

  .menu-toggle[aria-expanded="true"] .menu-toggle-bar:nth-child(1) {
    transform: translateY(7.5px) rotate(45deg);
  }

  .menu-toggle[aria-expanded="true"] .menu-toggle-bar:nth-child(2) {
    opacity: 0;
  }

  .menu-toggle[aria-expanded="true"] .menu-toggle-bar:nth-child(3) {
    transform: translateY(-7.5px) rotate(-45deg);
  }

  .mobile-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15px 0;
    border-bottom: 1px solid var(--line);
    color: var(--heading);
    font-family: var(--serif);
    font-size: 29px;
    line-height: 1.2;
  }

  .mobile-link span {
    color: var(--gold);
    font-family: var(--font-inter), sans-serif;
    font-size: 14px;
  }

  .mobile-link.is-active {
    color: var(--gold-hi);
  }

  @media (min-width: 1024px) {
    .brand-sub {
      font-size: 8.5px;
    }
  }

  @media (min-width: 1280px) {
    .brand-sub {
      font-size: 9.5px;
      letter-spacing: 0.26em;
    }

    .brand-zh {
      font-size: 10.5px;
    }

    .nav-link {
      font-size: 12px;
      letter-spacing: 0.12em;
    }
  }
}
```

- [ ] **Step 6: Run the tests.**

Run: `npm run build && npm test`
Expected: PASS (foundation and header tests).

- [ ] **Step 7: Check it in a browser.** Run `npm run dev` and open http://localhost:3000.
  - At 1440px wide: one-line name with the Chinese on the sub-line, nav on the right, and "Contact Us" outlined.
  - At 1100px: compact nav, and the name and links don't overlap.
  - At 375px: two-line name, ☰ on the right.
  - Tap ☰: a full-screen menu opens with Home … News & Events, a gold Contact Us button and the "Visit" address. The icon becomes ✕.
  - Escape closes the menu, and so does tapping a link.

- [ ] **Step 8: Lint and commit.**

```bash
npx eslint components/Navbar.tsx components/Brand.tsx
git add components/Brand.tsx components/Navbar.tsx app/globals.css tests/header.test.mjs
git commit -m "feat: slim sticky header with bilingual brand and mobile menu" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Footer

**Files:**
- Create: `next-app/tests/footer.test.mjs`
- Modify: `next-app/components/Footer.tsx` (full rewrite), `next-app/app/globals.css` (append a block)

**Interfaces:**
- Consumes: `Brand({ variant: "footer" })`, and `CONTACT`, `NAV_LINKS` and `SOCIAL_LINKS` from `lib/site.ts`.

- [ ] **Step 1: Write the failing test** at `next-app/tests/footer.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { markup, page, ROUTES } from "./helpers.mjs";

const footer = (route) => {
  const found = markup(page(route)).match(/<footer\b[\s\S]*?<\/footer>/);
  assert.ok(found, `no <footer> on ${route}`);
  return found[0];
};

test("footer carries brand, address and contact details on every page", () => {
  for (const route of ROUTES) {
    const html = footer(route);
    assert.match(html, /lang="zh-Hans"[^>]*>朱与林律师事务所</, route);
    assert.ok(html.includes("No. 41, Ground Floor &amp; No. 35-1, First Floor, Jalan Manis 4, Taman Segar, 56100 Kuala Lumpur"), route);
    assert.ok(html.includes('href="tel:+60395403636"'), route);
    assert.ok(html.includes('href="mailto:cctlclaw@gmail.com"'), route);
  }
});

test("footer links to socials, firm pages, careers and disclaimers", () => {
  const html = footer("/");
  assert.ok(html.includes("facebook.com/people/Chris-Choo-Thomas-Law-Chambers/61557807699134/"));
  assert.ok(html.includes("linkedin.com/in/chris-choo-and-thomas-law-chambers-2383a4302/"));
  assert.ok(html.includes("instagram.com/chrischoothomaslawchambers/"));
  assert.match(html, /<a\b[^>]*href="\/hiring\/?"[^>]*>Careers<\/a>/);
  assert.match(html, /<a\b[^>]*href="\/disclaimers\/?"[^>]*>Disclaimers<\/a>/);
  assert.match(html, /<a\b[^>]*href="\/news-events\/?"[^>]*>News &amp; Events<\/a>/);
});

test("copyright is 2026 and the personal credit is gone", () => {
  const html = footer("/");
  assert.ok(html.includes("© 2026 Chris Choo &amp; Thomas Law Chambers"));
  assert.ok(!html.includes("Benny Choo"));
});
```

- [ ] **Step 2: Run it to confirm it fails.**

Run: `npm run build && npm test`
Expected: FAIL in the footer tests (the Chinese name, the address and "© 2026" are missing).

- [ ] **Step 3: Rewrite `next-app/components/Footer.tsx`:**

```tsx
import Link from "next/link";
import Brand from "./Brand";
import { CONTACT, NAV_LINKS, SOCIAL_LINKS } from "@/lib/site";

const FIRM_LINKS = [...NAV_LINKS, { href: "/hiring", label: "Careers" }];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-footer pt-11 md:pt-16">
      <div className="wrap">
        <div className="grid gap-7 md:grid-cols-[2fr_1fr_1.3fr] md:gap-12">
          <div>
            <Brand variant="footer" />
            <p className="footer-link mt-4 max-w-[330px]">{CONTACT.addressShort}</p>
          </div>

          <nav aria-label="Firm">
            <h2 className="footer-heading">Firm</h2>
            {FIRM_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link">
                {link.label}
              </Link>
            ))}
          </nav>

          <div>
            <h2 className="footer-heading">Contact</h2>
            <a href={CONTACT.phoneHref} className="footer-link">
              {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="footer-link">
              {CONTACT.email}
            </a>
            <p className="footer-link">
              {SOCIAL_LINKS.map((social, index) => (
                <span key={social.label}>
                  {index > 0 ? <span aria-hidden="true"> · </span> : null}
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-gold-hi">
                    {social.label}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-1 border-t border-line py-5 text-xs text-faint sm:flex-row sm:justify-between md:mt-[52px]">
          <span>© 2026 Chris Choo &amp; Thomas Law Chambers</span>
          <Link href="/disclaimers" className="hover:text-gold-hi">
            Disclaimers
          </Link>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Append the footer styles** to `next-app/app/globals.css`, above the `/* ============ LEGACY` comment:

```css
/* ============ Footer (Task 3) ============ */
@layer components {
  .footer-heading {
    margin-bottom: 12px;
    color: var(--gold);
    font-size: 10.5px;
    font-weight: 500;
    letter-spacing: 0.24em;
    text-transform: uppercase;
  }

  .footer-link {
    display: block;
    color: var(--muted);
    font-size: 13.5px;
    line-height: 1.9;
    transition: color 0.2s;
  }

  a.footer-link:hover {
    color: var(--gold-hi);
  }
}
```

- [ ] **Step 5: Run the tests.**

Run: `npm run build && npm test`
Expected: PASS.

- [ ] **Step 6: Lint and commit.**

```bash
npx eslint components/Footer.tsx
git add components/Footer.tsx app/globals.css tests/footer.test.mjs
git commit -m "feat: three-column footer with address, contact and firm links" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: Page header, and the Disclaimers, Hiring and Panelship pages

**Files:**
- Create: `next-app/components/PageHeader.tsx`, `next-app/components/Eyebrow.tsx`, `next-app/tests/simple-pages.test.mjs`
- Modify: `next-app/app/disclaimers/page.tsx`, `next-app/app/hiring/page.tsx`, `next-app/app/our-panelship/page.tsx`, `next-app/app/globals.css` (append a block)

**Interfaces:**
- Produces:
  - `PageHeader({ crumb: string; title: string; lede?: string })`
  - `Eyebrow({ children: ReactNode; as?: "p" | "h2" | "h3"; className?: string })`
  Tasks 5–8 and 10 use both.

- [ ] **Step 1: Write the failing test** at `next-app/tests/simple-pages.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { markup, page, text } from "./helpers.mjs";

const PAGES = [
  { route: "/disclaimers", crumb: "Disclaimers", title: "Disclaimers" },
  { route: "/hiring", crumb: "Careers", title: "Hiring" },
  { route: "/our-panelship", crumb: "Our Panelship", title: "Our Panelship" },
];

test("inner pages share the page header", () => {
  for (const { route, crumb, title } of PAGES) {
    const html = markup(page(route));
    assert.match(html, /<nav[^>]*aria-label="Breadcrumb"/, route);
    assert.ok(text(page(route)).includes(`Home / ${crumb}`), `${route} breadcrumb`);
    assert.match(html, new RegExp(`<h1[^>]*>${title}</h1>`), route);
    assert.ok(html.includes("rule-draw"), `${route} drawn rule`);
  }
});

test("disclaimers text is unchanged", () => {
  const t = text(page("/disclaimers"));
  assert.ok(t.includes("This website is intended for informational purposes only."));
  assert.ok(t.includes("any and all liability with respect to acts or omissions made by clients or other readers on the basis on such information."));
  assert.ok(t.includes("CCTLC is not responsible for the content or operation of any such external sites."));
});

test("hiring shows the lede and the framed poster", () => {
  const html = markup(page("/hiring"));
  assert.ok(text(page("/hiring")).includes("If you are interested to join our team, please review the poster below."));
  assert.ok(html.includes('src="/img/Hiring.jpeg"'));
  assert.ok(html.includes("gold-frame"));
});

test("panelship shows the CIMB card", () => {
  const t = text(page("/our-panelship"));
  assert.ok(t.includes("Approved panel"));
  assert.ok(t.includes("CIMB Bank"));
  assert.ok(t.includes("We are honored to have been selected as a member of CIMB Islamic Bank Berhad and CIMB Bank Berhad's approved mortgage panel of solicitors."));
  assert.ok(markup(page("/our-panelship")).includes('src="/img/cimb.jpg"'));
});
```

- [ ] **Step 2: Run it to confirm it fails.**

Run: `npm run build && npm test`
Expected: FAIL (no Breadcrumb nav).

- [ ] **Step 3: Create `next-app/components/PageHeader.tsx`:**

```tsx
import Link from "next/link";

type PageHeaderProps = {
  crumb: string;
  title: string;
  lede?: string;
};

export default function PageHeader({ crumb, title, lede }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="wrap py-9 md:pt-14 md:pb-11">
        <nav aria-label="Breadcrumb" className="text-[11.5px] tracking-[0.14em] text-muted uppercase">
          <Link href="/" className="hover:text-gold-hi">
            Home
          </Link>
          <span aria-hidden="true" className="mx-1.5 text-gold">
            /
          </span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="mt-3.5 font-display text-[40px] leading-[1.05] font-medium text-heading md:text-[54px]">{title}</h1>
        <div aria-hidden="true" className="rule rule-draw mt-4" />
        {lede ? <p className="mt-5 max-w-[620px] text-body">{lede}</p> : null}
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Create `next-app/components/Eyebrow.tsx`:**

```tsx
import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  as?: "p" | "h2" | "h3";
  className?: string;
};

/** Gold uppercase label followed by the short gold rule. */
export default function Eyebrow({ children, as: Tag = "p", className = "" }: EyebrowProps) {
  return (
    <div className={className}>
      <Tag className="eyebrow">{children}</Tag>
      <div aria-hidden="true" className="rule mt-4 mb-6" />
    </div>
  );
}
```

- [ ] **Step 5: Append the page-header style** to `next-app/app/globals.css`, above the `/* ============ LEGACY` comment:

```css
/* ============ Inner page header (Task 4) ============ */
@layer components {
  .page-header {
    border-bottom: 1px solid var(--line);
    background: radial-gradient(ellipse at 85% 0, rgba(212, 175, 95, 0.09), transparent 55%), var(--charcoal);
  }
}
```

- [ ] **Step 6: Rewrite `next-app/app/disclaimers/page.tsx`:**

```tsx
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Disclaimers - Chris Choo & Thomas Law Chambers",
    description: "Legal disclaimer for the Chris Choo & Thomas Law Chambers website.",
  };
}

export default function DisclaimersPage() {
  return (
    <>
      <PageHeader crumb="Disclaimers" title="Disclaimers" />
      <section className="wrap max-w-[840px] py-10 md:py-16">
        <div className="space-y-5 text-[15.5px] leading-[1.85] text-body">
          <p>
            This website is intended for informational purposes only. Nothing in this website is to be
            considered as either creating an attorney-client relationship between the reader and CCTLC or as
            rendering of legal advice for any specific matter. Readers are responsible for obtaining such
            advice from their own legal counsel.
          </p>
          <p>
            No client or other reader should act or refrain from acting on the basis of any information
            contained in this website without seeking appropriate legal or other professional advice on the
            particular facts and circumstances at issue. We accept no responsibility for loss which may arise
            from accessing or reliance on information contained on this website. We hereby expressly disclaim,
            to the fullest extent permitted by applicable law, any and all liability with respect to acts or
            omissions made by clients or other readers on the basis on such information.
          </p>
          <p>
            This website may contain links to external websites and external websites may link to this website.
            CCTLC is not responsible for the content or operation of any such external sites.
          </p>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 7: Rewrite `next-app/app/hiring/page.tsx`:**

```tsx
import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Hiring - Chris Choo & Thomas Law Chambers",
    description: "Career opportunities at Chris Choo & Thomas Law Chambers.",
  };
}

export default function HiringPage() {
  return (
    <>
      <PageHeader
        crumb="Careers"
        title="Hiring"
        lede="If you are interested to join our team, please review the poster below."
      />
      <section className="wrap py-10 md:py-16">
        <div className="gold-frame mr-3 border border-line bg-charcoal p-2.5 sm:mx-auto sm:max-w-[560px] md:p-[18px]">
          <Image
            src="/img/Hiring.jpeg"
            alt="Hiring poster"
            width={809}
            height={1080}
            sizes="(min-width: 640px) 560px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 8: Rewrite `next-app/app/our-panelship/page.tsx`:**

```tsx
import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import RevealSection from "@/components/RevealSection";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Our Panelship - Chris Choo & Thomas Law Chambers",
    description: "Our approved panelship and institutional legal partnerships.",
  };
}

export default function OurPanelshipPage() {
  return (
    <>
      <PageHeader crumb="Our Panelship" title="Our Panelship" />
      <section className="wrap py-10 md:py-16">
        <RevealSection className="grid items-center gap-6 border border-line bg-charcoal p-6 md:grid-cols-[320px_1fr] md:gap-12 md:p-10">
          <div className="logo-tile h-[120px] md:h-[170px]">
            <div className="relative h-full w-full">
              <Image src="/img/cimb.jpg" alt="CIMB Bank" fill sizes="320px" className="object-contain" />
            </div>
          </div>
          <div>
            <p className="eyebrow">Approved panel</p>
            <h2 className="mt-2 mb-3.5 font-display text-[34px] leading-[1.12] font-medium text-heading">CIMB Bank</h2>
            <p className="text-body">
              We are honored to have been selected as a member of CIMB Islamic Bank Berhad and CIMB Bank
              Berhad&apos;s approved mortgage panel of solicitors.
            </p>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
```

`RevealSection` still has its old API here (`children`, `className`), so this compiles now. Task 5 upgrades it without changing this call.

- [ ] **Step 9: Run the tests.**

Run: `npm run build && npm test`
Expected: PASS.

- [ ] **Step 10: Lint and commit.**

```bash
npx eslint components/PageHeader.tsx components/Eyebrow.tsx app/disclaimers/page.tsx app/hiring/page.tsx app/our-panelship/page.tsx
git add components/PageHeader.tsx components/Eyebrow.tsx app/globals.css app/disclaimers/page.tsx app/hiring/page.tsx app/our-panelship/page.tsx tests/simple-pages.test.mjs
git commit -m "feat: shared page header; restyle disclaimers, hiring and panelship" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Motion components, line icons and the Our Services page

**Files:**
- Create: `next-app/components/LineIcon.tsx`, `next-app/components/Spotlight.tsx`, `next-app/components/ServiceList.tsx`, `next-app/lib/services.ts`, `next-app/tests/services.test.mjs`
- Modify: `next-app/components/RevealSection.tsx` (full rewrite), `next-app/app/our-services/page.tsx` (full rewrite), `next-app/app/globals.css` (append a block)

**Interfaces:**
- Consumes: `PageHeader`, and the motion CSS classes from Task 1.
- Produces:
  - `RevealSection({ children; className?; variant?: "fade" | "draw"; as?: "div" | "section" | "article" | "li"; style?: CSSProperties })`. It adds `reveal-<variant>`, then `is-in` once the element scrolls into view.
  - `Spotlight({ children; className?; style? })`
  - `LineIcon({ name: IconName; className? })`, where `IconName` is `"conveyancing" | "corporate" | "dispute" | "criminal" | "employment" | "family" | "franchise" | "wills" | "phone" | "mail" | "pin" | "briefcase"`.
  - `type Service = { slug: string; title: string; icon: IconName; summary: string; description: string }` and `SERVICES: Service[]`.
  Tasks 8 and 10 use these.

- [ ] **Step 1: Write the failing test** at `next-app/tests/services.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { count, css, markup, page, text } from "./helpers.mjs";

const SERVICES = [
  ["Conveyancing", "facilitate your transaction with professionalism and efficiency."],
  ["Corporate", "We currently serve as legal advisors to a minimum of twenty companies"],
  ["Corporate & Commercial Dispute Resolution", "and a commitment to alternative dispute resolution."],
  ["Criminal Defence", "s.39b Dangerous Drugs Act 1952 (Drug trafficking)"],
  ["Employment & Industrial Relations", "across both contentious and non-contentious employment law matters."],
  ["Family Law", "adoption, or even marriage annulment"],
  ["Franchising", "rights and responsibilities when negotiating franchise agreements."],
  ["Wills & Probate", "we're here to support you every step of the way."],
];

test("all eight services and their full descriptions are in the page", () => {
  const t = text(page("/our-services"));
  for (const [title, phrase] of SERVICES) {
    assert.ok(t.includes(title), `missing title ${title}`);
    assert.ok(t.includes(phrase), `missing description of ${title}`);
  }
  assert.ok(t.includes("Tap a service to read more."));
});

test("phone accordion: 8 collapsed toggles wired to their panels", () => {
  const html = markup(page("/our-services"));
  const toggles = [...html.matchAll(/<button[^>]*class="service-toggle"[^>]*aria-expanded="false"[^>]*aria-controls="([a-z-]+)"/g)];
  assert.equal(toggles.length, 8);
  for (const [, id] of toggles) assert.ok(html.includes(`id="${id}"`), `panel ${id} missing`);
  assert.equal(count(html, /class="service-panel" data-open="false"/), 8);
});

test("rows use the draw-in and candlelight effects with gold line icons", () => {
  const html = markup(page("/our-services"));
  assert.equal(count(html, /<li[^>]*class="reveal-draw draw-rule"/), 8);
  assert.equal(count(html, 'class="spotlight-glow"'), 8);
  assert.ok(count(html, 'pathLength="1"') >= 16);
  assert.ok(!html.includes("/img/Conveyancing.jpeg"), "clipart must be gone");
});

test("accordion and motion CSS shipped", () => {
  const styles = css();
  assert.ok(styles.includes(".service-panel"));
  assert.ok(styles.includes(".spotlight-glow"));
});
```

- [ ] **Step 2: Run it to confirm it fails.**

Run: `npm run build && npm test`
Expected: FAIL in the services tests ("Tap a service to read more." is missing, and 0 toggles are found).

- [ ] **Step 3: Rewrite `next-app/components/RevealSection.tsx`:**

```tsx
"use client";

import { type CSSProperties, type ElementType, type ReactNode, useEffect, useRef } from "react";

type RevealSectionProps = {
  children: ReactNode;
  className?: string;
  /** "fade": the block fades up. "draw": .line-icon strokes draw, .draw-text fades up, .draw-rule extends. */
  variant?: "fade" | "draw";
  as?: "div" | "section" | "article" | "li";
  style?: CSSProperties;
};

/** Adds "is-in" once, the first time the element scrolls into view. The CSS in globals.css does the rest. */
export default function RevealSection({
  children,
  className = "",
  variant = "fade",
  as = "div",
  style,
}: RevealSectionProps) {
  const Tag: ElementType = as;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      element.classList.add("is-in");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} style={style} className={`reveal-${variant} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
```

- [ ] **Step 4: Create `next-app/components/Spotlight.tsx`:**

```tsx
"use client";

import { type CSSProperties, type PointerEvent, type ReactNode, useRef } from "react";

type SpotlightProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

/** "Candlelight" hover: a soft gold glow follows the mouse. The CSS limits it to fine pointers. */
export default function Spotlight({ children, className = "", style }: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const element = ref.current;
    if (!element) return;
    const { clientX, clientY } = event;

    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const box = element.getBoundingClientRect();
      element.style.setProperty("--x", `${clientX - box.left}px`);
      element.style.setProperty("--y", `${clientY - box.top}px`);
    });
  }

  return (
    <div ref={ref} onPointerMove={onPointerMove} style={style} className={`spotlight ${className}`.trim()}>
      <span aria-hidden="true" className="spotlight-glow" />
      {children}
    </div>
  );
}
```

- [ ] **Step 5: Create `next-app/components/LineIcon.tsx`:**

```tsx
import type { ReactNode } from "react";

export type IconName =
  | "conveyancing"
  | "corporate"
  | "dispute"
  | "criminal"
  | "employment"
  | "family"
  | "franchise"
  | "wills"
  | "phone"
  | "mail"
  | "pin"
  | "briefcase";

// Every shape has pathLength={1} so the CSS can "draw" it (stroke-dashoffset 1 → 0).
const SHAPES: Record<IconName, ReactNode> = {
  conveyancing: (
    <>
      <path pathLength={1} d="M3 11l9-7 9 7" />
      <path pathLength={1} d="M5 10v10h14V10" />
      <path pathLength={1} d="M10 20v-6h4v6" />
    </>
  ),
  corporate: (
    <>
      <rect pathLength={1} x="4" y="3" width="16" height="18" />
      <path pathLength={1} d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2" />
    </>
  ),
  dispute: (
    <>
      <path pathLength={1} d="M12 3v18M7 21h10M4 7h16" />
      <path pathLength={1} d="M4 7l-2.5 6M4 7l2.5 6M1.5 13h5a2.5 2.5 0 0 1-5 0" />
      <path pathLength={1} d="M20 7l-2.5 6M20 7l2.5 6M17.5 13h5a2.5 2.5 0 0 1-5 0" />
    </>
  ),
  criminal: (
    <>
      <path pathLength={1} d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z" />
      <path pathLength={1} d="M9 12l2 2 4-4" />
    </>
  ),
  employment: (
    <>
      <circle pathLength={1} cx="9" cy="8" r="3" />
      <path pathLength={1} d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle pathLength={1} cx="17" cy="9" r="2.5" />
      <path pathLength={1} d="M16 14.2c2.9.4 5 2.8 5 5.8" />
    </>
  ),
  family: <path pathLength={1} d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  franchise: (
    <>
      <path pathLength={1} d="M4 9l1.5-5h13L20 9" />
      <path pathLength={1} d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" />
      <path pathLength={1} d="M5 11v9h14v-9" />
      <path pathLength={1} d="M10 20v-5h4v5" />
    </>
  ),
  wills: (
    <>
      <path pathLength={1} d="M14 3H6v18h12V7z" />
      <path pathLength={1} d="M14 3v4h4" />
      <path pathLength={1} d="M9 12h6M9 16h4" />
    </>
  ),
  phone: <path pathLength={1} d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  mail: (
    <>
      <rect pathLength={1} x="3" y="5" width="18" height="14" rx="1" />
      <path pathLength={1} d="M3 7l9 6 9-6" />
    </>
  ),
  pin: (
    <>
      <path pathLength={1} d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle pathLength={1} cx="12" cy="10" r="3" />
    </>
  ),
  briefcase: (
    <>
      <rect pathLength={1} x="3" y="7" width="18" height="13" rx="1" />
      <path pathLength={1} d="M9 7V4h6v3M3 12h18" />
    </>
  ),
};

type LineIconProps = {
  name: IconName;
  className?: string;
};

export default function LineIcon({ name, className = "h-7 w-7" }: LineIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={`line-icon ${className}`}>
      {SHAPES[name]}
    </svg>
  );
}
```

- [ ] **Step 6: Create `next-app/lib/services.ts`.** The descriptions are copied verbatim from the current `app/our-services/page.tsx`. The summaries are the spec §9 home-card copy.

```ts
import type { IconName } from "@/components/LineIcon";

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  /** One-line summary for the home page card (spec §9). */
  summary: string;
  /** Full description on Our Services. */
  description: string;
};

export const SERVICES: Service[] = [
  {
    slug: "conveyancing",
    title: "Conveyancing",
    icon: "conveyancing",
    summary: "Buying, selling or transferring property, handled with professionalism and efficiency.",
    description:
      "Whether you're buying, selling, or transferring property, our expert team is here to facilitate your transaction with professionalism and efficiency.",
  },
  {
    slug: "corporate",
    title: "Corporate",
    icon: "corporate",
    summary: "Legal advisor to local enterprises and international corporations.",
    description:
      "We have vast experience in corporate law. Our clientele comprises both prominent local enterprises and esteemed international corporations. We currently serve as legal advisors to a minimum of twenty companies, encompassing both local and international sectors, with additional partnerships on the horizon.",
  },
  {
    slug: "dispute-resolution",
    title: "Corporate & Commercial Dispute Resolution",
    icon: "dispute",
    summary: "From pre-litigation and mediation through to trial.",
    description:
      "Our approach to dispute resolution is tailored to meet our clients' business needs, whether it involves safeguarding their interests, pre-litigation, negotiating settlements through mediation, or litigating the matter to trial. We prioritize collaborative strategy planning with our clients and international instructing solicitors. Our philosophy emphasizes crafting effective interlocutory strategies, meticulous trial preparation, and a commitment to alternative dispute resolution.",
  },
  {
    slug: "criminal-defence",
    title: "Criminal Defence",
    icon: "criminal",
    summary: "Extensive experience across serious charges under the Penal Code, DDA and AMLA.",
    description:
      "We bring extensive expertise in handling cases encompassing various legal statutes, including but not limited to s.302 of the Penal Code (Murder), s.39b Dangerous Drugs Act 1952 (Drug trafficking), s.376 of the Penal Code (Rape), and AMLA.",
  },
  {
    slug: "employment",
    title: "Employment & Industrial Relations",
    icon: "employment",
    summary: "Representing both employees and employers.",
    description:
      "We specialize in representing both employee and employers, offering comprehensive legal services across both contentious and non-contentious employment law matters.",
  },
  {
    slug: "family-law",
    title: "Family Law",
    icon: "family",
    summary: "Divorce, maintenance, custody, adoption and annulment.",
    description:
      "We take pride in our attentive approach, actively listening to our clients' needs. Whether it's navigating joint or single petitions for divorce, addressing matters of maintenance, custody, adoption, or even marriage annulment, our commitment remains unwavering: to tailor the best possible solution to your unique circumstances.",
  },
  {
    slug: "franchising",
    title: "Franchising",
    icon: "franchise",
    summary: "Registration and approvals under Malaysian franchise regulations.",
    description:
      "We support international franchisors in navigating Malaysian franchise regulations, aiding in the registration and approval processes for granting franchises within Malaysia. Additionally, we offer guidance to prospective franchisees, ensuring they understand their rights and responsibilities when negotiating franchise agreements.",
  },
  {
    slug: "wills-probate",
    title: "Wills & Probate",
    icon: "wills",
    summary: "Guidance for families, executors, trustees and beneficiaries.",
    description:
      "With significant expertise in wills and probate, we offer comprehensive guidance and representation to families, executors, administrators, trustees, and beneficiaries. Whether it's navigating contentious or non-contentious probate, trust, or estate matters, we're here to support you every step of the way.",
  },
];
```

- [ ] **Step 7: Create `next-app/components/ServiceList.tsx`:**

```tsx
"use client";

import { type CSSProperties, useState } from "react";
import LineIcon from "./LineIcon";
import RevealSection from "./RevealSection";
import Spotlight from "./Spotlight";
import type { Service } from "@/lib/services";

type ServiceListProps = {
  services: Service[];
};

/**
 * Desktop (md+): every description is visible; the left column is a static heading.
 * Phone: each heading is an accordion button and all descriptions start collapsed.
 */
export default function ServiceList({ services }: ServiceListProps) {
  const [openSlugs, setOpenSlugs] = useState<string[]>([]);

  const toggle = (slug: string) =>
    setOpenSlugs((current) => (current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug]));

  return (
    <div>
      <p className="mb-3.5 text-[12.5px] text-muted md:hidden">Tap a service to read more.</p>
      <ol className="border-t border-line md:border-t-0">
        {services.map((service, index) => {
          const number = String(index + 1).padStart(2, "0");
          const open = openSlugs.includes(service.slug);
          const panelId = `service-${service.slug}`;

          return (
            <RevealSection
              key={service.slug}
              as="li"
              variant="draw"
              className="draw-rule"
              style={{ "--i": index % 3 } as CSSProperties}
            >
              <Spotlight className="service-row draw-item">
                <div className="service-head hidden md:grid">
                  <span className="service-num spot-num draw-text" style={{ "--t": "50ms" } as CSSProperties}>
                    {number}
                  </span>
                  <LineIcon name={service.icon} className="h-7 w-7" />
                  <h2 className="service-title spot-title draw-text" style={{ "--t": "200ms" } as CSSProperties}>
                    {service.title}
                  </h2>
                </div>

                <h2 className="md:hidden">
                  <button
                    type="button"
                    className="service-toggle"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => toggle(service.slug)}
                  >
                    <span className="service-num draw-text">{number}</span>
                    <LineIcon name={service.icon} className="h-6 w-6" />
                    <span className="service-title draw-text" style={{ "--t": "150ms" } as CSSProperties}>
                      {service.title}
                    </span>
                    <span aria-hidden="true" className="service-pm" />
                  </button>
                </h2>

                <div id={panelId} className="service-panel" data-open={open}>
                  <div className="service-panel-inner">
                    <p className="service-desc draw-text" style={{ "--t": "400ms" } as CSSProperties}>
                      {service.description}
                    </p>
                  </div>
                </div>
              </Spotlight>
            </RevealSection>
          );
        })}
      </ol>
    </div>
  );
}
```

- [ ] **Step 8: Rewrite `next-app/app/our-services/page.tsx`:**

```tsx
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServiceList from "@/components/ServiceList";
import { SERVICES } from "@/lib/services";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Our Services - Chris Choo & Thomas Law Chambers",
    description: "Explore our legal services including litigation, corporate, conveyancing, criminal defence, and family law.",
  };
}

export default function OurServicesPage() {
  return (
    <>
      <PageHeader crumb="Our Services" title="Our Services" />
      <section className="wrap py-10 md:pt-16 md:pb-20">
        <ServiceList services={SERVICES} />
      </section>
    </>
  );
}
```

- [ ] **Step 9: Append the services styles** to `next-app/app/globals.css`, above the `/* ============ LEGACY` comment:

```css
/* ============ Our Services list + phone accordion (Task 5) ============ */
@layer components {
  .service-head {
    grid-template-columns: auto 1fr;
    align-content: start;
    align-items: center;
    gap: 6px 16px;
  }

  .service-head .service-num {
    grid-column: 1 / -1;
  }

  .service-num {
    color: var(--gold);
    font-family: var(--serif);
    font-size: 15px;
    letter-spacing: 0.1em;
  }

  .service-title {
    color: var(--heading);
    font-family: var(--serif);
    font-size: 25px;
    font-weight: 600;
    line-height: 1.2;
  }

  .service-toggle {
    display: grid;
    width: 100%;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    column-gap: 14px;
    padding: 18px 0;
    text-align: left;
    cursor: pointer;
  }

  .service-toggle .service-num {
    grid-column: 1 / -1;
    margin-bottom: 4px;
    font-size: 13px;
  }

  .service-toggle .service-title {
    font-size: 21px;
    transition: color 0.35s;
  }

  .service-toggle[aria-expanded="true"] .service-title {
    color: var(--gold-hi);
  }

  .service-pm {
    position: relative;
    width: 26px;
    height: 26px;
    border: 1px solid var(--line);
    transition: border-color 0.3s;
  }

  .service-pm::before,
  .service-pm::after {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 10px;
    height: 1.5px;
    background: var(--gold-hi);
    transform: translate(-50%, -50%);
  }

  .service-pm::after {
    transform: translate(-50%, -50%) rotate(90deg);
    transition: transform 0.35s var(--ease-out);
  }

  .service-toggle[aria-expanded="true"] .service-pm {
    border-color: var(--gold);
  }

  .service-toggle[aria-expanded="true"] .service-pm::after {
    transform: translate(-50%, -50%) rotate(0deg);
  }

  .service-panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.5s var(--ease-out);
  }

  .service-panel[data-open="true"] {
    grid-template-rows: 1fr;
  }

  .service-panel-inner {
    min-height: 0;
    overflow: hidden;
    visibility: hidden;
    opacity: 0;
    transition:
      opacity 0.3s ease,
      visibility 0s linear 0.5s;
  }

  .service-panel[data-open="true"] .service-panel-inner {
    visibility: visible;
    opacity: 1;
    transition:
      opacity 0.4s ease 0.12s,
      visibility 0s;
  }

  .service-desc {
    position: relative;
    margin-left: 12px;
    padding: 0 0 22px 16px;
    color: var(--body);
    font-size: 14.5px;
  }

  .service-desc::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 22px;
    left: 0;
    width: 1px;
    background: var(--gold);
    transform: scaleY(0);
    transform-origin: top;
    transition: transform 0.7s var(--ease-out) 0.15s;
  }

  .service-panel[data-open="true"] .service-desc::before {
    transform: scaleY(1);
  }

  @media (min-width: 768px) {
    .service-row {
      display: grid;
      grid-template-columns: 300px 1fr;
      align-items: start;
      gap: 40px;
      margin-inline: -18px;
      padding: 32px 18px;
    }

    .service-panel {
      grid-template-rows: 1fr;
    }

    .service-panel-inner {
      overflow: visible;
      visibility: visible;
      opacity: 1;
    }

    .service-desc {
      margin-left: 0;
      padding: 0;
      font-size: 15px;
    }

    .service-desc::before {
      display: none;
    }
  }

  @media (min-width: 1024px) {
    .service-row {
      grid-template-columns: 340px 1fr;
      gap: 48px;
    }
  }
}
```

- [ ] **Step 10: Run the tests.**

Run: `npm run build && npm test`
Expected: PASS (all suites so far).

- [ ] **Step 11: Check it in a browser.** Run `npm run dev` and open http://localhost:3000/our-services.
  - **1440px:**
    - Each row's icon draws in gold, the number, title and text fade up, and the gold line extends under the row, once per row.
    - Hovering a row shows the warm glow following the mouse, a gold underline sweep, and a gold title and number.
  - **375px:**
    - Rows are collapsed, each with a +.
    - Tapping one slides it open (+ becomes −, a gold line grows beside the text). Tapping again closes it, and several can be open at once.
    - The keyboard works: Tab to a row, then Enter.
  - **Reduced motion** (Chrome DevTools, Rendering panel, "prefers-reduced-motion: reduce"): everything is visible immediately, with no animation.

- [ ] **Step 12: Lint and commit.**

```bash
npx eslint components/RevealSection.tsx components/Spotlight.tsx components/LineIcon.tsx components/ServiceList.tsx lib/services.ts app/our-services/page.tsx
git add components/RevealSection.tsx components/Spotlight.tsx components/LineIcon.tsx components/ServiceList.tsx lib/services.ts app/our-services/page.tsx app/globals.css tests/services.test.mjs
git commit -m "feat: services list with gold draw-in, candlelight hover and phone accordion" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Our Team page

**Files:**
- Create: `next-app/lib/team.ts`, `next-app/tests/team.test.mjs`
- Modify: `next-app/components/TeamMember.tsx` (full rewrite), `next-app/app/our-team/page.tsx` (full rewrite)

**Interfaces:**
- Consumes: `PageHeader` and `RevealSection`.
- Produces:
  - `type TeamMember = { name: string; role: string; image: string; width: number; height: number; bio: string[] }`
  - `TEAM: TeamMember[]` (founder first)
  - `FOUNDER_TEASER: string`
  Task 10 uses these.

- [ ] **Step 1: Write the failing test** at `next-app/tests/team.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { count, markup, page, text } from "./helpers.mjs";

test("all three members with roles and full bios", () => {
  const t = text(page("/our-team"));
  for (const phrase of [
    "Choo Wai Hou, Chris",
    "Founder and Managing Partner",
    "he aspires to become one of Malaysia's leading lawyers.",
    "AMLA violations, among others.",
    "demonstrating a readiness to litigate when necessary.",
    "Teo Ying Rou",
    "Senior Associate",
    "Multimedia University (MMU)",
    "aiming to ensure a seamless transaction for her client.",
    "Priscilla Tin",
    "Administrative Manager",
    "so the legal team can focus on client matters.",
  ]) {
    assert.ok(t.includes(phrase), `missing: ${phrase}`);
  }
});

test("colour portraits in gold frames", () => {
  const html = markup(page("/our-team"));
  assert.equal(count(html, /class="gold-frame/), 3);
  for (const src of ["/img/Chris.jpeg", "/img/YingRou.jpeg", "/img/Admin.jpeg"]) assert.ok(html.includes(`src="${src}"`), src);
  assert.ok(!html.includes("grayscale"), "photos must stay in colour");
});
```

- [ ] **Step 2: Run it to confirm it fails.**

Run: `npm run build && npm test`
Expected: FAIL in the team tests (the `gold-frame` count is 0).

- [ ] **Step 3: Create `next-app/lib/team.ts`.** The bios are copied verbatim from the current `app/our-team/page.tsx`.

```ts
export type TeamMember = {
  name: string;
  role: string;
  image: string;
  width: number;
  height: number;
  bio: string[];
};

export const TEAM: TeamMember[] = [
  {
    name: "Choo Wai Hou, Chris",
    role: "Founder and Managing Partner",
    image: "/img/Chris.jpeg",
    width: 816,
    height: 1016,
    bio: [
      "Founder and Managing Partner of Chris Choo & Thomas Law Chambers. He possesses an enduring passion for courtroom advocacy, a quality he believes is essential for being a skilled advocate. He specializes in criminal and civil litigation, alongside providing legal consultancy services to numerous local and international corporations. With a drive to excel, he aspires to become one of Malaysia's leading lawyers.",
      "His expertise encompasses defending clients against a wide array of charges, including s.302 of the Penal Code (Murder), s.39b Dangerous Drugs Act 1952 (Drug trafficking), s.376 of the Penal Code (Rape), and AMLA violations, among others.",
      "He is equally proficient in civil litigation, advocating for dispute resolution while demonstrating a readiness to litigate when necessary.",
    ],
  },
  {
    name: "Teo Ying Rou",
    role: "Senior Associate",
    image: "/img/YingRou.jpeg",
    width: 855,
    height: 1280,
    bio: [
      "Ms Teo is a Senior Associate in Chris Choo & Thomas Law Chambers. She graduated with a LL.B (Hons) from Multimedia University (MMU). With expertise in drafting Sale and Purchase Agreements and extensive experience in sub-sale transactions for both landed and non-landed properties, as well as mixed developments, Ms Teo is dedicated to providing efficient and effective legal solutions across all aspects of property transactions.",
      "She also actively advises purchasers of developers' projects and prepares the necessary documentation for financial loan applications with major banking institutions in Malaysia. With a can-do spirit, she expeditiously approaches each case, aiming to ensure a seamless transaction for her client.",
    ],
  },
  {
    name: "Priscilla Tin",
    role: "Administrative Manager",
    image: "/img/Admin.jpeg",
    width: 847,
    height: 1280,
    bio: [
      "Ms Tin serves as Administrative Manager, overseeing the firm's day-to-day office operations and administrative support for counsel and clients.",
      "Her work includes coordinating appointments and enquiries, managing office records and correspondence, and ensuring internal processes run smoothly so the legal team can focus on client matters.",
    ],
  },
];

/** Short founder bio for the home page team teaser (spec §9). */
export const FOUNDER_TEASER =
  "An enduring passion for courtroom advocacy. Focused on criminal and civil litigation, alongside legal consultancy for numerous local and international corporations.";
```

- [ ] **Step 4: Rewrite `next-app/components/TeamMember.tsx`:**

```tsx
import Image from "next/image";
import RevealSection from "./RevealSection";
import type { TeamMember as Member } from "@/lib/team";

type TeamMemberProps = {
  member: Member;
};

export default function TeamMember({ member }: TeamMemberProps) {
  return (
    <RevealSection
      as="article"
      className="grid items-start gap-8 border-b border-line py-8 md:grid-cols-[260px_1fr] md:gap-14 md:py-10 lg:grid-cols-[300px_1fr]"
    >
      <div className="gold-frame mr-3">
        <Image
          src={member.image}
          alt={member.name}
          width={member.width}
          height={member.height}
          sizes="(min-width: 1024px) 300px, (min-width: 768px) 260px, 100vw"
          className="aspect-[4/5] w-full object-cover object-top"
        />
      </div>
      <div>
        <h2 className="font-display text-[30px] leading-[1.12] font-medium text-heading md:text-[34px]">{member.name}</h2>
        <p className="mt-2 mb-5 text-[11.5px] tracking-[0.22em] text-gold uppercase">{member.role}</p>
        <div className="space-y-3.5 text-body">
          {member.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
```

- [ ] **Step 5: Rewrite `next-app/app/our-team/page.tsx`:**

```tsx
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TeamMember from "@/components/TeamMember";
import { TEAM } from "@/lib/team";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Our Team - Chris Choo & Thomas Law Chambers",
    description: "Meet the legal professionals at Chris Choo & Thomas Law Chambers.",
  };
}

export default function OurTeamPage() {
  return (
    <>
      <PageHeader crumb="Our Team" title="Our Team" />
      <section className="wrap pt-4 pb-16 md:pb-20">
        {TEAM.map((member) => (
          <TeamMember key={member.name} member={member} />
        ))}
      </section>
    </>
  );
}
```

- [ ] **Step 6: Run the tests.**

Run: `npm run build && npm test`
Expected: PASS.

- [ ] **Step 7: Lint and commit.**

```bash
npx eslint lib/team.ts components/TeamMember.tsx app/our-team/page.tsx
git add lib/team.ts components/TeamMember.tsx app/our-team/page.tsx tests/team.test.mjs
git commit -m "feat: team page with colour portraits in gold frames" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: News & Events, Team Bonding and the gallery restyle (with the lint fix)

**Files:**
- Create: `next-app/tests/gallery.test.mjs`
- Modify: `next-app/components/ImagePreviewGallery.tsx` (full rewrite), `next-app/app/news-events/page.tsx`, `next-app/app/team-bonding/page.tsx`, `next-app/app/globals.css` (append a block)

**Interfaces:**
- Consumes: `PageHeader` and `RevealSection`.
- Produces: `ImagePreviewGallery({ items: GalleryItem[]; className?: string })`. The `imageClassName` prop is removed, since thumbnails now use a 4:3 aspect ratio.

- [ ] **Step 1: Write the failing test** at `next-app/tests/gallery.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { count, markup, page, text } from "./helpers.mjs";

test("news & events: header, intro and four captioned photos", () => {
  const html = markup(page("/news-events"));
  const t = text(page("/news-events"));
  assert.match(html, /<h1[^>]*>Company Events<\/h1>/);
  assert.ok(t.includes("Home / News & Events"));
  assert.ok(t.includes("A glimpse into our firm's culture"));
  for (const caption of ["Farewell lunch.", "Firm dinner — celebrating milestones together.", "Paintball day.", "Customer's movie premiere."]) {
    assert.ok(t.includes(caption), caption);
  }
  assert.equal(count(html, 'class="gallery-view"'), 4);
  assert.ok(html.includes('aria-label="Preview Farewell lunch."'));
});

test("hidden team-bonding page gets the same gallery and stays unlinked", () => {
  const html = markup(page("/team-bonding"));
  assert.match(html, /<h1[^>]*>Team Bonding<\/h1>/);
  assert.equal(count(html, 'class="gallery-view"'), 4);
  assert.ok(!markup(page("/")).includes('href="/team-bonding'));
});
```

- [ ] **Step 2: Run it to confirm it fails.**

Run: `npm run build && npm test`
Expected: FAIL in the gallery tests (no `gallery-view`).

- [ ] **Step 3: Rewrite `next-app/components/ImagePreviewGallery.tsx`.** Behaviour is unchanged (click, arrows, Escape and backdrop close). This also fixes the two `react-hooks/set-state-in-effect` lint errors:
- The `mounted` flag is removed. A preview can only exist after a click, which is client-side, so `document` is always defined when the portal renders.
- The image's natural size is stored with the index it belongs to, instead of being reset in an effect.

```tsx
"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

export type GalleryItem = {
  image: string;
  caption: string;
};

const PREVIEW_MAX_WIDTH_PX = 1152; // 72rem

function getPreviewBounds() {
  if (typeof window === "undefined") {
    return { maxW: PREVIEW_MAX_WIDTH_PX, maxH: 600 };
  }
  return {
    maxW: Math.min(window.innerWidth * 0.85, PREVIEW_MAX_WIDTH_PX),
    maxH: window.innerHeight * 0.75,
  };
}

function fitPreviewSize(naturalW: number, naturalH: number, maxW: number, maxH: number) {
  const scale = Math.min(maxW / naturalW, maxH / naturalH);
  return {
    width: Math.round(naturalW * scale),
    height: Math.round(naturalH * scale),
  };
}

type ImagePreviewGalleryProps = {
  items: GalleryItem[];
  className?: string;
};

export default function ImagePreviewGallery({
  items,
  className = "grid grid-cols-2 gap-3.5 md:gap-[22px] lg:grid-cols-4",
}: ImagePreviewGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [previewBounds, setPreviewBounds] = useState(getPreviewBounds);
  // Natural size of the loaded preview, tagged with the index it belongs to.
  const [natural, setNatural] = useState<{ index: number; w: number; h: number } | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const updateBounds = () => setPreviewBounds(getPreviewBounds());
    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => window.removeEventListener("resize", updateBounds);
  }, [selectedIndex]);

  const selected = selectedIndex !== null ? items[selectedIndex] : null;
  const hasPrev = selectedIndex !== null && selectedIndex > 0;
  const hasNext = selectedIndex !== null && selectedIndex < items.length - 1;
  const naturalSize = natural && natural.index === selectedIndex ? natural : null;
  const previewSize = naturalSize
    ? fitPreviewSize(naturalSize.w, naturalSize.h, previewBounds.maxW, previewBounds.maxH)
    : { width: previewBounds.maxW, height: previewBounds.maxH };

  const close = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((index) => (index !== null && index > 0 ? index - 1 : index));
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((index) => (index !== null && index < items.length - 1 ? index + 1 : index));
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, close, showPrev, showNext]);

  const navButton =
    "absolute top-1/2 z-20 -translate-y-1/2 border border-line bg-ink/60 px-3 py-2 text-ivory transition-colors hover:border-gold hover:text-gold-hi";

  return (
    <>
      <div className={className}>
        {items.map((item, index) => (
          <figure key={item.image}>
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="gallery-thumb group"
              aria-label={`Preview ${item.caption}`}
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
              <span aria-hidden="true" className="gallery-view">
                View
              </span>
            </button>
            <figcaption className="mt-3 text-[12.5px] leading-[1.5] text-muted md:text-[13.5px]">{item.caption}</figcaption>
          </figure>
        ))}
      </div>

      {selected &&
        selectedIndex !== null &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
          >
            <button type="button" onClick={close} className="absolute inset-0 bg-black/90" aria-label="Close preview" />

            <button
              type="button"
              onClick={close}
              className="absolute top-4 right-4 z-20 border border-line px-3 py-1 text-sm text-ivory transition-colors hover:border-gold hover:text-gold-hi"
            >
              Close
            </button>

            {hasPrev && (
              <button type="button" onClick={showPrev} className={`${navButton} left-2 sm:left-4`} aria-label="Previous image">
                ‹
              </button>
            )}

            {hasNext && (
              <button type="button" onClick={showNext} className={`${navButton} right-2 sm:right-4`} aria-label="Next image">
                ›
              </button>
            )}

            <div className="pointer-events-none relative z-10 flex flex-col items-center px-12 sm:px-16">
              <figure className="pointer-events-auto flex flex-col items-center">
                <div
                  className="relative overflow-hidden border border-gold"
                  style={{ width: previewSize.width, height: previewSize.height }}
                >
                  <Image
                    src={selected.image}
                    alt={selected.caption}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1280px) 1152px, 85vw"
                    priority
                    onLoad={(event) => {
                      const img = event.currentTarget;
                      setNatural({ index: selectedIndex, w: img.naturalWidth, h: img.naturalHeight });
                    }}
                  />
                </div>
                <figcaption className="mt-4 max-w-full text-center text-sm text-muted md:text-base">
                  {selected.caption}
                </figcaption>
              </figure>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
```

- [ ] **Step 4: Append the gallery styles** to `next-app/app/globals.css`, above the `/* ============ LEGACY` comment:

```css
/* ============ Photo gallery (Task 7) ============ */
@layer components {
  .gallery-thumb {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border: 1px solid var(--line);
    cursor: pointer;
    transition: border-color 0.3s;
  }

  .gallery-thumb:hover,
  .gallery-thumb:focus-visible {
    border-color: var(--gold);
  }

  .gallery-view {
    position: absolute;
    right: 10px;
    bottom: 10px;
    padding: 5px 9px;
    background: rgba(10, 10, 10, 0.8);
    color: var(--gold-hi);
    font-size: 10.5px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    opacity: 0;
    transition: opacity 0.3s;
  }

  .gallery-thumb:hover .gallery-view,
  .gallery-thumb:focus-visible .gallery-view {
    opacity: 1;
  }
}
```

- [ ] **Step 5: Rewrite `next-app/app/news-events/page.tsx`:**

```tsx
import type { Metadata } from "next";
import ImagePreviewGallery from "@/components/ImagePreviewGallery";
import PageHeader from "@/components/PageHeader";
import RevealSection from "@/components/RevealSection";

const events = [
  { image: "/img/Event/lunch.jpeg", caption: "Farewell lunch." },
  { image: "/img/Event/lunch1.jpeg", caption: "Firm dinner — celebrating milestones together." },
  { image: "/img/Event/paintball.jpeg", caption: "Paintball day." },
  { image: "/img/Event/movie.jpeg", caption: "Customer's movie premiere." },
];

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "News & Event - Chris Choo & Thomas Law Chambers",
    description: "Company activities, updates, and highlights from Chris Choo & Thomas Law Chambers.",
  };
}

export default function NewsEventsPage() {
  return (
    <>
      <PageHeader
        crumb="News & Events"
        title="Company Events"
        lede="A glimpse into our firm's culture — moments from team outings, celebrations, and community events that bring us closer together."
      />
      <section className="wrap py-10 md:py-16">
        <RevealSection>
          <ImagePreviewGallery items={events} />
        </RevealSection>
      </section>
    </>
  );
}
```

(The metadata title keeps its current wording, "News & Event". Changing page titles isn't in spec §9.)

- [ ] **Step 6: Rewrite `next-app/app/team-bonding/page.tsx`:**

```tsx
import type { Metadata } from "next";
import ImagePreviewGallery from "@/components/ImagePreviewGallery";
import PageHeader from "@/components/PageHeader";
import RevealSection from "@/components/RevealSection";

// Hidden page: intentionally not linked from any navigation.
const gallery = [
  { image: "/img/Customer/Customer12.jpeg", caption: "Firm dinner — celebrating milestones together." },
  { image: "/img/Customer/Customer16.jpeg", caption: "Weekend outing — team hike and brunch." },
  { image: "/img/Customer/Customer14.jpeg", caption: "Community service — giving back." },
  { image: "/img/Customer/Customer18.jpeg", caption: "Festive celebration in the office." },
];

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Team Bonding - Chris Choo & Thomas Law Chambers",
    description: "A gallery of team bonding moments at Chris Choo & Thomas Law Chambers.",
  };
}

export default function TeamBondingPage() {
  return (
    <>
      <PageHeader
        crumb="Team Bonding"
        title="Team Bonding"
        lede="A glimpse into our firm's culture — moments from team outings, celebrations, and community events that bring us closer together."
      />
      <section className="wrap py-10 md:py-16">
        <RevealSection>
          <ImagePreviewGallery items={gallery} />
        </RevealSection>
      </section>
    </>
  );
}
```

- [ ] **Step 7: Run the tests.**

Run: `npm run build && npm test`
Expected: PASS.

- [ ] **Step 8: Run the full lint.**

Run: `npm run lint`
Expected: exits 0 with no errors. Both baseline errors are gone.

- [ ] **Step 9: Check it in a browser.** On http://localhost:3000/news-events:
  - Hovering a photo shows a gold border, a slight zoom and "VIEW".
  - Clicking opens the preview. ‹ › and the arrow keys move between photos, and Escape or the backdrop closes it.

- [ ] **Step 10: Commit.**

```bash
git add components/ImagePreviewGallery.tsx app/news-events/page.tsx app/team-bonding/page.tsx app/globals.css tests/gallery.test.mjs
git commit -m "feat: restyle photo gallery pages; fix gallery lint errors" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: Contact Us page

**Files:**
- Create: `next-app/components/SocialIcon.tsx`, `next-app/tests/contact.test.mjs`
- Modify: `next-app/app/contact/page.tsx` (full rewrite), `next-app/app/globals.css` (append a block)

**Interfaces:**
- Consumes:
  - `PageHeader`, `Eyebrow` (with `as="h2"`), `RevealSection` (`variant="draw"`) and `LineIcon`.
  - `CONTACT`, `SOCIAL_LINKS` and `SocialName` from `lib/site.ts`.
- Produces: `SocialIcon({ name: SocialName; className? })`.

- [ ] **Step 1: Write the failing test** at `next-app/tests/contact.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { markup, page, text } from "./helpers.mjs";

const html = () => markup(page("/contact"));

test("contact information with icons and working links", () => {
  const t = text(page("/contact"));
  for (const phrase of ["Contact information", "Phone", "+6 03-9540 3636", "Email", "cctlclaw@gmail.com", "Where to find us",
    "No. 41, Ground Floor & No. 35-1, First Floor, Jalan Manis 4, Taman Segar, 56100, Wilayah Persekutuan Kuala Lumpur"]) {
    assert.ok(t.includes(phrase), phrase);
  }
  const main = html().match(/<main\b[\s\S]*?<\/main>/)[0];
  assert.ok(main.includes('href="tel:+60395403636"'));
  assert.ok(main.includes('href="mailto:cctlclaw@gmail.com"'));
  assert.match(main, /<a\b[^>]*href="https:\/\/www\.google\.com\/maps\/place\/Chris\+Choo[^"]*"[^>]*target="_blank"/);
  assert.ok(main.includes("reveal-draw"), "icons draw in");
});

test("social links and the careers card", () => {
  const main = html().match(/<main\b[\s\S]*?<\/main>/)[0];
  for (const label of ["Facebook", "LinkedIn", "Instagram"]) assert.ok(main.includes(`aria-label="${label}"`), label);
  assert.ok(text(page("/contact")).includes("Join our team"));
  assert.ok(text(page("/contact")).includes("If you are interested in joining our team, view our current hiring details and opportunities."));
  assert.match(main, /<a\b[^>]*href="\/hiring\/?"[^>]*>View careers<\/a>/);
});
```

- [ ] **Step 2: Run it to confirm it fails.**

Run: `npm run build && npm test`
Expected: FAIL in the contact tests.

- [ ] **Step 3: Create `next-app/components/SocialIcon.tsx`.** The glyph paths are moved unchanged from the current `app/contact/page.tsx`.

```tsx
import type { SocialName } from "@/lib/site";

type SocialIconProps = {
  name: SocialName;
  className?: string;
};

export default function SocialIcon({ name, className = "h-5 w-5" }: SocialIconProps) {
  if (name === "Facebook") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }

  if (name === "LinkedIn") {
    return (
      <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.473 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zM4.943 13.5V6.169H2.542V13.5zm-1.2-8.333c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.21 2.4 3.919c0 .694.521 1.248 1.327 1.248zm4.908 8.333V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634V13.5h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193V6.169h-2.4c.03.678 0 7.331 0 7.331z" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}
```

- [ ] **Step 4: Rewrite `next-app/app/contact/page.tsx`:**

```tsx
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import LineIcon from "@/components/LineIcon";
import PageHeader from "@/components/PageHeader";
import RevealSection from "@/components/RevealSection";
import SocialIcon from "@/components/SocialIcon";
import { CONTACT, SOCIAL_LINKS } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Contact Us - Chris Choo & Thomas Law Chambers",
    description: "Get in touch with Chris Choo & Thomas Law Chambers.",
  };
}

export default function ContactPage() {
  return (
    <>
      <PageHeader crumb="Contact Us" title="Contact Us" />
      <section className="wrap py-10 md:py-16">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr] lg:gap-7">
          <RevealSection as="article" variant="draw" className="contact-card">
            <Eyebrow as="h2">Contact information</Eyebrow>
            <ul>
              <li className="contact-row draw-item" style={{ "--i": 0 } as CSSProperties}>
                <LineIcon name="phone" />
                <div>
                  <p className="contact-label">Phone</p>
                  <a href={CONTACT.phoneHref} className="inline-link">
                    {CONTACT.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="contact-row draw-item" style={{ "--i": 1 } as CSSProperties}>
                <LineIcon name="mail" />
                <div>
                  <p className="contact-label">Email</p>
                  <a href={`mailto:${CONTACT.email}`} className="inline-link">
                    {CONTACT.email}
                  </a>
                </div>
              </li>
              <li className="contact-row draw-item" style={{ "--i": 2 } as CSSProperties}>
                <LineIcon name="pin" />
                <div>
                  <p className="contact-label">Where to find us</p>
                  <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-link">
                    {CONTACT.addressFull}
                  </a>
                </div>
              </li>
            </ul>
          </RevealSection>

          <div className="grid content-start gap-5 lg:gap-7">
            <RevealSection as="article" className="contact-card">
              <Eyebrow as="h2">Connect with us</Eyebrow>
              <div className="flex gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="social-link"
                  >
                    <SocialIcon name={social.label} />
                  </a>
                ))}
              </div>
            </RevealSection>

            <RevealSection as="article" variant="draw" className="contact-card flex gap-[18px]">
              <LineIcon name="briefcase" />
              <div>
                <h2 className="font-display text-[24px] leading-[1.2] font-semibold text-heading">Join our team</h2>
                <p className="mt-2 mb-[18px] text-sm text-body">
                  If you are interested in joining our team, view our current hiring details and opportunities.
                </p>
                <Link href="/hiring" className="btn">
                  View careers
                </Link>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 5: Append the contact styles** to `next-app/app/globals.css`, above the `/* ============ LEGACY` comment:

```css
/* ============ Contact (Task 8) ============ */
@layer components {
  .contact-card {
    padding: 24px;
    border: 1px solid var(--line);
    background: var(--charcoal);
  }

  .contact-row {
    display: flex;
    gap: 18px;
    padding: 16px 0;
    border-top: 1px solid var(--line);
  }

  .contact-row:first-child {
    padding-top: 0;
    border-top: 0;
  }

  .contact-label {
    margin-bottom: 3px;
    color: var(--muted);
    font-size: 10.5px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
  }

  .social-link {
    display: flex;
    width: 50px;
    height: 50px;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--line);
    color: var(--gold-hi);
    transition:
      border-color 0.2s,
      background-color 0.2s;
  }

  .social-link:hover {
    border-color: var(--gold);
    background: rgba(212, 175, 95, 0.08);
  }

  @media (min-width: 768px) {
    .contact-card {
      padding: 34px;
    }
  }
}
```

- [ ] **Step 6: Run the tests.**

Run: `npm run build && npm test`
Expected: PASS.

- [ ] **Step 7: Lint and commit.**

```bash
npx eslint components/SocialIcon.tsx app/contact/page.tsx
git add components/SocialIcon.tsx app/contact/page.tsx app/globals.css tests/contact.test.mjs
git commit -m "feat: two-column contact page with drawn gold icons" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: Trimmed client logos

**Files:**
- Create: `next-app/scripts/trim-logos.mjs`, `next-app/lib/clients.ts`, `next-app/tests/logos.test.mjs`, `next-app/public/img/Customer/trimmed/*.jpeg` (17 generated files)
- Modify: `next-app/package.json` (add a `trim-logos` script)

**Interfaces:**
- Produces: `CLIENT_LOGOS: string[]`, 17 public paths in the current home page order. Task 10 uses it.

- [ ] **Step 1: Write the failing test** at `next-app/tests/logos.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { ROOT } from "./helpers.mjs";

const NAMES = ["Customer", "Customer2", "Customer3", "Customer4", "Customer5", "Customer7", "Customer8", "Customer9",
  "Customer10", "Customer11", "Customer14", "Customer15", "Customer6", "Customer17", "Customer18", "Customer16", "Customer12"];

test("every client logo has a trimmed copy no larger than the original", async () => {
  let shrunk = 0;
  for (const name of NAMES) {
    const original = join(ROOT, "public/img/Customer", `${name}.jpeg`);
    const trimmed = join(ROOT, "public/img/Customer/trimmed", `${name}.jpeg`);
    assert.ok(existsSync(trimmed), `missing trimmed/${name}.jpeg`);
    const a = await sharp(original).metadata();
    const b = await sharp(trimmed).metadata();
    assert.ok(b.width <= a.width && b.height <= a.height, `${name} grew`);
    if (b.width * b.height < a.width * a.height) shrunk += 1;
  }
  assert.ok(shrunk >= 10, `only ${shrunk} logos were trimmed`);
});

test("lib/clients.ts lists the trimmed logos in the original order", () => {
  const source = readFileSync(join(ROOT, "lib/clients.ts"), "utf8");
  const listed = [...source.matchAll(/"(Customer\d*)"/g)].map((m) => m[1]);
  assert.deepEqual(listed, NAMES);
  assert.ok(source.includes("/img/Customer/trimmed/"));
});
```

- [ ] **Step 2: Run it to confirm it fails.**

Run: `npm test`
Expected: FAIL ("missing trimmed/Customer.jpeg").

- [ ] **Step 3: Create `next-app/scripts/trim-logos.mjs`:**

```js
// One-off: writes whitespace-trimmed copies of the client logos to public/img/Customer/trimmed/
// so every logo fills its white tile evenly. Re-run after adding or replacing a logo:
//   npm run trim-logos
// Uses sharp, which is already installed as a dependency of Next.js.
import { mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SRC = fileURLToPath(new URL("../public/img/Customer/", import.meta.url));
const OUT = join(SRC, "trimmed");

await mkdir(OUT, { recursive: true });

for (const file of (await readdir(SRC)).filter((name) => /\.jpe?g$/i.test(name))) {
  const { info } = await sharp(join(SRC, file))
    .trim({ background: "#ffffff", threshold: 24 })
    .jpeg({ quality: 90 })
    .toFile(join(OUT, file));
  console.log(`${file} -> ${info.width}x${info.height}`);
}
```

- [ ] **Step 4: Add the npm script.** In `next-app/package.json`, add `"trim-logos": "node scripts/trim-logos.mjs"` after the `"test"` entry. Run it:

Run: `npm run trim-logos`
Expected: 17 lines like `Customer16.jpeg -> 430x101`.

- [ ] **Step 5: Look at the trimmed logos.** Open a few in `public/img/Customer/trimmed/` (for example `Customer16.jpeg`, `Customer4.jpeg` and `Customer8.jpeg`) and confirm no logo artwork was cut off. If one was, lower `threshold` to `12` in the script and re-run.

- [ ] **Step 6: Create `next-app/lib/clients.ts`:**

```ts
// Order matches the original home page. Files are whitespace-trimmed copies
// generated by scripts/trim-logos.mjs from public/img/Customer/.
const ORDER = [
  "Customer",
  "Customer2",
  "Customer3",
  "Customer4",
  "Customer5",
  "Customer7",
  "Customer8",
  "Customer9",
  "Customer10",
  "Customer11",
  "Customer14",
  "Customer15",
  "Customer6",
  "Customer17",
  "Customer18",
  "Customer16",
  "Customer12",
];

export const CLIENT_LOGOS = ORDER.map((name) => `/img/Customer/trimmed/${name}.jpeg`);
```

- [ ] **Step 7: Run the tests.**

Run: `npm test`
Expected: PASS.

- [ ] **Step 8: Commit.**

```bash
npx eslint lib/clients.ts
git add scripts/trim-logos.mjs lib/clients.ts package.json tests/logos.test.mjs public/img/Customer/trimmed
git commit -m "feat: whitespace-trimmed client logos for even tiles" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 10: Home page

**Files:**
- Create: `next-app/tests/home.test.mjs`
- Modify: `next-app/app/page.tsx` (full rewrite), `next-app/app/globals.css` (append a block)

**Interfaces:**
- Consumes:
  - Components: `Eyebrow`, `LineIcon`, `RevealSection` (`fade` / `draw`) and `Spotlight`.
  - Data: `SERVICES` (`lib/services.ts`), `TEAM` and `FOUNDER_TEASER` (`lib/team.ts`), `CLIENT_LOGOS` (`lib/clients.ts`) and `TRUSTED_MALAYSIA_URL` (`lib/site.ts`).

- [ ] **Step 1: Write the failing test** at `next-app/tests/home.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { count, markup, page, text } from "./helpers.mjs";

const html = () => markup(page("/"));
const t = () => text(page("/"));

test("hero headline, supporting line and buttons", () => {
  assert.match(html(), /<h1 class="hero-title">Tailor-made legal solutions, <em>for people and business\.<\/em><\/h1>/);
  assert.ok(t().includes("Kuala Lumpur"));
  assert.ok(t().includes("A boutique full-service firm and one-stop centre offering comprehensive legal support, from the courtroom to the boardroom."));
  assert.match(html(), /<a\b[^>]*href="\/our-services\/?"[^>]*>Our Services<\/a>/);
});

test("credentials strip", () => {
  for (const phrase of ["Top 9 Litigation Firms in Malaysia", "Trusted Malaysia, 2025", "Approved mortgage panel",
    "CIMB Bank & CIMB Islamic", "20+", "Companies advised", "Local & international"]) {
    assert.ok(t().includes(phrase), phrase);
  }
  assert.ok(html().includes("trustedmalaysia.com/top-litigation-law-firms-malaysia/#chris-choo-amp-thomas-law-chambers"));
});

test("about: heading, full paragraphs and pull quote", () => {
  const text_ = t();
  assert.ok(text_.includes("A partner to our clients, not just their counsel."));
  assert.ok(text_.includes("delivering tailor-made legal solutions to address their personal and business requirements."));
  assert.ok(text_.includes("We prioritize connecting with them, striving to understand and proficiently address those needs through our multidisciplinary team of experienced and highly capable lawyers and support staff."));
  assert.ok(text_.includes("\u201cEvery penny our clients spend on our legal fees should be worth double its value.\u201d"));
  assert.ok(!text_.includes("Our fundamental aim"), "old sentence replaced by the quote");
});

test("practice areas: eight linked cards with icons and summaries", () => {
  assert.equal(count(html(), 'class="spotlight-glow"'), 8);
  for (const summary of [
    "Buying, selling or transferring property, handled with professionalism and efficiency.",
    "Legal advisor to local enterprises and international corporations.",
    "From pre-litigation and mediation through to trial.",
    "Extensive experience across serious charges under the Penal Code, DDA and AMLA.",
    "Representing both employees and employers.",
    "Divorce, maintenance, custody, adoption and annulment.",
    "Registration and approvals under Malaysian franchise regulations.",
    "Guidance for families, executors, trustees and beneficiaries.",
  ]) {
    assert.ok(t().includes(summary), summary);
  }
  assert.ok(t().includes("All services"));
});

test("team teaser", () => {
  for (const phrase of ["Choo Wai Hou, Chris", "Founder and Managing Partner",
    "An enduring passion for courtroom advocacy. Focused on criminal and civil litigation, alongside legal consultancy for numerous local and international corporations.",
    "Teo Ying Rou", "Priscilla Tin"]) {
    assert.ok(t().includes(phrase), phrase);
  }
  assert.match(html(), /<a\b[^>]*href="\/our-team\/?"[^>]*>Meet the team<\/a>/);
});

test("clients: 17 trimmed logos in white tiles", () => {
  assert.ok(t().includes("Official Partner Of"));
  assert.ok(t().includes("Trusted by businesses across Malaysia"));
  assert.equal(count(html(), /class="logo-tile/), 17);
  assert.equal(count(html(), /src="\/img\/Customer\/trimmed\//), 17);
  assert.ok(!/src="\/img\/Customer\/Customer/.test(html()), "untrimmed logos still used");
});
```

- [ ] **Step 2: Run it to confirm it fails.**

Run: `npm run build && npm test`
Expected: FAIL in the home tests (no `hero-title`).

- [ ] **Step 3: Rewrite `next-app/app/page.tsx`:**

```tsx
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import LineIcon from "@/components/LineIcon";
import RevealSection from "@/components/RevealSection";
import Spotlight from "@/components/Spotlight";
import { CLIENT_LOGOS } from "@/lib/clients";
import { SERVICES } from "@/lib/services";
import { TRUSTED_MALAYSIA_URL } from "@/lib/site";
import { FOUNDER_TEASER, TEAM } from "@/lib/team";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Home - Chris Choo & Thomas Law Chambers",
    description:
      "Chris Choo & Thomas Law Chambers is a boutique full-service law firm providing practical and client-focused legal solutions.",
  };
}

export default function Home() {
  const [founder, ...colleagues] = TEAM;

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-media">
          <Image
            src="/img/bg1.jpeg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_top] md:object-center"
          />
        </div>
        <div aria-hidden="true" className="hero-shade" />
        <div className="wrap relative">
          <p className="eyebrow">
            Advocates &amp; Solicitors · <span className="md:hidden">KL</span>
            <span className="hidden md:inline">Kuala Lumpur</span>
          </p>
          <h1 className="hero-title">Tailor-made legal solutions, <em>for people and business.</em></h1>
          <p className="max-w-[520px] text-[14.5px] text-muted md:text-base">
            A boutique full-service firm and one-stop centre offering comprehensive legal support, from the courtroom
            to the boardroom.
          </p>
          <div className="mt-6 grid gap-2.5 md:mt-[34px] md:flex md:gap-3.5">
            <Link href="/our-services" className="btn btn-primary">
              Our Services
            </Link>
            <Link href="/contact" className="btn">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section aria-label="Recognition" className="border-y border-line bg-charcoal">
        <div className="wrap grid md:grid-cols-3">
          <a href={TRUSTED_MALAYSIA_URL} target="_blank" rel="noopener noreferrer" className="cred">
            <Image
              src="/img/trusted_malaysia.jpeg"
              alt="Trusted Malaysia"
              width={600}
              height={339}
              sizes="54px"
              className="h-[30px] w-auto rounded-sm bg-white"
            />
            <span className="cred-text">
              Top 9 Litigation Firms in Malaysia<small>Trusted Malaysia, 2025</small>
            </span>
          </a>
          <div className="cred">
            <Image
              src="/img/cimb.jpg"
              alt="CIMB Bank"
              width={2048}
              height={2048}
              sizes="30px"
              className="h-[30px] w-auto rounded-sm bg-white p-0.5"
            />
            <span className="cred-text">
              Approved mortgage panel<small>CIMB Bank &amp; CIMB Islamic</small>
            </span>
          </div>
          <div className="cred">
            <span className="cred-big">20+</span>
            <span className="cred-text">
              Companies advised<small>Local &amp; international</small>
            </span>
          </div>
        </div>
      </section>

      {/* About */}
      <RevealSection as="section" className="wrap grid gap-5 py-[60px] md:grid-cols-[5fr_7fr] md:gap-[72px] md:py-24">
        <div>
          <Eyebrow>About Us</Eyebrow>
          <h2 className="section-title">A partner to our clients, not just their counsel.</h2>
        </div>
        <div className="space-y-4 text-body">
          <p>
            Messrs Chris Choo &amp; Thomas Law Chambers is a boutique full-service firm, serving as a one-stop centre to
            offer comprehensive legal support and solutions. We are committed to partnering with our clients, delivering
            tailor-made legal solutions to address their personal and business requirements.
          </p>
          <p>
            At the heart of our approach lies a deep appreciation for our clients&apos; needs. We prioritize connecting
            with them, striving to understand and proficiently address those needs through our multidisciplinary team of
            experienced and highly capable lawyers and support staff.
          </p>
          <blockquote className="pull-quote">
            &ldquo;Every penny our clients spend on our legal fees should be worth double its value.&rdquo;
          </blockquote>
        </div>
      </RevealSection>

      {/* Practice areas */}
      <section className="bg-charcoal py-[60px] md:py-24">
        <div className="wrap">
          <div className="md:mb-11 md:flex md:items-end md:justify-between">
            <div>
              <Eyebrow>Our Services</Eyebrow>
              <h2 className="section-title">Practice areas</h2>
            </div>
            <Link href="/our-services" className="btn hidden md:inline-flex">
              All services
            </Link>
          </div>
          <RevealSection variant="draw" className="mt-6 grid grid-cols-2 border-t border-l border-line md:mt-0 lg:grid-cols-4">
            {SERVICES.map((service, index) => (
              <Spotlight
                key={service.slug}
                className="draw-item border-r border-b border-line"
                style={{ "--i": index % 4 } as CSSProperties}
              >
                <Link href="/our-services" className="block h-full px-4 pt-5 pb-[22px] md:px-[26px] md:pt-[30px] md:pb-[34px]">
                  <LineIcon name={service.icon} className="h-[26px] w-[26px] md:h-[30px] md:w-[30px]" />
                  <h3
                    className="spot-title draw-text mt-3 font-display text-[17px] leading-[1.2] font-semibold text-heading md:mt-[18px] md:text-[21px]"
                    style={{ "--t": "200ms" } as CSSProperties}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="draw-text mt-2 hidden text-[13px] leading-[1.6] text-muted md:block"
                    style={{ "--t": "400ms" } as CSSProperties}
                  >
                    {service.summary}
                  </p>
                </Link>
              </Spotlight>
            ))}
          </RevealSection>
          <Link href="/our-services" className="btn mt-6 w-full md:hidden">
            All services
          </Link>
        </div>
      </section>

      {/* Team teaser */}
      <RevealSection
        as="section"
        className="wrap grid items-center gap-9 py-[60px] md:grid-cols-[300px_1fr] md:gap-14 md:py-24 lg:grid-cols-[380px_1fr] lg:gap-[72px]"
      >
        <div className="gold-frame mr-3">
          <Image
            src={founder.image}
            alt={founder.name}
            width={founder.width}
            height={founder.height}
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 300px, 100vw"
            className="aspect-[4/5] w-full object-cover object-top"
          />
        </div>
        <div>
          <Eyebrow>Our Team</Eyebrow>
          <h2 className="section-title">{founder.name}</h2>
          <p className="mt-1.5 mb-5 text-[11.5px] tracking-[0.22em] text-gold uppercase">{founder.role}</p>
          <p className="text-body">{FOUNDER_TEASER}</p>
          <ul className="mt-6 grid gap-3 sm:flex sm:gap-[18px]">
            {colleagues.map((member) => (
              <li key={member.name} className="flex items-center gap-3 text-[13px] text-ivory">
                <Image
                  src={member.image}
                  alt=""
                  width={member.width}
                  height={member.height}
                  sizes="44px"
                  className="h-11 w-11 rounded-full border border-gold object-cover object-top"
                />
                <span>
                  {member.name}
                  <small className="block text-[11.5px] text-muted">{member.role}</small>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/our-team" className="btn mt-8 w-full sm:w-auto">
            Meet the team
          </Link>
        </div>
      </RevealSection>

      {/* Clients (no motion, per spec §7) */}
      <section className="wrap pt-4 pb-[60px] md:pt-6 md:pb-24">
        <Eyebrow>Official Partner Of</Eyebrow>
        <h2 className="section-title">Trusted by businesses across Malaysia</h2>
        <ul className="mt-6 grid grid-cols-3 gap-2 md:mt-9 md:grid-cols-6 md:gap-3">
          {CLIENT_LOGOS.map((logo) => (
            <li key={logo} className="logo-tile h-[62px] md:h-[84px]">
              <div className="relative h-full w-full">
                <Image src={logo} alt="Partner logo" fill sizes="(min-width: 768px) 180px, 110px" className="object-contain" />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
```

- [ ] **Step 4: Append the home styles** to `next-app/app/globals.css`, above the `/* ============ LEGACY` comment:

```css
/* ============ Home (Task 10) ============ */
@layer components {
  .hero {
    position: relative;
    display: flex;
    min-height: 560px;
    align-items: flex-end;
    overflow: hidden;
    padding-bottom: 44px;
  }

  .hero-media {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: 330px;
  }

  .hero-shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(10, 10, 10, 0.35) 0%, rgba(10, 10, 10, 0.7) 45%, rgba(10, 10, 10, 0.97) 78%);
  }

  .hero-title {
    margin: 14px 0 16px;
    color: var(--heading);
    font-family: var(--serif);
    font-size: 40px;
    font-weight: 500;
    line-height: 1.05;
  }

  .hero-title em {
    color: var(--gold-hi);
  }

  .cred {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 0;
  }

  .cred + .cred {
    border-top: 1px solid var(--line);
  }

  .cred-text {
    color: var(--ivory);
    font-size: 13px;
    line-height: 1.45;
    transition: color 0.2s;
  }

  .cred-text small {
    display: block;
    margin-top: 2px;
    color: var(--muted);
    font-size: 11.5px;
  }

  a.cred:hover .cred-text {
    color: var(--gold-hi);
  }

  .cred-big {
    min-width: 44px;
    color: var(--gold-hi);
    font-family: var(--serif);
    font-size: 30px;
    line-height: 1;
  }

  @media (min-width: 768px) {
    .hero {
      min-height: 520px;
      align-items: center;
      padding-bottom: 0;
    }

    .hero-media {
      inset: 0;
      height: auto;
    }

    .hero-shade {
      background: linear-gradient(90deg, rgba(10, 10, 10, 0.97) 0%, rgba(10, 10, 10, 0.86) 42%, rgba(10, 10, 10, 0.35) 75%, rgba(10, 10, 10, 0.55) 100%);
    }

    .hero-shade::after {
      content: "";
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      height: 120px;
      background: linear-gradient(transparent, var(--ink));
    }

    .hero-title {
      max-width: 620px;
      margin: 18px 0 22px;
      font-size: 60px;
    }

    .cred {
      gap: 16px;
      padding: 26px 28px;
    }

    .cred + .cred {
      border-top: 0;
      border-left: 1px solid var(--line);
    }

    .cred-big {
      min-width: 54px;
      font-size: 36px;
    }
  }
}
```

- [ ] **Step 5: Run the tests.**

Run: `npm run build && npm test`
Expected: PASS (all suites).

- [ ] **Step 6: Check it in a browser.** Open http://localhost:3000.
  - **1440px:** compare against `.superpowers/brainstorm/925-1790319437/content/home-desktop-v2.html`.
    - The hero text is on the left over the darkened gavel photo.
    - There are three credential cells.
    - The practice cards draw in gold and glow on hover.
    - The founder photo is in colour with a gold frame.
    - There are 17 logos in white tiles.
  - **375px:** compare against `home-mobile.html`. The photo is on top and fades into black, the buttons are full width, and the cards sit two per row with icon and title only.

- [ ] **Step 7: Lint and commit.**

```bash
npx eslint app/page.tsx
git add app/page.tsx app/globals.css tests/home.test.mjs
git commit -m "feat: redesigned home page (hero, credentials, practice areas, team, clients)" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 11: Remove legacy styles and components

**Files:**
- Create: `next-app/tests/cleanup.test.mjs`
- Delete: `next-app/components/GoldText.tsx`, `next-app/components/ServiceCard.tsx`
- Modify: `next-app/app/globals.css` (delete the LEGACY blocks)

- [ ] **Step 1: Write the failing test** at `next-app/tests/cleanup.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { css, markup, page, ROOT, ROUTES } from "./helpers.mjs";

test("superseded components are deleted", () => {
  assert.ok(!existsSync(join(ROOT, "components/GoldText.tsx")));
  assert.ok(!existsSync(join(ROOT, "components/ServiceCard.tsx")));
});

test("legacy CSS and tokens are gone", () => {
  const source = readFileSync(join(ROOT, "app/globals.css"), "utf8");
  for (const legacy of ["LEGACY", ".gold-gradient", ".reveal-base", "--gold-light", "--surface", "--font-brand", ".service-card-frame"]) {
    assert.ok(!source.includes(legacy), `still in globals.css: ${legacy}`);
  }
  assert.ok(!css().includes("gold-gradient"));
});

test("no page uses legacy classes", () => {
  for (const route of ROUTES) {
    const html = markup(page(route));
    for (const legacy of ["gold-gradient", "text-gold-light", "bg-surface", "font-brand"]) {
      assert.ok(!html.includes(legacy), `${route} still uses ${legacy}`);
    }
  }
});
```

- [ ] **Step 2: Run it to confirm it fails.**

Run: `npm run build && npm test`
Expected: FAIL in the cleanup tests (the files still exist and globals.css still contains "LEGACY").

- [ ] **Step 3: Make sure nothing still imports the old components.**

Run: `git grep -n -E "GoldText|ServiceCard|gold-gradient|text-gold-light|bg-surface|font-brand|reveal-base" -- app components lib`
Expected: matches only in `components/GoldText.tsx`, `components/ServiceCard.tsx` and the LEGACY parts of `app/globals.css`. If a page still matches, restyle that line with the new tokens before continuing.

- [ ] **Step 4: Delete the files and the legacy CSS.**
  - `git rm components/GoldText.tsx components/ServiceCard.tsx`
  - In `app/globals.css`, delete:
    1. The `/* LEGACY: … */` comment and the five variables under it in `:root` (`--background` through `--gold-dark`).
    2. The `/* LEGACY: removed in Task 11 */` comment and the seven lines under it in `@theme inline` (`--color-background` through `--font-brand-zh`).
    3. The whole `/* ============ LEGACY: … ============ */` section (from `.inline-anchor-link` through `.service-card-frame { … }`).
    4. `.reveal-base` from the selector list in the reduced-motion block, so the first rule there reads `.reveal-fade, .reveal-draw .draw-text {`.

- [ ] **Step 5: Run the tests and the full lint.**

Run: `npm run build && npm test && npm run lint`
Expected: all tests PASS, and lint exits 0.

- [ ] **Step 6: Commit.**

```bash
git add -A app/globals.css components tests/cleanup.test.mjs
git commit -m "chore: remove legacy gold-gradient styles and superseded components" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 12: Verification tooling and final checks

**Files:**
- Create: `next-app/scripts/serve-out.mjs`, `next-app/scripts/screenshots.mjs`, `next-app/scripts/check-interactions.mjs`, `next-app/scripts/compare-live.mjs`
- Modify: `next-app/package.json` (scripts), `next-app/.gitignore` (add `/screenshots`)

- [ ] **Step 1: Create `next-app/scripts/serve-out.mjs`:**

```js
// Serves the static export (out/) so the verification scripts can load it.
//   npm run build && npm run serve:out      → http://localhost:4173
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../out/", import.meta.url));
const PORT = Number(process.env.PORT || 4173);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".pdf": "application/pdf",
};

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  let file = normalize(join(ROOT, path));
  if (!file.startsWith(ROOT)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) {
    res.writeHead(404, { "content-type": TYPES[".html"] }).end(readFileSync(join(ROOT, "404.html")));
    return;
  }
  res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" }).end(readFileSync(file));
}).listen(PORT, () => console.log(`Serving out/ at http://localhost:${PORT}`));
```

- [ ] **Step 2: Create `next-app/scripts/screenshots.mjs`:**

```js
// Full-page screenshots of every route at 1440/1024/768/375 px, plus a reduced-motion check.
//   npm run serve:out            (terminal 1)
//   npm run screenshots          (terminal 2)  → next-app/screenshots/*.png
// Set CHROME_PATH if Chrome is not at the default Windows location.
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const BASE = process.argv[2] || "http://localhost:4173";
const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = fileURLToPath(new URL("../screenshots/", import.meta.url));
const ROUTES = ["/", "/our-services/", "/our-team/", "/our-panelship/", "/news-events/", "/contact/", "/disclaimers/", "/hiring/"];
const WIDTHS = [1440, 1024, 768, 375];

if (typeof WebSocket === "undefined") {
  console.error("Needs a global WebSocket: use Node 22+, or run with node --experimental-websocket");
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });
const chrome = spawn(
  CHROME,
  ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--remote-debugging-port=9340", `--user-data-dir=${join(OUT, ".chrome-profile")}`, "about:blank"],
  { stdio: "ignore" },
);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try {
    target = (await (await fetch("http://127.0.0.1:9340/json")).json()).find((t) => t.type === "page");
  } catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve) => ws.addEventListener("open", resolve));
let nextId = 0;
const pending = new Map();
ws.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message);
    pending.delete(message.id);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const id = ++nextId;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expression) =>
  (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;

async function load(route, width, reducedMotion) {
  await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: reducedMotion ? "reduce" : "no-preference" }],
  });
  await send("Page.navigate", { url: BASE + route });
  await sleep(1500);
  await evaluate("document.fonts.ready.then(() => true)");
}

async function capture(name, width) {
  const metrics = await send("Page.getLayoutMetrics");
  const height = Math.ceil(metrics.result.cssContentSize.height);
  const shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height, scale: 1 },
  });
  writeFileSync(join(OUT, `${name}.png`), Buffer.from(shot.result.data, "base64"));
  console.log("saved", `${name}.png`);
}

for (const route of ROUTES) {
  for (const width of WIDTHS) {
    await load(route, width, false);
    // Scroll through so every one-time reveal plays, then return to the top.
    await evaluate(`(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
      window.scrollTo(0, 0);
    })()`);
    await sleep(2500);
    const slug = route === "/" ? "home" : route.replace(/\//g, "");
    await capture(`${slug}-${width}`, width);
  }
}

// Reduced motion: nothing may be left hidden, without any scrolling.
await load("/", 1440, true);
const hidden = await evaluate(
  `[...document.querySelectorAll('.reveal-fade, .draw-text')].filter(el => getComputedStyle(el).opacity === '0').length`,
);
console.log(`reduced-motion: ${hidden} hidden element(s) (expected 0)`);
await capture("home-1440-reduced-motion", 1440);

ws.close();
chrome.kill();
process.exit(hidden === 0 ? 0 : 1);
```

- [ ] **Step 3: Create `next-app/scripts/check-interactions.mjs`.** It checks the menu, the accordion, the hover glow and horizontal overflow at 360px automatically.

```js
// Checks: mobile menu opens/closes with Escape; services accordion toggles; desktop hover glow appears;
// no page scrolls sideways on a 360px phone.
//   npm run serve:out   (terminal 1)
//   npm run check:interactions
import { spawn } from "node:child_process";
import { join } from "node:path";
import { tmpdir } from "node:os";

const BASE = process.argv[2] || "http://localhost:4173";
const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
if (typeof WebSocket === "undefined") {
  console.error("Needs a global WebSocket: use Node 22+, or run with node --experimental-websocket");
  process.exit(1);
}

const chrome = spawn(
  CHROME,
  ["--headless=new", "--disable-gpu", "--remote-debugging-port=9341", `--user-data-dir=${join(tmpdir(), "cctlc-check-profile")}`, "about:blank"],
  { stdio: "ignore" },
);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try {
    target = (await (await fetch("http://127.0.0.1:9341/json")).json()).find((t) => t.type === "page");
  } catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve) => ws.addEventListener("open", resolve));
let nextId = 0;
const pending = new Map();
ws.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message);
    pending.delete(message.id);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const id = ++nextId;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
const evaluate = async (expression) =>
  (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;

let failures = 0;
const check = (label, ok) => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}`);
  if (!ok) failures += 1;
};

// 1. Mobile menu
await send("Emulation.setDeviceMetricsOverride", { width: 375, height: 812, deviceScaleFactor: 1, mobile: true });
await send("Page.navigate", { url: `${BASE}/` });
await sleep(2000);
await evaluate(`document.querySelector('.menu-toggle').click()`);
await sleep(300);
check("menu opens", await evaluate(`!!document.getElementById('mobile-menu')`));
check("menu shows Home … News & Events", await evaluate(`document.getElementById('mobile-menu').innerText.includes('News & Events')`));
await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
await sleep(300);
check("Escape closes menu", await evaluate(`!document.getElementById('mobile-menu')`));

// 2. Services accordion (phone)
await send("Page.navigate", { url: `${BASE}/our-services/` });
await sleep(2000);
const panelHeight = `document.getElementById(document.querySelector('.service-toggle').getAttribute('aria-controls')).getBoundingClientRect().height`;
check("accordion starts collapsed", (await evaluate(panelHeight)) < 2);
await evaluate(`document.querySelector('.service-toggle').click()`);
await sleep(800);
check("tap expands first service", (await evaluate(panelHeight)) > 40);
check("aria-expanded is true", (await evaluate(`document.querySelector('.service-toggle').getAttribute('aria-expanded')`)) === "true");

// 3. Desktop hover glow
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: `${BASE}/our-services/` });
await sleep(2000);
const point = await evaluate(`(() => { const r = document.querySelectorAll('.service-row')[1].getBoundingClientRect(); window.scrollTo(0, r.top + window.scrollY - 200); const b = document.querySelectorAll('.service-row')[1].getBoundingClientRect(); return { x: b.left + b.width * 0.3, y: b.top + b.height / 2 }; })()`);
await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: point.x, y: point.y });
await sleep(700);
check("hover glow visible", Number(await evaluate(`getComputedStyle(document.querySelectorAll('.service-row')[1].querySelector('.spotlight-glow')).opacity`)) > 0.9);

// 4. No horizontal scrolling on a narrow (360px) phone
await send("Emulation.setDeviceMetricsOverride", { width: 360, height: 780, deviceScaleFactor: 1, mobile: true });
for (const route of ["/", "/our-services/", "/our-team/", "/our-panelship/", "/news-events/", "/contact/", "/disclaimers/", "/hiring/"]) {
  await send("Page.navigate", { url: `${BASE}${route}` });
  await sleep(1500);
  const width = await evaluate(`document.documentElement.scrollWidth`);
  check(`no horizontal scroll at 360px on ${route} (scrollWidth ${width})`, width <= 360);
}

ws.close();
chrome.kill();
process.exit(failures ? 1 : 0);
```

- [ ] **Step 4: Create `next-app/scripts/compare-live.mjs`.** It reports text differences between the local build and the live site.

```js
// Prints text that differs between the local build and https://cctlclaw.com, page by page.
// Expected differences are only the spec §9 copy changes.
//   npm run serve:out   (terminal 1)
//   npm run compare:live
const LOCAL = process.argv[2] || "http://localhost:4173";
const LIVE = "https://cctlclaw.com";
const ROUTES = ["/", "/our-services/", "/our-team/", "/our-panelship/", "/news-events/", "/contact/", "/disclaimers/", "/hiring/"];

const decode = (s) =>
  s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

function lines(html) {
  const body = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "");
  return decode(body.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|h\d|li|a|span|small|blockquote|figcaption|button|section|header|footer|nav)>/gi, "\n").replace(/<[^>]+>/g, " "))
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

for (const route of ROUTES) {
  const [local, live] = await Promise.all([LOCAL, LIVE].map(async (base) => lines(await (await fetch(base + route)).text())));
  const onlyLocal = [...new Set(local.filter((line) => !live.includes(line)))];
  const onlyLive = [...new Set(live.filter((line) => !local.includes(line)))];
  console.log(`\n=== ${route}`);
  onlyLocal.forEach((line) => console.log(`  + ${line}`));
  onlyLive.forEach((line) => console.log(`  - ${line}`));
  if (!onlyLocal.length && !onlyLive.length) console.log("  (identical text)");
}
```

- [ ] **Step 5: Add the scripts and the ignore rule.** In `next-app/package.json`, the `"scripts"` block becomes:

```json
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "local": "npm run build && npm run start",
    "lint": "eslint",
    "test": "node --test tests/",
    "trim-logos": "node scripts/trim-logos.mjs",
    "serve:out": "node scripts/serve-out.mjs",
    "screenshots": "node --experimental-websocket scripts/screenshots.mjs",
    "check:interactions": "node --experimental-websocket scripts/check-interactions.mjs",
    "compare:live": "node scripts/compare-live.mjs"
  },
```

Append to `next-app/.gitignore`:

```
# verification screenshots
/screenshots
```

- [ ] **Step 6: Build, test and lint.**

Run: `npm run build && npm test && npm run lint`
Expected: all tests PASS, and lint exits 0.

- [ ] **Step 7: Run the interaction checks.** Start `npm run serve:out` in the background, then:

Run: `npm run check:interactions`
Expected: every line `PASS`, and the script exits 0.

- [ ] **Step 8: Take and review the screenshots.**

Run: `npm run screenshots`
Expected: 32 PNGs plus `home-1440-reduced-motion.png` in `next-app/screenshots/`, and `reduced-motion: 0 hidden element(s) (expected 0)`.

Open each screenshot and check it against the spec and mockups. Fix any of these before continuing:
- Overlap or horizontal overflow.
- A missing Chinese name.
- Clipped logos.
- Grey or black-and-white photos.
- Gold body text.
- The header at 1024px, where the name must not collide with the nav.

- [ ] **Step 9: Compare the content with the live site.**

Run: `npm run compare:live`
Expected: the only `+` and `-` lines are spec §9 items. They include:
- Hero copy, credentials, About heading and quote.
- Card summaries and the founder teaser.
- "Trusted by businesses across Malaysia".
- Button labels: "All services", "Meet the team", "View careers", "Tap a service to read more.", "Approved panel", "VIEW", "Visit".
- Breadcrumbs, "News & Events", and the footer additions, © 2026 and the removed "Benny Choo" credit.

Also expected: "Our fundamental aim…" and the "click here" sentence appear as `-`, and "Where To Find Us" style headings differ only in case. Investigate any other difference.

- [ ] **Step 10: Commit.**

```bash
git add scripts/serve-out.mjs scripts/screenshots.mjs scripts/check-interactions.mjs scripts/compare-live.mjs package.json .gitignore
git commit -m "chore: add screenshot, interaction and live-content verification scripts" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

- [ ] **Step 11: Report.** Summarise for the owner:
- What changed.
- Test, lint and interaction results.
- The screenshot folder location.
- The `compare:live` differences, all of which should be spec §9 items.
- The spec's §12 open items: the poster email mismatch, the publicity-rules check and the Chinese name size.

Do **not** push or open a pull request unless the owner asks.
