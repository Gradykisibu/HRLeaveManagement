# Employee API Integration Test Results

**Status:** Passed Tests
**Environment:** Development Database: (`hr_leave_dev`)  
**Date:** 20 November 2026

## Tested endpoints

| Method | Endpoint | Description | Result |
|---|---|---|---|
| GET | `/api/employees` | Retrieve all employees | Passed |
| GET | `/api/employees/:id` | Retrieve employee by ID | Passed |
| POST | `/api/employees` | Create an employee | Passed |
| PATCH | `/api/employees/:id` | Update employee details | Passed |

## Validation and error handling

- Invalid request data is rejected.
- Invalid employee UUIDs are rejected.
- Duplicate employee numbers are rejected.
- Duplicate email addresses are rejected.
- Non existent employees return an appropriate error.
- Centralized error handling returns consistent API responses.

## Database integration

- PrismaORM successfully connects to the PostgreSQL development database.
- The employee migration was successfully applied.
- Employee records can be created, retrieved, and updated.

## Overall result

All manually executed Employee API integration tests passed.

## Leave Type API Integration Tests

**Test date:** 24 November 2026

**Base URL:** `/api/leave-types`

### Test results

| Test | Expected result | Status |
|---|---|---|
| GET all leave types | 200 OK | Passed |
| GET active leave types | 200 OK | Passed |
| POST create leave type | 201 Created | Passed |
| GET leave type by ID | 200 OK | Passed |
| PATCH update leave type | 200 OK | Passed |
| POST duplicate leave type code | 409 Conflict | Passed |
| POST lowercase leave type code | 400 Bad Request | Passed |
| GET invalid UUID | 400 Bad Request | Passed |

### Test data

A Study Leave record was created successfully.

- Code: `STUDY`
- Name: Study Leave
- Default days: 5
- Paid: Yes
- Active: Yes

The description was subsequently updated successfully.

### Validation verified

- Duplicate leave type codes are rejected.
- Leave type codes must contain uppercase letters and underscores only.
- Invalid UUIDs are rejected.
- Partial updates preserve fields that are not supplied.
- Active leave type filtering works correctly.

### Conclusion

All eight Leave Type API integration tests passed. The endpoints, service-layer business rules, repository operations, and Zod validation are functioning as expected.

## Leave Balance API Integration Tests

**Base URL:** `http://localhost:3000/api/leave-balances`

### Test Results

| Test | Expected Result | Status |
|---|---|---|
| GET all leave balances | Returns all balances | Passed |
| GET balances by employee ID | Returns balances for the specified employee | Passed |
| GET balance by ID | Returns the balance with employee and leave type details | Passed |
| POST create balance | Creates a new leave balance | Passed |
| PATCH update balance | Updates entitlement days | Passed |
| POST duplicate balance | Rejects duplicate employee, leave type and year combination with HTTP 409 | Passed |
| PATCH negative entitlement | Rejects negative entitlement values with HTTP 400 | Passed |
| GET after failed PATCH | Confirms existing balance remains unchanged | Passed |

### Verified Test Record

- Employee ID: `def0c624-808e-472e-900f-ff4f7c3acb4d`
- Leave type: `STUDY`
- Year: `2026`
- Entitled days: `10`
- Used days: `0`

### Validation Findings

- Employee and leave type references are validated.
- Duplicate employee, leave type and year combinations are rejected.
- Negative entitlement values are rejected.
- Failed updates do not modify existing database records.
- Leave balance responses include related employee and leave type information.

**Result:** All Leave Balance API tests performed so far passed.

### Leave Balance Business Rule Tests

| Test | Expected Result | Status |
|---|---|---|
| Update used days within entitlement | Allows the update | Passed (provisionally) |
| Reduce entitlement below used days | Rejects the update with HTTP 400 | Passed |
| Set negative entitlement | Rejects the update with HTTP 400 | Passed |
| Verify balance after rejected update | Existing values remain unchanged | Passed |

**Business rule:**

`usedDays` must never exceed `entitledDays`.

The Leave Balance Service enforces this rule before updating a record.

**Build verification:** TypeScript compilation passed after implementation and cleanup.
