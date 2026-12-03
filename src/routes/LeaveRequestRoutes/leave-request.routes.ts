import { Router } from "express";
import { leaveRequestController } from "../../controllers/LeaveRequestController/leave-request.controller.js";
import { 
    createLeaveRequestSchema,
    leaveRequestEmployeeParamSchema,
    leaveRequestParaSchema
 } from "../../validators/LeaveRequestSchema/leave-request.validator.js";

 import { 
    validateParams,
    validateRequestBody
 } from "../../middlewares/SchemaMiddleware/validator.middleware.js";


const router = Router()

// GET /api/leave-requests
router.get("/", leaveRequestController.getAllLeaveRequestsController)

// GET /api/leave-requests/employee/:employeeId
router.get("/employee/:employeeId", validateParams(leaveRequestEmployeeParamSchema),leaveRequestController.getEmployeeLeaveRequestsController)

// GET /api/leave-requests/:id
router.get("/:id", validateParams(leaveRequestParaSchema),leaveRequestController.getLeaveRequestByIdController)

// POST /api/leave-requests
router.post("/", validateRequestBody(createLeaveRequestSchema),leaveRequestController.createLeaveRequestController)



export default router