import { leaveApprovalRepository } from "../../repositories/LeaveApprovalRepository/leave-approval.repository.js";
import { leaveRequestService } from "../LeaveRequestService/leave-request.service.js";
import { Prisma } from "../../generated/prisma/client.js";
import { prisma } from "../../infrastructure/database/prisma/prisma-client.js";
import { AppError } from "../../utils/app-error.js";

class LeaveApprovalService {

    async reviewLeaveRequestService(leaveRequestId: string, data: { reviewerId: string, decision: "APPROVED" | "REJECTED", comments?: string }) {

        const executeApproval = () =>
            prisma.$transaction(
                async (tx) => {

                    // Find the leave request via is LeaveRequestId
                    const leaveRequest = await leaveApprovalRepository.findLeaveRequestForApprovalRepository(
                        tx,
                        leaveRequestId,
                    );

                    // Validate if leave request exists in our db
                    if (!leaveRequest) {
                        throw new AppError("Leave request not found", 404);
                    }

                    // Only pending requests can be reviewed
                    if (leaveRequest.status !== "PENDING") {
                        throw new AppError(
                            "This leave request has already been reviewed",
                            409,
                        );
                    }

                    // Find the reviewer
                    const reviewer = await leaveApprovalRepository.findReviewer(
                        tx,
                        data.reviewerId,
                    );

                    if (!reviewer) {
                        throw new AppError("Reviewer not found", 404);
                    }

                    // Prevent self-approval
                    if (leaveRequest.employeeId === data.reviewerId) {
                        throw new AppError(
                            "Employees cannot review their own leave requests",
                            403,
                        );
                    }

                    // Deduct balance only for approved paid leave
                    if (data.decision === "APPROVED" && leaveRequest.leaveType.isPaid) {

                        const daysByYear = leaveRequestService.calculateLeaveDays(
                            leaveRequest.startDate,
                            leaveRequest.endDate,
                        );

                        // Process every calendar year's balance
                        // daysByYear is an array = [2020, 4], we destructure using [year , requestedDays]
                        for (const [year, requestedDays] of daysByYear) {

                            // Get the employee's leave balance
                            const leaveBalance = await leaveApprovalRepository.findLeaveBalanceForApproval(
                                tx,
                                leaveRequest.employeeId,
                                leaveRequest.leaveTypeId,
                                year,
                            );

                            if (!leaveBalance) {
                                throw new AppError(
                                    `No leave balance found for year ${year}`,
                                    400,
                                );
                            }

                            // confirm how many days he has and used already
                            const entitledDays = Number(leaveBalance.entitledDays);
                            const usedDays = Number(leaveBalance.usedDays);

                            // Days left after calculation from entitle - used
                            const availableDays = entitledDays - usedDays;

                            // employee cannot request more days than they have available
                            if (requestedDays > availableDays) {
                                throw new AppError(
                                    `Insufficient leave balance for ${year}. Available ${availableDays} days, requested ${requestedDays} days`,
                                    400,
                                );
                            }


                            // Deduct days in his balance
                            const deduction = await leaveApprovalRepository.deductLeaveBalance(
                                tx,
                                leaveBalance.id,
                                usedDays,
                                requestedDays,
                            );

                            // check whether the deduction succeeded
                            if (deduction.count !== 1) {
                                throw new AppError(
                                    `Leave balance for ${year} has changed. Please review the request again.`,
                                    409,
                                );
                            }
                        }
                    }

                    // Update request status AFTER all yearly deductions
                    const updatedRequest =
                        await leaveApprovalRepository.updateLeaveRequestStatus(
                            tx,
                            leaveRequestId,
                            data.decision,
                        );

                    if (updatedRequest.count !== 1) {
                        throw new AppError(
                            "This leave request has already been reviewed",
                            409,
                        );
                    }

                    // Create one approval record
                    const approval = await leaveApprovalRepository.createApprovedLeave(
                        tx,
                        {
                            decision: data.decision,
                            comments: data.comments,
                            leaveRequest: {
                                connect: {
                                    id: leaveRequestId,
                                },
                            },
                            reviewer: {
                                connect: {
                                    id: data.reviewerId,
                                },
                            },
                        },
                    );

                    return {
                        message: `Leave request ${data.decision.toLowerCase()} successfully`,
                        approval,
                    };
                },
                {
                    isolationLevel: Prisma.TransactionIsolationLevel.Serializable
                },
            );

        const maxAttempts = 3;

        for (let attempt = 1; attempt < maxAttempts; attempt++) {
            try {
                return await executeApproval()
            } catch (error) {
                const isTransactionalConflict =
                    error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2034"

                if (!isTransactionalConflict) {
                    throw error
                }

                if (attempt === maxAttempts) {
                    throw new AppError(
                        "Unable to complete approval because of repeated transaction conflicts. Please try again",
                        409
                    )
                }
            }
        }
    }
}

export const leaveApprovalService = new LeaveApprovalService();