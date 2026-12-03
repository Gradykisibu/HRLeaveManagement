import type { Request, Response, NextFunction } from "express";
import { leaveApprovalService } from "../../services/LeaveApprovalService/leave-approval.service.js";

class LeaveApprovalController {

    async reviewRequestController(req:Request, res:Response, next:NextFunction){
        try {
            const results = await leaveApprovalService.reviewLeaveRequestService(
                req.params.id as string,
                req.body
            )

            console.log(results)
            return res.status(200).json({
                success: true,
                data: results,
            })
        } catch (error) {
            next(error)
        }
    }
}

export const leaveApprovalController = new LeaveApprovalController()