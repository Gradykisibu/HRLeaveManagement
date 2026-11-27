import { prisma } from "../../infrastructure/database/prisma/prisma-client.js";
import { Prisma } from "../../generated/prisma/client.js";

export class LeaveTypeRepository {
    // Find all leave types
    async findAll() {
        return await prisma.leaveType.findMany({
            orderBy: {
                name: "desc"
            }
        })
    }

    // Find active leave types
    async findActive() {
        return await prisma.leaveType.findMany({
            where: {
                isActive: true
            },
            orderBy: {
                name: "asc"
            }

        })
    }


    // Find leave type by Id
    async findById(id: string) {
        return await prisma.leaveType.findUnique({
            where: { id }
        })
    }

    // Find leave type by code
    async findByCode(code: string) {
        return await prisma.leaveType.findUnique({
            where: { code }
        })
    }

    // Create new leave type 
    async createLeaveType(data: Prisma.LeaveTypeCreateInput) {
        await prisma.leaveType.create({
            data
        })
    }

    // Update existing leave type
    async updateLeaveType(
        id: string,
        data: Prisma.LeaveTypeUpdateInput
    ) {
        return await prisma.leaveType.update({
            where: { id },
            data
        })
    }

}

export const leaveTypeRepository = new LeaveTypeRepository();