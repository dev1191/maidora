# Design: Maidora Website

The locked system for the public Maidora website. Every Hallmark run reads this first and website pages share it.

## System

- Genre: editorial
- Shape of the first page: Ruled Editorial Catalogue (Stage hero)
- Theme: Ink (deal 3/3, seed `on-demand-scheduled-home-cleaning-a9e8·259f760d·2026-11-30·r0`)
- Axes: light/grotesk-sans/dynamic-primary · posture: restrained

## Tokens

`resources/css/tokens.css` + dynamic `:root` overrides (`--primary`, `--secondary`, `--radius`) from `AppearanceSettings`:

- Paper: `oklch(99.5% 0.003 100)` (light), `oklch(97% 0.004 100)` (paper-2)
- Ink: `oklch(16% 0 0)` (ink), `oklch(28% 0 0)` (ink-2), `oklch(44% 0 0)` (muted)
- Rules: `oklch(89% 0.004 100)` (`--color-rule`), `1px` hairline
- Accent: `var(--primary)` (dynamic from AppearanceSettings, fallback `oklch(50% 0.095 188)`)
- Fonts: `Epilogue` (display 700, body 400/600), `IBM Plex Mono` (tabular figures only)
- Radius: `var(--radius, 12px)` on frames/containers, `10px` on controls, `999px` on state pills

## Controls

- Primary: solid `--primary` fill with `--primary-foreground` text, 10px radius, 44px height
- Secondary: 1px `--border` outline on `--secondary` / `--color-paper-2`, same radius and height

## Motion

- Character: still (`transform` and `opacity` only on micro-states; instant `:focus-visible`; `prefers-reduced-motion: reduce` respected)

## Exports

- `resources/css/tokens.css`
- `resources/css/website.css`
