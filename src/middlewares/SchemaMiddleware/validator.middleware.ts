import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";
import { AppError } from "../../utils/app-error.js";

export const validateRequestBody = ( schema: ZodType) => {
    return (req:Request, _res:Response, next:NextFunction) => {
        const result = schema.safeParse(req.body);
    
        if(!result.success){
            const message = result.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ")
    
            return next(new AppError(message, 400));
        };


        // Replace the body with the validated data
        req.body = result.data
        next();
    }
}

export const validateParams = (schema: ZodType) => {
    return ( req:Request, _res:Response, next:NextFunction ) => {
        const result = schema.safeParse(req.params)

        if(!result.success){
            const message = result.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ")
    
            return next(new AppError(message, 400));
        }

        next();
    }
}