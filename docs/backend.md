# Backend Architecture (.NET)

## Pattern

* Clean Architecture

Layers:

* API
* Application
* Domain
* Infrastructure

## API Modules

/grants
/applications
/organizations
/analytics

## Services

GrantService
EligibilityService
ApplicationService
AnalyticsService

## Integrations

* IRS datasets
* open grant APIs

## Security

* JWT auth
* RBAC roles:

  * admin
  * reviewer
  * applicant

## Performance

* caching for search
* indexed Mongo queries
