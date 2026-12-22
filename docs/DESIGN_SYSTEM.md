# Design system

## Moods (each with a designed light and dark appearance)
| Mood | Atmosphere | Light | Dark |
|------|-----------|-------|------|
| Midnight Calm | Signature: composed, premium | ivory + muted teal | deep navy + luminous teal |
| Soothe | Quiet, restorative | sage + moss | forest night + mint |
| Warm | Hospitable, boutique | champagne + bronze | espresso + gold |
| Focus | Precise, task-led | cool slate + clinical blue | graphite + periwinkle |
| Serenity | Gentle, contemplative | lavender + violet | indigo + soft lilac |
| Vitality | Energetic, human | blush + coral | plum-black + coral |

Dark palettes use their own surface ladder (bg < bgAlt < surface < raised), lighter accents with dark on-accent text,
and mood-tinted shadows; they are not inversions. Exact values live only in `src/lib/theme/tokens.ts`.

## Tokens (CSS variables)
`--bg --bg-alt --surface --surface-raised --border --border-strong --text --text-muted --accent --accent-hover
--accent-contrast --accent-text --accent-soft --focus --danger --glow --shadow --grad-from/via/to`.
Tailwind names: `bg-bg bg-bg-alt bg-surface bg-surface-raised border-line border-line-strong text-fg text-muted
bg-accent text-on-accent text-accent-text bg-accent-soft text-danger`.

## Contrast rules (WCAG 2.2 AA)
Text pairs >= 4.5:1; focus ring and control borders >= 3:1. 19 pairs x 12 combinations = 228 checks, enforced by
`tests/contrast.test.ts` and shown on `/design-system#contrast`. Decorative `--border` hairlines are exempt; any
border that identifies a control must use `--border-strong`. Use `--accent-text` (not `--accent`) for accent-coloured text.

## Typography
DM Serif Display for display/headings, Manrope (variable) for UI/body. Fluid scale: `.t-display .t-hero .t-h1 .t-h2
.t-h3 .t-lead .t-body .t-caption .t-eyebrow .t-button .t-nav .t-label`. Body 16px / 1.65.

## Components
Button (primary/secondary/ghost, md/lg, >= 44px target), Card (flat/raised/glass), Field (label, hint, error, ARIA),
Mood selector, Appearance toggle + segmented control, Theme menu, WhatsApp CTA (hide or demo fallback).
Surfaces: `.shadow-soft`, `.shadow-lift`, `.glass` (use sparingly), `.atmosphere` (mood gradient + glow).

## Rules
Never hardcode colours in components. Use glass only on floating/overlay surfaces. Every interactive element has a visible
focus state. Motion respects `prefers-reduced-motion`. Label all fictional content as demonstration content.


## Immersive sections
Wrap a section in `.scope-dark` plus `bg-bg` to render it in the current mood's dark palette regardless of appearance.
Used by the hero, innovation, experiences, final CTA and footer; the header uses it while transparent over the hero.
Utilities added: `.atmosphere`, `.orb`, `.glass`, `.reveal*`, `.blur-in`, `.sweep`, `.skeleton`, `.page-enter`.
