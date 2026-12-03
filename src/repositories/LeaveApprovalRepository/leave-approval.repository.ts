import { Prisma } from "../../generated/prisma/client.js";
import { prisma } from "../../infrastructure/database/prisma/prisma-client.js";

export class LeaveApprovalRepository {
    
    // Find a leave request for approval by it Id
    async findLeaveRequestForApprovalRepository(
        tx: Prisma.TransactionClient,
        id: string
    ) {
        return tx.leaveRequest.findUnique({
            where: { id },
            include: {
                employee: true,
                leaveType: true,
                approval: true
            },
        })
    }

    async findReviewer (
        tx: Prisma.TransactionClient,
        reviewerId: string
    ){
        return tx.employee.findUnique({
            where:{id: reviewerId}
        })
    }


    // Find the reviewer by their Id e.g HR
    async findReviewerByIdRepository(reviewerId: string){
        return await prisma.employee.findUnique({
            where:{id: reviewerId}
        })
    }

    // Create an approved leave
    async createApprovedLeave(
        tx: Prisma.TransactionClient,
        data: Prisma.LeaveApprovalCreateInput){
        return await tx.leaveApproval.create({
            data,
            include:{
                reviewer: true
            }
        })
    }
    
    async findLeaveBalanceForApproval(
        tx: Prisma.TransactionClient,
        employeeId: string,
        leaveTypeId: string,
        year: number
    ){
        return await tx.leaveBalance.findUnique({
            where:{
                employeeId_leaveTypeId_year:{
                    employeeId,
                    leaveTypeId,
                    year
                }}
        })
    }

    async deductLeaveBalance (
        tx:Prisma.TransactionClient,
        id:string,
        currentUsedDays: number,
        requestedDays: number
    ){
        return await tx.leaveBalance.updateMany({
            where:{
                id,
                usedDays: currentUsedDays,
                entitledDays:{
                    gte: currentUsedDays + requestedDays,
                },
            },

            data:{
                usedDays:{
                    increment: requestedDays
                }
            }
        })
    }

    async updateLeaveRequestStatus(
        tx: Prisma.TransactionClient,
        id: string,
        status: "APPROVED" | "REJECTED"
    ){
        return await tx.leaveRequest.updateMany({
            where:{id, status: "PENDING"},
            data:{
                status
            }
        })
    }
}

export const leaveApprovalRepository = new LeaveApprovalRepository();