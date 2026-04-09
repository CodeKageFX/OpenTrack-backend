import { prisma } from "../lib/prisma";
import { Demographic, Project, ProjectStatus } from "../generated/prisma/client";
import { generateSnug } from "../lib/slug";

type Verification = "PENDING" | "VERIFIED" | "REJECTED"

export async function getAllProjects(
    // status?: ProjectStatus,
): Promise<Project[]> {

    const projects = await prisma.project.findMany({
        where: { verificationStatus: "VERIFIED" },
        orderBy: { createdAt: "desc" }
    })

    return projects
}

export async function createProjects(
    adminId: string,
    data: {
        identity: {
            full_name: string,
            document?: string,
            regNumber?: string,
        },
        project: {
            title: string,
            category: string,
            amount: number,
            statement: string
        },
        beneficiaries: {
            estimated: number,
            demographic: Demographic,
            state: string
        },
        timeline: {
            start: Date | string,
            end: Date | string
        },
        agreement: boolean,
        verification: Verification,
        status: ProjectStatus
    }
){
    return await prisma.project.create({
        data: {
            fullName: data.identity.full_name,
            regNumber: data.identity.regNumber?.trim() || null,
            document: data.identity.document?.trim() || null,
            title: data.project.title,
            category: data.project.category,
            amount: data.project.amount,
            statement: data.project.statement,
            beneficiary: data.beneficiaries.estimated,
            demographic: data.beneficiaries.demographic ?? "GENERAL_POPULATION",
            location: data.beneficiaries.state,
            startDate: new Date(data.timeline.start),
            endDate: new Date(data.timeline.end),
            openData: data.agreement,
            verificationStatus: "PENDING",
            status: "UPCOMING",
            adminId,
            slug: generateSnug(data.project.title)
        }
    })
}

export async function getProjectsById(slug: string): Promise<Project> {
    const project = await prisma.project.findUnique({
        where: { slug }
    })

    if (!project) {
        throw new Error("Project not found")
    }

    return project
}

export async function deleteProjectById(id: string): Promise<Project> {
    return await prisma.project.delete({
        where: { id }
    })
}

export async function verifyProject(id: string): Promise<Project> {
    try {
        return await prisma.project.update({
            where: { id },
            data: {
                verificationStatus: "VERIFIED"
            }
        })
    } catch {
        throw new Error("Project not found")
    }

}

export async function rejectProject(id: string): Promise<Project> {
    try {
        return await prisma.project.update({
            where: { id },
            data: {
                verificationStatus: "REJECTED"
            }
        })
    } catch {
        throw new Error("Project not found")
    }
}