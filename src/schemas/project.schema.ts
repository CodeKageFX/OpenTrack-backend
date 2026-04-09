import z from "zod";

export const createProjectSchema = z.object({
    body: z.object({
        identity: z.object({
            full_name: z.string(),
            document: z.string().optional(),        
        }),
        project: z.object({
            title: z.string().min(5, "Title must be at least 5 characters long"),
            category: z.string(),
            amount: z.number(),
            statement: z.string()
        }),
        beneficiaries: z.object({
            estimated: z.number().int(),
            demographic: z.enum(["CHILDREN_AND_YOUTH", "WOMEN_AND_GIRLS", "REFUGEES", "ELDERLY", "DISABLED_PERSONS", "STUDENTS", "GENERAL_POPULATION"]),
            state: z.string()
        }),
        timeline: z.object({
            start: z.iso.datetime(),
            end: z.iso.datetime()
        }).refine(data => new Date(data.end) > new Date(data.start), {
            message: "End date must be after start date",
            path: ["end"]
        }),
        agreement: z.boolean(),
    })
})