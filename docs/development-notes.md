# Development Notes

## Architectural Direction Change

**Date:** 18 November 2026

The project initially explored Domain-Driven Design (DDD).

The architectural approach has now changed to Layered Architecture.

### Reason for the change

The project will use a straightforward layered structure that separates HTTP handling, business logic and database access.

### Preserved components

- Existing Node.js project
- Express and TypeScript dependencies
- PostgreSQL Docker container
- hr_leave_dev database
- hr_leave_test database
- Existing environment variables and connection strings
- Prisma schema and migrations
- Prisma Client configuration

### New application structure

- Controllers
- Services
- Repositories
- Routes
- Middlewares
- Validators
- Config
- Utils

### Important

The architectural change does not require recreating the database or resetting existing migrations.

## Development Milestone: Dockerized API Setup

**Date:** 18 November 2026

### Completed
- Created a Dockerfile using Node.js 22 Alpine.
- Configured Docker Compose to run the API alongside PostgreSQL.
- Configured API to database communication using the Docker service hostname.
- Configured development volumes for source code changes.
- Configured Prisma Client generation during API startup.
- Updated the Express server to listen on `0.0.0.0`.
- Successfully tested the `/health` endpoint.

### Result
The Express API and PostgreSQL database are running successfully in Docker.

### Next Step
Implement environment variable validation and centralized application configuration using Zod.

## 20 November 2026 — Leave Management Seed Data

### Completed

Implemented the initial Leave Management seed script in `prisma/seed.ts`.

### Seeded records

- Annual Leave
- Sick Leave
- Unpaid Leave
- Maternity Leave
- Paternity Leave
- Compassionate Leave

### Implementation details

- Uses Prisma `upsert` to prevent duplicate leave types.
- Uses the existing Prisma client instance.
- Seeds the development PostgreSQL database.
- Initializes default entitlement values to zero pending HR policy configuration.
- Sets leave types as active.

### Verification

Records are verified through DBeaver and SQL queries against the `leave_types` table.
