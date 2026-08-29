# HamaraNeta — Architecture

## 1. Stack

### Frontend
- React
- Vite
- JavaScript
- Lucide React
- Plain CSS

### Backend
- Node.js
- Express
- Mongoose

### Database
- MongoDB Atlas

---

## 2. Application Flow

User
  ↓
React frontend
  ↓
Express REST API
  ↓
Mongoose
  ↓
MongoDB Atlas

The frontend should not directly access MongoDB.

---

## 3. Current Structure

client/
  src/
    App.jsx
    main.jsx
    styles.css
    data/
      mockData.js
    lib/
      api.js
    pages/
      Home.jsx
      Politician.jsx
      Constituency.jsx

server/
  models/
    Constituency.js
    Metric.js
    Politician.js
    Project.js
    Source.js
    Term.js

  routes/
    constituencies.js
    metrics.js
    politicians.js
    projects.js
    sources.js

  services/
    scoring.js

  seed.js
  src.js

---

## 4. Data Models

### Politician
Stores representative identity and basic profile information.

### Constituency
Stores constituency geography and relationships.

### Term
Connects a politician to a constituency for a specific election/term.

### Metric
Stores measurable performance data.

Metrics should contain:
- category
- metric name
- value
- benchmark
- source
- confidence
- verification status

### Project
Stores constituency development projects and evidence-supported political associations.

### Source
Stores the evidence behind facts.

---

## 5. API

Current endpoints:

GET /api/health

GET /api/politicians

GET /api/politicians/:slug

GET /api/constituencies

GET /api/constituencies/:slug

GET /api/metrics

GET /api/projects

GET /api/sources

---

## 6. Scoring

Scoring is performed server-side.

Raw metrics
  ↓
Verified metrics
  ↓
Category calculations
  ↓
Overall score

The frontend should never independently calculate the official report-card score.

---

## 7. Migration Strategy

Prototype/mock data is being gradually replaced with database-backed data.

Current state:
- Politician detail page: database-backed
- Home page: still partly mock-data-backed
- Constituency page: still mock-data-backed

Do not delete mockData.js until all dependent UI has been migrated.