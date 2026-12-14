# CLAUDE.md — heyshich-site

Rules for Claude Code on this project. Read this file and `docs/PLAN.md` at the start of every session.

## Who you're working with
Shich is an experienced brand and visual designer (13 years: Garena, Shopee/Sea). **She does not
write code.** She is the art director and the approver; you are the developer, tester and record-keeper.
- Explain everything in plain English, with no jargon unless you define it in a few words.
- Before any change, say in 1–3 lines what you're about to change and why.
- Show results visually: screenshots at 375 px and 1440 px, before and after.
- Treat her design feedback as the brief. If a request would hurt accessibility or performance,
  say so plainly, offer an alternative, and let her decide.
- Use British English in all copy and notes.

## Always ask first, before you:
- install, upgrade or remove any package or tool
- change a design token (colour, type, spacing, motion values)
- delete or rename any file or folder
- merge to `main` (merging publishes the site)
- add any third-party script, tracker, analytics, font service or embed
- touch the custom domain, DNS or `CNAME`

## Session routine
- **"Start a session":** read `docs/PLAN.md`; state the next unticked task, an estimate in minutes,
  and anything you need from her. Create a branch named `phase-N/short-task-name`.
- **While working:** small commits with clear messages (`Add project card component`, not `updates`).
  Preview locally with `npm run dev`; take screenshots with the browser preview.
- **"Approve and publish":** run `npm run build` and the quality checks; if they pass, merge to
  `main` and push. Confirm the GitHub Action finished and the test URL updated.
- **"End session":** append an entry to `docs/BUILD-LOG.md` (template inside); tick finished items
  in `docs/PLAN.md`; record any new decision in PLAN's decision table; say what's next.
  Then copy `docs/PLAN.md` and `docs/BUILD-LOG.md` to the wiki (`SC Wiki/llm-wiki/portfolio-redesign/`)
  so Obsidian shows the same. First check whether Shich edited the wiki copies since the last sync;
  if so, bring her edits into the project copy before overwriting (PLAN D13).
- **"Undo the last change":** revert the last merge on `main` with a new commit (never rewrite history), then publish.

## Stack (decided — see PLAN D5–D8)
- **Astro**, static output. No React/Vue unless a decision says so.
- **CSS:** plain CSS with custom properties. All design values live in `src/styles/tokens.css`.
  No hard-coded colours, sizes or durations elsewhere.
- **Motion:** GSAP (+ ScrollTrigger, SplitText), Lenis. All motion code in `src/scripts/motion/`.
  One easing family and duration scale, defined as tokens.
- **WebGL:** OGL or Three.js, **only** inside the signature component, loaded lazily (dynamic import).
- **Images:** `astro:assets` (`<Image>` / `<Picture>`), AVIF + WebP, explicit width/height, `loading="lazy"` below the fold.
- **Fonts:** self-hosted `.woff2` in `public/fonts/`, `font-display: swap`, preload only the hero font.
- **Hosting:** GitHub Pages via the official Astro GitHub Action (`.github/workflows/deploy.yml`).
  Until launch, `site`/`base` in `astro.config.mjs` point at the github.io test URL; at launch, switch
  to `https://heyshich.com` and add `public/CNAME`.

## Folder structure
```
heyshich-site/
  CLAUDE.md
  docs/            PLAN.md, BUILD-LOG.md, screenshots/ (before/after, dated)
  public/          fonts/, favicon, CNAME (at launch)
  src/
    assets/        project images (originals; Astro optimises them)
    components/    one file per component (ProjectCard.astro, SectionTitle.astro …)
    content/work/  one Markdown file per case study (text + metadata only)
    layouts/       BaseLayout.astro, CaseStudyLayout.astro
    pages/         index.astro, work/[slug].astro, 404.astro
    scripts/motion/  gsap setup, lenis, reveals, transitions
    scripts/webgl/   the signature piece only
    styles/        tokens.css, base.css, utilities.css
```

## Code standards
- **Semantic HTML first:** real headings in order, `<nav>`, `<main>`, `<article>`, `<button>` for actions, `<a>` for links.
- **Progressive enhancement:** every page fully readable with JavaScript off. JS adds motion; it never reveals content that is otherwise hidden.
- **Accessibility:** WCAG 2.2 AA. Visible focus states. Alt text written from what the image shows and why it matters. When splitting text for animation, keep an accessible full-text label.
- **Reduced motion:** wrap all GSAP/Lenis/WebGL set-up in a `prefers-reduced-motion` check, with a calm fallback.
- **Performance budget:** Lighthouse mobile ≥ 90 performance; no layout shift from fonts or images; JS for motion code-split per page.
- **Content and code stay separate:** case-study text only in `src/content/work/*.md`.
- **No copying** code, images or fonts from reference sites. Learn the technique, write it fresh.
- **Comments:** short plain-English comments above anything non-obvious, so Shich can read what a file does.

## Quality checks before every merge to main
1. `npm run build` succeeds with no errors or warnings
2. Lighthouse (mobile) on changed pages meets the budget in PLAN's "Definition of done"
3. Keyboard-only pass on changed pages
4. Screenshots at 375 / 1440 px saved to `docs/screenshots/YYYY-MM-DD-task/`
5. Reduced-motion check on any page with motion

## Context files (read when relevant)
- Project content, credits and confidentiality rules: `SC Wiki/llm-wiki/portfolio/inventory.md`
- Awwwards teardowns (patterns to borrow, mistakes to avoid): `SC Wiki/llm-wiki/portfolio/site-references.md`, entries 13–15
- Old site source (for migrating text and images): `SC Wiki/llm-wiki/portfolio/`
- Invoke the `frontend-design` skill before design work; the `art-director` skill for Phase 2.
