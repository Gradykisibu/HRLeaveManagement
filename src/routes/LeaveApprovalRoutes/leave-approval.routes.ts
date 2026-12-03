import { Router } from "express";
import { leaveApprovalController } from "../../controllers/LeaveApprovalController/leave-approval.controller.js";

import { 
    LeaveApprovalSchema, 
    LeaveRequestIdSchema,
} from "../../validators/LeaveApprovalSchema/leave-approval.validator.js";

import { 
    validateParams, 
    validateRequestBody 
} from "../../middlewares/SchemaMiddleware/validator.middleware.js";

const router = Router();

router.post("/:id", validateParams(LeaveRequestIdSchema), validateRequestBody(LeaveApprovalSchema), leaveApprovalController.reviewRequestController)


export default router;