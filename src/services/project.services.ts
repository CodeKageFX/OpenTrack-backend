import { prisma } from "../lib/prisma";
import { Demographic, Project, ProjectStatus } from "../generated/prisma/client";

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
            verificationStatus: data.verification ?? "PENDING",
            status: data.status ?? "UPCOMING",
            adminId
        }
    })
}