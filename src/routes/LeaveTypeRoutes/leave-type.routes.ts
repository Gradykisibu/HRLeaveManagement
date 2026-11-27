import { Router } from "express";
import { leaveTypeController } from "../../controllers/LeaveTypeController/leave-type.controller.js";

import {
    validateParams,
    validateRequestBody
} from "../../middlewares/SchemaMiddleware/validator.middleware.js";

import {
    createLeaveTypeSchema,
    updateLeaveTypeSchema,
    leaveTypeIdParamSchema
} from "../../validators/LeaveTypeSchema/leave-type.validator.js";

const router = Router()

// GET /api/leave-types
router.get("/", leaveTypeController.getAllLeaveTypesController)

// GET /api/leave-types/active
router.get("/active", leaveTypeController.getAllActiveLeaveTypesController)

// GET /api/leave-types/:id
router.get("/:id", validateParams(leaveTypeIdParamSchema), leaveTypeController.getLeaveTypeByIdController)

// POST /api/leave-types
router.post("/", validateRequestBody(createLeaveTypeSchema), leaveTypeController.createLeaveTypeController)

// PATCH /api/leave-types/:id
router.patch("/:id", validateRequestBody(updateLeaveTypeSchema),validateParams(leaveTypeIdParamSchema), leaveTypeController.updateLeaveTypeController)

export default router;