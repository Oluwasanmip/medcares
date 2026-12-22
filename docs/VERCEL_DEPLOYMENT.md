# Deploy MedCares on Vercel

## Free-plan scope

Vercel Hobby is free for personal, non-commercial projects. A portfolio preview of this fictional hospital is an appropriate use only if it remains personal and non-commercial. A hospital or client business deployment needs a plan and arrangement suitable for commercial use. Check the current [Hobby plan](https://vercel.com/docs/plans/hobby) and [Vercel terms](https://vercel.com/legal/terms).

## Deploy from GitHub

1. Extract the ZIP. Open the inner `medcares` directory containing `package.json`.
2. Install Node.js 22 or newer and run `npm ci`, followed by `npm run build`.
3. Create an empty repository in your GitHub account. From the extracted project directory, run the commands below, replacing the repository URL with yours.

```sh
git init
git add .
git commit -m "Initial MedCares portfolio release"
git branch -M main
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
git push -u origin main
```

4. Visit [Vercel New Project](https://vercel.com/new/import), connect GitHub and import the repository.
5. Select the personal Hobby plan if the project qualifies. Choose **Next.js** as the framework. Use the repository root when `package.json` is at the root.
6. Leave the install and build settings at their defaults. The build script runs the image-credit check and `next build`. No environment variables are required for the fictional preview.
7. Select **Deploy**. Vercel will display the deployment URL. Open it and check `/portal`, `/portal/results`, `/services` and `/appointment`.

If you import a repository containing this project in a subdirectory, set Root Directory to that directory. For a custom canonical address, optionally set `NEXT_PUBLIC_SITE_URL` to the full site URL and redeploy.

## Local development

```sh
npm ci
npm run dev
```

Open the URL printed in the terminal. To verify locally, run `npm run typecheck`, `npm test` and `npm run build`.

## What the preview contains

The portal uses fictional data in browser session storage. Local sample files last until reload. No real hospital accounts, clinical systems, booking service or payment processor are connected. Do not enter patient data. Before a real hospital launch, replace fictional content with approved information and arrange the hospital's actual patient-service integrations and professional review.

Vercel Hobby has usage limits. The current limits are documented on the plan page linked above.

