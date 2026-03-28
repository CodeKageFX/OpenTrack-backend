import * as AuthServices from "../services/auth.services"
import { Request, Response, NextFunction } from "express"
import { AppError } from "../lib/AppError"

export async function register(req: Request, res: Response, next: NextFunction) {
    try {
        const { email, password, role } = req.body

        if(!email && !password) {
            throw new AppError("Email and password are required", 401)
        }

        const result = await AuthServices.register(email, password, role)
        res.status(201).json({message: "User created successfully", result})
    }
    catch(err) {
        next(err)
    }
}