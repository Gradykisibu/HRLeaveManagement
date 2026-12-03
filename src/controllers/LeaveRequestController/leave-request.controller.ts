import type { Request, Response, NextFunction } from "express";
import { leaveRequestService } from "../../services/LeaveRequestService/leave-request.service.js";


class LeaveRequestController {
    // Retrieve all leave Requests
    async getAllLeaveRequestsController(_req:Request, res:Response, next:NextFunction){
        try {
            const leaveRequest = await leaveRequestService.getAllLeaveRequestsService()
            res.status(200).json({
                success: true,
                message: "All leave requests fetched successfully",
                count: leaveRequest.length,
                data: leaveRequest
            })
        } catch (error) {
            next(error)
        }
    }

    // Retrieve leave request belonging to an employee
    async getEmployeeLeaveRequestsController(req:Request, res:Response, next:NextFunction){
        try {
            const { employeeId } = req.params
            const leaveRequest = await leaveRequestService.getAllLeaveRequestsByEmployeeIdService( employeeId as string)

            res.status(200).json({
                success: true,
                message: "leave requests fetched successfully",
                count: leaveRequest.length,
                data: leaveRequest
            })
        } catch (error) {
            next(error)
        }
    }


    // Retrieve one leave request by its Id
    async getLeaveRequestByIdController(req:Request, res:Response, next:NextFunction){
        try {
            const { id } = req.params
            const leaveRequest = await leaveRequestService.getLeaveRequestByIdService( id as string)

            res.status(200).json({
                success: true,
                message: "leave request fetched successfully",
                data: leaveRequest
            })
        } catch (error) {
            next(error)
        }
    }

    // Create a leave request
    async createLeaveRequestController(req:Request, res:Response, next:NextFunction){
        try {
            const data = req.body
            const cratedLeaveRequest = await leaveRequestService.createLeaveRequestService(data)

            res.status(200).json({
                success: true,
                message: "leave request created successfully",
                data: cratedLeaveRequest
            })

        } catch (error) {
            next(error)
        }
    }

}

export const leaveRequestController = new LeaveRequestController()