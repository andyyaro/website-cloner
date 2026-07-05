# Deformo — Page Topology

Single-page site: `https://deformo.framer.website/`. One long scroll, ~18190px tall at 1440px.

## Global architecture
- **Fixed background:** an animated WebGL mesh gradient covers the full viewport behind everything, over a base color `#252758` (navy). Cloned as a CSS `.mesh-bg` (fixed, layered radial gradients + slow drift) plus an SVG `.grain-overlay`.
- **Section types alternate:** *opaque white* panels (Services, Projects, Pricing, Blog) that hide the gradient, and *transparent* panels (Hero, Manifesto, About, Philosophy, Process, Testimonial, FAQ, CTA, Footer) that reveal it.
- **Sticky header** overlays everything (`z-50`); frosted white bar appears after 60px scroll.

## Section order (component → interaction model)
| # | Section | Component | Bg | Interaction |
|---|---------|-----------|----|-------------|
| — | Header | `Header` | transparent → frosted | sticky, scroll color-swap |
| 00 | Hero | `Hero` | gradient | static |
| — | Manifesto | `Manifesto` | gradient | scroll-reveal |
| 01 | Services | `Services` | white | **click accordion** + swapping image |
| 02 | About | `About` | gradient | scroll-reveal, staggered stat cards |
| 03 | Projects | `Projects` | white | scroll-reveal image banners |
| 04 | Philosophy | `Philosophy` | gradient | scroll-reveal |
| 05 | Process | `Process` | gradient | scroll-reveal step cards |
| 06 | Client stories | `Testimonial` | gradient | scroll-reveal quote |
| 07 | Pricing | `Pricing` | white | static two-card |
| 08 | Blog | `Blog` | white | scroll-reveal cards |
| 09 | FAQ | `Faq` | gradient | **click accordion** |
| 01 | Get in touch | `Cta` | gradient | scroll-reveal + nav rows |
| — | Footer | `Footer` | gradient | socials + newsletter |

Assembly lives in `src/app/page.tsx`. `Background` renders once, behind `<main>` (`z-10`).
