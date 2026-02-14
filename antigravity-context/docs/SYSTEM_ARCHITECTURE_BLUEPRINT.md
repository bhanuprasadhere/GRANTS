# System Architecture Blueprint — Grant Intelligence Platform

## 1. Architecture Style

* Modular monolith (initial)
* Evolvable to microservices

Why:

* faster delivery
* easier governance
* fewer distributed failures

---

## 2. High-Level System

Frontend:

* React + TypeScript
* Tailwind + shadcn
* React Query

Backend:

* .NET Web API
* Clean architecture

Data:

* MongoDB (primary)
* Redis (cache)
* Blob storage (documents)

Integrations:

* IRS datasets
* public grant APIs
* internal CSV imports

---

## 3. Logical Layers

### Frontend Layer

* Pages
* Feature modules
* UI components
* State (query cache)

### API Layer

* Controllers
* Auth middleware
* DTO mapping

### Application Layer

* Services
* Business rules
* orchestration

### Domain Layer

* Entities
* Aggregates
* Policies

### Infrastructure Layer

* Mongo repositories
* API clients
* caching

---

## 4. Core Services

GrantService

* search
* ingest
* indexing

EligibilityService

* org scoring
* rule engine

ApplicationService

* pipeline
* lifecycle tracking

DocumentService

* upload
* compliance storage

AnalyticsService

* trends
* reports

---

## 5. Deployment Model

Phase 1:

* single backend
* single DB

Phase 2:

* split analytics service
* queue ingestion jobs

---

## 6. Observability

Required:

* request tracing
* query logging
* failure alerts
* API latency monitoring

Tools:

* OpenTelemetry
* App Insights

## Scalability & Engineering Standards

### Scalability Strategy

Phase 1:

* modular monolith
* Mongo indexing
* Redis caching

Phase 2:

* split analytics service
* async ingestion pipelines
* background workers

Phase 3:

* microservice extraction:

  * eligibility engine
  * analytics
  * ingestion

---

### Performance Design

* pagination required
* lazy loading dashboards
* server-side filtering
* query indexing mandatory

---

### Codebase Longevity

Design goals:

* readable in 3 years
* replaceable components
* minimal tight coupling

Enforcement:

* SOLID
* Clean Architecture
* dependency inversion
* contract-first APIs

---

### Maintainability Guardrails

Disallowed:

* massive controllers
* shared god services
* direct DB calls from UI

Required:

* domain boundaries
* module ownership
* independent deployability readiness
