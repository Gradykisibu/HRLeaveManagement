import { prisma } from "../../infrastructure/database/prisma/prisma-client.js";
import type { Prisma } from "../../generated/prisma/client.js";

export class LeaveBalanceRepository {

    // Retrieve all leave Balances
    async findAll(){
        return await prisma.leaveBalance.findMany({
           include: {
            employee: true,
            leaveType: true
           },
           orderBy: [
            {year:"desc"},
            {createdAt:"desc"}
           ]
        });
    }

    // Retrieve balances belonging to an employee
    async findAllEmployeeLeaveBalanceById(employeeId: string){
        return await prisma.leaveBalance.findMany({
            where:{employeeId},
            include: {
                leaveType: true
            },
            orderBy:{
                year:"desc"
            }
        })
    }

    // Retrieve one balance by Id
    async findEmployeeLeaveBalanceById (id: string){
        return await prisma.leaveBalance.findUnique({
            where:{id},
            include: {
                leaveType: true,
                employee: true
            }
        })
    }

    // Retrieve a specific employee, leave type and year balance
    async findEmployeeLeaveTypeAndYear(employeeId: string, leaveTypeId:string, year:number ){
        return await prisma.leaveBalance.findUnique({
            where:{
                employeeId_leaveTypeId_year:{
                    employeeId,
                    leaveTypeId,
                    year
                }
            },

        })
    }

    // Create a leave balance
    async createLeaveTypeBalance(data: Prisma.LeaveBalanceCreateInput){
       return await prisma.leaveBalance.create({
            data,
            include:{
                employee: true,
                leaveType: true
            }
        })
    }

    // Update a leave balance
    async updateLeaveTypeBalance(id:string, data: Prisma.LeaveBalanceUpdateInput){
        return await prisma.leaveBalance.update({
            where:{id},
            data,
            include: {
                leaveType: true,
                employee: true
            }
        })
    }
}

export const leaveBalanceRepository = new LeaveBalanceRepository()