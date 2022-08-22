# claimline

A **property & casualty insurance claims platform**: policies and coverages, first notice
of loss, claim **adjudication**, case **reserving**, payments, subrogation and **loss-ratio**
analytics. Node service on a narrow in-memory `Store` (tests run with no DB).

## Highlights
- **Adjudication** &mdash; per-occurrence deductible + limit waterfall shared across damage lines
- **Proration** &mdash; earned / unearned premium and pro-rata endorsements, by day
- **Reserving** &mdash; outstanding case reserve and total incurred (paid + reserve)
- **Loss analytics** &mdash; loss ratio, combined ratio, average severity, incurred by cause

## Run
```
npm install
node scripts/seed.js
npm test
```

## Screenshots

| Claims queue | Claim detail |
|--------------|--------------|
| ![claims](docs/screenshots/claims.png) | ![claim](docs/screenshots/claim.png) |

| Policy & premium | Adjudication worksheet |
|------------------|------------------------|
| ![policy](docs/screenshots/policy.png) | ![adjudicate](docs/screenshots/adjudicate.png) |

| Loss analytics |
|----------------|
| ![analytics](docs/screenshots/analytics.png) |
