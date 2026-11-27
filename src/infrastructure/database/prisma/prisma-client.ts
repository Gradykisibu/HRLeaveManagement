import "dotenv/config"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../../../generated/prisma/client.js"
import { env } from "../../../configs/env.js";

// ==============================================================
// Create a const variable and get the DATABASE_URL in the .env file
// ==============================================================

const connectionString = env.DATABASE_URL;

// ==============================================================
// Validate if a url string is available, else we throw an error
// ==============================================================

if(!connectionString){
    throw new Error("DATABASE Url is not defined")
}

// ==============================================================
// If url is available then we create a new adapter using the url string
// The connection string tells which Database to connect to
// ==============================================================

const adapter = new PrismaPg({ connectionString })

// ==============================================================
// Create a new client from the adapter, then we export it
// Provides our applications database API
// ==============================================================

export const prisma = new PrismaClient({ adapter, })