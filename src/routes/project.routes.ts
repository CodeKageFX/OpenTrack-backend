import { Router } from "express"
import * as ProjectControllers from "../controllers/project.controller"
import { authenticate } from "../middleware/authenticate"
import { authorizeRoles } from "../middleware/authorize"
import { validate } from "../middleware/validate"
import { createProjectSchema } from "../schemas/project.schema"

const projectRouter = Router()

projectRouter.get("/", ProjectControllers.getAllProjects)
projectRouter.post("/", authenticate, authorizeRoles("PROJECT_ADMIN", "SUPER_ADMIN"), validate(createProjectSchema), ProjectControllers.createProjects)

projectRouter.get("/:id", ProjectControllers.getProjectById)
projectRouter.patch("/:id/verify", authenticate, authorizeRoles("SUPER_ADMIN"), ProjectControllers.verifyProject)
projectRouter.patch("/:id/reject", authenticate, authorizeRoles("SUPER_ADMIN"), ProjectControllers.rejectProject)

projectRouter.delete("/:id", authenticate, authorizeRoles("SUPER_ADMIN"), ProjectControllers.deleteProjectById)

export default projectRouter