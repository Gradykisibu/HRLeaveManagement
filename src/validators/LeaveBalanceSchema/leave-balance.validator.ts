import { z } from "zod"

// Create a leave balance
export const createLeaveBalanceSchema = z.object({
    employeeId: z.string().uuid("A valid employee UUID is required"),
    leaveTypeId: z.string().uuid("A valid leave type UUID is required"),
    year: z.number().int("Year must be a whole number").min(2000, "Year must be 2000 or later").max(2100, "Year must be 2100 or earlier"),
    entitledDays: z.number().finite().nonnegative("Entitle days cannot be negative"),
    usedDays: z.number().finite().nonnegative("usedDays days cannot be negative").optional(),
})

// Update a leave balance
export const updateLeaveBalance = z.object({
    entitledDays: z.number().finite().optional(),
    usedDays: z.number().finite().nonnegative("usedDays days cannot be negative").optional(),
}).refine((data) => Object.keys(data).length > 0,
    "At least 1 field must be provided for an update"
)

// Leave balance Id Parameter
export const leaveBalanceParamSchema = z.object({
    id: z.string().uuid(" A valid leave balance UUID is required")
})

// Employee Id Parameter
export const employeeIdParamSchema = z.object({
    employeeId: z.string().uuid("A valid employee UUID is required")
})