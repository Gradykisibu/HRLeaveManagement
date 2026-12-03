//	Creates and configures the Express application
import express from "express"
import { Request, Response } from "express"
import { notFound } from "./middlewares/not-found.js"
import { errorHandler } from "./middlewares/error-handler.middleware.js"
import employeeRoutes from "./routes/EmployeeRoutes/employee.routes.js"
import leaveTypeRoutes from "./routes/LeaveTypeRoutes/leave-type.routes.js"
import leaveBalanceRoutes from "./routes/LeaveBalanceRoutes/leave-balance.routes.js"
import leaveRequestsRoutes from "./routes/LeaveRequestRoutes/leave-request.routes.js"
import leaveApprovalRoutes from "./routes/LeaveApprovalRoutes/leave-approval.routes.js"

const app = express()

// Global Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Server health
app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({ success: true, message: "HR Leave Management API is running" })
})

// Employee Routes
app.use("/api/employees", employeeRoutes)

// LeaveType Routes
app.use("/api/leave-types", leaveTypeRoutes)

// Leave Balance Routes
app.use("/api/leave-balances", leaveBalanceRoutes)

// Leave Request Routes
app.use("/api/leave-requests", leaveRequestsRoutes)

// Leave Approval Routes
app.use("/api/leave-approvals", leaveApprovalRoutes)


// 404 Handler - must come after registered routes
app.use(notFound)

// Centralized error handler - must come last
app.use(errorHandler)

export default app;