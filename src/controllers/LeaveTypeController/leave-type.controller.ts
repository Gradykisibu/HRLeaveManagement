/*
The controller sits between the routes and the service layer.

Its responsibilities are to:
- Receive HTTP requests.
- Extract request parameters and body data.
- Call the appropriate service method.
- Return HTTP responses.
- Forward errors to centralized error handling.
*/

import type { Request, Response, NextFunction } from "express";
import { leaveTypeService } from "../../services/LeaveTypeService/leave-type.service.js";

export class LeaveTypeController {

    // GET all leave types
    async getAllLeaveTypesController(_req: Request, res: Response, next: NextFunction) {
        try {
            const allLeaveTypes = leaveTypeService.getAllLeaveTypesService()

            res.status(200).json({
                success: true,
                message: "All leave types fetched successfully",
                count: (await allLeaveTypes).length,
                data: await allLeaveTypes
            })

        } catch (error) {
            next(error)
        }
    }

    // GET all active leave types
    async getAllActiveLeaveTypesController(_req: Request, res: Response, next: NextFunction) {
        try {
            const allActiveTypes = leaveTypeService.getAllActiveLeaveTypesService()
            res.status(200).json({
                success: true,
                message: "All leave types fetched successfully",
                count: (await allActiveTypes).length,
                data: await allActiveTypes
            })
        } catch (error) {
            next(error)
        }
    }

    // GET leave type by ID
    async getLeaveTypeByIdController(req: Request, res: Response, next: NextFunction) {
        try {
            const getLeaveType = leaveTypeService.getLeaveTypeByIdService(req.params.id as string)

            res.status(200).json({
                success: true,
                message: "leave type fetched successfully",
                data: await getLeaveType
            })

        } catch (error) {
            next(error)
        }
    }

    // Create new Leave type
    async createLeaveTypeController(req: Request, res: Response, next: NextFunction) {
        try {
            const createNewLeaveType = leaveTypeService.createLeaveTypeService(req.body)

            res.status(201).json({
                success: 200,
                message: "LeaveType created successfully",
                data: await createNewLeaveType
            })

        } catch (error) {
            next(error)
        }
    }

    // update existing leave type
    async updateLeaveTypeController(req: Request, res: Response, next: NextFunction) {
        try {
            console.log("[PARAMS.ID]",req.params.id)
            console.log("[BODY_DATA]", req.body)
            const updateLeaveType = leaveTypeService.updateLeaveTypeService(
                req.params.id as string,
                req.body
            )

            res.status(200).json({
                success: true,
                message: "LeaveType updated successfully",
                data: await updateLeaveType
            })
        } catch (error) {
            next(error)
        }

    }

}

export const leaveTypeController = new LeaveTypeController()