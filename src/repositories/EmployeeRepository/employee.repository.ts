// Repository Talks to the database to save or fetch employee records.

import type { Prisma } from "../../generated/prisma/client.js";
import { prisma } from "../../infrastructure/database/prisma/prisma-client.js";

export class EmployeeRepository {
    // Retrieve all employees
    async findAll(){
        return prisma.employee.findMany({
            orderBy: {
                createdAt: "desc"
            }
        })
    }

    // Find an employee by their ID
   async findEmployeeById(id: string){
     return prisma.employee.findUnique({
        where:{id}
     })
   }

   // Find an Employee by their employee number
   async findByEmployeeNumber(employeeNumber: string){
        return prisma.employee.findUnique({
            where: {employeeNumber}
        })
   }

   // Find Employee by email
   async findEmployeeByEmail(email: string){
        return prisma.employee.findUnique({
            where: {email}
        })
   }

   // Create an employee
   async createEmployee(data: Prisma.EmployeeCreateInput){
        return prisma.employee.create({
            data
        })
   }

   // Update an existing employee by their id and data
   async updateEmployee(id: string, data: Prisma.EmployeeUpdateInput){
    return prisma.employee.update({
        where: {id},
        data
    })
   }
}

export const employeeRepository = new EmployeeRepository();