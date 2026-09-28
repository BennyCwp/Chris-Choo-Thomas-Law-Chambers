# Visual Redesign: "Direction A" (Black & Gold, Toned Down)

**Site:** Chris Choo & Thomas Law Chambers (朱与林律师事务所), https://cctlclaw.com
**Codebase:** `next-app/` (Next.js 16, static export, Tailwind 4), deployed to Netlify from `main`
**Date:** 2026-09-25
**Status:** Design agreed in brainstorming; awaiting written-spec review

---

## 1. Goal and scope

Refresh the look and feel of every page so the site reads as a premium boutique law firm. It should not look like a template. It keeps the existing black-and-gold identity.

**This phase is the visual redesign only.** Page structure, styling, typography, imagery treatment and motion change. Content stays as it is today, except for the specific copy items listed in §9, each of which needs the firm's sign-off.

**Explicitly out of scope (later phases, each only when the owner asks):**

- **Phase 2:** an EN / 中文 language switch for the whole site. Until then the site stays English-only, as today.
- **Phase 3:** enquiry features: WhatsApp or click-to-call buttons, an enquiry form, an embedded map, a page per practice area, SEO and structured data, turning the Hiring poster into real text, and descriptive alt text for client logos.
- Any new pages. The hidden `/team-bonding` page stays unlinked. It gets the new styling but stays out of the navigation.

## 2. Decisions made during brainstorming

| Topic | Decision |
|---|---|
| Overall direction | **A: black and gold, toned down.** Matte black, ivory body text, gold for accents only. Rejected: B (light "ivory and ink") and A+C (heritage seal, bilingual headings). |
| Firm name | English name plus 朱与林律师事务所 shown together in the header, mobile menu and footer, on desktop **and** mobile. |
| Language | English-only for now. The bilingual switch is phase 2. |
| Team photos | **Full colour** (not black and white). |
| Client logos | **Full colour, each in an equal white tile, on the black page** (not greyscale, not an ivory band). |
| "20+ companies advised" | **Keep.** Source: Our Services → Corporate ("a minimum of twenty companies"). |
| Our Services on mobile | Descriptions **collapsed by default**; tap to expand (accordion). Desktop shows everything. |
| Motion | **Drawn in gold** entrance, **candlelight hover** (desktop) and **smooth accordion** (phone). Applied selectively across the site (§7). Gilded numerals rejected. |

Mockups are saved on this computer only, not committed, in `.superpowers/brainstorm/925-1790319437/content/`: `home-desktop-v2.html`, `home-mobile.html`, `other-pages.html`, `services-effects.html` and `photo-logo-treatment.html`. They are the visual reference for this spec.

## 3. Design tokens

### Colour

| Token | Value | Use |
|---|---|---|
| `ink` | `#0a0a0a` | Page background (replaces the radial gradient on `body`) |
| `charcoal` | `#121212` | Alternate section and card background |
| `charcoal-2` | `#181818` | Hover background |
| `footer` | `#070707` | Footer background |
| `line` | `rgba(212,175,95,.22)` | Hairline borders and dividers |
| `gold` | `#d4af5f` | Eyebrows, icons, rules, borders |
| `gold-hi` | `#e9cf8f` | Brand name, active and hover states, emphasis |
| `heading` | `#f6f0e4` | Headings |
| `ivory` | `#efe8da` | Default text |
| `body` | `#d9d2c3` | Paragraph text |
| `muted` | `#b9b1a2` | Secondary text and captions |
| `faint` | `#7d766a` | Copyright line and hints |
| Gold button | `linear-gradient(180deg,#e2c47c,#c49a48)` with text `#17110a` | Primary button only |

Rule: **long text is never gold.** Gold is for headings, accents, lines and icons.

### Typography

- **Display and headings:** Cormorant Garamond 500/600 plus italic 500, loaded with `next/font/google`. It replaces Playfair Display and the system "Book Antiqua" (which is missing on most phones).
- **Body and UI:** Inter 400/500/600 (already loaded).
- **Chinese name:** Noto Serif SC 600 with `preload: false`. Unicode-range slicing means only the glyphs used are downloaded. It replaces the system "Kaiti", which is also missing on most phones.
- **Numerals:** always use lining figures (`font-variant-numeric: lining-nums`). Cormorant's default old-style digits make "01" read as "OI".
- **Scale (desktop / phone):**
  - Hero H1: 60 / 40px
  - Page H1: 54 / 40px
  - Section H2: 42 / 32px
  - Card and service H3: 21–25px
  - Body: 15px, line-height 1.7
  - Eyebrow: 11px, uppercase, letter-spacing .28em
- **Eyebrow pattern:** uppercase gold label, then a 44px × 1px gold rule, then the heading.

### Buttons

- **Primary:** gold gradient fill, dark text, uppercase, letter-spacing .16em.
- **Secondary:** 1px gold outline, `gold-hi` text.
- **Phone:** hero buttons go full width.

### Line icons

One inline-SVG set: 24×24 viewBox, stroke `gold`, width 1.3, round caps and joins, no fill. It covers:

- **Practice areas:** conveyancing (house), corporate (building), dispute (scales), criminal (shield), employment (people), family (heart), franchising (storefront), wills (document).
- **Contact:** phone, mail, pin, briefcase.

Every path carries `pathLength="1"` for the draw-in effect. The icons replace the colourful clipart service images; those image files are no longer referenced.

## 4. Global components

### Header (all pages, sticky, solid `ink` background, bottom hairline)

- **Brand:** "Chris Choo & Thomas Law Chambers" (Cormorant 600, `gold-hi`). Beneath it: "ADVOCATES & SOLICITORS · 朱与林律师事务所" (small caps and Noto Serif SC, `muted`).
- **≥1280px:** 74–78px tall. The brand sits left. On the right are nav links (uppercase 12px, letter-spacing .12em) and a "Contact Us" outline button. The active page is `gold-hi` with a gold underline.
- **1024–1279px:** compact nav, with smaller link text and tighter gaps, so the brand and links never overlap.
- **<1024px:** the brand splits over two lines ("Chris Choo & Thomas / Law Chambers"), the header is about 64px tall, and a ☰ button sits on the right.
- **Mobile menu:** full-screen `ink` panel below the header.
  - Large Cormorant links with → markers and hairline dividers: Home, Our Services, Our Team, Our Panelship, News & Events.
  - A gold "Contact Us" button.
  - At the bottom: address and phone, as already shown in the footer.
  - ☰ becomes ✕. The panel closes when a link is chosen.

### Page header (every inner page)

`charcoal` band with a faint gold radial glow top-right and a bottom hairline. It holds:

1. A breadcrumb: "HOME / PAGE"
2. The page H1
3. A gold rule
4. An optional lede paragraph, using existing text only

### Footer (all pages)

Three columns, stacked on phones:

1. The brand block (same two lines as the header), then the address.
2. **Firm:** Our Services, Our Team, Our Panelship, News & Events, Careers.
3. **Contact:** phone, email, and "Facebook · LinkedIn · Instagram" links.

A bottom bar reads "© 2026 Chris Choo & Thomas Law Chambers", with "Disclaimers" on the right. See §9 on the removed credit.

## 5. Pages

### Home (`/`)

1. **Hero**
   - The existing `bg1.jpeg` with a left-to-right dark gradient overlay; on phones the photo sits at the top and fades to black.
   - Content, left-aligned:
     - Eyebrow: "ADVOCATES & SOLICITORS · KUALA LUMPUR"
     - H1: "Tailor-made legal solutions, *for people and business.*" (italic part in `gold-hi`)
     - Supporting line
   - Buttons: "Our Services" (primary) and "Contact Us" (secondary).
2. **Credentials strip**
   - `charcoal`, three cells divided by hairlines; stacked on phones:
     - Trusted Malaysia logo, "Top 9 Litigation Firms in Malaysia", "Trusted Malaysia, 2025". It still links to the Trusted Malaysia listing.
     - CIMB logo, "Approved mortgage panel", "CIMB Bank & CIMB Islamic".
     - "20+", "Companies advised", "Local & international".
3. **About Us**
   - Two columns: eyebrow, rule and heading on the left; text on the right.
   - Paragraphs 1 and 2 of today's About text, in full.
   - The "every penny… double its value" line as a gold italic pull quote with a gold left rule.
   - The Trusted Malaysia sentence moves into the credentials strip.
4. **Practice areas**
   - `charcoal` section: eyebrow "Our Services", H2 "Practice areas", and an "All services" button linking to `/our-services`.
   - A grid of eight cards with hairline borders: four columns on desktop, two on phones.
   - Each card has an icon, a title and a one-line summary. Phones show icon and title only.
   - Each card links to `/our-services`.
5. **Team teaser**
   - The founder's colour portrait with a gold offset frame, eyebrow "Our Team", name, role and a short bio.
   - Under it, the two other team members shown small (round colour avatars with name and role).
   - A "Meet the team" button.
6. **Clients**
   - Eyebrow "Official Partner Of", H2 "Trusted by businesses across Malaysia".
   - All 17 current logos, in the current order.
   - Each logo sits in an equal white tile (3px radius, faint gold border): six columns on desktop, three on phones. The logo images are trimmed of their built-in whitespace so they fill the tiles (§8).

### Our Services (`/our-services`)

- Page header, then a numbered list of the eight services, 01–08.
- **Desktop:** two columns per row.
  - Left: number, icon and title, aligned to the top.
  - Right: the full description, unchanged. Everything is visible.
- **Phone (accordion):**
  - A hint above the list: "Tap a service to read more."
  - Each row shows number, icon, title and a +/− box. All start collapsed; several can be open at once.
  - An open row shows its title in `gold-hi` and its description with a gold left rule.
- **Accessibility:** on phones the row header is a `<button aria-expanded aria-controls>`. On desktop it's a plain heading, the description is always visible, and there's no toggle.

### Our Team (`/our-team`)

One row per member, stacked on phones:

- A 300px colour portrait with a gold offset frame.
- Name (H2), role (gold eyebrow style) and the full bio, unchanged.

Hairline dividers separate the rows.

### Our Panelship (`/our-panelship`)

A single wide `charcoal` card with a hairline border:

- **Left:** the CIMB logo in a white tile.
- **Right:** eyebrow "Approved panel", H2 "CIMB Bank" and the existing sentence.

It stacks on phones.

### News & Events (`/news-events`) and hidden Team Bonding (`/team-bonding`)

- Page header, with the existing H1 "Company Events" and the existing intro as lede.
- A 4:3 photo grid with captions beneath: four columns on desktop, two on phones.
- **Hover:** gold border, slight zoom and a "VIEW" tag.
- Clicking opens the existing full-size viewer (`ImagePreviewGallery`), restyled with the new tokens and no change in behaviour.
- `/team-bonding` gets the same styling and stays out of the navigation.

### Contact Us (`/contact`)

Two columns, stacked on phones:

- **Left, "Contact information" card:** phone, email and address rows. Each row has a gold icon, a small label and an underlined link. The address still links to the existing Google Maps URL.
- **Right, "Connect with us" card:** 50px outlined square icons for Facebook, LinkedIn and Instagram.
- **Right, "Join our team" card:** briefcase icon, the existing sentence and a "View careers" button to `/hiring`.

No map and no form.

### Disclaimers (`/disclaimers`)

Page header, then the three existing paragraphs in a narrow (about 760px) reading column in `body` colour. The text is unchanged.

### Hiring (`/hiring`)

Page header with the existing sentence as lede. The poster sits centred in a framed `charcoal` panel (max 560px) with a gold offset frame. It stays an image.

## 6. Responsive behaviour

| Width | Behaviour |
|---|---|
| ≥1280px | Full desktop layouts and nav |
| 1024–1279px | Desktop layouts, compact nav |
| 768–1023px | ☰ menu; grids drop to two columns; two-column rows stay where readable |
| <768px | Phone layouts: everything stacks, full-width buttons, Services accordion, three-column logo tiles |

No horizontal scrolling at any width down to 360px.

## 7. Motion

Each effect plays **once per page view**, lasts **under about a second**, and is **disabled under `prefers-reduced-motion: reduce`**. That means content shows immediately, with no transitions.

**Effects:**

1. **Drawn in gold (entrance).** When a row or card enters the viewport, it runs this sequence:
   - Its icon strokes draw in (stroke-dashoffset 1 → 0 over about 1.2s).
   - Number, title and text fade up 12px, staggered by about 0.15s each.
   - The row's bottom hairline extends from the left.
   - Rows stagger by about 0.2s.
   - Triggered by an IntersectionObserver (threshold about 0.3), then disconnected.
2. **Candlelight hover (desktop, fine pointers only).**
   - A 380px radial `gold-hi` glow at about 11% opacity follows the pointer inside the row. CSS variables are updated on `pointermove`, throttled with `requestAnimationFrame`.
   - The bottom rule sweeps in gold, the title and number turn `gold-hi`, and the icon shifts 4px right.
   - Active only under `@media (hover: hover) and (pointer: fine)`.
3. **Smooth accordion (phone).**
   - The panel height animates (`grid-template-rows: 0fr → 1fr`, about 0.5s).
   - The text fades in, the gold left rule grows downward and + rotates to −.

**Where each effect is used:**

| Where | Effects |
|---|---|
| Our Services | 1 + 2 (desktop) + 3 (phone). On phones, effect 1 draws only titles and icons, since the descriptions start collapsed. |
| Home practice-area cards | 1 + 2. The cards are links. |
| Every inner page's title | The gold rule under the H1 extends when the page loads. |
| Contact Us | Effect 1 on the phone, email and address icons only. No hover glow, because the cards aren't clickable. |
| Home sections, Team rows | A gentle fade-up on entry. This replaces the current `RevealSection` behaviour. |
| No motion | Disclaimers, Hiring poster, client logos, credentials strip, footer |

Rule: **the hover glow only goes on elements that are clickable or meant to be scanned row by row.** Our Services is the only non-link exception.

## 8. Assets

- **Client logos:** create whitespace-trimmed copies of the 17 logo JPEGs so each logo fills its tile consistently. The originals are kept. This replaces the one-off `scale-[1.65]` hack for `Customer16.jpeg`.
- **Fonts:** add Cormorant Garamond and Noto Serif SC through `next/font`, and remove Playfair Display.
- **No longer referenced:** the eight service clipart images (`Conveyancing.jpeg`, `Corporate.jpeg`, etc.). Leave the files in place for now.

## 9. Copy changes needing the firm's sign-off

Everything else on the site keeps its current wording.

| Where | New or changed text |
|---|---|
| Home hero | H1 "Tailor-made legal solutions, for people and business." Supporting line "A boutique full-service firm and one-stop centre offering comprehensive legal support, from the courtroom to the boardroom." Eyebrow "Advocates & Solicitors · Kuala Lumpur". |
| Home credentials | "Top 9 Litigation Firms in Malaysia / Trusted Malaysia, 2025", "Approved mortgage panel / CIMB Bank & CIMB Islamic", "20+ / Companies advised / Local & international" |
| Home About | Heading "A partner to our clients, not just their counsel." The last About sentence is shown as the pull quote "Every penny our clients spend on our legal fees should be worth double its value." (reworded from "Our fundamental aim is to ensure that…"). |
| Home practice cards | One-line summaries, taken from each service's description:<br>**Conveyancing:** "Buying, selling or transferring property, handled with professionalism and efficiency."<br>**Corporate:** "Legal advisor to local enterprises and international corporations."<br>**Corporate & Commercial Dispute Resolution:** "From pre-litigation and mediation through to trial."<br>**Criminal Defence:** "Extensive experience across serious charges under the Penal Code, DDA and AMLA."<br>**Employment & Industrial Relations:** "Representing both employees and employers."<br>**Family Law:** "Divorce, maintenance, custody, adoption and annulment."<br>**Franchising:** "Registration and approvals under Malaysian franchise regulations."<br>**Wills & Probate:** "Guidance for families, executors, trustees and beneficiaries." |
| Home team teaser | Short founder bio: "An enduring passion for courtroom advocacy. Focused on criminal and civil litigation, alongside legal consultancy for numerous local and international corporations." |
| Home clients | Heading "Trusted by businesses across Malaysia" under the existing "Official Partner Of" |
| Buttons and labels | "All services", "Meet the team", "View careers" (replaces "click here"), "Tap a service to read more.", "Approved panel", "VIEW", and the "Home / …" breadcrumbs |
| Navigation | "News & Event" becomes **"News & Events"**. The mobile menu gains a "Home" link. |
| Footer | Adds the address, phone, email, social links and firm links. The copyright becomes "© 2026". **The "Benny Choo \|" credit is removed.** |

## 10. Implementation approach

This follows the existing structure and keeps changes focused. `next-app/AGENTS.md` requires reading the Next.js 16 docs in `node_modules/next/dist/docs/` before writing code.

- **`app/globals.css`:** replace the tokens with those in §3. Remove the `.gold-gradient`, `.nav-bar-gradient`, `.service-card-frame` and `*-strong` hacks. Add the motion utilities and reduced-motion rules.
- **`app/layout.tsx`:** set up the fonts (§8).
- **Rewrite:** `Navbar.tsx` (header plus mobile menu), `Footer.tsx`, `TeamMember.tsx` and `RevealSection.tsx` (entrance plus draw-in, once only, reduced-motion aware).
- **`ServiceCard.tsx`:** replaced by a services list component that handles the desktop list and the phone accordion.
- **`GoldText.tsx`:** retired. Headings become solid colours.
- **New small components:** `PageHeader`, `LineIcon` (the icon set), `Eyebrow` and a spotlight-hover hook or component.
- **Pages:** update each `app/*/page.tsx` to the layouts in §5. Content arrays such as `services` and `team` stay where they are.
- **`ImagePreviewGallery.tsx`:** restyle only.
- **Constraints:** keep `output: "export"`, no new runtime dependencies, and no server features.

## 11. Verification

1. `npm run build` and `npm run lint` pass. The static export builds every route.
2. **Visual:** headless-Chrome screenshots of every page at 1440, 1024, 768 and 375px, compared against the mockups.
3. **Content check:** compare every page's text against the live site with the existing comparison script. The only differences should be the §9 items.
4. **Motion:** entrance plays once; the hover glow appears only with a mouse; the accordion works by tap and keyboard; with reduced motion emulated there are no transitions and all content is visible.
5. **Accessibility:**
   - Keyboard access to the nav, ☰ menu (Esc closes it) and accordion buttons.
   - Visible focus outlines.
   - Colour contrast at WCAG AA or better; `muted` on `ink` is about 9:1.
6. No horizontal scroll at 360px.

## 12. Open items (not blocking)

- **Home cards linking straight to their service with the description open:** not included unless the owner asks.
- **Poster email:** the Hiring poster says **chrisccctlc@gmail.com**, while the site uses **cctlclaw@gmail.com**. The firm should confirm which is correct. The poster is an image, so it's outside this phase.
- **Publicity rules:** the firm should check the Malaysian Bar's publicity rules against the credentials strip, client logos and "double its value" claim before launch.
- **Chinese name size on phones** (about 9.5px): accepted as it is. It can move onto its own line if the owner finds it too small on a real phone.

## 13. Revisions after preview (2026-09-28, approved by owner)

- **Phone/tablet header (below 1024px):** the English name is 19.5px on two lines, and 朱与林律师事务所 has its own line at 12.5px in gold. "Advocates & Solicitors" is hidden in that header only; it still shows on desktop, in the footer and in the home hero. Header height is 76px.
- **Contact, "Where to find us" section:** a full-width card below the three small cards.
  - Address (links to Google Maps).
  - Office hours from the firm's Google listing: Mon–Fri 9:00am–6:00pm; Sat & Sun closed.
  - Google Maps and Waze buttons. Waze deep link that searches for the firm name at the listing pin (`q=…&ll=3.0893013,101.7428693`), so the Waze app shows the firm as the destination.
  - The Google map from the listing's "Share → Embed a map", which needs no API key. It is lazy-loaded and sits in a gold frame.
  - The address row moved out of the "Contact information" card into this section. No fax: the listing has none.
- **Team (2026-09-29):** added Ashley Ang and Cecelia Tan, both Legal Associate, with the owner's bios verbatim and photos from `img/`. The order is Chris, Teo Ying Rou, Ashley Ang, Cecelia Tan, Priscilla Tin (lawyers by seniority, then admin). The home team teaser shows the four colleagues in a 2×2 grid from 640px up, and stacked on phones.
