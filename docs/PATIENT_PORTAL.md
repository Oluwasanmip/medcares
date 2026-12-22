# Patient portal

Open /portal for the dashboard. The sidebar links to the appointment planner, clinician directory, care messages, care plan, visit records, results, prescriptions, documents, billing, insurance, locations, notifications, profile and preferences.

## Working sample workflows

- Create, change and cancel consultation requests.
- Search the fictional clinician directory and preselect a clinician for a request.
- Add messages, complete care tasks and mark activity as read.
- Review sample records and download text summaries.
- Add a local sample document, preview it and download it. Files exist in memory until reload.
- Simulate invoice payment and prescription refill requests.
- Edit the sample profile, coverage label and notification preferences.
- Open the interactive OpenStreetMap area map and adjust appearance.
- Reset the sample workspace from Preferences.

Structured fictional changes are saved in this browser tab's session storage. Do not enter real patient information. There is no connected hospital account, clinical record system, live appointment scheduler, payment processor or messaging service. The map shows a real geographic area and the hospital is fictional.

## Motion

The portal includes 40 named CSS effects in src/app/globals.css, covering navigation, cards, dialogs, controls, messages, charts and feedback. Reduced-motion preferences disable portal motion.

## Verification

Run npm run typecheck, npm test and npm run build. With the development server on port 3011, run node scripts/portal-check.mjs for browser checks across all portal routes and several sample workflows.
