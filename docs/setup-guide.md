:::writing{variant="document" id="63821}
# HR Leave Management API - Setup Guide

## 1. Project Overview -------------

This Project is a backend HR Leave Request Management API build using:
- Node.JS
- Express.js
- Typescript
- Prisma ORM
- PostgreSql
- Docker
- CI/CD

The Application follows a layered architecture

## 2. Project Initialization -------------

### Create the project
```bash
mkdir hr-leave-management-api
cd hr-leave-management-api
```

### Initialize Git
```bash
git init
```
Git is used for version control and tracking changes throughout development

### Initialize npm
```bash
npm init -y
```
This creates the `package.json` file, which stores project metadata, dependencies and script 

## 3. Install dependencies -------------

### Production dependencies
```bash
npn install -D typescript tsx @types/node @types/express
```
- TypeScript: Provides static typing.
- tsx: Executes TypeScript during development.
- @types/node: Provides Node.js type definitions.
- @types/express: Provides Express type definitions.

## 4. Architectural Approach -------------

The project follows Layered Architecture Design:
- visit docs/layered-architecture.md
:::

## Docker Application Architecture

The project uses Docker Compose to run the API and PostgreSQL database.

### Services

**API**
- Runs Node.js, Express, TypeScript and Prisma.
- Exposes port 3000.
- Connects to PostgreSQL using the Docker service hostname.

**PostgreSQL**
- Uses PostgreSQL 17 Alpine.
- Exposes port 5432 to the host.
- Uses a named Docker volume for persistent storage.
- Uses a health check to determine database readiness.

### Docker Networking

Docker Compose provides internal DNS resolution between services.

The API connects to PostgreSQL using:

postgres:5432

Applications running directly on the host machine such as DBeaver, connects using:

localhost:5432

### Service Dependency

The API uses 'depends_on' with the PostgreSQL health check condition so that PostgreSQL is ready before the API starts.

## Docker API Configuration

### Dockerfile
The API uses Node.js 22 Alpine.

The Dockerfile:
- Sets `/app` as the working directory in Docker.
- we do a 'Clean install' dependencies using npm ci.
- Copy all application files.
- Exposes port 3000.
- Generates Prisma Client at container startup.
- Starts the Express development server.

### Docker Compose
The application uses two services:

1. postgres: PostgreSQL 17 Alpine.
2. api: Node.js and Express API.

### Development Volumes
The API uses:
- `.:/app` to mount the project directory.
- `/app/node_modules` to preserve container-specific dependencies.

This supports live development without rebuilding the Docker image for every source-code change.

### Database Networking
The API connects to PostgreSQL using the service hostname:

postgres:5432

DBeaver connects from the host machine using:

localhost:5432

### Useful Docker Commands
Build and start: docker compose up -d --build

List containers: docker compose ps

View API logs: docker compose logs -f api

View PostgreSQL logs: docker compose logs -f postgres

Stop containers without deleting database data: docker compose down