# Animation system

## Rules
Use the right technique for the component; never activate effects just to reach a number. Animations must not block
interaction, must be short, pause off-screen (once looping effects exist), and respect `prefers-reduced-motion`
(global CSS rule collapses durations; JS-driven effects check `prefersReducedMotion()`).

## Implemented in Milestone 1
- **Theme transition**: 450 ms colour crossfade via a temporary `.theme-transition` class on `<html>` (removed after 520 ms).
- **Luminous ring**: DOM ring that expands from the clicked control (0.72 s), removed on `animationend` with a timer safety net.
  Closest catalogue match: #43 Ripple (adapted).
- **Sun/moon morph** (CSS, driven by `data-appearance`): related to #51 Morphing.
- **Press and hover feedback**: button scale on press, selector card lift (motion-safe only).

## Catalogue status (60 techniques) - all others: planned, not started
Typography 1-10, Scroll 11-20, Media 21-28, 3D 29-36, Particles 37-44, Interactive UI 45-52, Page transitions and
micro-interactions 53-60 (see the master spec for names). Planned first uses: reveal (#11/#17) for sections, counters (#9)
only where real figures exist, magnetic button (#45) on the primary CTA, 3D hero (#29/#30/#34) with static fallback,
Living Emblem loader (#56), success checkmark (#58) for the appointment request.

## Performance guardrails
Prefer CSS; load Motion/Three only where used; cap particles by device tier; `frameloop="demand"` and pause off-screen.


## Implemented in the full build
Used (technique number from the catalogue): #2 word reveal and #6 blur-to-focus (hero headline, loader wordmark, innovation panel),
#10 highlight sweep (philosophy), #11/#13/#14/#15 fade-up / slide / scale reveals (`Reveal`), #17 staggered reveals (delays),
#19 sticky storytelling (journey, specialties), #20 scroll progress (articles), #24 hover zoom (cards, gallery),
#29 floating 3D object, #30 interactive sculpture with pointer response, #34 animated particles (hero), #37 ambient particles/orbs (`.orb`),
#41 ambient light orbs, #47 animated border (CSS, defined), #49 animated accordion, #50 tab indicator (portal), #53 page fade (`template.tsx`),
#56 loading sequence (Living Emblem), #58 success checkmark (appointment), #59 notification slide-in (toasts).
Not used on purpose: the rest (e.g. cursor follower, magnetic buttons, liquid hover), to keep motion restrained.
Rules: all motion respects `prefers-reduced-motion`; 3D pauses off-screen; no animation blocks interaction.
