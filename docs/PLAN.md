# PLAN — heyshich.com redesign

Started 14 Dec 2026 · Target launch: **week of 1 Feb 2027** (8 weeks) · Budget: **~10 hours/week (~80 hours)**

## Goal

Rebuild heyshich.com as a showcase of modern web craft: **Awwwards-grade design, motion and one
WebGL moment**, directed by Shich and built with Claude Code. The site should win interviews for:

1. **Brand / visual designer** roles (digital, tech, gaming companies)
2. **Creative / design lead** roles
3. **Employer brand / comms** roles with a design component

The site has two jobs. It is **the portfolio**, and it is **itself a portfolio piece** (the
"How I designed and built this site with AI" case study, documented in `BUILD-LOG.md`).

## Decisions so far

| # | Decision | Date | Why |
|---|---|---|---|
| D1 | Fresh visual direction (new palette and type), not an evolution of the current look | 14 Dec | Shich's choice |
| D2 | Keep all 7 current projects, restyled | 14 Dec | Shich's choice |
| D3 | One signature WebGL moment, built last | 14 Dec | Shich's choice; Awwwards Creativity is only 20% of the score, so it must not delay the rest |
| D4 | Document the build as a case study from day one | 14 Dec | Shich's choice |
| D5 | Stack: **Astro** (static site) + plain CSS with design tokens + **GSAP** (incl. ScrollTrigger, SplitText) + **Lenis** smooth scroll + **OGL or Three.js** for the WebGL moment only | 14 Dec | Astro outputs plain, fast HTML (good for speed, SEO and accessibility scores), builds pages from reusable components, and optimises images automatically. GSAP and all its plugins are now free, including for commercial use |
| D6 | Hosting stays on **GitHub Pages**, published automatically by GitHub Actions when `main` changes. No more manual uploads | 14 Dec | Free, already in use for heyshich.com, officially supported by Astro |
| D7 | Build in a **new repo** (`heyshich-site`) published to a test URL. Switch heyshich.com over only at launch | 14 Dec | The current live site stays safe during the job search |
| D8 | Case-study text lives in simple text files (Markdown), one per project, separate from layout code | 14 Dec | Text edits never risk breaking the design |
| D9 | Reference shortlist for art direction: **Zhenya Rynzhuk, Artemii Lebedev, Juraj Molnár, Dennis Snellenberg, Carter Ogunsola** (reserve: Olha Lazarieva) | 14 Dec | Top 5 of 26 individual portfolios scored with the Awwwards MCP on fit, usability, type, solo achievability, case-study format and accessibility. See `../portfolio/site-references.md` entries 16–20 |
| D10 | Three style-tile directions for Phase 2: **A. Editorial** (Zhenya: serif display + small sans, warm neutral + one accent, discipline tags) · **B. Systematic** (Artemii / Dennis / Juraj: name, role, NAME/SECTOR/YEAR list and email on screen one; mono labels + SINGAPORE clock; ROLE/CREDITS block) · **C. Print-made** (Carter's print-shop idea in flat type and CSS, no 3D: crop marks, proof stamp, print-spec strip, "W/ partner" credits) | 14 Dec | Shich's choice from the D9 shortlist |
| D11 | Position the site for **creative / design lead** roles: lead with ownership and scale (Sea x OpenAI end-to-end, GMAP identity origination, Shopee Serves art direction) | 14 Dec | Shich's choice |
| D12 | Case studies show a results section **only where real numbers exist**; no "TBC" placeholders | 14 Dec | Shich's choice; unsupported claims read worse than none |
| D13 | The project's `docs/` folder is the master copy of PLAN and BUILD-LOG; Claude copies both to the wiki (`portfolio-redesign/`) at every "End session", after bringing across any edits Shich made in Obsidian | 14 Dec | Shich reads and edits the plan in Obsidian; one master stops the two copies drifting apart |
| D14 | Case studies live at `/work/<project>/` (was `/<project>.html`); "Next project" follows the work-list order and wraps from the last to the first | 14 Dec | Cleaner addresses, one template for all 7; old addresses get redirects at launch |
| D15 | *(Proposed by Claude, for Shich to confirm)* Phase 1 rebuild is **content-complete, not pixel-perfect**: current colours, fonts and layout feel, but the bespoke animated headers and device mock-ups are replaced by the cover image and plain image rows | 14 Dec | They are replaced anyway by the new direction (D1); rebuilding them would be thrown away in Phase 3 |

Add new decisions here as they're made (D9, D10…).

---

## Phases

Hours are estimates *[speculative; they'll be checked against actual hours in BUILD-LOG]*.

### Phase 0 — Setup (Week 1 · ~6 h)
- [x] Install/check tools on the PC: Git for Windows, Node.js (LTS), GitHub CLI. Claude Code does it; Shich approves each install
- [x] Create `C:\Users\heysh\Projects\heyshich-site` and start a fresh Astro project
- [x] Copy `CLAUDE.md` and the `docs/` files (PLAN, BUILD-LOG) from the wiki kit into the repo
- [x] Create GitHub repo `heyshich-site`, push, and turn on GitHub Pages with GitHub Actions as the source
- [x] Confirm the test URL works (`https://heyshich.github.io/heyshich-site/`)
- [x] **Baseline:** screenshot the current heyshich.com at 375 / 768 / 1440 px and run Lighthouse on it, for the "before" in the case study
- [x] First BUILD-LOG entry

### Phase 1 — Migrate content as-is (Weeks 1–2 · ~8 h)
- [x] Move all 7 case studies' text into Markdown files (`src/content/work/`), one per project, with fields: title, client, category, year, role, summary, order
- [x] Move images into `src/assets/` and let Astro produce optimised AVIF/WebP sizes (current assets total ~61 MB, a known speed risk). Covers: AVIF + WebP; images inside case studies: responsive WebP (AVIF comes with the Phase 3 layout blocks)
- [x] Recreate the current pages plainly in Astro: no new design yet, just a working, complete site
- [x] Check every page against the live site: nothing missing, every link works
- [ ] Self-host fonts as `.woff2` files. Cabinet Grotesk done; HK Grotesk Wide (.otf) and Inter (.ttf) wait for a conversion tool (Shich to approve)

### Phase 2 — Art direction (Weeks 2–3 · ~12 h)
- [x] Short brief with Shich (Claude Code runs the `art-director` skill): who the site is for, three words it should feel like, what to avoid → `brand.md` (draft 1, 14 Dec)
- [ ] Use the 5 shortlisted references to shape the three directions (A Editorial / B Systematic / C Print-made, see D10): Zhenya Rynzhuk (serif/sans editorial voice), Artemii Lebedev (first-screen usability, NAME/SECTOR/YEAR list, mono HUD), Juraj Molnár (positioning copy, visible contact), Dennis Snellenberg (role/credits block, discipline filter), Carter Ogunsola (print-shop concept, "W/ partner" credits, TL;DR case format). See D9
- [ ] **Three directions** as quick, coded style tiles at 1440 px and 375 px. Each shows homepage hero, work index, one case-study spread, type scale, palette and one motion sample
- [ ] Shich chooses one, or combines parts of several → recorded as a decision
- [ ] **Check font licences** before committing. Many display fonts used on award sites (e.g. Pangram Pangram, Grilli Type) need a paid web licence. Budget for it, or choose a free font of equal quality
- [ ] Write the design tokens: colour, type scale, spacing, grid, radii, motion (durations and easings)
- [ ] Write motion principles (3–5 rules, e.g. "one easing family", "nothing moves without a reason")

### Phase 3 — Tier 1: type, grid and layout (Weeks 3–4 · ~18 h)
- [ ] Build the design system as components: header, footer, section title, project card, work index, case-study layout blocks (hero, text, full-bleed image, image pair, metrics, credits)
- [ ] Homepage: hero statement; WORK (07) index with NAME / CATEGORY / YEAR; "What I do"; proof (Shopee, Sea, Garena); contact with plain-text email
- [ ] Restyle all 7 case studies using the layout blocks
- [ ] Mobile pass: every page designed (not just squeezed) at 375 px
- [ ] Quality check (see "Definition of done") → publish to test URL

### Phase 4 — Tier 2: motion (Weeks 5–6 · ~16 h)
- [ ] Lenis smooth scroll
- [ ] Text reveals with SplitText, keeping words whole for screen readers
- [ ] Scroll-linked moments with ScrollTrigger: 2–3 on the homepage, not every section
- [ ] Work index interaction (text list with image swap, or slider/list toggle; decided in Phase 2)
- [ ] Page transitions between homepage and case studies (View Transitions API)
- [ ] Small details: custom cursor (if it fits the direction), local-time "SINGAPORE" stamp, hover states
- [ ] **Reduced motion:** with the operating system's "reduce motion" setting on, everything still works and reads well, with no large movement
- [ ] Quality check → publish

### Phase 5 — Tier 3: the signature WebGL moment (Weeks 6–7 · ~10 h)
- [ ] Pick one idea (shortlist: a wall/globe of all campaign visuals; an image-distortion hover on the work index; a hero effect drawn from Shich's own art)
- [ ] Build it as one isolated component that loads only when needed, with a still-image fallback for phones, old devices and reduced motion
- [ ] Performance check: the page must still pass the Lighthouse budget with it on
- [ ] Quality check → publish

### Phase 6 — QA, process case study and launch (Week 8 · ~8 h)
- [ ] Full accessibility pass (keyboard only, screen reader spot-check, contrast)
- [ ] Test on real devices: Shich's phone, plus a friend's iPhone (Safari) if possible
- [ ] Write the **"How I designed and built this site"** case study page from BUILD-LOG, with before/after screenshots and Lighthouse scores
- [ ] Final copy read-through
- [ ] Redirect the old addresses (e.g. `/sea-openai-hackathon.html`) to the new ones (`/work/sea-openai-hackathon/`), so old links and search results still work (D14)
- [ ] **Launch:** point heyshich.com at the new repo (custom domain + `CNAME` file). Keep the old repo archived as a backup
- [ ] Update LinkedIn and résumé "Portfolio" line if wording changes
- [ ] *Optional:* submit to Awwwards for a chance at an Honorable Mention / Site of the Day (paid submission)

---

## Definition of done (applies to every page, every phase)

- **Lighthouse (mobile):** Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95
- **Accessibility:** WCAG 2.2 AA colour contrast; whole site usable by keyboard; visible focus
  states; meaningful alt text on every image; animated text still reads as whole words to screen readers
- **Reduced motion respected** everywhere (`prefers-reduced-motion`)
- **Works without JavaScript:** all text, images and links still readable. Motion is an enhancement, never a gate
- **Contact:** email visible as plain text on every page footer
- **Sizes checked:** 375, 768, 1440 px; Chrome + Edge + Firefox on PC, plus a real phone
- **Images:** AVIF/WebP via Astro, correctly sized, lazy-loaded below the fold
- **Fonts:** at most 2 families + 1 mono, self-hosted `.woff2`, licensed for web
- **No trackers or cookie banners** unless Shich decides to add analytics (privacy-friendly only)

## Risks and how they're handled

| Risk | Mitigation |
|---|---|
| Calendar: school holidays run to 31 Dec (school restarts 4 Jan 2027), and Chinese New Year is 6–7 Feb 2027 (PH Mon 8 Feb, school off Tue 9 Feb) | Weeks 1–3 will likely have fewer free hours, so front-load the low-effort set-up and migration there. Aim to launch by **Fri 5 Feb**, before CNY; if behind, launch the week of 15 Feb rather than over the holiday |
| Job applications pull hours away | The live site is untouched until launch; phases are ordered so that stopping after Phase 3 still gives a big upgrade |
| The WebGL moment eats the schedule | Built last, isolated, time-boxed to ~10 h; drop it rather than delay launch |
| Breaking the site | Branch per task, automatic history, "undo the last change" always works |
| Licensed fonts cost money | Licence check is a Phase 2 task, before any design depends on a font |
| Confidential work | Same rule as before: only work shown in public spaces (see `portfolio/inventory.md`) |

## Related notes
- Awwwards teardowns and patterns to borrow: `../portfolio/site-references.md` (entries 13–15; Awwwards freelancer shortlist 16–20)
- Project content and credit rules: `../portfolio/inventory.md`, `../wiki/portfolio-content-plan.md`
- Current live site source: `../portfolio/`
