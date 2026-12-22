# Testing checklist

Environment: Linux container, Node 22, no GUI browser (download blocked). Nothing visual, no real device, no WebGL.

## Verified
| Check | Result |
|-------|--------|
| `tsc --noEmit` | Pass |
| `next build` (Next 16.5.3) | Pass: 36 static pages (14 page types, 6 services, 8 doctors, 6 articles, legal, 404) |
| Vitest: 6 files, 56 tests | 56 / 56 pass (includes photo-slot rendering and fallback, which caught and fixed a real bug) |
| Contrast: 12 combinations x 19 pairs = 228 checks | 0 failures (tightest 4.88:1) |
| Theme runtime (no-flash script, persistence, system detection, reduced motion) in jsdom | Pass |
| Search index, analytics sanitising, appointment validation, content integrity | Pass |
| Appointment flow, six steps, via the real component in jsdom: validation errors, doctor/service matching, "not sent" confirmation, contact details not echoed | Pass |
| Enquiry form validation and not-sent state | Pass |
| FAQ assistant: refuses health questions (chest pain, dose, diagnose, fever), answers site questions | Pass |
| Accordion aria-expanded / region behaviour | Pass |
| Link crawl of the running production server from `/`: 32 pages, every internal link returned 200; unknown route returned 404 | Pass |
| Homepage HTML contains all approved copy, 17 `<h2>` sections, hero `<h1>`, loader markup defaulting to hidden | Pass |
| Three.js/R3F code is a separate lazy chunk (~982 KB raw / ~263 KB gzip) absent from every page's initial HTML | Pass |
| Total emitted JS across all chunks | ~1.7 MB raw / ~480 KB gzip (includes the lazy 3D chunk; not a per-page figure) |
| WhatsApp number not present in source; no secrets | Pass |

| Production server: 35 URLs crawled, all 200; `robots.txt`, 33-URL `sitemap.xml`, security headers present; directory pages ship full content in server HTML | Pass |
| Image-licence guard: passes with no photos; fails on missing file, missing fields, Yandex source, uncredited file | Pass |

## NOT verified (needs a browser, device or user)
- [ ] Responsive layout at 360/375/390/430/768/1024/1440/1920 (`e2e/` written, not run)
- [ ] The 3D hero actually rendering; its fallback behaviour; low-power detection
- [ ] Loader sequence, mega menu, drawer, lightbox, command palette, theme ring: look and feel
- [ ] Visual quality of all 12 combinations on every section
- [ ] Hydration warnings or console errors in a browser
- [ ] Keyboard-only and screen-reader passes; focus order in dialogs
- [ ] Lighthouse / LCP / INP / CLS
- [ ] Vercel deployment

## Run locally
```
npm install && npm run typecheck && npm test && npm run build
npx playwright install chromium && npm run test:e2e
```
