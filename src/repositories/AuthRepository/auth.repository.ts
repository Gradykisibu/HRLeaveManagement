import { prisma } from "../../infrastructure/database/prisma/prisma-client.js"

class AuthRepository {

    // Find Employee by email for login
    async findEmployeeEmailRepository(email:string){
        return await prisma.employee.findUnique({
            where:{ email }
        })
    }

    // Find an Employee by their ID for password provisioning and changes
    async findEmployeeIdRepository(id:string){
        return await prisma.employee.findUnique({
            where:{ id }
        })
    }

    // Update an employee's password hash and mustChangePassword flag
    async updateEmployeePassword(id:string, password:string, mustChangePassword: boolean){
        return await prisma.employee.update({
            where:{id},
            data:{
                password: password,
                mustChangePassword: mustChangePassword
            }
        })
    }
}

export const authRepository = new AuthRepository()