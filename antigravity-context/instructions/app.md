# Demo App Instruction

Build a functional demo application using the provided grant dataset.

This is NOT a production system.

Do NOT implement:

* real database
* authentication infra
* ingestion pipelines
* analytics engines

Use:

* mock backend
* static JSON derived from CSV

Goal:
Create a believable SaaS product demo.

Stack:
Frontend:

* React
* TypeScript
* Tailwind
* shadcn

Backend:

* .NET Web API
* return static data

Screens required:

1. Landing
2. Dashboard
3. Grant Explorer
4. Grant Details
5. Application Pipeline
6. Organization Profile

APIs:
GET /grants
GET /grants/{id}
GET /applications
POST /applications

Behavior:

* realistic UI
* data-driven
* not template looking
* not purple gradient style
* information dense
