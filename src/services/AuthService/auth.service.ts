import { authRepository } from "../../repositories/AuthRepository/auth.repository.js";
import { AppError } from "../../utils/app-error.js";

// These are nodeJs built in functions Used to create random cryptographic digits
import { randomBytes } from "crypto"; // generates a specified number of random bytes. x = randomBytes(34).toString(hex)
import { randomInt } from "crypto"; // generates a cryptographically secure random integer within a specified range.x = randomInt(1,100)
import { randomUUID } from "crypto"; // generates a universally unique identifier, can be used for Id's


class AuthService {



}

export const authService = new AuthService();