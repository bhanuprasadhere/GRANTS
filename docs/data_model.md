# Data Models

## Grant

* id
* title
* fundingAmount
* sector
* location
* eligibilityCriteria
* deadline
* source

## Organization

* id
* type
* size
* country
* revenue
* pastGrants

## Application

* id
* grantId
* orgId
* stage
* documents
* score
* submissionDate

## Analytics

* successRate
* fundingReceived
* opportunityScore
