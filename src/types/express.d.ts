declare global {
    namespace Express {
        interface Request {
            user?: import("../definitions").TokenPayload
        }
    }
}

export {}