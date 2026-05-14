# Astro Programmatic Directory (Demo)

A production-quality demo of programmatic page generation in Astro. Every state and park page is generated at build time from a single Zod-validated JSON dataset. The build fails on any malformed data, missing field, or broken cross-reference.

## What this demo proves

- **Astro 5 + TypeScript** in strict mode (`noUncheckedIndexedAccess`, `verbatimModuleSyntax`).
- **Programmatic page generation** via `getStaticPaths` from typed JSON: 50 state pages and 30+ park pages from two data files.
- **Zod validation at module load** for both `states.json` and `parks.json`. The build aborts on the first malformed entry.
- **Cross-reference integrity:** every `park.stateCode` is checked against the state set at module load. Orphaned parks fail the build.
- **JSON-LD** generated from the same data object the page renders from. State pages emit `AdministrativeArea`; park pages emit `Place` with `GeoCoordinates`.
- **Sitemap** generated at build time (`@astrojs/sitemap`).
- **Lighthouse CI** in GitHub Actions: build fails if any page drops below 95 on performance, accessibility, best practices, or SEO.
- **Cloudflare Pages** ready (`npm run build`, output `dist/`).

## Architecture

```
src/
  data/
    states.json          # 50 US states
    parks.json           # 30 national parks (extendable)
  lib/
    schema.ts            # Zod schemas: StateSchema, ParkSchema
    data.ts              # Loaders + cross-reference assertion
  components/
    JsonLd.astro
    StateCard.astro
    ParkCard.astro
    Breadcrumb.astro
  layouts/
    BaseLayout.astro
  pages/
    index.astro                # Lists all 50 states
    about.astro
    [state].astro              # /[state-slug]   — one per state
    [state]/[park].astro       # /[state-slug]/[park-slug] — one per park
```

## Validation philosophy

The build is the cheapest place to catch bad data. There are no runtime fallbacks; if anything is malformed, the build fails with a Zod issue path that points to the offending field.

Three layers:

1. **Per-entry shape:** `StateSchema` and `ParkSchema` validate every record (types, ranges, slugs, regex on state codes).
2. **File-level shape:** `StatesFileSchema` and `ParksFileSchema` enforce that the JSON files are non-empty arrays.
3. **Cross-references:** at module load, `data.ts` checks that every `park.stateCode` exists in the state set. Orphaned parks throw immediately.

This means:

- Malformed JSON: build fails.
- Missing required field: build fails with field path.
- Invalid slug, code, or range: build fails with the regex/range error.
- Park pointing at a non-existent state: build fails.

There is no possible path where a page renders with bad or missing structured data, because both the page and the JSON-LD read from the same validated source.

## Local development

```bash
npm install
npm run dev         # localhost:4321
npm run build       # Astro check + static build to dist/
npm run preview     # serve dist/
npm run lhci        # Lighthouse CI locally
```

## Deploy

See `DEPLOY.md` for full Cloudflare Pages instructions.
