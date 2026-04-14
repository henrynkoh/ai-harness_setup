# Seattle Startup Harness Bootcamp

This project is a dedicated Next.js app for delivering a one-week, hands-on
curriculum:

**"From Empty Project to Production-Ready CI/CD in One Week"**

It is designed for a small selected cohort of startups in the greater Seattle
area and turns your program plan into an executable facilitator guide.

## Status Check

Current implementation is complete and working:

- New Next.js project created in `harness-seattle-curriculum`
- Curriculum page implemented in `app/page.tsx`
- Metadata updated in `app/layout.tsx`
- Turbopack root configured in `next.config.ts`
- Verified with `npm run lint` and `npm run build`

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Documentation Pack

This repo includes:

- `QUICKSTART.md` - 10-minute launch steps
- `MANUAL.md` - facilitator and operations manual
- `TUTORIAL.md` - step-by-step setup tutorial
- `MARKETING_ASSETS.md` - ad copy and campaign templates

## Build and Validate

```bash
npm run lint
npm run build
```

## Suggested Next Actions

- Customize dates, venue, and sponsor names in `app/page.tsx`
- Translate content for bilingual EN/KR participant materials
- Add registration form route and lead capture integration
