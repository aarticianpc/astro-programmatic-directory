# Deployment Guide

Cloudflare Pages with auto-deploy from GitHub.

## Step 1: Push to GitHub

```bash
git init
git add -A
git commit -m "Initial commit: Astro programmatic directory demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/astro-programmatic-directory.git
git push -u origin main
```

## Step 2: Connect to Cloudflare Pages

1. Visit https://dash.cloudflare.com
2. Workers and Pages, then Create, then Pages, then Connect to Git.
3. Select the `astro-programmatic-directory` repository.
4. Configure build:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: leave empty
   - Environment variables: `NODE_VERSION=20`
5. Save and Deploy.

First deploy: 2-3 minutes. Future pushes to `main` auto-deploy.

## Step 3: Update site URL

After first deploy, edit `astro.config.mjs`:

```js
site: 'https://YOUR-SUBDOMAIN.pages.dev',
```

Commit and push to redeploy. This corrects sitemap, JSON-LD, and canonical URLs.

## Step 4: Verify the build-time validation works

These changes should each cause the build to fail loudly with a clear error path:

1. Open `src/data/states.json`, change a `region` to `"Northwest"`. Build fails: not in enum.
2. In `src/data/parks.json`, change a `stateCode` to `"ZZ"`. Build fails: cross-reference assertion in `data.ts`.
3. In `src/data/parks.json`, set a `geo.lat` to `200`. Build fails: out of range.

This is the proof that bad data cannot reach production.

## Step 5: Lighthouse CI

The GitHub Action (`.github/workflows/lighthouse.yml`) runs Lighthouse on every push and PR. Build fails if any category drops below 95.

For permanent storage of Lighthouse results, install the Lighthouse CI GitHub App and set `LHCI_GITHUB_APP_TOKEN` in repo secrets.
