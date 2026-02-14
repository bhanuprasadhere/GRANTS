# API Contract Specification

## Base

/api/v1

Auth:

* JWT required

---

## Grants

GET /grants
Query:

* sector
* location
* minFunding
* eligibilityScore

GET /grants/{id}

POST /grants/import

* CSV ingest

---

## Organizations

POST /organizations
GET /organizations/{id}
PUT /organizations/{id}

---

## Eligibility

POST /eligibility/evaluate

Body:
{
orgId,
grantId
}

Response:
{
score,
matchedCriteria,
riskFlags
}

---

## Applications

POST /applications
GET /applications/{id}
PUT /applications/{id}/stage

Stages:

* discovered
* reviewing
* drafting
* submitted
* approved
* rejected

---

## Documents

POST /documents/upload
GET /documents/{id}

---

## Analytics

GET /analytics/funding-trends
GET /analytics/org-performance
GET /analytics/grant-density

---

## Non-functional

* Response time < 500ms
* Pagination mandatory
* Filtering server-side only
