
import { UserRole } from "./generated/prisma/enums";

export interface TokenPayload {
    id: string;
    email: string;
    role: UserRole;
}