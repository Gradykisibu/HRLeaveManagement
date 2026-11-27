import { Router } from "express";
import { employeeController } from "../../controllers/EmployeeController/employee.controller.js";
import { 
    validateRequestBody, 
    validateParams 
} from "../../middlewares/SchemaMiddleware/validator.middleware.js";

import { 
    createEmployeeSchema, 
    updateEmployeeSchema,
    employeeIdSchema,
} from "../../validators/EmployeeSchema/employee.validator.js";

const router = Router()

// GET /api/employees
router.get("/", employeeController.getAllEmployeeController)

// GET /api/employees/:id
router.get("/:id", validateParams(employeeIdSchema),employeeController.getEmployeeByIdController)

// POST /api/employees
router.post("/", validateRequestBody(createEmployeeSchema), employeeController.createEmployeeController)

// PATCH /api/employees/:id
router.patch("/:id", validateParams(employeeIdSchema), validateRequestBody(updateEmployeeSchema), employeeController.updateEmployeeController)


export default router;