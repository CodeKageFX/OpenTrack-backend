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
        const userId = req.user!.id
        const data = req.body
        // const { full_name, title, category, amount, statement, estimated, demographic, state, start, end, agreement, verification, status } = req.body

        // const fields = ["identity", "project", "beneficiaries", "timeline", "agreement", "verification", "status",]
        const missingFields: string[] = []

// Top level fields
const topLevel = ["identity", "project", "beneficiaries", "timeline"]
for (const field of topLevel) {
    if (!data[field]) missingFields.push(field)
}

// Nested required fields
if (data.identity && !data.identity.full_name) missingFields.push("identity.full_name")
if (data.project) {
    if (!data.project.title) missingFields.push("project.title")
    if (!data.project.category) missingFields.push("project.category")
    if (!data.project.amount) missingFields.push("project.amount")
    if (!data.project.statement) missingFields.push("project.statement")
}
if (data.beneficiaries) {
    if (!data.beneficiaries.estimated) missingFields.push("beneficiaries.estimated")
    if (!data.beneficiaries.state) missingFields.push("beneficiaries.state")
}
if (data.timeline) {
    if (!data.timeline.start) missingFields.push("timeline.start")
    if (!data.timeline.end) missingFields.push("timeline.end")
}

if (missingFields.length > 0) {
    throw new AppError(`Missing required fields: ${missingFields.join(", ")}`, 400)
}

        const startDate = new Date(data.timeline.start)
        const endDate = new Date(data.timeline.end)

        if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
            throw new AppError("timeline.start and timeline.end must be valid dates", 400)
        }

        if (endDate < startDate) {
            throw new AppError("timeline.end must be after timeline.start", 400)
        }

        const formattedData = {
            ...data,
            timeline: {
                ...data.timeline,
                start: startDate,
                end: endDate
            }
        }

        const project = await ProjectServices.createProjects(userId, formattedData)

        res.status(201).json({message: "Project created succesfully", result: project})

    } catch(err) {
        next(err)
    }
}