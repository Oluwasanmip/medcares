# MedCares Hospital

A responsive Next.js hospital website and interactive patient-portal portfolio concept.

## Run locally

```sh
npm ci
npm run dev
```

Open the URL printed by Next.js. The portal is at `/portal`.

## Verify

```sh
npm run typecheck
npm test
npm run build
```

The browser workflow check is `node scripts/portal-check.mjs` when the development server is running on port 3011 and Playwright Chromium is installed.

## Deploy

See [docs/VERCEL_DEPLOYMENT.md](docs/VERCEL_DEPLOYMENT.md) for Vercel deployment steps and free-plan restrictions.

## Content and scope

The hospital and clinician profiles are fictional. Stock photography does not depict the named clinicians or facilities. Portal changes are stored in the current browser tab for demonstration purposes. No real patient accounts, bookings, messages or payments are connected. Do not enter patient information.

See [docs/PATIENT_PORTAL.md](docs/PATIENT_PORTAL.md) for portal workflows, [docs/ASSET_CREDITS.md](docs/ASSET_CREDITS.md) for photography sources and [docs/DESIGN_REFERENCES.md](docs/DESIGN_REFERENCES.md) for design references.

