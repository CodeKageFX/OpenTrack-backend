import bycrptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma";
import { UserRole } from "../generated/prisma/enums";
import { TokenPayload } from "../definitions";

function generateToken(payload: TokenPayload): string {
    const secret = process.env.JWT_SECRET!;
    const expiresIn: any = process.env.JWT_EXPIRES_IN || "7d";

    return jwt.sign(payload, secret, { expiresIn });
}


