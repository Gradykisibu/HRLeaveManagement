import type { Request, Response, NextFunction } from "express";
import { leaveBalanceService } from "../../services/LeaveBalanceService/leave-balance.service.js";

export class LeaveBalanceController {
    // GET /api/leave-balances
    // GET all leave balances
    getAllLeaveBalancesController = async (_req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await leaveBalanceService.getAllLeaveBalancesService()
            res.status(200).json({
                success: true,
                message: "All Leave Balances fetched successfully",
                count: data.length,
                data: data
            })

        } catch (error) {
            next(error)
        }
    }

    // GET /api/leave-balance/employee/:employeeId
    // GET employee leave balances
    getLeaveBalancesByEmployeeIdController = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await leaveBalanceService.getAllEmployeeLeaveBalanceService(req.params.employeeId as string)
            res.status(200).json({
                success: true,
                message: "All Employee Leave Balances fetched successfully",
                count: data.length,
                data: data
            })
        } catch (error) {
            next(error)
        }
    }


    // GET /api/leave-balance/:id
    // GET Leave balance by id
    getLeaveBalanceByIdController = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await leaveBalanceService.getEmployeeLeaveBalanceByIdService(req.params.id as string)
            res.status(200).json({
                success: true,
                message: "Leave Balance fetched successfully",
                data: data
            })
        } catch (error) {
            next(error)
        }
    }


    // POST /api/leave-balances
    // POST create leave balance
    createLeaveBalanceController = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await leaveBalanceService.createLeaveBalanceService(req.body)

            res.status(201).json({
                success: true,
                message: "Leave Balance created successfully",
                data: data
            })

        } catch (error) {
            next(error)
        }
    }

    // PATCH /api/leave-balances/:id
    // PATCH update a leave balance
    updateLeaveBalanceController = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await leaveBalanceService.updateLeaveBalanceService(req.params.id as string, req.body)
            res.status(200).json({
                success: true,
                message: "Leave Balance updated successfully",
                data: data
            })
        } catch (error) {
            next(error)
        }
    }
}

export const leaveBalanceController = new LeaveBalanceController();