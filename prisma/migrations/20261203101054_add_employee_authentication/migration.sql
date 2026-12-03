-- Creates the EmployeeRole enum
CREATE TYPE "EmployeeRole" AS ENUM ('EMPLOYEE', 'MANAGER', 'HR', 'ADMIN');

-- AlterTable
-- add the password column and it should be a text/string
-- add role column and it should be an EmployeeRole enum but it optional since we already got test users, we don't want clashing
ALTER TABLE "employees" ADD COLUMN     "password" TEXT,
ADD COLUMN     "role" "EmployeeRole" NOT NULL DEFAULT 'EMPLOYEE';