import { Request, Response, NextFunction } from "express"
import { AppError } from "../lib/AppError"

export function authorizeRoles(...roles: string[]) {
    return (req: Request, _res: Response, next: NextFunction) => {
        if(!req.user || !roles.includes(req.user.role)) {
            return next(new AppError("You do not have the permission to do this", 403))
        }

        next()
    }
}