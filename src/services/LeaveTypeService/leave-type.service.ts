import type { Prisma } from "../../generated/prisma/client.js";
import { leaveTypeRepository } from "../../repositories/LeaveTpeRepository/leave-type.repository.js";
import { AppError } from "../../utils/app-error.js";

export class LeaveTypeService {
    // GET all leave types
    async getAllLeaveTypesService (){
        return await leaveTypeRepository.findAll()
    }

    // GET all active leave types
    async getAllActiveLeaveTypesService(){
        return await leaveTypeRepository.findActive()
    }

    // GET leave type by ID
    async getLeaveTypeByIdService(id: string){
        const leaveType = await leaveTypeRepository.findById(id)

        if(!leaveType){
            throw new AppError(`Leave type with id ${id} does not exist`, 404)
        }

        return leaveType;
    }

    // Create new Leave type
    async createLeaveTypeService(data: Prisma.LeaveTypeCreateInput){
        const existingLeaveType = await leaveTypeRepository.findByCode(data.code)

        if(existingLeaveType){
            throw new AppError("Leave type code already exist", 409)
        }

       return leaveTypeRepository.createLeaveType(data)
    }

    // update existing leave type
    async updateLeaveTypeService(id: string, data: Prisma.LeaveTypeUpdateInput){
        await this.getLeaveTypeByIdService(id)
        if(typeof data.code === "string"){
            const existingLeaveType = await leaveTypeRepository.findByCode(data.code)

            if(existingLeaveType && existingLeaveType.id !== id){
                throw new AppError("Leave type code already exists", 409);
            }
        }

        return leaveTypeRepository.updateLeaveType(id, data)
    }
}

export const leaveTypeService = new LeaveTypeService()