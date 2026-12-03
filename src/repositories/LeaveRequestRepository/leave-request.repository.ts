import { prisma } from "../../infrastructure/database/prisma/prisma-client.js";
import { Prisma } from "../../generated/prisma/client.js";

export class LeaveRequestRepository {

    // Retrieve all leave requests
    async findAllLeaveRequestRepository() {
        return await prisma.leaveRequest.findMany({
            include: {
                employee: true,
                leaveType: true,
                approval: true
            },
            orderBy: {
                createdAt: "desc"
            }
        })
    }

    // Retrieve leave requests belonging to an employee
    async findLeaveRequestByEmployeeIdRepository(employeeId: string) {
        return await prisma.leaveRequest.findMany({
            where: { employeeId },
            include: {
                leaveType: true,
                approval: true
            },
            orderBy: {
                createdAt: "desc"
            }
        })
    }

    // Retrieve one leave request by ID
    async findLeaveRequestByIdRepository(
        id: string
    ) {
        return prisma.leaveRequest.findUnique({
            where: { id },
            include: {
                employee: true,
                leaveType: true,
                approval: true
            },
        })
    }


    // Find an overlapping Leave request
    async findOverlappingRequest(
        employeeId: string,
        startDate: Date,
        endDate: Date
    ) {

        return prisma.leaveRequest.findFirst({
            where:{
                employeeId,
                status:{
                    in: ["PENDING", "APPROVED"]
                },
                startDate:{
                    lte: endDate
                },
                endDate:{
                    gte: startDate
                }
            },
            
        })
    }

    // Create a leave request
    async createLeaveRequestRepository(data: Prisma.LeaveRequestCreateInput) {
        return await prisma.leaveRequest.create({
            data,
            include: {
                employee: true,
                leaveType: true,
                approval: true
            },
        })
    }
}


export const leaveRequestRepository = new LeaveRequestRepository();