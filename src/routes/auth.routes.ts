import { Router } from "express";
import * as AuthControllers from "../controllers/auth.controller"
import { authenticate } from "../middleware/authenticate";

const authRouter = Router()

authRouter.post("/register", AuthControllers.register)
authRouter.post("/login", AuthControllers.login)

authRouter.get("/me", authenticate, AuthControllers.getCurrentUser)


export default authRouter