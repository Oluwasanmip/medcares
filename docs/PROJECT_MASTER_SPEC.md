# MedCares - Master Specification (requirements register)

> **ACTION NEEDED - this file is not yet the verbatim specification.**
> The original "Grand Master Build Prompt" was pasted into chat rather than saved as a file, so it was not available on
> disk to copy. Replace everything below this notice with the original text (one copy-paste) so the complete,
> authoritative spec lives in the repository. Until then, this register captures every approved requirement so nothing
> is silently dropped. Where the two differ, **the original wins**.

## Identity
- Brand **MedCares**, tagline **Healthcare, Elevated.** Premium private healthcare, international standard, Nigerian market.
- **Fictional portfolio demonstration.** No real doctors, credentials, accreditation, reviews, HMO partners, addresses,
  phone numbers, emergency services or appointment availability. Label all fictional content. Never claim a real
  booking exists. Collect no real patient/medical data.

## Hard constraints
- Zero budget. Vercel Hobby (free), free `*.vercel.app` domain, free/open-source libraries, licensed free images.
- No paid APIs/DB/auth/analytics/templates/fonts. Local TS/JSON data. Browser storage only for non-sensitive preferences.
- Hobby is non-commercial: do not present it as production infrastructure for a real provider.
- Booking = simulated request or WhatsApp handoff only.

## Visual direction
- Hybrid luxury light + immersive dark. Fonts: DM Serif Display (display) + Manrope (UI/body).
- **Theme architecture (latest approved): six moods x light/dark = 12 combinations** - Midnight Calm, Soothe, Warm,
  Focus, Serenity, Vitality. Distinct atmospheres, not accent swaps. Dark is designed, not inverted.
  (Supersedes the earlier five-accent-theme list.)
- Animated theme transition (luminous ring), persistent preferences, system detection, reduced-motion support.

## Pages (14)
Home, About, Services, Service detail, Find a Doctor, Doctor profile, Appointment request, Patient portal (demo),
Insights, Article, Insurance/HMO, Contact, FAQ, 404.

## Homepage (16 sections, in order)
1 Premium navigation - 2 Immersive 3D hero (headline/CTA render first; static fallback) - 3 Trust strip (no invented
stats) - 4 Specialty discovery - 5 Brand philosophy - 6 Featured professionals (demo) - 7 Immersive innovation (dark) -
8 Patient journey - 9 Appointment request flow - 10 Facilities gallery - 11 Patient experiences (labelled fictional) -
12 Insurance/HMO (no invented partners) - 13 Health insights - 14 Location/contact (verified or labelled demo) -
15 Final CTA - 16 Premium footer.

## Systems
- **Loader**: "Living Emblem" - short, no fake percentages, CSS/SVG fallback, reduced-motion safe, once per session.
  Three separate loading systems: initial loader, page transitions, content skeletons (never stacked).
- **Animation**: 60-technique catalogue (typography 10, scroll 10, media 8, 3D 8, particles 8, interactive UI 8,
  transitions/micro 8). Use appropriately, never all at once. See ANIMATION_SYSTEM.md.
- **Features**: doctor finder/compare/saved, global search + Ctrl/Cmd+K palette, appointment stepper with calendar,
  demo portal, article tools, contact/FAQ assistant (never diagnoses), analytics-ready typed events (no PII/health data).

## Technical
Next.js + React + TypeScript + Tailwind + Motion + Three/R3F/Drei + Lucide; GitHub; Vercel Hobby. Server components by
default. Minimal dependencies, each justified. Keep dev workflow light (8 GB Windows laptop).

## Quality bars
Responsive at 360/375/390/430/768/1024/1440/1920 with no overflow; WCAG 2.2 AA; strong Core Web Vitals (measured, never
claimed); image licences logged; no fake functionality; every button works; tests before moving on.

## Working rules (selected)
Inspect before modifying; no duplicate theme/animation systems; no unverified "done"; keep progress and architecture
docs current; polished and working beats numerous and unfinished.

## Milestone plan
1 Foundation + theme system (this) - 2 Shell: nav, footer, page transitions, loader - 3 Hero + 3D - 4 Homepage sections -
5 Other pages - 6 Functionality - 7 Animation refinement - 8 QA - 9 Deployment.
