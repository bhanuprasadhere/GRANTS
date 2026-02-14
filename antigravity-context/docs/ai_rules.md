# AI Implementation Rules (MANDATORY)

## 1. Product Direction

* This is NOT a generic dashboard.
* This is a **grant discovery + management platform**.
* Focus = data clarity, decision support, workflow, compliance.

## 2. Tech Stack (non-negotiable)

Frontend:

* React
* TypeScript
* Tailwind
* shadcn UI structure

Backend:

* .NET (latest LTS)
* Clean architecture
* REST APIs

Database:

* MongoDB (primary)
* Redis optional for caching

## 3. UI Rules

* No generic AI templates.
* Avoid:

  * heavy purple gradients
  * empty whitespace-driven layouts
  * dribbble-style fluff UI
* Prefer:

  * dense, functional UI
  * data-first design
  * enterprise feel
  * minimal gradients
  * neutral palette + sharp accent colors

## 4. Component Rules

* All reusable components go into `/components/ui`
* Strict separation:

  * UI → /components/ui
  * Domain → /features/*
  * Layout → /layouts/*
* shadcn structure mandatory

## 5. Data Rules

* UI must always be powered by:

  * real schema
  * typed models
* No placeholder lorem dashboards

## 6. Architecture Rules

* Backend owns:

  * validation
  * business logic
* Frontend owns:

  * rendering
  * interaction
  * UX

## 7. Grant Domain Expectations

App must support:

* grant search
* eligibility scoring
* document tracking
* application pipeline
* reporting

## 8. Code Quality

* no inlineilike AI code
* no inline business logic in UI
* strict typing required
* services layer mandatory

## 9. Performance

* pagination required
* lazy load dashboards
* API response < 500ms

## 10. Non-goals

* Not a CMS
* Not a template marketplace
* Not a marketing website

## Engineering Standards (MANDATORY)

### Scalability

* System must support horizontal scaling.
* Stateless APIs only.
* No business logic tied to UI state.
* All heavy operations must be async-ready.

### Maintainability

* Feature-based folder structure required.
* No monolithic service classes.
* Each domain module must be isolated.
* Clear naming over clever naming.

### Code Quality

* SOLID principles mandatory.
* DRY enforced.
* No duplicated business logic.
* DTOs required between layers.
* Strict TypeScript typing — no `any`.

### Architecture Discipline

* Controllers must be thin.
* Services contain business logic.
* Repositories contain data access only.
* No cross-layer leakage.

### Testing

Required:

* unit tests for services
* API contract tests
* eligibility logic tests

### Documentation

Every module must include:

* purpose
* inputs
* outputs
* dependencies

### Review Rules

Code rejected if:

* violates SOLID
* mixes UI & logic
* hardcodes data
* lacks typing
