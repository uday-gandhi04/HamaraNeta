# HamaraNeta — AI Development Rules

## 1. Core Principle

Evidence before opinion.

Never invent political facts, statistics, projects, election results, funds, achievements or failures.

---

## 2. Data Rules

Never fabricate missing data.

If a value is unavailable, use:
- null
- —
- Not available
- Not enough data

Do NOT use zero unless the underlying source explicitly establishes zero.

---

## 3. Sources

Important factual data should have a source.

Prefer:
1. Official government sources
2. Election Commission records
3. State legislative records
4. Parliament records
5. PRS or established research organisations
6. Reputable secondary sources

Never silently convert an unsourced claim into verified data.

---

## 4. Scores

Never hardcode politician scores into production UI.

Scores must originate from the scoring service.

Missing data must not automatically become zero.

Do not expose an overall score when the available evidence is insufficient.

Every scoring methodology change should have a methodology version.

---

## 5. Frontend

Use React and existing project dependencies.

Do not introduce a new UI framework without a clear reason.

Use the existing CSS architecture unless there is a strong reason to change it.

Do not replace working components unnecessarily.

---

## 6. Backend

Use Express routes for API access.

Use Mongoose models for MongoDB access.

Keep scoring logic inside server/services.

Do not place database credentials in frontend code.

---

## 7. Error Handling

API errors should return appropriate HTTP status codes.

Frontend should display useful failure states.

Never silently swallow important API or database errors.

Do not expose secrets in errors.

---

## 8. AI Behaviour

Before modifying code:
- Inspect the existing implementation.
- Reuse existing architecture.
- Avoid hallucinating files or functions.
- Do not assume a model or route exists without checking.
- Prefer small, testable changes.

When uncertain about political data, say that it needs verification.

---

## 9. Dependencies

Prefer existing dependencies.

Current important dependencies:
- React
- Vite
- Express
- Mongoose
- Lucide React

Avoid adding packages for functionality that can reasonably be implemented with existing tools.

---

## 10. Design

Maintain the minimalist editorial visual language.

Avoid:
- excessive gradients
- unnecessary shadows
- dashboard-like clutter
- excessive colors
- gamification
- political-party propaganda aesthetics