# Layered Architecture

## Project Overview

The HR Leave Management API uses a layered architecture to organize application responsibilities and separate concerns.

## Technology Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM
- Zod
- Jwt

## Architecture Layers

### 1. Presentation Layer
Responsible for HTTP requests and responses.

Components:
- Routes
- Controllers
- Middlewares
- Validators (Zod)

### 2. Business Logic Layer
Responsible for application workflows and business rules.

Components:
- Services

### 3. Data Access Layer
Responsible for database operations.

Components:
- Repositories
- Prisma Client

### 4. Database Layer
Responsible for persistent data storage.

Technology:
- PostgreSQL

## Request Flow

Client → Routes → Middlewares → Controllers → Services → Repositories → Prisma → PostgreSQL.

## Architectural Principles

- Separation of concerns.
- Single responsibility.
- Reusable services and repositories.
- Centralized error handling.
- Centralized request validation.
- Maintainable and testable code.

## Database Environments

- Development: hr_leave_dev
- Testing: hr_leave_test
- Production: Separate remote database planned on Neon.

No existing database credentials, Docker volumes or connection strings are changed as part of the architectural transition.

## Configuration Layer

The configuration layer is responsible for loading, validating, and exposing application configuration.

### Environment Validation

Environment variables are validated using Zod in `src/config/env.ts`.

The configuration currently validates:
- `NODE_ENV`
- `PORT`
- `DATABASE_URL`
- `TEST_DATABASE_URL` (optional)

### Configuration Principles

1. Environment variables are validated when the application starts.
2. Application code accesses validated values through the exported `env` object.
3. Database credentials and connection strings must never be logged.
4. Invalid configuration prevents the application from starting.

### Usage

```ts
import { env } from "./config/env.js";

console.log(env.PORT);
```

The configuration layer centralizes environment access and reduces the risk of runtime configuration errors.

## Centralized Error Handling

The application uses centralized error handling to ensure consistent API error responses.

### Components

| Component | Responsibility |
|---|---|
| `utils/app-error.ts` | Defines custom application errors |
| `middlewares/not-found.middleware.ts` | Handles requests to unknown routes |
| `middlewares/error-handler.middleware.ts` | Handles application and unexpected errors |

### Error Handling Flow

1. An error occurs in the application.
2. The error is passed to Express error handling using `next(error)`.
3. The centralized error handler processes the error.
4. A consistent JSON response is returned to the client.

### Error Response Format

```json
{
  "success": false,
  "message": "Resource not found"
}
```

### HTTP Status Codes

- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `409`: Conflict
- `500`: Internal Server Error

Unexpected errors are logged on the server, while clients receive a generic error message to avoid exposing internal implementation details.

## Request Validation

The Presentation Layer uses Zod to validate incoming API request data.

### Components

| Component | Responsibility |
|---|---|
| `validators/EmployeeSchema` | Contains Zod schemas for request validation |
| `middlewares/SchemaMiddleware/validate.middleware.ts` | Validates request bodies using supplied schemas |

### Validation Flow

1. A client sends a request.
2. The route invokes the validation middleware.
3. Zod validates the request body against the relevant schema.
4. Invalid data produces a `400 Bad Request` response.
5. Validated data is passed to the controller.

### Validation Principles

- Validate incoming data before it reaches controllers.
- Keep validation schemas separate from controllers.
- Reuse the centralized error-handling middleware.
- Use validated data in subsequent application layers.

The initial implementation supports request-body validation. URL parameter and query-string validation can be added as required.

## Employee Repository Layer

The Employee Repository is responsible for database access related to employees.

**File:** `src/repositories/employee.repository.ts`

### Responsibilities

- Retrieve all employees.
- Find employees by UUID.
- Find employees by employee number.
- Find employees by email.
- Create employee records.
- Update employee records.

### Implementation

The repository uses the shared Prisma Client instance to communicate with PostgreSQL.

### Design Principles

1. Database operations are isolated from business logic.
2. Prisma queries are contained within repositories.
3. Repositories do not handle HTTP requests or responses.
4. Repositories do not make business decisions.
5. Employee records are retained rather than physically deleted.

The Employee Service will use this repository to implement employee-related business rules.

## Employee Service Layer

The Employee Service contains the business logic for employee-related operations.

**File:** `src/services/EmployeeService/employee.service.ts`

### Responsibilities

- Retrieve all employees.
- Retrieve an employee by ID.
- Create employees.
- Update employee records.
- Enforce employee-related business rules.

### Business Rules

1. Employee numbers must be unique.
2. Email addresses must be unique.
3. An employee must exist before an update can take place.
4. Attempts to use an existing employee number or email return a conflict error (`409`).
5. Attempts to retrieve or update a nonexistent employee return `404 Not Found`.

### Dependencies

The Employee Service depends on:
- `EmployeeRepository` for database operations.
- `AppError` for consistent application errors.

The service does not communicate directly with PostgreSQL or handle HTTP requests.

## Employee Controller Layer

The Employee Controller handles incoming HTTP requests and coordinates with the Employee Service.

**File:** `src/controllers/EmployeeController/employee.controller.ts`

### Implemented Operations

| HTTP operation | Controller method | Purpose |
|---|---|---|
| GET | `getAllEmployees` | Retrieve all employees |
| GET | `getEmployeeById` | Retrieve an employee by ID |
| POST | `createEmployee` | Create an employee |
| PATCH | `updateEmployee` | Update an employee |

### Responsibilities

1. Receive HTTP requests.
2. Extract request parameters and body data.
3. Call the appropriate Employee Service method.
4. Return consistent JSON responses.
5. Forward errors to centralized error handling.

The controller does not contain database queries or employee business rules.

## Employee Routes and Request Validation

The Employee Routes expose the Employee module through HTTP endpoints.

**File:** `src/routes/employee.routes.ts`

### Available Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/employees` | Retrieve all employees |
| GET | `/api/employees/:id` | Retrieve employee by UUID |
| POST | `/api/employees` | Create employee |
| PATCH | `/api/employees/:id` | Update employee |

### Validation

The Employee module uses Zod schemas:

- `createEmployeeSchema`: Validates employee creation data.
- `updateEmployeeSchema`: Validates partial employee updates.
- `employeeIdParamSchema`: Validates employee UUID parameters.

The validation middleware rejects invalid requests before they reach the controller.

### Route Registration

Employee routes are registered in `app.ts` using:
```ts
app.use("/api/employees", employeeRoutes);
```

The Employee module now connects the Repository, Service, Controller, Routes, and Validation components.


### LeaveTypeRepository

The LeaveTypeRepository handles database operations for leave types using Prisma ORM.

Implemented methods:

- `findAll()` — retrieves all leave types.
- `findActive()` — retrieves active leave types.
- `findById(id)` — retrieves a leave type by UUID.
- `findByCode(code)` — retrieves a leave type by its unique code.
- `create(data)` — creates a leave type.
- `update(id, data)` — updates an existing leave type.

Leave types are deactivated instead of deleted to preserve historical references.

### LeaveTypeService

The LeaveTypeService implements business rules for managing leave types.

Responsibilities:

- Retrieve all leave types.
- Retrieve active leave types.
- Retrieve a leave type by UUID.
- Create new leave types.
- Update existing leave types.
- Prevent duplicate leave type codes.
- Return a 404 error when a leave type does not exist.
- Return a 409 conflict when a leave type code is already in use.

The service delegates database operations to LeaveTypeRepository and uses the centralized AppError class for operational errors.


### LeaveTypeController

The LeaveTypeController handles HTTP requests for Leave Type management.

Implemented handlers:

- `getAllLeaveTypes()` — returns all leave types.
- `getActiveLeaveTypes()` — returns active leave types.
- `getLeaveTypeById()` — returns a leave type by UUID.
- `createLeaveType()` — creates a new leave type.
- `updateLeaveType()` — updates an existing leave type.

The controller delegates business operations to LeaveTypeService and forwards errors to the centralized Express error handler.