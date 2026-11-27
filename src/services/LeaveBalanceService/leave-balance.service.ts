import { Prisma } from "../../generated/prisma/client.js";
import { leaveBalanceRepository } from "../../repositories/LeaveBalanceRepository/leave-balance.repository.js";
import { employeeRepository } from "../../repositories/EmployeeRepository/employee.repository.js";
import { leaveTypeRepository } from "../../repositories/LeaveTpeRepository/leave-type.repository.js";

import { AppError } from "../../utils/app-error.js";
import { prisma } from "../../infrastructure/database/prisma/prisma-client.js";

export class LeaveBalanceService {

    // Retrieve all leave Balances
    async getAllLeaveBalancesService() {
        return await leaveBalanceRepository.findAll()
    }

    // Retrieve balances belonging to an employee
    async getAllEmployeeLeaveBalanceService(employeeId: string) {
        const employee = await employeeRepository.findEmployeeById(employeeId)

        if (!employee) {
            throw new AppError("Employee not found", 404)
        }

        return leaveBalanceRepository.findAllEmployeeLeaveBalanceById(employeeId)
    }

    // Retrieve one balance by Id
    async getEmployeeLeaveBalanceByIdService(id: string) {
        const leaveBalance = await leaveBalanceRepository.findEmployeeLeaveBalanceById(id)

        if (!leaveBalance) {
            throw new AppError("Leave Balance not found", 404)
        }

        return leaveBalance
    }


    // Create leave balance
    // UncheckedCreateInput: A type that allows you to create a record while directly supplying foreign key fields instead of using Prisma's nested relation syntax.
    async createLeaveBalanceService(data: Prisma.LeaveBalanceUncheckedCreateInput) {

        // Check if an employee exist
        const employee = await employeeRepository.findEmployeeById(data.employeeId as string)

        if (!employee) {
            throw new AppError("Employee not found", 404)
        }

        // check if the leave type exists
        const leaveType = await leaveTypeRepository.findById(data.leaveTypeId)

        if (!leaveType) {
            throw new AppError("LeaveType not found", 404)
        }

        // check if the leave type is active
        if (!leaveType.isActive) {
            throw new AppError("Cannot assign balance to an inactive leave type", 400)
        }

        // check if the leave balance already exists
        const existingLeaveBalance = await leaveBalanceRepository.findEmployeeLeaveTypeAndYear(
            data.employeeId,
            data.leaveTypeId,
            data.year
        )

        if (existingLeaveBalance) {
            throw new AppError(
                "Leave balance already exists for this employee, leave type and year",
                409,
            );
        }

        // Create the leave balance
        return prisma.leaveBalance.create({data})
    }

    // update leave balance
    async updateLeaveBalanceService(id: string, data: Prisma.LeaveBalanceCreateInput) {
        const existingLeaveBalance = await leaveBalanceRepository.findEmployeeLeaveBalanceById(id)

        const newEntitledDays = data.entitledDays !== undefined ? Number(data.entitledDays) : Number(existingLeaveBalance?.entitledDays)
        const newUsedDays = data.usedDays !== undefined ? Number(data.usedDays) : Number(existingLeaveBalance?.usedDays)

        if(newUsedDays > newEntitledDays){
            throw new AppError("Used days cannot exceed entitled Days", 400)
        }

        return leaveBalanceRepository.updateLeaveTypeBalance(id, data)
    }
}

export const leaveBalanceService = new LeaveBalanceService();