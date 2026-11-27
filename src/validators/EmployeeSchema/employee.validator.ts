import { z } from "zod"

const employeeStatus = z.enum([
    "ACTIVE",
    "INACTIVE",
    "SUSPENDED",
    "TERMINATED"
])

export const createEmployeeSchema = z.object({
    firstName: z.string().trim().min(1,"First name is required"),
    lastName: z.string().trim().min(1, "Last name is required"),
    email: z.string().trim().email("A valid email is required"),
    employeeNumber: z.string().trim().min(1, "Employee number is required"),
    department: z.string().trim().min(1, "Department is required"),
    jobTitle: z.string().trim().min(1, "Job title is required"),
    status: employeeStatus.default("ACTIVE")
})

export const updateEmployeeSchema = z.object({
    firstName: z.string().trim().min(1,"First name is required"),
    lastName: z.string().trim().min(1, "Last name is required"),
    email: z.string().trim().email("A valid email is required"),
    employeeNumber: z.string().trim().min(1, "Employee number is required"),
    department: z.string().trim().min(1, "Department is required"),
    jobTitle: z.string().trim().min(1, "Job title is required"),
    status: employeeStatus.default("ACTIVE")
}).refine(
    (data) => Object.keys(data).length > 0, "At least one field must be provided for an updated"
)

export const employeeIdSchema = z.object({
    id: z.string().trim().uuid("A valid employee uuid is required")
})

export const employeeEmailSchema = z.object({
    email: z.string().email("A valid email is required")
})