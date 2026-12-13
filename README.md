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
assets/img/          Logo mark
robots.txt           Allows search + AI crawlers
llms.txt             Plain-language summary for LLMs
sitemap.xml          Sitemap (extend as pages are added)
```

## Preview locally
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.

## SEO / AEO / GEO built in
- Semantic HTML5 landmarks, one `h1`, logical heading order
- JSON-LD: Organization + ProfessionalService, WebSite, FAQPage, Offers
- Answer-first "at a glance" block and definition-style content
- `llms.txt`, AI-crawler-friendly `robots.txt`
- No JS required for content; reduced-motion respected
