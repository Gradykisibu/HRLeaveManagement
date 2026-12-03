import { employeeRepository } from "../../repositories/EmployeeRepository/employee.repository.js";
import { leaveBalanceRepository } from "../../repositories/LeaveBalanceRepository/leave-balance.repository.js";
import { leaveRequestRepository } from "../../repositories/LeaveRequestRepository/leave-request.repository.js";
import { leaveTypeRepository } from "../../repositories/LeaveTpeRepository/leave-type.repository.js";

import { AppError } from "../../utils/app-error.js";

class LeaveRequestService {
    // Calculate working days separately for each calender year
    // Map< KeyType , ValueType >: key and value being passed in the generics should be numbers
    // Data example: Map { 2025 => 5, 2026 => 3 }

    calculateLeaveDays(startDate: Date, endDate: Date): Map<number, number> {
        const daysByYear = new Map<number, number>();

        // Normalize the dates using UTC which makes it starts from midnight from : 2025-12-29T14:30:00 to : 2025-12-29T00:00:00.000Z
        const currentDate = new Date(Date.UTC(
            startDate.getUTCFullYear(),
            startDate.getUTCMonth(),
            startDate.getUTCDate()
        ))

        // Date.UTC() returns a timestamp in milliseconds, not a Date object e.g:  1767657600000;
        const finalDate = Date.UTC(
            endDate.getUTCFullYear(),
            endDate.getUTCMonth(),
            endDate.getUTCDate()
        )

        // Include both the start date and end date
        while (currentDate.getTime() <= finalDate) {
            const dayOfWeek = currentDate.getUTCDay();

            // Monday = 1, Tuesday = 2, ..., Friday = 5
            // Saturday = 6 and Sunday = 0 are excluded
            if (dayOfWeek >= 1 && dayOfWeek <= 5) {
                const year = currentDate.getUTCFullYear();

                // getting the value that assigned to the year in our Map Map< 2025 => 3 >
                const currentYearDays = daysByYear.get(year) ?? 0;

                daysByYear.set(year, currentYearDays + 1)
            }

            // Move to the next calender day
            currentDate.setUTCDate(currentDate.getUTCDate() + 1)
        }

        return daysByYear
    }

    // Retrieve all leave requests from the db
    async getAllLeaveRequestsService() {
        return await leaveRequestRepository.findAllLeaveRequestRepository()
    }

    // Retrieve leave requests by employeeId
    async getAllLeaveRequestsByEmployeeIdService(employeeId: string) {
        const employee = await employeeRepository.findEmployeeById(employeeId)

        if (!employee) {
            throw new AppError(
                "Employee not found",
                404
            )
        }

        return await leaveRequestRepository.findLeaveRequestByEmployeeIdRepository(employeeId)
    }

    // Retrieve leave request by it Id
    async getLeaveRequestByIdService(id: string) {

        const leaveRequestExists = await leaveRequestRepository.findLeaveRequestByIdRepository(id)
        if (!leaveRequestExists) {
            throw new AppError(
                "Leave request does not exists",
                404
            )
        }

        return leaveRequestExists
    }

    async checkLeaveBalanceAvailability(
        employeeId: string,
        leaveTypeId: string,
        daysByYear: Map<number, number>
    ): Promise<void> {

        for (const [year, requestedDays] of daysByYear) {
            // Find this employee's balance for this leave type and year
            const leaveBalance = await leaveBalanceRepository.findEmployeeLeaveTypeAndYear(
                employeeId,
                leaveTypeId,
                year
            )

            // A missing balance means the employee has no entitlement
            if (!leaveBalance) {
                throw new AppError(
                    `No leave balance found for year ${year}`,
                    400
                )
            }

            // Prisma Decimal values must be converted before arithmetic
            const entitledDays = Number(leaveBalance.entitledDays);
            const usedDays = Number(leaveBalance.usedDays)

            //6 days available
            const availableDays = entitledDays - usedDays

            // Reject the request if there is insufficient available days 
            if (requestedDays > availableDays) {
                throw new AppError(
                    `Insufficient leave balance for ${year}. Available ${availableDays} days, requested ${requestedDays} days`,
                    400
                )
            }
        }

    }

    // Create a leave request
    async createLeaveRequestService(

        data: {
            employeeId: string;
            leaveTypeId: string,
            startDate: Date,
            endDate: Date,
            reason?: string
        }
    ) {

        // Check if employee exists
        const employee = await employeeRepository.findEmployeeById(data.employeeId)

        if (!employee) {
            throw new AppError("Employee not found", 404)
        }

        // Check if leave type exists
        const leaveType = await leaveTypeRepository.findById(data.leaveTypeId)

        if (!leaveType) {
            throw new AppError("Leave type not found", 404)
        }

        // Check if leave type is active
        if (!leaveType.isActive) {
            throw new AppError("This leave type is not Active", 400)
        }

        // Validate Range
        if (data.endDate < data.startDate) {
            throw new AppError("End date cannot be before the start date", 400)
        }

        // Find overlapping requests where a user created a leave for the these passed in dates already
        const overlappingRequests = await leaveRequestRepository.findOverlappingRequest(data.employeeId, data.startDate, data.endDate)

        if (overlappingRequests) {
            throw new AppError(
                "You already have a pending or approved leave request during these dates",
                409
            )
        }

        const daysByYear = this.calculateLeaveDays(
            data.startDate,
            data.endDate
        );

        // Add all working days together
        const totalDays = Array.from(daysByYear.values()).reduce((total, days) => total + days, 0);

        if (totalDays <= 0) {
            throw new AppError(
                "Leave request must at least include 1 working day",
                400
            )
        }


        // Unpaid leave does not consume an allocated leave balance
        if (leaveType.isPaid) {
            await this.checkLeaveBalanceAvailability(data.employeeId, data.leaveTypeId, daysByYear)
        }

        return leaveRequestRepository.createLeaveRequestRepository({
            employee: {
                connect: {
                    id: data.employeeId
                }
            },
            leaveType: {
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