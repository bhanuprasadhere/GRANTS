# Frontend Architecture

## Stack

* React
* TypeScript
* Tailwind
* shadcn

## Folder Structure

/src
/app
/components/ui
/features
/grants
/applications
/analytics
/services
/types
/hooks
/layouts

## Component Placement Rules

Reusable:

* /components/ui

Domain:

* /features/grants/components

## State

* React Query for server state
* Zustand optional for global state

## Pages

Dashboard:

* activity
* pipeline status
* recommendations

Grant Explorer:

* filters
* results
* details

Application Manager:

* kanban
* tracking

Org Profile:

* eligibility data

## UX Principles

* information density > decoration
* data visible in 1 glance
* minimal hero sections
* functional navigation
