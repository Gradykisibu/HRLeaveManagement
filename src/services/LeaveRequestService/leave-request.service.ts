import { validate } from "zod";
import { Prisma } from "../../generated/prisma/client.js";
import { employeeRepository } from "../../repositories/EmployeeRepository/employee.repository.js";
import { leaveBalanceRepository } from "../../repositories/LeaveBalanceRepository/leave-balance.repository.js";
import { leaveRequestRepository } from "../../repositories/LeaveRequestRepository/leave-request.repository.js";
import { leaveTypeRepository, LeaveTypeRepository } from "../../repositories/LeaveTpeRepository/leave-type.repository.js";

import { AppError } from "../../utils/app-error.js";
import { connect } from "node:http2";

class LeaveRequestService {
    // Calculate weekdays between two dates, including both dates
    calculateLeaveDays(startDate:Date, endDate:Date){
        let totalDays = 0
        const currentDate = new Date(startDate)

        while(currentDate <= endDate){
            const daysOfWeek = currentDate.getDay()

            // Monday: 1 , Friday: 5
            if(daysOfWeek >= 1  && daysOfWeek <= 5){
                totalDays ++
            }

            currentDate.setDate(currentDate.getDate() + 1)
        }

        return totalDays
    }

    // Create a leave request
    async createLeaveRequestService(
        
        data:{
            employeeId: string;
            leaveTypeId: string,
            startDate: Date,
            endDate: Date,
            reason?:string
        }
    ){

        // Check if employee exists
        const employee = await employeeRepository.findEmployeeById(data.employeeId)

        if(!employee){
            throw new AppError("Employee not found", 404)
        }

        // Check if leave type exists
        const leaveType = await leaveTypeRepository.findById(data.leaveTypeId)

        if(!leaveType){
             throw new AppError("Leave type not found", 404)
        }

        // Check if leave type is active
        if(!leaveType.isActive){
            throw new AppError("This leave type is not Active", 400)
        }

        // Validate Range
        if(data.endDate < data.startDate){
            throw new AppError("End date cannot be before the start date", 400)
        }

        // Calculate the weekdays
        const totalDays = this.calculateLeaveDays(data.startDate, data.endDate)
        if(totalDays <= 0){
            throw new AppError(
                "Leave request must at least include 1 working day",
                400
            )
        }

        return leaveRequestRepository.createLeaveRequestRepository({
            employee:{
                connect:{
                    id: data.employeeId
                }
            },
            leaveType:{
                connect: {
                    id: data.leaveTypeId
                }
            },
            startDate: data.startDate,
            endDate: data.endDate,
            reason: data.reason,
            totalDays,
            status: "PENDING",
        })
    }
}

export const leaveRequestService = new LeaveRequestService()