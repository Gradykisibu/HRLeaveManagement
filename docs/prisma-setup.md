# Prisma ORM Setup

Prisma is a ORM ( Object-Relational-Mapper ). It let's us interact with PostgreSQL using Typescript instead of raw SQL queries for every database operation.

For Example with and without prisma:

Without Prisma ORM: 
SELECT * FROM "Employee"
WHERE email = 'john@example.com';

With Prisma ORM:
const employee = await prisma.employee.findUnique({
  where: {
    email: "john@example.com",
  },
});

## Main components

- Prisma Schema: Defines database models and relationships.
- Prisma Client: Provides type-safe database queries.
- Prisma Migrate: Manages database schema changes.
- PostgreSQL Adapter: Connects Prisma Client to PostgreSQL.

## Packages installed

```bash
npm install @prisma/client@7 @prisma/adapter-pg@7 pg dotenv
npm install -D prisma@7 @types/pg
```

- prisma             : Prisma CLI: migrations, schema validation and generation
- @prisma/client.    : CLient used by our application to query the database
- @prisma/adapter-pg : Connects Prisma to our PostgreSQL using the pg driver
- pg                 : Node.js PostgreSQL driver
- dotenv             : Loads environment variables from the .env
- @types/pg          : Typescript definitions for pg

## Important Prisma 7 changes

- Database connection URL is configured in prisma.config.ts.
- Direct PostgreSQL connections use a driver adapter.
- The generated Prisma Client uses the prisma-client generator.

## Prisma configuration

```bash
npx prisma init --datasource-provider postgresql

Creates:
prisma/ schema.prisma
prisma.config.ts
```

### schema.prisma
Defines the Prisma Client generator and PostgreSQL provider.

### prisma.config.ts
Defines:
- Schema file location
- Migration directory
- Database connection URL

### Environment variables
DATABASE_URL contains the PostgreSQL connection string.

The development database is hr_leave_dev.
The test database will be hr_leave_test.
Production will use an isolated remote database.

## Prisma Client connection

The Prisma Client is initialized in:

src/infrastructure/database/prisma/prisma-client.ts

We use:
- PrismaClient for database queries.
- PrismaPg as the PostgreSQL driver adapter.
- DATABASE_URL for the database connection.

The Prisma Client is generated using:

npx prisma generate

## Connection verification

We tested the connection using:

SELECT 1 AS connected

The test confirmed that Prisma can communicate with PostgreSQL.

## First database model

Created the Employee model.

Fields:
- id (UUID primary key)
- employeeNumber (unique)
- firstName
- lastName
- email (unique)
- department
- jobTitle
- status
- createdAt
- updatedAt

## First migration

Command:
Enter the container first and always validate your model before migrating: docker compose exec api 
-- npx prisma validate:
What it does: Performs a syntax and structural check on your prisma/schema.prisma file without touching your database or generating code. It verifies that your models, relations, field types, and attributes are correctly written and valid.


npx prisma migrate dev --name create_employee:
What it does: npx prisma migrate dev --name create_user generates a timestamped SQL migration file in prisma/migrations/, 
executes that SQL against your database to apply schema changes, and runs npx prisma generate to refresh your TypeScript client.

Migration purpose:
Creates the employees table and EmployeeStatus enum.

Prisma also maintains the _prisma_migrations table
to track applied database migrations.


TEST:
docker compose exec api npx prisma migrate dev --name add_employee_authentication --create-only

--create-only :
It generates the migration SQL file without applying it to PostgreSQL. This gives us an opportunity to inspect exactly what Prisma intends to change before touching your database.

once confirmed that the SQL is looking well then:
# Creates a migration from schema changes, applies it to the dev database, and updates the Prisma Client
docker compose exec api npx prisma migrate dev

# Regenerates the Prisma Client types/methods to match the current schema (without touching the database)
docker compose exec api npx prisma generate
