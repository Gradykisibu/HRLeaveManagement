## Leave Type API

Base URL: `/api/leave-types`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/leave-types` | Retrieve all leave types |
| GET | `/api/leave-types/active` | Retrieve active leave types |
| GET | `/api/leave-types/:id` | Retrieve a leave type by UUID |
| POST | `/api/leave-types` | Create a leave type |
| PATCH | `/api/leave-types/:id` | Update a leave type |

### Validation

- Request bodies are validated using Zod.
- Leave type IDs must be valid UUIDs.
- Leave type codes must contain uppercase letters and underscores.
- Default leave days cannot be negative.
- Empty update requests are rejected.

### Response conventions

- 200: Successful retrieval or update.
- 201: Successful creation.
- 400: Validation error.
- 404: Leave type not found.
- 409: Duplicate leave type code.

## Leave Request API

Base URL: `/api/leave-requests`

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Retrieve all leave requests |
| GET | /employee/:employeeId | Retrieve employee leave requests |
| GET | /:id | Retrieve a leave request by ID |
| POST | / | Create a leave request |

### Business Rules

- Leave duration is calculated server-side.
- Saturdays and Sundays are excluded.
- Leave calculations are grouped by calendar year.
- Pending requests do not deduct leave balances.
- Paid leave requires sufficient available balance.
- Unpaid leave does not require a leave balance.
- Overlapping pending or approved requests are rejected.
- New requests receive PENDING status.
- Approval records are created only when a request is reviewed.

### Validation and Error Responses

| HTTP Status | Meaning |
|---|---|
| 201 | Leave request created |
| 200 | Leave requests retrieved |
| 400 | Invalid request or insufficient balance |
| 404 | Employee, leave type, or request not found |
| 409 | Overlapping leave request |

## Leave Approval API

**Base URL:** `/api/leave-approvals`

### Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/:id` | Approve or reject a leave request |

### Request Body

Example approval request:

```json
{
  "reviewerId": "reviewer-employee-uuid",
  "decision": "APPROVED",
  "comments": "Approved for professional development."
}
```

Example rejection request:

```json
{
  "reviewerId": "reviewer-employee-uuid",
  "decision": "REJECTED",
  "comments": "Rejected with explanation."
}
```

### Business Rules

- Only leave requests with `PENDING` status can be reviewed.
- Employees cannot review their own leave requests.
- Each leave request can have only one approval record.
- A reviewer must be an existing employee.
- The decision must be either `APPROVED` or `REJECTED`.
- Approving paid leave deducts the requested working days from the employee's leave balance.
- Leave balance deductions are allocated to the corresponding calendar years.
- Approving unpaid leave does not deduct a leave balance.
- Rejecting a leave request does not deduct a leave balance.
- Balance deductions, request status updates, and approval record creation are performed within a Prisma transaction.
- A previously reviewed request cannot be reviewed again.

### Validation and Error Responses

| HTTP Status | Meaning |
|---|---|
| 200 | Leave request successfully approved or rejected |
| 400 | Invalid input or insufficient leave balance |
| 403 | Employee attempted to review their own request |
| 404 | Leave request or reviewer not found |
| 409 | Leave request has already been reviewed or a balance conflict occurred |
| 500 | Unexpected server error |

### Integration Testing

The following scenarios were tested successfully:

1. Approving a paid Study Leave request.
2. Deducting four working days from the employee's leave balance.
3. Confirming the leave request status changes to `APPROVED`.
4. Confirming the approval record is persisted.
5. Rejecting an unpaid leave request.
6. Confirming the rejected request status changes to `REJECTED`.
7. Preventing employees from reviewing their own leave requests.
8. Preventing duplicate reviews of previously reviewed requests.

### Security Considerations

The current development implementation accepts `reviewerId` in the request body. Before production, reviewer identity must be obtained from the authenticated user session or token.

Role-based authorization must also restrict approval and rejection operations to authorized managers or HR personnel.

### Transaction Safety and Concurrency Handling

Leave approval operations use Prisma database transactions with PostgreSQL Serializable isolation.

The transaction ensures that:
- Leave request status updates and approval record creation succeed together.
- Paid leave balance deductions are committed together with the approval.
- If an operation fails, the transaction is rolled back.
- Conditional database updates prevent leave balances from exceeding the employee's entitlement.
- Concurrent transaction conflicts (`P2034`) are retried up to three times.
- If all retries fail, the API returns HTTP 409 Conflict and asks the user to try again.

### Additional Verification

The following behaviours were verified through API integration tests:

- Successful approval of unpaid leave.
- Approval status persisted as `APPROVED`.
- Approval record and reviewer association persisted.
- Duplicate approval attempts rejected with HTTP 409.
- Self-approval rejected with HTTP 403.
- Paid leave balance deducted following successful approval.

**Implementation note:** The approval service must be invoked as a function using `await executeApproval()`. Returning `executeApproval` without parentheses returns the function itself instead of executing the transaction.

## Authentication Validation

### Password Policy
- Minimum length: 12 characters.
- Maximum length: 72 UTF-8 bytes (bcrypt compatibility).
- At least one uppercase letter.
- At least one lowercase letter.
- At least one number.
- At least one special character.

### Authentication Operations
- Login validates employee email and password.
- Password changes require the current password and a matching new-password confirmation.
- HR temporary-password provisioning accepts an employee UUID.
- Temporary passwords are generated by the server, not supplied by HR.
- Passwords are hashed before storage; plaintext passwords must never be stored or logged.