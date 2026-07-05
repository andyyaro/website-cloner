# Deformo — Behavior Bible

## Header (scroll-triggered)
- **Trigger:** `window.scrollY > 60`.
- **State A (top):** transparent bar, white logo/text, translucent `white/10` nav pills.
- **State B (scrolled):** frosted `white/70` + `backdrop-blur-xl` rounded bar, ink-colored logo/text, ghost pills.
- **Transition:** `all 0.5s`. Implemented in `Header.tsx` via a scroll listener + `useState`.

## Background (continuous)
- Fixed animated mesh gradient, `meshDrift` keyframes, 34s ease-in-out alternate. Grain overlay via inline SVG `feTurbulence`, `mix-blend-mode: overlay`. Both disabled under `prefers-reduced-motion`.

## Scroll-reveal (most sections)
- Elements fade up (`opacity 0→1`, `translateY(28px)→0`) when 15% enters viewport, `rootMargin: -10%`. IntersectionObserver in `Reveal.tsx`; staggered via `delay` prop (stat cards, process steps, buttons).

## Services accordion (01) — CLICK-DRIVEN
- Click a service title → it expands (title ink, description shown to the right), others collapse to title + `+` icon with dividers. Active service's image cross-fades in the left square (`opacity 0.5s`). Default open: **Website Design**. All four images are pre-stacked; opacity selects the active one.

## FAQ accordion (09) — CLICK-DRIVEN
- Click a question → answer expands (`grid-rows 0fr→1fr`, 0.5s), `+` rotates 45° to ×. Single-open; first item open by default.

## Hover states
- Buttons/links: arrow icon translates `+4px` on hover; pill/card backgrounds lighten (`white/10→/20`, `white/80→white`). Blog card image scales `1.03`.

## Notes / fidelity trade-offs
- Original hero/section gradients are a single **animated WebGL canvas**; the clone reconstructs it as an animated CSS mesh (per-frame color exactness not attempted — the original itself varies by animation phase).
- Original per-word color reveals on big serif statements are approximated with block fade-up reveals.
