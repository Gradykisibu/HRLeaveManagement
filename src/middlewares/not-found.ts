import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app-error.js";

export const notFound = (req: Request, _res:Response, next: NextFunction) => {
    next(
        new AppError(
            `Request not found: ${req.method} ${req.originalUrl}`,
            404,
        )
    )
}