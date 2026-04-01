import { Router } from "express"
import * as ProjectControllers from "../controllers/project.controller"
import { authenticate } from "../middleware/authenticate"
import { authorizeRoles } from "../middleware/authorize"

const projectRouter = Router()

projectRouter.get("/", ProjectControllers.getAllProjects)
projectRouter.post("/", authenticate, authorizeRoles("PROJECT_ADMIN", "SUPER_ADMIN"), ProjectControllers.createProjects)


export default projectRouter