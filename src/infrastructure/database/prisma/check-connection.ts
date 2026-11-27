import { prisma } from "./prisma-client.js";

async function checkConnection(){
    try {
        await prisma.$connect();

        const result = await prisma.$queryRaw`SELECT 1 AS connected`

        console.log("Successfully connected to PostgreSQL!");
        console.log(result);

    } catch (error) {

        console.error("Database connection failed:", error)
        process.exitCode = 1
        
    }finally{
        await prisma.$disconnect();
    }
}

checkConnection();