import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app-error.js";

export const errorHandler = (
    err: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    if (err instanceof AppError) {
        res.status(err.StatusCode).json({
            success: false,
            message: err.message
        })

        return;
    }

    console.error(err)
    res.status(500).json({
        success: false,
        message: "Internal server error"
    })

}