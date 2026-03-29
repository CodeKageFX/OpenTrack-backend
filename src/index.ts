import app from "./app";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined")
}

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})