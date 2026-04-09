import { Request, Response, NextFunction } from "express";
import * as ProjectServices from "../services/project.services"
import { AppError } from "../lib/AppError";

export async function getAllProjects(req: Request, res: Response, next: NextFunction) {
    try {
        const projects = await ProjectServices.getAllProjects()

        res.status(200).json({message: "Project fetched successfully", result: projects})
    } catch(err) {
        next(err)
    }
}

export async function createProjects(req: Request, res: Response, next: NextFunction) {
    try {
        if(!req.user || !req.user.id) {
            throw new AppError("Login first pls", 401)
        }
        const userId = req.user.id
        const data = req.body

        const project = await ProjectServices.createProjects(userId, data)

        res.status(201).json({message: "Project created succesfully", result: project})

    } catch(err) {
        next(err)
    }
}

export async function getProjectById(req: Request, res: Response, next: NextFunction) {
    try {
        const id = String(req.params.id)
        if(!id) {
            throw new AppError("Project ID is required", 400)
        }
        const project = await ProjectServices.getProjectsById(id)
        res.status(200).json({message: "Project fetched successfully", result: project})
    } catch(err) {
        next(err)
    }
}

export async function deleteProjectById(req: Request, res: Response, next: NextFunction) {
    try {
        const id = String(req.params.id)
        
        const project = await ProjectServices.deleteProjectById(id)
        res.status(200).json({message: `The "${project.title} project has been deleted"`})
    } catch (err) {
        next(err)
    }
}

export async function verifyProject(req: Request, res: Response, next: NextFunction) {
    try {
        const id = String(req.params.id)
        const project = await ProjectServices.verifyProject(id)
        res.status(200).json({message: `Project '${project.title}' is now verified`})
    } catch(err) {
        next(err)
    }
}

export async function rejectProject(req: Request, res: Response, next: NextFunction) {
    try {
        const id = String(req.params.id)
        const project = await ProjectServices.rejectProject(id)
        res.status(200).json({message: `Project '${project.title}' is rejected`})
    } catch(err) {
        next(err)
    }
}