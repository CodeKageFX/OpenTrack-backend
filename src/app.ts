import express from "express";
import cors from "cors"
import helmet from "helmet";
import authRouter from "./routes/auth.routes";
import { errorHandler } from "./middleware/errorHandler";
import projectRouter from "./routes/project.routes";

// Middleware
const app = express()

app.use(cors())
app.use(helmet())
app.use(express.json())

// Health Check
app.get("/health", (req, res)=> {
    res.status(200).json({ status: "ok", message: "OpenTrack API is running"})
})

// Routes
app.use("/auth", authRouter)
app.use("/projects", projectRouter)


//middleware
app.use(errorHandler)

// Export app

export default app