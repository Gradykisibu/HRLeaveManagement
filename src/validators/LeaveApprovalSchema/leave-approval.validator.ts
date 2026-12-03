import { z } from "zod"

// Approve or reject a leave request
export const LeaveApprovalSchema = z.object({
    reviewerId: z.string().uuid("A valid reviewer UUID is required"), // identifies the employee reviewing the request.
    decision: z.enum(["APPROVED", "REJECTED"], { // restricts the decision to APPROVED or REJECTED.
        message: "Decision must be APPROVED or REJECTED"
    }),
    comments: z
    .string()
    .trim()
    .max(500, "Comments cannot exceed 500 characters")
    .optional() // allows optional feedback from the reviewer.
})

// Leave requestId
export const LeaveRequestIdSchema = z.object({
    id: z.string().uuid("A valid leave request UUID is required") // - validates the leave request ID in the URL.
})