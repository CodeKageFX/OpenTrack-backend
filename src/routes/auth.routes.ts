import { Router } from "express";
import * as AuthControllers from "../controllers/auth.controller"

const authRouter = Router()

authRouter.post("/register", AuthControllers.register)

export default authRouter