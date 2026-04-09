import { Request, Response, NextFunction } from "express"
import { AppError } from "../lib/AppError"
import { UserRole } from "../generated/prisma/enums"

export function authorizeRoles(...roles: UserRole[]) {
    return (req: Request, _res: Response, next: NextFunction) => {
        if(!req.user || !roles.includes(req.user.role)) {
            return next(new AppError("You do not have the permission to do this", 403))
        }

        next()
    }
}