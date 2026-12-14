# BUILD-LOG — heyshich.com redesign

The diary of the build, and the raw material for the "How I designed and built this site with AI"
case study. Claude Code adds one entry per session; newest at the bottom.

## Entry template
```
## YYYY-MM-DD — Phase N: short title
**Hours:** x.x
**What changed:** 2–4 plain-English lines
**Decisions:** what was chosen and why (also add to PLAN's decision table)
**Art direction given:** Shich's key feedback, in her words where possible
**How AI was used:** what Claude did, which prompt or approach worked, what needed correcting
**Before / after:** docs/screenshots/YYYY-MM-DD-task/
**Lighthouse (mobile):** Perf / A11y / BP / SEO
**Next:** the next task
```

---

## 2026-12-13 — Pre-project: research
**Hours:** ~1.5
**What changed:** No code. Studied this week's three Awwwards portfolio Sites of the Day (Fine Acts,
Yehor Herasymenko '26, Griflan Labs) in the browser, inspected how they were built, and wrote
teardowns into `portfolio/site-references.md` (entries 13–15).
**Decisions:** Aim for Awwwards-grade polish. Most of the score is design and usability (70%), not
WebGL, so type, grid and motion quality come first.
**How AI was used:** Claude browsed each site, identified the libraries and fonts from the live
code, and pulled the jury scores from Awwwards.
**Next:** project set-up.

## 2026-12-14 — Pre-project: project structure
**Hours:** ~0.5
**What changed:** No code. Answered scoping questions; Claude wrote this kit (README, PLAN,
CLAUDE.md, BUILD-LOG, first-session prompt).
**Decisions:** D1–D8 in PLAN (fresh direction, keep 7 projects, one WebGL moment, document the
build, Astro + GSAP + GitHub Pages, new repo and test URL until launch).
**Next:** Phase 0 — set-up session in Claude Code.

## 2026-12-14 — Pre-project: Awwwards reference shortlist
**Hours:** not recorded (Claude ran the research; Shich wrote the brief and criteria)
**What changed:** No code. Scored 26 individual portfolios and shortlisted 5 as art-direction
references. They are written up in `portfolio/site-references.md` (scoring table + entries 16–20).
**Decisions:** D9: Zhenya Rynzhuk, Artemii Lebedev, Juraj Molnár, Dennis Snellenberg, Carter
Ogunsola; reserve Olha Lazarieva.
**Art direction given:** Shich set the brief, the six weighted criteria (fit for campaign/print
work 25%, hiring-manager usability 20%, typography 20%, solo achievability 15%, case-study format
10%, accessibility/performance 10%) and the candidate list. Rule: "I'm learning techniques, not
cloning designs."
**How AI was used:** the Awwwards MCP, a connector that lets Claude query Awwwards data and inspect
live sites, was already connected, so no install was needed.
- The directory search confirmed the 20 freelancers' sites.
- `search_sites` (filtered to Site of the Day and portfolio awards) found 6 more individual designers
  from 2025–26.
- `get_site_details` / `compare_sites` pulled awards, jury scores and tags.
- `export_design_tokens` measured the real colours and fonts on each live site.
- `analyze_accessibility`, `audit_url` and `analyze_stack` checked the leaders.
- Claude read each homepage, work index and one case-study page in its built-in browser.
- The recreate/build/code-generation tools were deliberately not used, and nothing was copied.

Lessons:
- **Many Awwwards records describe older versions of a site** (e.g. 2019, 2022), so they had to be
  checked against the live site.
- **The MCP's site index is small;** several portfolios had no record and were judged on live
  evidence only (marked [unverified]).
- **The Chrome extension wasn't connected,** so the app's built-in browser was used instead.
- **Over half the "freelancers" are developers,** which is why fit scores were low across the board.
**Before / after:** n/a
**Lighthouse (mobile):** n/a
**Next:** Phase 0 — set-up session; the shortlist feeds Phase 2 (three directions).

## 2026-12-14 — Phase 0: set-up and baseline
**Hours:** ~0.5 (Claude working; Shich not needed yet)
**What changed:** The Astro starter project was already in place, and Git, Node.js and the GitHub
CLI were already on the PC, so nothing was installed. Refreshed `docs/` with the latest kit (PLAN
with D9–D12, this log, `brand.md`). Captured the "before" of the live heyshich.com and its
Lighthouse scores. Pointed the project at the test address and added the automatic publish
workflow (`.github/workflows/deploy.yml`). Started version history (Git).
**Decisions:** none new.
**Art direction given:** none this session.
**How AI was used:**
- Claude took full-page screenshots at 375 / 768 / 1440 px with Chrome running out of sight
  ("headless"), driven by a short script, so the shots are repeatable later for the "after".
- Google's free PageSpeed Insights API had run out of daily quota, so Claude ran the same Lighthouse
  test through the PageSpeed Insights web page in its built-in browser instead.
- Found that heyshich.com is GitHub Pages under the account `heyshich` (from the domain's settings),
  which gives the likely test address.

Lessons:
- **The current site is a strong baseline:** 100 for accessibility, best practices and SEO. The
  homepage on mobile (73 performance, slow main image, layout shift 0.248, sideways scrolling at
  375 px) is the clear thing to beat.
- **The test site did not redirect,** despite the account's main site using heyshich.com: it is
  served at `https://heyshich.github.io/heyshich-site/`, and heyshich.com is unaffected.
- **Signing in to GitHub from a separate PowerShell window was not visible to Claude;** signing in
  from the app's own Terminal panel worked.
**Before / after:** docs/screenshots/2026-12-14-baseline/ (scores in BASELINE.md)
**Lighthouse (mobile), current site:** Home 73 / 100 / 100 / 100 · Case study 98 / 100 / 100 / 100
**Published:** Shich signed in to GitHub. Claude created the public repo
https://github.com/heyshich/heyshich-site, switched on GitHub Pages (published by GitHub Actions),
and pushed the first version. The first publish passed (build 12 s, deploy 9 s) and the test URL
shows the Astro starter page. Commits are signed with GitHub's private no-reply email.
Known: the starter page's favicon link ignores the `/heyshich-site/` sub-folder, so the tab icon
is missing on the test URL. The starter page is replaced in Phase 1.
**Next:** Phase 1: migrate the 7 case studies into Markdown and rebuild the pages plainly in Astro.
