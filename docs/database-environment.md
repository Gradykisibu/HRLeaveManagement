# Database Environment Setup

## 1. Database Technology

We use PostgreSQL as our relational database.

PostgreSQL runs locally inside a Docker container during development

DBeaver will be our postgreSQL database client, and it is used as the graphical (UI) database management client, while Prisma ORM will be used by the application to communicate with PostgreSQL

## 2. Local Database Architecture

Docker compose manages our PostgreSQL container.

Container name: `hr_leave_postgres`

PostgreSQL version: 17-alpine

Port: 5432

## Development database

Database name: `hr_leave_dev`

used for everyday application development.

### Testing database

Database name: `hr_leave_test`

Used for automated tests and integration testing.

## 3. Database Persistence

Docker used a name volume: `postgres_data`

This ensures the database data persist when containers are stopped or restarted

## 4. Database Initialization

Initialization SQL scripts are stored in: `docker/postgres/init/`

These scripts execute when PostgreSQL initializes a new, empty data directory.

## 5. Database Management

DBeaver connects to our PostgreSQL using:

- Host: localhost
- Port: 5432
- Username: hr_leave_app

Production credentials will be stored securely in development .env and never committed to Git.

## 7. Import Commands

```bash
Command:	What it does

docker compose up -d	: Runs docker compose file and starts the service
docker compose down	    : Stops and removes containers
docker compose ps	    : Shows running containers
docker compose logs postgres	: Displays PostgreSQL logs
docker compose restart	        : Restarts services
docker compose stop	            : Stops containers
docker compose start	        : Starts stopped containers
```

Avoid `docker compose down -v` unless intentionally deleting local database volume



# Leave Management Database Design

## Business Rules

- Leave balances follow the calendar year (1 January to 31 December).
- Each leave request has a single approval decision.
- Only approved leave reduces an employee's leave balance.
- Pending requests do not affect leave balances.
- Each employee has a separate balance for each leave type and calendar year.
- Employees cannot approve their own leave requests.

## Database Models

### LeaveType
Defines available leave categories, including their names, codes, default entitlements, paid status and active status.

### LeaveBalance
Stores leave entitlements and usage per employee, leave type and calendar year.

A composite unique constraint on `employeeId`, `leaveTypeId` and `year` prevents duplicate balance records.

Remaining leave is calculated as:

`entitledDays - usedDays`

### LeaveRequest
Stores employee leave applications, including the leave type, dates, calculated duration, reason and request status.

Request statuses:
- PENDING
- APPROVED
- REJECTED
- CANCELLED

### LeaveApproval
Stores the single review decision for a leave request, including the reviewer, decision, comments and review timestamp.

A unique constraint on `leaveRequestId` enforces the single-approval rule.

## Relationships

- Employee has many LeaveRequests.
- Employee has many LeaveBalances.
- Employee can review many LeaveRequests through LeaveApproval.
- LeaveType has many LeaveRequests.
- LeaveType has many LeaveBalances.
- LeaveRequest has at most one LeaveApproval.

## Data Integrity

- Use database transactions when approving leave and updating balances.
- Prevent overlapping leave requests.
- Validate leave dates and available balances.
- Allocate leave spanning multiple calendar years to the corresponding annual balances.
- Enforce reviewer authorization and prevent self-approval.

## Architecture

The Leave Management module follows the project's Layered Architecture:

Routes → Middleware/Validation → Controllers → Services → Repositories → Prisma → PostgreSQL.

# Leave Management Prisma Schema

## Models Implemented

- LeaveType: Defines available leave categories.
- LeaveBalance: Tracks employee leave entitlements and usage by calendar year.
- LeaveRequest: Stores leave applications and their statuses.
- LeaveApproval: Stores the single review decision for each leave request.

## Enums

### LeaveRequestStatus
- PENDING
- APPROVED
- REJECTED
- CANCELLED

### LeaveApprovalDecision
- APPROVED
- REJECTED

## Business Rules

- Leave balances follow the calendar year.
- Leave duration counts weekdays only (Monday to Friday).
- Saturday and Sunday are excluded.
- Public holidays are not excluded in the initial calculation policy.
- Pending requests do not deduct leave balances.
- Approved requests deduct the corresponding leave balance.
- One leave request can have at most one approval record.
- Employees cannot approve their own leave requests.

## Database Constraints

- LeaveType code is unique.
- LeaveBalance has a composite unique constraint on employeeId, leaveTypeId and year.
- LeaveApproval leaveRequestId is unique.
- Foreign keys protect employee, leave type, request and reviewer relationships.
- Decimal fields support fractional leave days.

## Implementation Notes

Leave duration will be calculated in the backend. Clients must not supply trusted totalDays values.

Approval and balance updates will use database transactions.

Requests spanning multiple calendar years must be allocated to the appropriate annual leave balances.

# Leave Management Prisma Schema

## Models Implemented

- LeaveType: Defines available leave categories.
- LeaveBalance: Tracks employee leave entitlements and usage by calendar year.
- LeaveRequest: Stores leave applications and their statuses.
- LeaveApproval: Stores the single review decision for each leave request.

## Enums

### LeaveRequestStatus
- PENDING
- APPROVED
- REJECTED
- CANCELLED

### LeaveApprovalDecision
- APPROVED
- REJECTED

## Business Rules

- Leave balances follow the calendar year.
- Leave duration counts weekdays only (Monday to Friday).
- Saturday and Sunday are excluded.
- Public holidays are not excluded in the initial calculation policy.
- Pending requests do not deduct leave balances.
- Approved requests deduct the corresponding leave balance.
- One leave request can have at most one approval record.
- Employees cannot approve their own leave requests.

## Database Constraints

- LeaveType code is unique.
- LeaveBalance has a composite unique constraint on employeeId, leaveTypeId and year.
- LeaveApproval leaveRequestId is unique.
- Foreign keys protect employee, leave type, request and reviewer relationships.
- Decimal fields support fractional leave days.

## Implementation Notes

Leave duration will be calculated in the backend. Clients must not supply trusted totalDays values.

Approval and balance updates will use database transactions.

Requests spanning multiple calendar years must be allocated to the appropriate annual leave balances.