import { Router } from "express";
import { leaveBalanceController } from "../../controllers/LeaveBalanceController/leave-balance.controller.js";
import {
    leaveBalanceParamSchema,
    createLeaveBalanceSchema,
    updateLeaveBalance,
    employeeIdParamSchema
} from "../../validators/LeaveBalanceSchema/leave-balance.validator.js";
import {
    validateParams,
    validateRequestBody
} from "../../middlewares/SchemaMiddleware/validator.middleware.js";


const router = Router()


// GET /api/leave-balances
router.get("/", leaveBalanceController.getAllLeaveBalancesController)

// GET /api/leave-balances/employee/:employeeId
router.get("/employee/:employeeId", validateParams(employeeIdParamSchema), leaveBalanceController.getLeaveBalancesByEmployeeIdController)

// GET /api/leave-balances/:id
router.get("/:id", validateParams(leaveBalanceParamSchema), leaveBalanceController.getLeaveBalanceByIdController)

// POST /api/leave-balances
router.post("/", validateRequestBody(createLeaveBalanceSchema), leaveBalanceController.createLeaveBalanceController)

// PATCH /api/leave-balances/:id
router.patch("/:id", validateParams(leaveBalanceParamSchema),validateRequestBody(updateLeaveBalance), leaveBalanceController.updateLeaveBalanceController)

export default router;