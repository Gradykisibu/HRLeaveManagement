import { z } from "zod"

// Create Leave Request
export const createLeaveRequestSchema = z.object({
    // Ensures employeeId is a non-empty string, strips surrounding whitespace removed and must be a valid UUID v4 string
    employeeId: z.string().trim().uuid("A valid employee Id is required"),

    // Ensures leaveTypeId is a valid UUID v4 string referencing the leave_types table
    leaveTypeId: z.string().uuid("A valid leave type Id is required"),

    // Automatically converts incoming inputs (like JSON ISO strings "2026-12-01") into JS Date objects
    startDate: z.coerce.date(),

    // Automatically converts incoming inputs (like JSON ISO strings "2026-12-05") into JS Date objects
    endDate: z.coerce.date(),

    // Optional/Required string field: trims whitespace and caps reason length to 500 characters
    reason: z.string().trim().max(500, "Reason cannot exceed 500 characters")
})
// Custom cross-field validation rule executed AFTER individual field checks pass
.refine((data) => data.endDate >= data.startDate, {
    // Custom error message returned when validation fails
    message:"End date cannot be before start date",
    // Attaches the error specifically to the "endDate" field in error responses (e.g., issue.path = ["endDate"])
    path: ["endDate"]
})

// Leave request ID parameter
export const leaveRequestParaSchema = z.object({
    id: z.string().uuid("A valid leave request UUID is required")
})

// Employee ID parameter
export const leaveRequestEmployeeParamSchema = z.object({
    employeeId: z.string().uuid("A valid employee UUId is required")
})