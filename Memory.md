# HamaraNeta — Project Memory

## Current Project State

HamaraNeta is being built as an evidence-first civic accountability platform for Indian politicians and constituencies.

The initial pilot is Shegaon / Buldhana, Maharashtra.

---

## Current Representatives

### Sanjay Kute
- MLA
- Jalgaon (Jamod) Assembly constituency
- BJP
- Slug: sanjay-kute

Current seeded legislative metrics:
- Attendance: 82.6%
- Questions asked: 13
- Source: PRS Legislative Research
- Metrics are marked verified in the seed data

### Prataprao Jadhav
- MP
- Buldhana Lok Sabha constituency
- Shiv Sena
- Slug: prataprao-jadhav

Current seeded legislative metrics:
- Attendance: 71%
- Questions asked: 473
- Debates: 48
- Source: PRS Legislative Research

---

## Important Decisions

### Product name
HamaraNeta

### Visual style
Minimalist editorial design inspired by the visual restraint of Only What's Needed.

### Stack
MERN:
- MongoDB
- Express
- React
- Node.js

Frontend uses plain CSS rather than Tailwind.

---

## Scoring Philosophy

The report card uses five categories:

1. Legislative
2. Development
3. Public Money
4. Representation
5. Transparency

Scores are out of 10.

Missing data must NOT be treated as zero.

An overall score should not be displayed until enough independent categories contain verified data.

Current V0.1 threshold:
3 of 5 categories.

The scoring methodology is provisional and will be improved before production.

---

## Evidence Philosophy

HamaraNeta should always distinguish:
- what the data proves
- what is inferred
- what is unavailable

Every important metric should have an evidence source.

Political claims must not be presented as established facts without supporting evidence.

---

## Current Architecture

MongoDB
↓
Express API
↓
React frontend

Politician detail pages are now database-backed.

Home and constituency pages still contain prototype/mock data and need to be migrated.

---

## Current Known Data Limitation

The database seed currently contains only a 2019 completed term for Sanjay Kute and Prataprao Jadhav.

Historical/current terms have not yet been fully imported.

Do not fabricate missing terms.

---

## Current Development Priority

1. Fix/stabilize scoring engine
2. Make category scores display correctly
3. Prevent premature overall scores
4. Finish constituency database integration
5. Remove remaining mock data
6. Build real data ingestion
7. Expand scoring methodology
8. Add historical data
9. Expand beyond pilot constituency

---

## Development Behaviour

When continuing development:
- Inspect existing files first.
- Do not invent existing APIs or models.
- Prefer small changes.
- Keep evidence traceable.
- Do not hardcode political performance scores.
- Do not treat missing information as poor performance.
- Do not introduce unnecessary dependencies.