# Project progress

**Current state:** Milestone 1 (foundation) complete; Phases A to F of the full build implemented in code and
verified at build/unit-test/HTTP level. **Nothing has been seen in a real browser** (see TESTING_CHECKLIST.md).
Not pushed to GitHub, not deployed (as instructed).

## Phase status
| Phase | Scope | Status |
|-------|-------|--------|
| A | Header + 2 mega menus, mobile drawer, Living Emblem loader, CSS page transitions, footer, toasts, command palette, floating mobile CTA | Implemented |
| B | All 16 homepage sections (1 and 16 are the shared header/footer), 3D hero with fallback | Implemented; 3D never rendered here |
| C | About, services directory + template, doctors directory + template, appointment request | Implemented |
| D | Insights + article template, FAQ + guided assistant, search, palette, portal demo | Implemented |
| E | Insurance/HMO, contact, privacy, terms, accessibility, 404 | Implemented |
| F | Cross-page integration, build, tests, link crawl | Partly done: build, unit/component tests and link crawl verified; browser, a11y and performance checks outstanding |

## Production hardening added
Security headers, `robots.txt` and `sitemap.xml` (site is `noindex` until `NEXT_PUBLIC_ALLOW_INDEXING=true`), `metadataBase`/Open Graph,
favicon, `error.tsx`, build-time image-licence guard, server-rendered directory pages (full content in HTML), photo slots with illustration fallback.

## Known gaps (honest list)
- **No photography yet.** This environment cannot reach Yandex or any photo host, and image-search results have no licence. 13 photo slots are ready (see ASSET_CREDITS.md). All imagery is original SVG
  illustration built from theme tokens, labelled as illustrative. Licensed photos can replace `Portrait`, `FacilityArt`
  and `AbstractArt` later; log each in ASSET_CREDITS.md.
- 3D hero, loader choreography, mega menu, drawer, lightbox, theme ring: written but never viewed.
- Responsive layout at the 8 target widths: Playwright suite exists (`e2e/`), not run.
- Lighthouse / Core Web Vitals: not measured. Screen-reader testing: not done.
- PROJECT_MASTER_SPEC.md is still a requirements register, not the verbatim spec.
- Doctor comparison and recently-viewed UI on the homepage were not built (recent items appear in the portal only).
- Motion library not installed: CSS/IntersectionObserver covers all current needs.
- Several of the 60 animation techniques are intentionally unused (see ANIMATION_SYSTEM.md).

## Next
1. Run `npm run test:e2e` locally and fix whatever fails. 2. Review all 12 moods on the homepage visually. 3. Replace
illustrations with licensed photos where it helps. 4. Lighthouse + keyboard/screen-reader pass. 5. Push and deploy.
