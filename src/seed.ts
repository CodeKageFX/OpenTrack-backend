import { AppError } from "./lib/AppError";
import { prisma } from "./lib/prisma";
import bcrypt from "bcryptjs"

async function createSuperAdmin (email: string, password: string,){
    try {

        const hashedPassword = await bcrypt.hash(password, 12)

        return await prisma.user.upsert({
        where: {
            email
        },
        update: {
            role: "SUPER_ADMIN"
        },
        create: {
            email,
            password: hashedPassword,
            role: "SUPER_ADMIN"
        }
        })
    }
    catch (err) {
    console.error("Failed to create super admin:", err)
    process.exit(1)
}
}

createSuperAdmin(process.env.SUPER_ADMIN_EMAIL!, process.env.SUPER_ADMIN_PASSWORD!)
.then((user)=> {
    console.log(`Super Admin created: ${user.email}`)
    prisma.$disconnect()
})
.catch((err)=> {
    console.error("Failed", err)
    process.exit()
})