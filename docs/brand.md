# Brand brief: heyshich.com

Phase 2 art-direction brief, written 14 Dec 2026 with the `art-director` skill (Module 1).
Draft 1: expect revisions. Owner: Shich. It sets the standard the three style tiles are judged
against.

**Inputs:** PLAN D1–D12 · `../portfolio/site-references.md` (the competitive scan, entries 1–20)
· `../portfolio/inventory.md` (the audit of the work) · `../wiki/portfolio-content-plan.md`
(lifecycle positioning).

---

## Strategy

Hiring managers skim. They open a portfolio for under a minute and want three answers: what did
this person lead, how good is it, how do I reach them. Shich has 13 years of brand, campaign, event
and editorial work for Sea, Shopee and Garena, much of it printed, built or staged rather than
on-screen. Most award-grade portfolios are made by developers to show off websites (see
site-references, shortlist). A designer whose work lives in print and venues needs a site that
**presents physical and campaign work with the craft of an award site, and answers the three
questions in ten seconds.**

## Positioning

> For hiring managers at digital, tech and gaming companies, heyshich.com is the portfolio of a
> **creative lead** who takes brand work from first idea to the day it ships, across print,
> screen and venue.

**Secondary story** (D11, "keep as secondary"): the work spans the employee lifecycle, attraction
through retention. It appears as a tag or filter on the work index (*Attract / Engage & retain*),
not as the headline.

## Personality

1. **Confident & direct.** Say what was led and delivered, plainly. Big type, few words. Lead with
   the result where there is one (D12).
   *Visual:* large display type, strong scale contrast, nothing hedged or decorative.
2. **Warm & human.** First person; a colleague, not a brand. One human aside per page.
   *Visual:* a warm neutral base rather than pure black/white; real photos of real work and venues.
3. **Crafted & tactile.** 13 years of things that had to be right before they went to print.
   *Visual:* print sensibility in flat CSS and type (registration marks, proof stamps, a print-spec
   strip, paper tone, editorial pacing). No 3D props (see site-references 20).

## Anti-personality

1. **Not corporate.** No template look, no Shopee orange or Sea blue as the site's own colour, no
   LinkedIn-speak ("passionate", "synergy", "results-driven").
2. **Not cold.** No sterile logo grid with no person behind it; no pure #000 / #FFF minimalism
   with 11 px grey text.

## Promise

- **Functional:** in ten seconds, a hiring manager knows what Shich led, for whom, and how to email
  her.
- **Emotional:** reassurance that this person delivers properly, from the idea to the venue.
- **Self-expressive:** recommending her makes the hiring manager look like they have taste.

## Voice

**Register: dry wit** (Shich's choice). Plain, factual sentences, plus at most one dry human aside
per page.
- **Wit never touches credits, roles or results:** those stay strictly factual (inventory's
  honesty-of-credit rule).
- **Never punchlines at the expense of clients or colleagues.**
- **British English.**

Calibration examples. They are drafts for tone only, not final copy. Anything bracketed needs
filling.

- **Homepage line:** "Brand, campaign and event design for Sea, Shopee and Garena. Thirteen years of
  work that had to be right before it went to print."
- **Work index heading:** "WORK (07)"
- **Case-study credit line (Shopee Serves):** "Role: art direction of the design system. Design
  execution: Shopee Regional Marketing in-house team. Photography: sourced CSR imagery."
- **Results line (Garena Carnival 2015):** "7,000+ attendees over two days."
- **Credit note on licensed art (Garena):** "Champion art © Riot Games. The layouts, the walls and
  the queue signage were mine." *[check the signage claim]*
- **Footer clock:** "SINGAPORE, 09:41. If it's late here, I'll reply in the morning."
- **404:** "This page didn't make the final proof."
- **Contact CTA:** "Email's the quickest way: [email]. It's plain text, copy away."
- **Confidentiality note (Festival Calendar):** "Internal copy removed. The craft stays; the memos
  don't."

## Touchpoints

### Web, desktop (primary)
- **Primary behaviour:** type-led pages on a warm neutral base, one accent colour. The work index
  is a text list (NAME / SECTOR / YEAR + role tag) with an image on hover.
  - Name, role, work and email all appear on screen one (Artemii model, site-references 17).
  - Case studies follow: hero work → print-spec strip (client · W/ partner · role · year) → story
    → results only if real.
- **Loaders are allowed** (Shich, 14 Dec). PLAN's Definition of done still applies: the page
  works without JavaScript and respects reduced motion.
- **Anti-patterns:** work that only appears once a canvas has loaded; case studies off-site
  (Behance); text below
  4.5:1 contrast; letter-split text without an accessible label.
- **Owner:** Shich (art direction, copy approval); Claude Code (build, QA).

### Mobile (375 px)
- **Primary behaviour:** designed, not squeezed (PLAN Phase 3). The list stays a list. The one
  WebGL moment falls back to a still.
- **Anti-patterns:** hover-only information; 11 px body text.
- **Owner:** as web.

### Print / PDF (CV and leave-behind)
- **Primary behaviour:** the same type, palette and print-spec strip, so the CV and the site read
  as one identity.
- **Anti-patterns:** a separate CV look.
- **Owner:** Shich.

### Social (LinkedIn)
- **Primary behaviour:** link previews (Open Graph images) use the site's type and palette, one
  project per image.
- **Owner:** Shich.

## How this brief judges the three style tiles (D10)

| Tile | Confident | Warm | Crafted | Risk against the brief |
|---|---|---|---|---|
| **A. Editorial** (Zhenya) | ✓ big serif scale | ✓ warm stone palette, first person | partial | Hero contrast and loaders: fix, don't copy |
| **B. Systematic** (Artemii / Dennis / Juraj) | ✓ first-screen clarity | ✗ risk of **cold** | ✗ | Must borrow structure **without** the black-mono coldness, or it fails anti-personality 2 |
| **C. Print-made** (Carter idea, flat) | partial | ✓ tactile, human | ✓ strongest | Must stay flat CSS and type; 3D props would break D3 (one WebGL moment only) |

**Implication [suggestion]:** "Precise & systematic" was not chosen as a personality word.
Tile B is probably best treated as the **structure layer** inside A and C (first-screen
composition, NAME/SECTOR/YEAR list, ROLE/CREDITS strip), not as a look of its own. Shich decides
when the tiles are reviewed.

## Governance

- **Brand change** (positioning, personality, voice): Shich only; recorded as a PLAN decision.
- **Visual change** (colour, font, motion values): Claude proposes; Shich approves before any token
  changes (repo CLAUDE.md "Always ask first").
- **Review:** re-read this brief when choosing the style tile, and before launch.

---

## Not yet in this brief (next Phase 2 steps)

- **`visual-language.md`:** the chosen type pairing, palette (in OKLCH), corner and border rules,
  motion tempo, and photography rules. Written **after** Shich picks a tile; it needs the font
  licence check (PLAN Phase 2).
- **`design-system/tokens.md`:** primitive → semantic → component tokens; becomes
  `src/styles/tokens.css`.

## References used

- Five-phase process, positioning, personality and anti-personality: Wheeler, *Designing Brand
  Identity*, 6th ed.
- Promise (functional / emotional / self-expressive): Neumeier, *The Brand Gap*.
- Competitive scan: `../portfolio/site-references.md`, entries 1–20.
