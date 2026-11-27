// Service Runs business rules governing the employee (e.g., "Is this email already taken?").

import type { Prisma } from "../../generated/prisma/client.js";
import { employeeRepository } from "../../repositories/EmployeeRepository/employee.repository.js";
import { AppError } from "../../utils/app-error.js";

export class EmployeeService {
    // Retrieve all employees
    async getAllEmployeesService(): Promise<Prisma.EmployeeCreateInput[]>{
        const allEmployees = await employeeRepository.findAll();

        return allEmployees
    }

    // Retrieve one employee by their ID
    async getEmployeeByIdService(id: string): Promise<Prisma.EmployeeCreateInput> {
        const employee = await employeeRepository.findEmployeeById(id)

        if (!employee) {
            throw new AppError("Employee not found", 404)
        }

        return employee
    }

    // Retrieve Employee by their email
    async getEmployeeByEmailService(email: string): Promise<Prisma.EmployeeCreateInput>{
        console.log("Email:", email)
        const employeeByEmail = await employeeRepository.findEmployeeByEmail(email)

        if(!employeeByEmail){
            throw new AppError("Employee with provided email does not exist", 404)
        }

        return employeeByEmail
    }

    // Create a new employee
    async createAnEmployeeService(data: Prisma.EmployeeCreateInput): Promise<Prisma.EmployeeCreateInput> {

        // Check for duplicate employee number
        const existingEmployeeNumber = await employeeRepository.findByEmployeeNumber(data.employeeNumber)
        if (existingEmployeeNumber) {
            throw new AppError(`Employee with number ${data.employeeNumber} exists already`, 409)
        }

        // Check for duplicate email
        const existingEmployeeEmail = await employeeRepository.findEmployeeByEmail(data.email)
        if (existingEmployeeEmail) {
            throw new AppError("Employee with provided email already exists", 409)
        }

        return employeeRepository.createEmployee(data)
    }

    async updateAnEmployeeService(id: string, data: Prisma.EmployeeCreateInput): Promise<Prisma.EmployeeCreateInput>{

        // confirm employee exists, if exists then execution continues to the next check
        const employeeExists = await employeeRepository.findEmployeeById(id)
        if(!employeeExists){
            throw new AppError("Employee does not exist", 404)
        }


        // Check employee number if it is being changed
        if(typeof data.employeeNumber === "string"){
            const existingEmployeeNumber = await employeeRepository.findByEmployeeNumber(data.employeeNumber)

            if(existingEmployeeNumber && existingEmployeeNumber.id !== id){
                throw new AppError("Employee number already exists", 409)
            }
        }

        // Check if email if it being changed
        if(typeof data.email === "string"){
            const existingEmail = await employeeRepository.findEmployeeByEmail(data.email);

            if(existingEmail && existingEmail.id !== id){
                throw new AppError("Employee email already exists", 409)
            }
        }

        return employeeRepository.updateEmployee(id, data)
    }
}

export const employeeService = new EmployeeService()