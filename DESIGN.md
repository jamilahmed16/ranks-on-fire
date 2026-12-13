# Ranks On Fire: design system

Direction: **Gold-leaf sign, modernized**. Gold lettering on black, with a modern product-style hero that shows a business ranking first in search and being cited in an AI answer.

## Fixed brand commitments
Logo (white PNG), gold, dark background, the name "Ranks On Fire" and the tagline "Burning the search engines". The hero should feel modern and techy; no glows or gradient text.

## Color
| Token | Value | Role |
|---|---|---|
| `--glass` | `#0B0A08` | Page ground (black glass) |
| `--glass-2` | `#12100C` | Alternate bands, footer |
| `--glass-3` | `#1A1712` | Hover fill |
| `--rule` / `--rule-2` | `#2A251C` / `#3A3224` | Hairlines and list rules |
| `--ink` | `#F4EFE4` | Main text (17:1) |
| `--ink-2` | `#B7AE9C` | Secondary text (8.6:1) |
| `--leaf` | `#D4AF57` | Gold-leaf lettering, links, rules (9.6:1) |
| `--gold` | `#735D1C` | Brand gold: primary button fill (white text 6.1:1) |

Strategy: restrained. Black glass carries the page; gold is lettering, rules and the one primary button. No glows or gradient text.

## Type
- **Lettering:** Big Shoulders Display 700/800/900, uppercase for section titles and sign lines. Gold lettering is flat, with no shade or glow.
- **Text:** Hanken Grotesk 400/500/600/700, 17px body, 1.65 line height, 45-65ch measure.
- Scale: hero headline `clamp(50px, 6.2vw, 88px)`; section titles `clamp(38px, 5vw, 60px)`; list headings 28px; body 17px; notes 15px.

## Components
- **Hero:** offer on the left; on the right a search demo panel (query, ranked results with "Your Business" first, an AI answer citing it), labelled as an example. Faint gold dot grid behind.
- **Featured audit:** 1px `--leaf` border panel with the price in large gold lettering.
- **Service cards:** 4-column grid (2 on tablet, 1 on phone), each with a line icon, title, one-line benefit and four included items; rows align with CSS subgrid.
- **Buttons:** square. Primary is `--gold` fill with `--leaf` border, white text. Outline is a `--rule-2` border that turns gold on hover.
- **Ledger / index lists:** content set in rows between `--rule-2` hairlines, never card grids.
- **Clients:** two rows of lettered name plates scrolling in opposite directions, pausing on hover.

## Motion
One authored moment: the search query types itself, the "Your Business" result lights up, then the AI answer settles in. Everything else uses short color transitions. All motion is off under `prefers-reduced-motion`.
