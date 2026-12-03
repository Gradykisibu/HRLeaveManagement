import { z } from "zod"

// Reusable password validation
export const PasswordSchema = z
    .string()
    .min(12, "Password must be at least 12 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9\s]/, "Password must contain at least one special character")
    .refine(
        (password) => Buffer.byteLength(password, "utf8") <= 72,
        "Password must not exceed 72 bytes"
    )

export const ChangePassword = z.object({
    currentPassword: z.string().min(1,"Current password is required"),
    newPassword: PasswordSchema,
    confirmPassword: z.string().min(1,"Please confirm your new password")
}).refine(
    (data) => data.newPassword === data.confirmPassword,
    {
        message: "Passwords does not match",
        path: ["confirmPassword"]
    }
)

export const LoginSchema = z.object({
    email: z.string().trim().email("A valid email is required"),
    password: z.string().min(1, "Password is required")
})

export const ProvisionTemporaryPasswordSchema = z.object({
    employeeId: z.string().uuid("A valid employeeId is required")
})

export const RouteParametersSchema = z.object({
    employeeId: z.string().uuid("A valid employeeId is required")
})


// Account Activation
// export const AccountActivationSchema = z.object({
//     // Employee numbers are identifiers, not quantities.
//     // For example, if an employee number is 00125, using z.number() converts it to 125, losing the leading zeros.
//     employeeNumber: z.string().trim().min(1, "Employee number is required"),
//     email: z.string().trim().email("A valid email is required"),
//     password: PasswordSchema,
//     confirmPassword: z.string()
// }).refine( 
//     // Zod's .refine() allows you to validate a condition involving multiple fields.
//     (data) => data.password === data.confirmPassword,
// {
//     message: "Passwords do not match",
//     path: ["confirmPassword"]
// }
// )