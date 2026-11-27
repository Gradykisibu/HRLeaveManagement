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