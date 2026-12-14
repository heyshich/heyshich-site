# Baseline — the current heyshich.com, 14 Dec 2026

The "before" for the case study. Captured before any redesign work, from the live site.

## Lighthouse (via PageSpeed Insights, 14 Dec 2026)

| Page | Device | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|---|
| Home | Mobile | **73** | 100 | 100 | 100 |
| Home | Desktop | 99 | 100 | 100 | 100 |
| Sea x OpenAI Hackathon | Mobile | 98 | 100 | 100 | 100 |
| Sea x OpenAI Hackathon | Desktop | 100 | 100 | 100 | 100 |

Mobile speed details:
- **Home:** first text 0.8 s · largest image shown 4.3 s · layout shift 0.248 (things jump as the page loads; "good" is under 0.1) · Speed Index 2.6 s
- **Case study:** first text 0.8 s · largest image shown 2.5 s · layout shift 0 · Speed Index 1.4 s

Reports: https://pagespeed.web.dev/analysis/https-heyshich-com/wdum25h7adhynb8n4k85yw
and https://pagespeed.web.dev/analysis/https-heyshich-com-sea-openai-hackathon-html/4qxuhywtpvd5up3qtnwyt8
(PageSpeed keeps these links for a limited time; the numbers above are the record.)

## What the baseline tells us
- The bar to beat is high on accessibility, best practices and SEO (all 100). The new site must not slip.
- The weak spot is the **homepage on mobile**: slow main image and visible layout shift.
- At 375 px the homepage is **wider than the screen** (the full-page capture came out 657 px wide), so it scrolls sideways on phones.

## Screenshots
`home-*` and `sea-openai-hackathon-*` at 375, 768 and 1440 px.
`-first-screen.png` = what you see before scrolling; `-full.jpg` = the whole page.
Taken with headless Chrome at 1× pixel density.
