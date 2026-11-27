import { z } from "zod"

export const createLeaveTypeSchema = z.object({
    code: z.string().trim().min(1, "Leave type code is required").regex(
        /^[A-Z_]+$/,
        "Leave type code must contain uppercase letters and underscores only",
    ),
    name: z.string().trim().min(1, "Leave type name is required"),
    description: z.string().trim().nullable().optional(),
    defaultDays: z.number().finite().nonnegative("Default Days cannot be negative").optional(),
    isPaid: z.boolean().optional(),
    isActive: z.boolean().optional()
})

export const updateLeaveTypeSchema = z.object({
    code: z.string().trim().min(1, "Leave type code is required").regex(/^[A-Z_]+$/).optional(),
    name: z.string().trim().min(1).optional(),
    description: z.string().trim().nullable().optional(),
    defaultDays: z.number().finite().nonnegative("Default Days cannot be negative").optional(),
    isPaid: z.boolean().optional(),
    isActive: z.boolean().optional()
}).refine((data) => Object.keys(data).length > 0,
    "At least 1 field must ge provided for an update "
)

export const leaveTypeIdParamSchema = z.object({
    id: z.string().uuid("A valid leave type UUID is required"),
})