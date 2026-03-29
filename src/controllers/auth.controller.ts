import * as AuthServices from "../services/auth.services"
import { Request, Response, NextFunction } from "express"
import { AppError } from "../lib/AppError"
import { UserRole } from "../generated/prisma/enums"

export async function register(req: Request, res: Response, next: NextFunction) {
    try {
        const roles = ["SUPER_ADMIN", "PROJECT_ADMIN", "DONOR", "BENEFICIARY"]
        const { email, password, role } = req.body

        if(!email || !password) {
            throw new AppError("Email and password are required", 401)
        }
        
        if(role === "SUPER_ADMIN") {
            throw new AppError("unauthorized, werey😂😂😂", 401)
        }

        if(!roles.includes(role)) throw new AppError("WHo are you", 404)

        const result = await AuthServices.register(email, password, role)
        res.status(201).json({message: "User created successfully", result})
    }
    catch(err) {
        next(err)
    }
}

export async function login(req: Request, res: Response, next: NextFunction) {
    try {
        const { email, password } = req.body

        if(!email || !password) {
            throw new AppError("Email and password are required", 401)
        }

        const result = await AuthServices.login(email, password)
        res.status(200).json({message: "User logged in successfully", result})
    }
    catch(err){
        next(err)
    }
}

export async function getCurrentUser(req: Request, res: Response, next: NextFunction) {
    try {
        const id = String(req.user?.id)
        const currentUser = await AuthServices.getCurrentUser(id)

        if(!currentUser) throw new AppError("User no longer exist", 401)

        res.status(200).json({message: `User ${currentUser.email} found`, result: currentUser})
    }
    catch(err) {
        next(err)
    }
}