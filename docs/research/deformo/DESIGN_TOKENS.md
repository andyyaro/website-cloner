# Deformo — Design Tokens

All values extracted via `getComputedStyle()` at 1512px viewport.

## Fonts (both from Google Fonts → `next/font/google`)
- **Display / serif:** `Source Serif 4` (variable, weight 400) → `--font-serif`
- **UI / sans:** `Mona Sans` (variable, 400–700) → `--font-sans`

## Typography scale
| Role | Family | Size / line-height | Tracking |
|------|--------|--------------------|----------|
| Hero H1 | Serif 400 | 115px / 115px | -4.6px |
| Big serif (CTA, price, process, testimonial) | Serif 400 | 72px / 72px | -2.88px |
| Section serif statement | Serif 400 | 48px / 52.8px | -1.44px |
| Service / project / stat title (H3) | Mona Sans 400 | 30px / 39px | -0.9px |
| FAQ question | Mona Sans 400 | 20px / 28px | -0.4px |
| Body paragraph | Mona Sans 400 | 18px / 25.2px | -0.18px |
| Nav / small | Mona Sans 500 | 14px / 19.6px | normal |
| Section label / caption | Mona Sans 500 | 12–13px | +0.08em, uppercase |

Responsive sizes use `clamp()`; the values above are the desktop maxima.

## Colors
- `--color-navy: #252758` — page base, dark pricing card, tag pills
- `--color-navy-deep: #1a1b45` — mesh base
- `--color-ink: #000000` — text on white sections
- White `#ffffff` — opaque panels, text on gradient
- Mesh accents: peach `#e7b79e`, rose `#d9a89e`, mauve `#9c7a94`, indigo `#1a1b45`

## Radii / surfaces
- Header bar `14px`; nav pills `9px`; buttons `10px`; cards `12–20px`
- Frosted glass: `bg-white/10` + `backdrop-blur-md`, border `white/10–40`
- Dark buttons `bg-ink/90`; light buttons `bg-white/80` + blur
