# Ranks On Fire — website redesign

Static HTML/CSS/JS rebuild of [ranksonfire.com](https://ranksonfire.com), built to be fast and friendly to search engines, answer engines and LLMs, and easy to port into WordPress later.

## Roadmap
1. **Homepage** — `index.html` ✅ (first pass)
2. One service page (template for the rest)
3. About page
4. All remaining pages

## Structure
```
index.html          Homepage
assets/css/style.css Design system + components
assets/js/main.js    Nav, dropdown, scroll reveal (no dependencies)
assets/js/tracking.js GA4 / GTM / Google Ads + Meta Pixel loader (fill IDs in CONFIG)
robots.txt           Allows search + AI crawlers
llms.txt             Plain-language summary for LLMs
sitemap.xml          Sitemap (extend as pages are added)
```

## Preview locally
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Design system
See `DESIGN.md`. Direction: "Gold-leaf sign" (gilded shop-window lettering). Big Shoulders Display for lettering,
Hanken Grotesk for text; gold leaf `#D4AF57` and brand gold `#735D1C` on black glass `#0B0A08`.

## Design QA
The [Impeccable](https://github.com/pbakaus/impeccable) skill (Apache-2.0) is installed in `.claude/skills/impeccable`.
Run `/impeccable audit` or `/impeccable polish` on a page before shipping it.

## Tracking
Set `GTM_ID` (or `GA4_ID`) and `META_PIXEL_ID` in `assets/js/tracking.js`. Elements with
`data-track="name"` send a click event to GTM/GA4 and a Meta `Contact` / `InitiateCheckout` event.

## SEO / AEO / GEO built in
- Semantic HTML5 landmarks, one `h1`, logical heading order
- JSON-LD: Organization + ProfessionalService, WebSite, FAQPage, Offers
- Answer-first "at a glance" block and definition-style content
- `llms.txt`, AI-crawler-friendly `robots.txt`
- No JS required for content; reduced-motion respected
