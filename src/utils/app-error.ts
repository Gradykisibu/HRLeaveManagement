export class AppError extends Error {

    constructor(
        message: string,
        public readonly StatusCode = 500,
        public readonly isOperational = true
    ) {
        super(message)
        this.name = "AppError"

        Error.captureStackTrace(this, this.constructor);
    }
}