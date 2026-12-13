# Ranks On Fire: design system

Direction: **Gold-leaf sign**. The site is lettered like a sign painter's gilded shop window: being found is having your name in gold where people pass.

## Fixed brand commitments
Logo (white PNG), gold, dark background, the name "Ranks On Fire" and the tagline "Burning the search engines". Nothing techy: no code, terminals, dashboards or monospace.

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
| `--shade` | `#4A3910` | Sign painter's drop shade under gold lettering; outer window rule |
| `--gold` | `#735D1C` | Brand gold: primary button fill (white text 6.1:1) |

Strategy: restrained. Black glass carries the page; gold is lettering, rules and the one primary button. No glows or gradient text.

## Type
- **Lettering:** Big Shoulders Display 700/800/900, uppercase for section titles and sign lines. Gold lettering gets a `.035em` drop shade in `--shade`.
- **Text:** Hanken Grotesk 400/500/600/700, 17px body, 1.65 line height, 45-65ch measure.
- Scale: sign name `clamp(64px, 12vw, 168px)`; offer line `clamp(34px, 4.4vw, 58px)`; section titles `clamp(38px, 5vw, 60px)`; list headings 28px; body 17px; notes 15px.

## Components
- **Window:** 1px `--leaf` border plus 1px `--shade` outline offset 6px, faint diagonal glass sheen. Used for the hero and the featured audit.
- **Buttons:** square. Primary is `--gold` fill with `--leaf` border, white text. Outline is a `--rule-2` border that turns gold on hover.
- **Ledger / index lists:** content set in rows between `--rule-2` hairlines, never card grids.
- **Clients:** two rows of lettered name plates scrolling in opposite directions, pausing on hover.

## Motion
One authored moment: the sign name is "gilded" left to right with a clip-path reveal, then the tagline and offer settle in. Everything else uses short color transitions. All motion is off under `prefers-reduced-motion`.
