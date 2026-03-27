import express from "express";
import cors from "cors"
import helmet from "helmet";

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

// Export app

export default app