/*
The controller sits between the routes and the service layer.

Its responsibilities are to:
- Receive HTTP requests.
- Extract request parameters and body data.
- Call the appropriate service method.
- Return HTTP responses.
- Forward errors to centralized error handling.
*/

import type { Request, Response, NextFunction } from "express";
import { employeeService } from "../../services/EmployeeService/employee.service.js";

export class EmployeeController {

    // GET /api/employees
    async getAllEmployeeController( _req:Request, res:Response, next:NextFunction ): Promise<void> {
        try {
            const employees = await employeeService.getAllEmployeesService()
    
            res.status(200).json({
                success: true,
                message:"Employees fetched successfully",
                count: employees.length,
                data:employees
            })
        } catch (error) {
            next(error)
            
        }
    }

    // GET /api/employees/:id
    async getEmployeeByIdController( req:Request, res:Response, next:NextFunction ): Promise<void> {
        try {
            const id = String(req.params.id)

            const employeeById = await employeeService.getEmployeeByIdService(id)

            res.status(200).json({
                success: true,
                message:"Employee fetched successfully",
                data:employeeById
            })
            
        } catch (error) {
            next(error)
        }
    }

    // POST /api/employees
    async createEmployeeController( req:Request, res:Response, next:NextFunction ): Promise<void> {
        try {
            const employee = await employeeService.createAnEmployeeService(req.body)

            res.status(201).json({
                success: 200,
                message:"Employee created successfully",
                data: employee
            })
            
        } catch (error) {
            next(error)
        }
    }

    // PATCH /api/employees/:id
    async updateEmployeeController( req:Request, res:Response, next:NextFunction ): Promise<void>{
        try {
            const id = String(req.params.id)
            const data = req.body

            const employee = await employeeService.updateAnEmployeeService(id, data)

            res.status(200).json({
                success:true,
                message:"Employee updated successfully",
                data: employee
            })
        } catch (error) {
            next(error)
        }
    }
}

export const employeeController = new EmployeeController()